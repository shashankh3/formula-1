import crypto from 'node:crypto';
import { CONCEPT_OBJECT_KEYS, ConceptVisualKey } from '../shared/conceptMedia';
import { SkillPillarId } from '../shared/types';

export const PILLAR_OBJECT_KEYS: Record<SkillPillarId, string> = {
  speed_math: 'concepts/speed_math.jpg',
  series_quad: 'concepts/series_quad.jpg',
  di_ratios: 'concepts/di_ratios.jpg',
  mains_logic: 'concepts/finance_esi.jpg',
  arithmetic: 'concepts/arithmetic.jpg',
  reasoning: 'concepts/reasoning.jpg',
};

const BUCKET_NAME = 'uploads';

function sha256Hex(data: string): string {
  return crypto.createHash('sha256').update(data, 'utf8').digest('hex');
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function encodeRfc3986(str: string): string {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()
  );
}

/**
 * Generates an AWS S3 Signature V4 path-style presigned GET URL using only node:crypto.
 * Compatible with Neon Object Storage (`force_path_style: true`).
 */
export function presignS3GetUrl(params: {
  endpoint: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  objectKey: string;
  expiresInSeconds?: number;
}): string {
  const {
    endpoint,
    region,
    accessKeyId,
    secretAccessKey,
    bucket,
    objectKey,
  } = params;
  const expires = Math.min(604800, Math.max(60, params.expiresInSeconds ?? 86400));

  const baseUrl = new URL(endpoint);
  const host = baseUrl.host;
  const basePath = baseUrl.pathname.replace(/\/+$/, '');
  const cleanKey = objectKey.replace(/^\/+/, '');
  const canonicalUri = `${basePath}/${encodeRfc3986(bucket)}/${cleanKey
    .split('/')
    .map(encodeRfc3986)
    .join('/')}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const credentialScope = `${dateStamp}/${region}/s3/aws4_request`;

  const queryParams: [string, string][] = [
    ['X-Amz-Algorithm', 'AWS4-HMAC-SHA256'],
    ['X-Amz-Credential', `${accessKeyId}/${credentialScope}`],
    ['X-Amz-Date', amzDate],
    ['X-Amz-Expires', String(expires)],
    ['X-Amz-SignedHeaders', 'host'],
  ];
  queryParams.sort((a, b) => a[0].localeCompare(b[0]));

  const canonicalQuery = queryParams
    .map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`)
    .join('&');

  const canonicalHeaders = `host:${host}\n`;
  const canonicalRequest = [
    'GET',
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    'host',
    'UNSIGNED-PAYLOAD',
  ].join('\n');

  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, 's3');
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto
    .createHmac('sha256', kSigning)
    .update(stringToSign, 'utf8')
    .digest('hex');

  return `${baseUrl.protocol}//${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

export function buildPillarMediaResponse(): {
  enabled: boolean;
  bucket: string;
  expiresAt: string;
  pillars: Partial<Record<SkillPillarId, string>>;
  concepts: Partial<Record<ConceptVisualKey, string>>;
} {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  const region = process.env.AWS_REGION || 'ap-southeast-1';
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const expiresInSeconds = 86400; // 24h cache-friendly signed links

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    return {
      enabled: false,
      bucket: BUCKET_NAME,
      expiresAt: new Date().toISOString(),
      pillars: {},
      concepts: {},
    };
  }

  const pillars: Partial<Record<SkillPillarId, string>> = {};
  (Object.keys(PILLAR_OBJECT_KEYS) as SkillPillarId[]).forEach((pillarId) => {
    pillars[pillarId] = presignS3GetUrl({
      endpoint,
      region,
      accessKeyId,
      secretAccessKey,
      bucket: BUCKET_NAME,
      objectKey: PILLAR_OBJECT_KEYS[pillarId],
      expiresInSeconds,
    });
  });

  const concepts: Partial<Record<ConceptVisualKey, string>> = {};
  (Object.keys(CONCEPT_OBJECT_KEYS) as ConceptVisualKey[]).forEach((key) => {
    const objKey = CONCEPT_OBJECT_KEYS[key];
    if (!objKey) return;
    concepts[key] = presignS3GetUrl({
      endpoint,
      region,
      accessKeyId,
      secretAccessKey,
      bucket: BUCKET_NAME,
      objectKey: objKey,
      expiresInSeconds,
    });
  });

  return {
    enabled: true,
    bucket: BUCKET_NAME,
    expiresAt: new Date(Date.now() + expiresInSeconds * 1000).toISOString(),
    pillars,
    concepts,
  };
}
