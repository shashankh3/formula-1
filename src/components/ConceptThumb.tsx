import React, { useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';
import { ConceptVisualKey, resolveConceptVisualKey } from '../../shared/conceptMedia';
import { getConceptMediaUrls } from '../services/pillarMedia';

const NAVY = '#0B2545';
const NAVY_MID = '#1E4E8C';
const GOLD = '#D49400';
const GOLD_BRIGHT = '#F5C451';
const EMERALD = '#0E9F6E';
const EMERALD_SOFT = '#A7F3D0';
const CRIMSON = '#D94343';
const BG_TOP = '#F8FAFD';
const BG_BOT = '#EBF1F8';
const BORDER = '#DCE5F0';

let sharedConceptUrls: Partial<Record<ConceptVisualKey, string>> = {};
let conceptUrlsLoaded = false;
const conceptUrlListeners = new Set<(urls: Partial<Record<ConceptVisualKey, string>>) => void>();
let conceptFetchStarted = false;

function ensureConceptUrlsLoaded() {
  if (conceptFetchStarted || conceptUrlsLoaded) return;
  conceptFetchStarted = true;
  getConceptMediaUrls()
    .then((res) => {
      conceptUrlsLoaded = true;
      if (Object.keys(res).length > 0) {
        sharedConceptUrls = res;
        conceptUrlListeners.forEach((fn) => fn(res));
      }
    })
    .catch(() => {
      conceptFetchStarted = false;
    });
}

export function useConceptMedia(): Partial<Record<ConceptVisualKey, string>> {
  const [urls, setUrls] = useState<Partial<Record<ConceptVisualKey, string>>>(sharedConceptUrls);

  useEffect(() => {
    if (conceptUrlsLoaded && Object.keys(sharedConceptUrls).length > 0) {
      if (urls !== sharedConceptUrls) setUrls(sharedConceptUrls);
      return;
    }
    conceptUrlListeners.add(setUrls);
    ensureConceptUrlsLoaded();
    return () => {
      conceptUrlListeners.delete(setUrls);
    };
  }, []);

  return urls;
}

function renderSvgArtwork(conceptKey: ConceptVisualKey, size: number) {
  switch (conceptKey) {
    // --- 7 bespoke shaded illustrations (primary visuals while no 3D JPG exists) ---
    case 'alphabet_coding':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgAC" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
            <LinearGradient id="navyTile" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={NAVY_MID} />
              <Stop offset="1" stopColor={NAVY} />
            </LinearGradient>
            <LinearGradient id="emTile" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor="#22B986" />
              <Stop offset="1" stopColor="#0A7B55" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgAC)" />
          {/* Mirror rail */}
          <Rect x="10" y="45" width="44" height="5" rx="2.5" fill={GOLD} />
          <Circle cx="32" cy="47.5" r="4" fill={NAVY} />
          {/* Left tile (mirrored) */}
          <Rect x="9" y="19" width="19" height="22" rx="5" fill="#CBD5E1" opacity="0.45" transform="translate(0 2)" />
          <Rect x="9" y="18" width="19" height="22" rx="5" fill="url(#navyTile)" />
          <Rect x="13" y="23" width="11" height="3" rx="1.5" fill="#FFFFFF" opacity="0.9" />
          <Rect x="13" y="29" width="7" height="2.5" rx="1.25" fill={GOLD_BRIGHT} />
          <Rect x="13" y="34" width="9" height="2.5" rx="1.25" fill="#94B5DC" />
          {/* Right tile (mirror partner) */}
          <Rect x="36" y="19" width="19" height="22" rx="5" fill="#CBD5E1" opacity="0.45" transform="translate(0 2)" />
          <Rect x="36" y="18" width="19" height="22" rx="5" fill="url(#emTile)" />
          <Rect x="40" y="23" width="11" height="3" rx="1.5" fill="#FFFFFF" opacity="0.9" />
          <Rect x="44" y="29" width="7" height="2.5" rx="1.25" fill={GOLD_BRIGHT} />
          <Rect x="42" y="34" width="9" height="2.5" rx="1.25" fill={EMERALD_SOFT} />
          {/* Gold swap arc on top */}
          <Path d="M20 15 Q32 6 44 15" stroke={GOLD} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <Polygon points="46,16 41,11.5 40.5,17" fill={GOLD} />
          <Polygon points="18,16 23,11.5 23.5,17" fill={GOLD} />
        </Svg>
      );

    case 'quadratic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgQ" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
            <LinearGradient id="goldArc" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={GOLD} />
              <Stop offset="0.5" stopColor={GOLD_BRIGHT} />
              <Stop offset="1" stopColor={GOLD} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgQ)" />
          {/* Soft grid */}
          <Line x1="12" y1="22" x2="52" y2="22" stroke="#D5DFEC" strokeWidth="1" />
          <Line x1="12" y1="48" x2="52" y2="48" stroke="#D5DFEC" strokeWidth="1" />
          <Line x1="32" y1="10" x2="32" y2="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Main x-axis */}
          <Line x1="8" y1="35" x2="56" y2="35" stroke={NAVY} strokeWidth="2.6" strokeLinecap="round" />
          {/* Smooth parabola */}
          <Path d="M12 12 Q32 72 52 12" stroke="url(#goldArc)" strokeWidth="4.2" fill="none" strokeLinecap="round" />
          {/* Root spheres */}
          <Circle cx="20.5" cy="35" r="5.5" fill={EMERALD} stroke="#FFFFFF" strokeWidth="1.8" />
          <Circle cx="43.5" cy="35" r="5.5" fill={EMERALD} stroke="#FFFFFF" strokeWidth="1.8" />
          {/* Vertex dot */}
          <Circle cx="32" cy="42" r="3.5" fill={NAVY} />
        </Svg>
      );

    case 'work_lcm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgW" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgW)" />
          {/* Big navy gear */}
          <G transform="translate(24 27)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <Rect
                key={deg}
                x="-3.2"
                y="-14.5"
                width="6.4"
                height="6"
                rx="1.5"
                fill={NAVY}
                transform={`rotate(${deg})`}
              />
            ))}
            <Circle cx="0" cy="0" r="11" fill={NAVY_MID} />
            <Circle cx="0" cy="0" r="4.5" fill={GOLD_BRIGHT} />
          </G>
          {/* Smaller emerald gear */}
          <G transform="translate(43 37)">
            {[20, 80, 140, 200, 260, 320].map((deg) => (
              <Rect
                key={deg}
                x="-2.6"
                y="-11"
                width="5.2"
                height="5"
                rx="1.3"
                fill="#0A7B55"
                transform={`rotate(${deg})`}
              />
            ))}
            <Circle cx="0" cy="0" r="8.2" fill={EMERALD} />
            <Circle cx="0" cy="0" r="3.4" fill="#FFFFFF" />
          </G>
          {/* LCM progress bar at base */}
          <Rect x="10" y="51" width="44" height="6" rx="3" fill="#D5DFEC" />
          <Rect x="10" y="51" width="27" height="6" rx="3" fill={NAVY} />
          <Rect x="34" y="51" width="20" height="6" rx="3" fill={EMERALD} />
        </Svg>
      );

    case 'mixture':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgM" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
            <LinearGradient id="liqEm" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#26C28F" />
              <Stop offset="1" stopColor="#097A54" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgM)" />
          {/* Left pouring droplet */}
          <Path d="M18 11 C18 11 11 20 11 24 A7 7 0 0 0 25 24 C25 20 18 11 18 11 Z" fill={NAVY_MID} />
          <Circle cx="16" cy="23" r="1.8" fill="#FFFFFF" opacity="0.45" />
          {/* Right pouring droplet */}
          <Path d="M46 11 C46 11 39 20 39 24 A7 7 0 0 0 53 24 C53 20 46 11 46 11 Z" fill={GOLD} />
          <Circle cx="44" cy="23" r="1.8" fill="#FFFFFF" opacity="0.55" />
          {/* Diagonal streams */}
          <Line x1="21" y1="29" x2="29" y2="39" stroke={NAVY_MID} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 2.5" />
          <Line x1="43" y1="29" x2="35" y2="39" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 2.5" />
          {/* Beaker */}
          <Path d="M19 36 L45 36 L48 53 A3 3 0 0 1 45 56 L19 56 A3 3 0 0 1 16 53 Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.2" />
          <Path d="M18.3 43 L45.7 43 L47.2 52.8 A2 2 0 0 1 45.2 54.8 L18.8 54.8 A2 2 0 0 1 16.8 52.8 Z" fill="url(#liqEm)" />
          <Circle cx="26" cy="49" r="2" fill="#FFFFFF" opacity="0.4" />
          <Circle cx="36" cy="46.5" r="1.4" fill="#FFFFFF" opacity="0.45" />
        </Svg>
      );

    case 'train_speed':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgT" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
            <LinearGradient id="trainBody" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={NAVY_MID} />
              <Stop offset="1" stopColor={NAVY} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgT)" />
          {/* Speed lines */}
          <Line x1="8" y1="22" x2="21" y2="22" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
          <Line x1="11" y1="28" x2="19" y2="28" stroke={EMERALD} strokeWidth="2" strokeLinecap="round" />
          {/* Tracks */}
          <Rect x="8" y="45" width="48" height="3.2" rx="1.6" fill="#64748B" />
          <Rect x="12" y="48.5" width="4" height="3" rx="0.8" fill="#94A3B8" />
          <Rect x="22" y="48.5" width="4" height="3" rx="0.8" fill="#94A3B8" />
          <Rect x="32" y="48.5" width="4" height="3" rx="0.8" fill="#94A3B8" />
          <Rect x="42" y="48.5" width="4" height="3" rx="0.8" fill="#94A3B8" />
          {/* Bullet train silhouette */}
          <Path d="M12 24 L40 24 Q50 24 55 34 L55 38 Q55 41 51 41 L12 41 Q9 41 9 38 L9 27 Q9 24 12 24 Z" fill="url(#trainBody)" />
          {/* Gold stripe */}
          <Path d="M9.5 34.5 L54.5 34.5 L55 37.5 L9 37.5 Z" fill={GOLD} />
          {/* Windows */}
          <Rect x="14" y="27.5" width="6.5" height="4.8" rx="1.4" fill="#DCEBFB" />
          <Rect x="23" y="27.5" width="6.5" height="4.8" rx="1.4" fill="#DCEBFB" />
          <Rect x="32" y="27.5" width="6.5" height="4.8" rx="1.4" fill="#DCEBFB" />
          <Path d="M41.5 27.5 L44.5 27.5 Q48.5 27.5 50.8 32.3 L41.5 32.3 Z" fill={GOLD_BRIGHT} />
          {/* Wheels */}
          <Circle cx="18" cy="42.5" r="3" fill={NAVY} stroke="#FFFFFF" strokeWidth="1.2" />
          <Circle cx="42" cy="42.5" r="3" fill={NAVY} stroke="#FFFFFF" strokeWidth="1.2" />
        </Svg>
      );

    case 'table_di':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgTD" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgTD)" />
          {/* Shadow + tablet card */}
          <Rect x="10" y="15" width="44" height="38" rx="6" fill="#CBD5E1" opacity="0.55" />
          <Rect x="10" y="13" width="44" height="38" rx="6" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.5" />
          {/* Header */}
          <Path d="M10 19 Q10 13 16 13 L48 13 Q54 13 54 19 L54 23 L10 23 Z" fill={NAVY} />
          <Circle cx="16.5" cy="18" r="1.7" fill={GOLD_BRIGHT} />
          <Rect x="22" y="16.8" width="9" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.85" />
          <Rect x="35" y="16.8" width="13" height="2.4" rx="1.2" fill={EMERALD_SOFT} opacity="0.9" />
          {/* Gold highlight column */}
          <Rect x="26" y="23" width="13" height="28" fill="#FEF3C7" opacity="0.7" />
          {/* Grid rows */}
          <Line x1="10" y1="32.5" x2="54" y2="32.5" stroke="#E2E8F0" strokeWidth="1.2" />
          <Line x1="10" y1="42" x2="54" y2="42" stroke="#E2E8F0" strokeWidth="1.2" />
          <Rect x="14" y="26.5" width="8" height="3" rx="1.5" fill={NAVY_MID} opacity="0.5" />
          <Rect x="29" y="26.5" width="7" height="3" rx="1.5" fill={GOLD} />
          <Rect x="42" y="26.5" width="8" height="3" rx="1.5" fill={EMERALD} />
          <Rect x="14" y="36" width="8" height="3" rx="1.5" fill={NAVY_MID} opacity="0.5" />
          <Rect x="29" y="36" width="7" height="3" rx="1.5" fill={GOLD} />
          <Rect x="42" y="36" width="6" height="3" rx="1.5" fill={EMERALD} />
          <Rect x="14" y="45" width="8" height="3" rx="1.5" fill={NAVY_MID} opacity="0.5" />
          <Rect x="29" y="45" width="7" height="3" rx="1.5" fill={GOLD} />
          <Rect x="42" y="45" width="9" height="3" rx="1.5" fill={EMERALD} />
        </Svg>
      );

    case 'syllogism':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="bgS" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BG_TOP} />
              <Stop offset="1" stopColor={BG_BOT} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bgS)" />
          {/* Left Venn ring */}
          <Circle cx="25" cy="33" r="16.5" fill={NAVY_MID} fillOpacity="0.24" stroke={NAVY} strokeWidth="2.8" />
          {/* Right Venn ring */}
          <Circle cx="39" cy="33" r="16.5" fill={EMERALD} fillOpacity="0.26" stroke={EMERALD} strokeWidth="2.8" />
          {/* Gold overlap lens accent */}
          <Path d="M32 18.2 A16.5 16.5 0 0 1 32 47.8 A16.5 16.5 0 0 1 32 18.2 Z" fill={GOLD} fillOpacity="0.45" />
          {/* Small inner dots marking 'Some' + 'Some not' */}
          <Circle cx="18" cy="33" r="3" fill={NAVY} />
          <Circle cx="32" cy="33" r="3.4" fill={GOLD} stroke="#FFFFFF" strokeWidth="1.2" />
          <Circle cx="46" cy="33" r="3" fill={EMERALD} />
        </Svg>
      );

    // --- Clean geometric offline fallbacks for the 17 JPG-backed keys ---
    case 'fractions':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Circle cx="32" cy="32" r="20" fill={NAVY} />
          <Path d="M32 32 L32 12 A20 20 0 0 1 52 32 Z" fill={GOLD} />
          <Path d="M32 32 L52 32 A20 20 0 0 1 32 52 Z" fill={EMERALD} />
          <Line x1="32" y1="12" x2="32" y2="52" stroke="#FFFFFF" strokeWidth="2.2" />
          <Line x1="12" y1="32" x2="52" y2="32" stroke="#FFFFFF" strokeWidth="2.2" />
        </Svg>
      );

    case 'squares':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="13" y="13" width="24" height="24" rx="4" fill={NAVY} />
          <Rect x="39" y="13" width="12" height="24" rx="3" fill={GOLD} />
          <Rect x="13" y="39" width="24" height="12" rx="3" fill={GOLD} />
          <Rect x="39" y="39" width="12" height="12" rx="3" fill={EMERALD} />
        </Svg>
      );

    case 'cubes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Polygon points="32,12 50,22 32,32 14,22" fill={GOLD_BRIGHT} />
          <Polygon points="14,22 32,32 32,52 14,42" fill={NAVY} />
          <Polygon points="50,22 32,32 32,52 50,42" fill={EMERALD} />
        </Svg>
      );

    case 'primes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="12" y="14" width="40" height="36" rx="6" fill="none" stroke={NAVY} strokeWidth="3" />
          <Line x1="12" y1="24" x2="52" y2="24" stroke="#94A3B8" strokeWidth="2" />
          <Line x1="12" y1="34" x2="52" y2="34" stroke="#94A3B8" strokeWidth="2" />
          <Line x1="12" y1="43" x2="52" y2="43" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="21" cy="24" r="3.6" fill={GOLD} />
          <Circle cx="30" cy="24" r="3.6" fill={GOLD} />
          <Circle cx="25" cy="34" r="3.6" fill={EMERALD} />
          <Circle cx="35" cy="34" r="3.6" fill={EMERALD} />
          <Circle cx="44" cy="34" r="3.6" fill={EMERALD} />
          <Circle cx="32" cy="43" r="3.6" fill={NAVY_MID} />
        </Svg>
      );

    case 'boats':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Polygon points="15,34 49,34 43,43 21,43" fill={NAVY} />
          <Polygon points="30,14 30,32 44,32" fill={GOLD} />
          <Path d="M10 47 Q19 42 28 47 T46 47 T56 47" stroke={EMERALD} strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </Svg>
      );

    case 'si_ci':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="12" y="34" width="11" height="17" rx="3" fill="#64748B" />
          <Rect x="26.5" y="25" width="11" height="26" rx="3" fill={NAVY} />
          <Rect x="41" y="13" width="11" height="38" rx="3" fill={EMERALD} />
          <Path d="M14 29 Q30 22 46 11" stroke={GOLD} strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </Svg>
      );

    case 'profit_loss':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="13" y="26" width="24" height="24" rx="4" fill={NAVY} />
          <Polygon points="29,14 49,14 51,29 36,41 24,29" fill={GOLD} />
          <Circle cx="44" cy="20" r="2.8" fill="#FFFFFF" />
          <Path d="M36 47 L51 34" stroke={EMERALD} strokeWidth="3.4" strokeLinecap="round" />
          <Polygon points="53,32 46,32.5 51.5,39" fill={EMERALD} />
        </Svg>
      );

    case 'faulty_weight':
    case 'inequality':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="29" y="24" width="6" height="27" rx="2" fill={NAVY} />
          <Rect x="20" y="48" width="24" height="5" rx="2.5" fill={NAVY} />
          <Line x1="12" y1="30" x2="52" y2="19" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
          <Circle cx="16" cy="22" r="7" fill={NAVY_MID} />
          <Circle cx="48" cy="14" r="5" fill={EMERALD} />
        </Svg>
      );

    case 'pie_di':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Circle cx="28" cy="34" r="17" fill={NAVY} />
          <Path d="M28 34 L28 17 A17 17 0 0 1 44 29 Z" fill={GOLD} />
          <Path d="M28 34 L44 29 A17 17 0 0 1 35 49 Z" fill={EMERALD} />
          <Rect x="44" y="13" width="8" height="22" rx="2" fill={NAVY_MID} opacity="0.85" />
        </Svg>
      );

    case 'number_series':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="10" y="40" width="9" height="12" rx="2.5" fill="#94A3B8" />
          <Rect x="22" y="32" width="9" height="20" rx="2.5" fill={NAVY_MID} />
          <Rect x="34" y="23" width="9" height="29" rx="2.5" fill={NAVY} />
          <Rect x="46" y="13" width="9" height="39" rx="2.5" fill={EMERALD} />
          <Circle cx="14.5" cy="34" r="3" fill={GOLD} />
          <Circle cx="26.5" cy="26" r="3" fill={GOLD} />
          <Circle cx="38.5" cy="17" r="3" fill={GOLD} />
        </Svg>
      );

    case 'probability':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="12" y="18" width="24" height="24" rx="6" fill={NAVY} />
          <Circle cx="19" cy="25" r="2.3" fill="#FFFFFF" />
          <Circle cx="24" cy="30" r="2.3" fill={GOLD_BRIGHT} />
          <Circle cx="29" cy="35" r="2.3" fill="#FFFFFF" />
          <Circle cx="44" cy="39" r="11" fill={GOLD} stroke="#FFFFFF" strokeWidth="2" />
          <Circle cx="44" cy="39" r="5" fill={GOLD_BRIGHT} />
        </Svg>
      );

    case 'data_suff':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Rect x="11" y="14" width="27" height="32" rx="5" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.2" />
          <Rect x="16" y="21" width="17" height="3" rx="1.5" fill={NAVY_MID} />
          <Rect x="16" y="28" width="13" height="3" rx="1.5" fill={GOLD} />
          <Rect x="24" y="22" width="27" height="29" rx="5" fill="#FFFFFF" stroke={BORDER} strokeWidth="2" />
          <Circle cx="41" cy="40" r="10" fill={EMERALD} />
          <Path d="M36.5 40 L39.8 43.3 L46 37" stroke="#FFFFFF" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'seating':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Circle cx="32" cy="32" r="13" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.5" />
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const cx = 32 + 20 * Math.cos(rad);
            const cy = 32 + 20 * Math.sin(rad);
            return <Circle key={deg} cx={cx} cy={cy} r="4.8" fill={idx === 0 ? GOLD : idx % 2 === 0 ? NAVY : EMERALD} />;
          })}
        </Svg>
      );

    case 'blood_relations':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Line x1="32" y1="19" x2="32" y2="33" stroke={GOLD} strokeWidth="2.6" />
          <Line x1="17" y1="33" x2="47" y2="33" stroke={GOLD} strokeWidth="2.6" />
          <Line x1="17" y1="33" x2="17" y2="44" stroke={GOLD} strokeWidth="2.6" />
          <Line x1="47" y1="33" x2="47" y2="44" stroke={GOLD} strokeWidth="2.6" />
          <Circle cx="32" cy="17" r="7" fill={NAVY} />
          <Circle cx="17" cy="46" r="6.5" fill={EMERALD} />
          <Circle cx="47" cy="46" r="6.5" fill={NAVY_MID} />
        </Svg>
      );

    case 'average_dev':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Line x1="10" y1="32" x2="54" y2="32" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="14" y="34" width="11" height="15" rx="3" fill={CRIMSON} />
          <Rect x="26.5" y="19" width="11" height="11" rx="3" fill={NAVY} />
          <Rect x="39" y="13" width="11" height="17" rx="3" fill={EMERALD} />
        </Svg>
      );

    case 'approx':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Rect width="64" height="64" rx="14" fill={BG_BOT} />
          <Circle cx="32" cy="34" r="18" fill="#FFFFFF" stroke={NAVY} strokeWidth="3" />
          <Rect x="27" y="10" width="10" height="5" rx="2.5" fill={GOLD} />
          <Line x1="32" y1="34" x2="32" y2="23" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="34" x2="41" y2="39" stroke={EMERALD} strokeWidth="3" strokeLinecap="round" />
          <Circle cx="32" cy="34" r="3" fill={GOLD} />
        </Svg>
      );
  }
}

