import AsyncStorage from '@react-native-async-storage/async-storage';
import { ConceptVisualKey } from '../../shared/conceptMedia';
import { SkillPillarId } from '../../shared/types';
import { NEON_API_BASE_URL } from './neonBackend';

const CACHE_KEY = 'quantflow_concept_media_v2';

export interface MediaBundle {
  expiresAt: string;
  pillars: Partial<Record<SkillPillarId, string>>;
  concepts: Partial<Record<ConceptVisualKey, string>>;
}

let inMemoryCache: MediaBundle | null = null;
let inflight: Promise<MediaBundle> | null = null;

const EMPTY_BUNDLE: MediaBundle = { expiresAt: '', pillars: {}, concepts: {} };

function isFresh(entry: MediaBundle | null): boolean {
  if (!entry || !entry.expiresAt) return false;
  return (
    Date.parse(entry.expiresAt) - 3600_000 > Date.now() &&
    Object.keys(entry.concepts ?? {}).length > 0
  );
}

export async function getMediaBundle(): Promise<MediaBundle> {
  if (isFresh(inMemoryCache)) return inMemoryCache!;
  if (inflight) return inflight;

  inflight = (async () => {
    try {
      const raw = await AsyncStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MediaBundle;
        if (isFresh(parsed)) {
          inMemoryCache = parsed;
          return parsed;
        }
      }
    } catch {
      // ignore cache errors
    }

    try {
      const res = await fetch(`${NEON_API_BASE_URL}/api/media/pillars`);
      if (!res.ok) return inMemoryCache ?? EMPTY_BUNDLE;
      const data = (await res.json()) as {
        enabled?: boolean;
        expiresAt?: string;
        pillars?: Partial<Record<SkillPillarId, string>>;
        concepts?: Partial<Record<ConceptVisualKey, string>>;
      };
      if (data.expiresAt && (data.concepts || data.pillars)) {
        const cached: MediaBundle = {
          expiresAt: data.expiresAt,
          pillars: data.pillars ?? {},
          concepts: data.concepts ?? {},
        };
        inMemoryCache = cached;
        AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cached)).catch(() => {});
        return cached;
      }
    } catch {
      // offline — fallback gracefully to bespoke SVG concept icons
    }
    return inMemoryCache ?? EMPTY_BUNDLE;
  })().finally(() => {
    inflight = null;
  });

  return inflight;
}

export async function getPillarMediaUrls(): Promise<Partial<Record<SkillPillarId, string>>> {
  const b = await getMediaBundle();
  return b.pillars;
}

export async function getConceptMediaUrls(): Promise<Partial<Record<ConceptVisualKey, string>>> {
  const b = await getMediaBundle();
  return b.concepts;
}
