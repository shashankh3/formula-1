import React, { useCallback, useEffect, useState } from 'react';

export type ReaderScale = 'sm' | 'md' | 'lg' | 'xl';

export const READER_SCALE_ORDER: ReaderScale[] = ['sm', 'md', 'lg', 'xl'];

export const READER_SCALE_META: Record<
  ReaderScale,
  { pct: string; zoom: number; rem: string; lh: string; label: string }
> = {
  sm: { pct: '92%', zoom: 0.94, rem: '0.96rem', lh: '1.68', label: 'Small' },
  md: { pct: '100%', zoom: 1.02, rem: '1.06rem', lh: '1.74', label: 'Default' },
  lg: { pct: '112%', zoom: 1.14, rem: '1.18rem', lh: '1.78', label: 'Large' },
  xl: { pct: '125%', zoom: 1.26, rem: '1.32rem', lh: '1.82', label: 'Extra Large' },
};

const SCALE_KEY = 'quantflow_reader_scale_v1';

export function loadReaderScale(): ReaderScale {
  try {
    const v = localStorage.getItem(SCALE_KEY);
    if (v === 'sm' || v === 'md' || v === 'lg' || v === 'xl') return v;
  } catch {
    // ignore storage failures
  }
  return 'md';
}

export function saveReaderScale(next: ReaderScale) {
  try {
    localStorage.setItem(SCALE_KEY, next);
  } catch {
    // ignore storage failures
  }
}

export function useReaderScale() {
  const [scale, setScaleState] = useState<ReaderScale>(() => loadReaderScale());

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<ReaderScale>).detail;
      if (detail && READER_SCALE_ORDER.includes(detail)) {
        setScaleState(detail);
      }
    };
    window.addEventListener('quantflow-scale-change', onSync);
    return () => window.removeEventListener('quantflow-scale-change', onSync);
  }, []);

  const setScale = useCallback((next: ReaderScale) => {
    setScaleState(next);
    saveReaderScale(next);
    window.dispatchEvent(new CustomEvent('quantflow-scale-change', { detail: next }));
  }, []);

  return [scale, setScale] as const;
}

interface Props {
  scale: ReaderScale;
  onChange: (next: ReaderScale) => void;
}

export function FontScaleControl({ scale, onChange }: Props) {
  const idx = READER_SCALE_ORDER.indexOf(scale);
  const canDec = idx > 0;
  const canInc = idx < READER_SCALE_ORDER.length - 1;
  const meta = READER_SCALE_META[scale];

  return (
    <div className="scale-switcher" role="group" aria-label="Font size">
      <button
        type="button"
        disabled={!canDec}
        onClick={() => canDec && onChange(READER_SCALE_ORDER[idx - 1])}
        title="Decrease text size"
        aria-label="Decrease text size"
      >
        A−
      </button>
      <button
        type="button"
        className="scale-pct tabular"
        onClick={() => onChange('md')}
        title={`Current size ${meta.pct} (${meta.label}) — click to reset`}
        aria-label={`Reset text size from ${meta.pct} to 100%`}
      >
        {meta.pct}
      </button>
      <button
        type="button"
        disabled={!canInc}
        onClick={() => canInc && onChange(READER_SCALE_ORDER[idx + 1])}
        title="Increase text size"
        aria-label="Increase text size"
      >
        A+
      </button>
    </div>
  );
}
