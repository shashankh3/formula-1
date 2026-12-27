import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Layers, Search, Target, BarChart3, Home, ArrowRight, Newspaper, PenLine } from 'lucide-react';
import { QUANT_CONCEPTS } from '../../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../../shared/conceptsReasoning';
import { ALL_EXAM_LEVELS } from '../../../shared/questionEngine';

export type WebRoute = 'overview' | 'ga' | 'english' | 'test' | 'decks' | 'library' | 'analytics';

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: WebRoute) => void;
  onOpenChapter: (id: string) => void;
  onOpenDeck: (id: string) => void;
}

const ALL_CHAPTERS = [...QUANT_CONCEPTS, ...REASONING_CONCEPTS];

export function CommandPalette({ open, onClose, onNavigate, onOpenChapter, onOpenDeck }: Props) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = [
      { kind: 'page' as const, id: 'overview', label: 'Overview Command Center', sub: 'Workspace', icon: Home },
      { kind: 'page' as const, id: 'ga', label: 'General Awareness (RBI Grade A)', sub: '50Q Mocks · MPC · Schemes', icon: Newspaper },
      { kind: 'page' as const, id: 'english', label: 'English & Paper II (Descriptive)', sub: '5 Essays · 4 Précis · 12 Prompts · 35 MCQs', icon: PenLine },
      { kind: 'page' as const, id: 'test', label: 'Daily Test & CBT Drills', sub: 'Practice', icon: Target },
      { kind: 'page' as const, id: 'decks', label: 'Decks & Match Madness', sub: 'Flashcards', icon: Layers },
      { kind: 'page' as const, id: 'library', label: 'Concepts Library (36 Chapters)', sub: 'Reading Studio', icon: BookOpen },
      { kind: 'page' as const, id: 'analytics', label: 'Analytics, Error Vault & Sync', sub: 'Diagnostics', icon: BarChart3 },
    ].filter((p) => !q || p.label.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q));

    const chapters = ALL_CHAPTERS.filter(
      (c) => !q || c.title.toLowerCase().includes(q) || c.unit.toLowerCase().includes(q)
    )
      .slice(0, q ? 8 : 5)
      .map((c) => ({
        kind: 'chapter' as const,
        id: c.id,
        label: c.title,
        sub: `${c.subject === 'quant' ? 'Quant' : 'Reasoning'} · ${c.unit}`,
      }));

    const decks = ALL_EXAM_LEVELS.filter(
      (d) => !q || d.title.toLowerCase().includes(q) || d.shortLabel.toLowerCase().includes(q)
    )
      .slice(0, q ? 6 : 4)
      .map((d) => ({
        kind: 'deck' as const,
        id: d.id,
        label: d.title,
        sub: `Deck · ${d.cards.length} cards`,
      }));

    return { pages, chapters, decks };
  }, [query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="cmd-palette" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Quick Jump">
        <div className="cmd-input-row">
          <Search size={18} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Jump to chapter, deck, or workspace…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
            }}
          />
          <kbd>ESC</kbd>
        </div>

        <div className="cmd-results">
          {results.pages.length > 0 ? (
            <div className="cmd-group">
              <div className="cmd-group-lbl">Workspaces</div>
              {results.pages.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className="cmd-item"
                    onClick={() => {
                      onNavigate(p.id as WebRoute);
                      onClose();
                    }}
                  >
                    <Icon size={16} />
                    <span className="cmd-item-title">{p.label}</span>
                    <span className="cmd-item-sub">{p.sub}</span>
                    <ArrowRight size={14} className="cmd-arrow" />
                  </button>
                );
              })}
            </div>
          ) : null}

          {results.chapters.length > 0 ? (
            <div className="cmd-group">
              <div className="cmd-group-lbl">Chapters</div>
              {results.chapters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    onOpenChapter(c.id);
                    onClose();
                  }}
                >
                  <BookOpen size={15} />
                  <span className="cmd-item-title">{c.label}</span>
                  <span className="cmd-item-sub">{c.sub}</span>
                </button>
              ))}
            </div>
          ) : null}

          {results.decks.length > 0 ? (
            <div className="cmd-group">
              <div className="cmd-group-lbl">Flashcard Decks</div>
              {results.decks.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    onOpenDeck(d.id);
                    onClose();
                  }}
                >
                  <Layers size={15} />
                  <span className="cmd-item-title">{d.label}</span>
                  <span className="cmd-item-sub">{d.sub}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