export interface ConceptThumbProps {
  topicId: string;
  trapTag?: string | null;
  subtopic?: string;
  cardId?: string | null;
  questionKey?: string;
  prompt?: string;
  size?: number;
  conceptKeyOverride?: ConceptVisualKey;
}

function ConceptThumb({
  topicId,
  trapTag,
  subtopic,
  cardId,
  questionKey,
  prompt,
  size = 46,
  conceptKeyOverride,
}: ConceptThumbProps) {
  const conceptUrls = useConceptMedia();
  const conceptKey = useMemo(
    () =>
      conceptKeyOverride ??
      resolveConceptVisualKey({ topicId, trapTag, subtopic, cardId, questionKey, prompt }),
    [conceptKeyOverride, topicId, trapTag, subtopic, cardId, questionKey, prompt]
  );
  const imgUrl = conceptUrls[conceptKey];
  const radius = Math.max(9, Math.round(size * 0.24));

  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: radius }]}>
      {imgUrl ? (
        <Image
          source={{ uri: imgUrl }}
          style={{ width: size, height: size, borderRadius: radius }}
          resizeMode="cover"
        />
      ) : (
        renderSvgArtwork(conceptKey, size)
      )}
    </View>
  );
}

export default React.memo(ConceptThumb);

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: BG_TOP,
  },
});
