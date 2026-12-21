import React, { useEffect, useMemo, useState } from 'react';
import { Star, Zap, Layers, RotateCcw, Trophy } from 'lucide-react';
import { ALL_EXAM_LEVELS } from '../../../shared/questionEngine';
import { STUDIFIED_PLAYBOOK_CARDS } from '../../../shared/studifiedPlaybook';
import { MathText } from '../components/MathText';

interface Props {
  initialDeckId?: string | null;
  pinnedCardIds: string[];
  matchBests: Record<string, number>;
  onTogglePin: (cardId: string) => void;
  onRecordMatchBest: (deckId: string, pairs: number) => void;
}

type DeckEntry = {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  subFilters?: string[];
  cards: {
    id: string;
    front: string;
    primary: string;
    secondary?: string;
    detail?: string;
    trap?: string;
    category?: string;
  }[];
  blitzPairs: { left: string; right: string }[];
};

const ALL_DECKS: DeckEntry[] = [
  ...ALL_EXAM_LEVELS,
  {
    id: 'studified-playbook',
    shortLabel: 'Playbook',
    title: 'Studified Speed Playbook',
    description: 'High-ROI calculation shortcuts: Base Splitting, Digital Sum, AB Rule, Cross-Multiply & LCM.',
    subFilters: ['All', 'Speed Maths', 'Arithmetic', 'Series & Quad', 'DI & Checklist'],
    cards: STUDIFIED_PLAYBOOK_CARDS,
    blitzPairs: [
      { left: 'A rises +1/4', right: 'B drops −1/5' },
      { left: 'Digital Sum', right: 'Exact only (mod 9)' },
      { left: 'Time & Work', right: 'LCM of days' },
      { left: 'Cross-Multiply', right: 'Replaces x & y eqs' },
      { left: '37% of 400', right: '40% − 3% = 148' },
      { left: 'Pipe leak', right: 'Negative efficiency' },
    ],
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function DecksView({
  initialDeckId,
  pinnedCardIds,
  matchBests,
  onTogglePin,
  onRecordMatchBest,
}: Props) {
  const [deckId, setDeckId] = useState(initialDeckId && ALL_DECKS.some((d) => d.id === initialDeckId) ? initialDeckId : ALL_DECKS[0].id);
  const [mode, setMode] = useState<'cards' | 'match'>('cards');
  const [subFilter, setSubFilter] = useState('All');
  const [flipped, setFlipped] = useState<Set<string>>(() => new Set());
  const [onlyStarred, setOnlyStarred] = useState(false);

  // Match Madness state
  const [leftPool, setLeftPool] = useState<{ id: number; text: string }[]>([]);
  const [rightPool, setRightPool] = useState<{ id: number; text: string }[]>([]);
  const [pickLeft, setPickLeft] = useState<number | null>(null);
  const [pickRight, setPickRight] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(() => new Set());
  const [wrongFlash, setWrongFlash] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [matchRunning, setMatchRunning] = useState(false);

  useEffect(() => {
    if (initialDeckId && ALL_DECKS.some((d) => d.id === initialDeckId)) {
      setDeckId(initialDeckId);
      setSubFilter('All');
      setMode('cards');
    }
  }, [initialDeckId]);

  const activeDeck = useMemo(
    () => ALL_DECKS.find((d) => d.id === deckId) ?? ALL_DECKS[0],
    [deckId]
  );

  const pinnedSet = useMemo(() => new Set(pinnedCardIds), [pinnedCardIds]);

  const visibleCards = useMemo(() => {
    let list = activeDeck.cards;
    if (subFilter !== 'All') list = list.filter((c) => c.category === subFilter);
    if (onlyStarred) list = list.filter((c) => pinnedSet.has(c.id));
    return list;
  }, [activeDeck, subFilter, onlyStarred, pinnedSet]);

  const startRound = () => {
    const pairs = shuffle(activeDeck.blitzPairs).slice(0, 6);
    setLeftPool(shuffle(pairs.map((p, i) => ({ id: i, text: p.left }))));
    setRightPool(shuffle(pairs.map((p, i) => ({ id: i, text: p.right }))));
    setMatched(new Set());
    setPickLeft(null);
    setPickRight(null);
    setWrongFlash(false);
    setScore(0);
    setTimeLeft(45);
    setMatchRunning(true);
  };

  useEffect(() => {
    if (mode !== 'match' || !matchRunning) return;
    if (timeLeft <= 0) {
      setMatchRunning(false);
      onRecordMatchBest(activeDeck.id, score);
      return;
    }
    const id = window.setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearInterval(id);
  }, [mode, matchRunning, timeLeft, score, activeDeck.id, onRecordMatchBest]);

  useEffect(() => {
    if (pickLeft === null || pickRight === null) return;
    if (pickLeft === pickRight) {
      const next = new Set(matched);
      next.add(pickLeft);
      setMatched(next);
      setScore((s) => s + 1);
      setPickLeft(null);
      setPickRight(null);
      if (next.size === leftPool.length && leftPool.length > 0) {
        const nextScore = score + 1;
        window.setTimeout(() => {
          const pairs = shuffle(activeDeck.blitzPairs).slice(0, 6);
          setLeftPool(shuffle(pairs.map((p, i) => ({ id: i, text: p.left }))));
          setRightPool(shuffle(pairs.map((p, i) => ({ id: i, text: p.right }))));
          setMatched(new Set());
          onRecordMatchBest(activeDeck.id, nextScore);
        }, 280);
      }
    } else {
      setWrongFlash(true);
      window.setTimeout(() => {
        setPickLeft(null);
        setPickRight(null);
        setWrongFlash(false);
      }, 360);
    }
  }, [pickLeft, pickRight]);

  const toggleFlip = (id: string) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="split-workspace">
      <aside className="rail-pane">
        <div className="rail-head">
          <h3>Decks ({ALL_DECKS.length})</h3>
        </div>
        <div className="rail-list">
          {ALL_DECKS.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`rail-item ${d.id === deckId ? 'is-active' : ''}`}
              onClick={() => {
                setDeckId(d.id);
                setSubFilter('All');
                setMatchRunning(false);
              }}
            >
              <span className="rail-item-title">{d.shortLabel}</span>
              <span className="rail-item-meta tabular">{d.cards.length}</span>
            </button>
          ))}
        </div>
      </aside>

      <div className="stage-pane">
        <div className="stage-head">
          <div>
            <h1>{activeDeck.title.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim()}</h1>
            <p>{activeDeck.description}</p>
          </div>
          <div className="mode-seg">
            <button
              type="button"
              className={mode === 'cards' ? 'is-active' : ''}
              onClick={() => setMode('cards')}
            >
              <Layers size={15} /> Flashcards
            </button>
            <button
              type="button"
              className={mode === 'match' ? 'is-active' : ''}
              onClick={() => {
                setMode('match');
                startRound();
              }}
            >
              <Zap size={15} /> Match Madness
            </button>
          </div>
        </div>

        {mode === 'cards' ? (
          <>
            <div className="filter-bar">
              {activeDeck.subFilters?.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`pill-filter ${subFilter === f ? 'is-active' : ''}`}
                  onClick={() => setSubFilter(f)}
                >
                  {f}
                </button>
              ))}
              <button
                type="button"
                className={`pill-filter ${onlyStarred ? 'is-star' : ''}`}
                onClick={() => setOnlyStarred((s) => !s)}
              >
                <Star size={13} fill={onlyStarred ? 'currentColor' : 'none'} /> Starred only
              </button>
              <button type="button" className="pill-filter" onClick={() => setFlipped(new Set())}>
                Reset flips
              </button>
            </div>

            {visibleCards.length === 0 ? (
              <div className="state-box">
                <p>No cards match this filter.</p>
              </div>
            ) : (
              <div className="deck-grid">
                {visibleCards.map((c) => {
                  const isFlip = flipped.has(c.id);
                  const isPin = pinnedSet.has(c.id);
                  return (
                    <div
                      key={c.id}
                      className={`study-card ${isFlip ? 'is-flipped' : ''}`}
                      onClick={() => toggleFlip(c.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleFlip(c.id);
                        }
                      }}
                    >
                      <div className="study-card-top">
                        <span className="study-cat">{c.category ?? activeDeck.shortLabel}</span>
                        <button
                          type="button"
                          className={`pin-btn ${isPin ? 'is-pinned' : ''}`}
                          aria-label={isPin ? 'Unstar card' : 'Star card'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onTogglePin(c.id);
                          }}
                        >
                          <Star size={15} fill={isPin ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      {isFlip ? (
                        <div className="study-back">
                          <div className="study-primary tabular">
                            <MathText text={c.primary} />
                          </div>
                          {c.secondary ? (
                            <p className="study-sec">
                              <MathText text={c.secondary} />
                            </p>
                          ) : null}
                          {c.detail ? (
                            <p className="study-detail">
                              <MathText text={c.detail} />
                            </p>
                          ) : null}
                          {c.trap ? <div className="study-trap">{c.trap}</div> : null}
                        </div>
                      ) : (
                        <div className="study-front">
                          <div className="study-q">
                            <MathText text={c.front} />
                          </div>
                          <span className="study-hint">Click to reveal →</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="match-arena surface-card">
            <div className="match-bar tabular">
              <div className="match-stat">
                <strong>{timeLeft}s</strong>
                <span>Clock</span>
              </div>
              <div className="match-stat">
                <strong>{score}</strong>
                <span>Matched</span>
              </div>
              <div className="match-stat">
                <strong>
                  <Trophy size={14} /> {matchBests[activeDeck.id] ?? 0}
                </strong>
                <span>Best</span>
              </div>
              <button type="button" className="btn-primary-dark" onClick={startRound}>
                <RotateCcw size={14} /> {matchRunning ? 'Restart' : 'Play Again'}
              </button>
            </div>

            {!matchRunning && timeLeft === 0 ? (
              <div className="match-done">
                <h2>Time! {score} pairs matched.</h2>
                <p>Hit Play Again to beat your personal best on {activeDeck.shortLabel}.</p>
              </div>
            ) : (
              <div className={`match-cols ${wrongFlash ? 'is-shake' : ''}`}>
                <div className="match-col">
                  {leftPool.map((item) => (
                    <button
                      key={`l-${item.id}`}
                      type="button"
                      disabled={matched.has(item.id) || !matchRunning}
                      className={`match-tile ${pickLeft === item.id ? 'is-picked' : ''} ${
                        matched.has(item.id) ? 'is-matched' : ''
                      }`}
                      onClick={() => setPickLeft(item.id)}
                    >
                      <MathText text={item.text} />
                    </button>
                  ))}
                </div>
                <div className="match-col">
                  {rightPool.map((item) => (
                    <button
                      key={`r-${item.id}`}
                      type="button"
                      disabled={matched.has(item.id) || !matchRunning}
                      className={`match-tile ${pickRight === item.id ? 'is-picked' : ''} ${
                        matched.has(item.id) ? 'is-matched' : ''
                      }`}
                      onClick={() => setPickRight(item.id)}
                    >
                      <MathText text={item.text} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
