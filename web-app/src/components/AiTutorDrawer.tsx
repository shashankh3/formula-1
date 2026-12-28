import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X, Send, Trash2, Loader2 } from 'lucide-react';
import type { AiChatMessageDTO, AiQuestionContext } from '../../../shared/types';
import {
  clearAiChatThread,
  fetchAiChatHistory,
  fetchAiStatus,
  sendAiChatMessage,
} from '../api';

interface Props {
  open: boolean;
  onClose: () => void;
  questionContext: AiQuestionContext | null;
  onClearContext: () => void;
}

const GENERAL_STARTERS = [
  'Teach me JSM, Pascal 3:3:1 CI & AB Rule with easy examples',
  'Explain Repo Rate, SDF, MSF, CRR & SLR in simple words',
  'Explain "Only a few A are B" & Thread Method simply',
  'Analyze my weak areas and give me today’s best study plan',
];

const GA_STARTERS = [
  'Explain this GA topic in super simple everyday words',
  'Give me a short memory trick for these exact numbers',
  'What swaps or traps do examiners set on this topic?',
  'Quiz me with 3 easy exam-level MCQs on this',
];

const CONCEPT_STARTERS = [
  'Give me a 10-second analogy & slow vs topper comparison',
  'Compare Ashish, Kaushik & Navneet (Viral Maths) tricks here',
  'Make 3 practice questions (easy → Mains level)',
  'Compress this entire chapter into 4 must-remember lines',
];

const QUESTION_STARTERS = [
  'Explain this step-by-step like I am a complete beginner',
  'Show the fastest Ashish / Kaushik / Navneet shortcut',
  'Why is the tempting wrong option wrong?',
  'Give me a 1-line memory hook so I never miss this again',
];

function renderSimpleBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function AiTutorDrawer({ open, onClose, questionContext, onClearContext }: Props) {
  const threadId = questionContext ? `q:${questionContext.questionKey}` : 'general';
  const [messages, setMessages] = useState<AiChatMessageDTO[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    setLoading(true);
    setErr(null);
    Promise.all([fetchAiStatus().catch(() => null), fetchAiChatHistory(threadId).catch(() => null)])
      .then(([status, hist]) => {
        if (!alive) return;
        if (status) setConfigured(status.configured);
        setMessages(hist?.messages ?? []);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [open, threadId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  if (!open) return null;

  const isConceptThread = Boolean(questionContext?.questionKey.startsWith('concept:'));
  const isGaThread = Boolean(
    questionContext?.questionKey.startsWith('ga:') ||
      questionContext?.topicId.startsWith('ga-')
  );
  const starters = isGaThread
    ? GA_STARTERS
    : isConceptThread
    ? CONCEPT_STARTERS
    : questionContext
    ? QUESTION_STARTERS
    : GENERAL_STARTERS;

  const submit = async (text: string) => {
    const clean = text.trim();
    if (!clean || sending) return;
    setSending(true);
    setErr(null);
    setDraft('');
    try {
      const res = await sendAiChatMessage({
        message: clean,
        threadId,
        questionContext,
      });
      setMessages((prev) => [...prev, res.userMessage, res.reply]);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : 'Unable to reach AI Tutor right now.');
    } finally {
      setSending(false);
    }
  };

  const handleClear = async () => {
    try {
      await clearAiChatThread(threadId);
      setMessages([]);
    } catch {
      // ignore
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="ai-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="QuantFlow AI Sensei"
      >
        <div className="ai-head">
          <div className="ai-head-left">
            <span className="ai-icon-wrap">
              <Sparkles size={17} />
            </span>
            <div>
              <h2>QuantFlow Sensei · Full Syllabus</h2>
              <p>
                {configured === false
                  ? 'Offline mode'
                  : 'Trained on 36 chapters, 235 rules, Ashish & Kaushik tricks, GA & PIB'}
              </p>
            </div>
          </div>
          <div className="ai-head-actions">
            {messages.length > 0 ? (
              <button type="button" className="icon-btn" onClick={handleClear} title="Clear chat">
                <Trash2 size={16} />
              </button>
            ) : null}
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close AI Tutor">
              <X size={18} />
            </button>
          </div>
        </div>

        {questionContext ? (
          <div className="ai-ctx-strip">
            <div>
              <span className="mono-xs">
                {isConceptThread ? 'ATTACHED CHAPTER' : isGaThread ? 'ATTACHED GA ITEM' : 'ATTACHED QUESTION'}
              </span>
              <p>{questionContext.prompt}</p>
            </div>
            <button type="button" className="icon-btn-xs" onClick={onClearContext} aria-label="Detach">
              <X size={14} />
            </button>
          </div>
        ) : null}

        <div className="ai-messages">
          {loading ? (
            <div className="ai-empty">
              <Loader2 size={20} className="spin" />
              <span>Loading Sensei history…</span>
            </div>
          ) : messages.length === 0 ? (
            <div className="ai-empty-start">
              <p>
                Trained across the <strong>entire app &amp; website</strong>: all <strong>36 Quant &amp; Reasoning chapters</strong>, <strong>235 worked rules</strong>, <strong>Ashish Arora, Kaushik Mohanty &amp; Navneet Tiwari (Viral Maths) shortcuts</strong>, <strong>all GA capsules, PIB, MCQs &amp; abbreviations</strong>, plus your live stats &amp; weak areas.
              </p>
              <div className="ai-starters">
                {starters.map((s) => (
                  <button key={s} type="button" className="ai-starter-btn" onClick={() => submit(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <div key={m.id} className={`ai-bubble ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
                <div className="ai-bubble-role">{m.role === 'user' ? 'You' : 'QuantFlow Sensei'}</div>
                <div className="ai-bubble-text">{renderSimpleBold(m.content)}</div>
              </div>
            ))
          )}
          {sending ? (
            <div className="ai-bubble is-bot">
              <Loader2 size={15} className="spin" /> Thinking with your notes…
            </div>
          ) : null}
          {err ? <div className="ai-err">{err}</div> : null}
          <div ref={endRef} />
        </div>

        <form
          className="ai-composer"
          onSubmit={(e) => {
            e.preventDefault();
            submit(draft);
          }}
        >
          <textarea
            rows={2}
            placeholder={
              questionContext
                ? 'Ask a doubt on this chapter or question…'
                : 'Ask about any GA fact, Quant/Reasoning trick, or your study plan…'
            }
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submit(draft);
              }
            }}
            disabled={sending}
          />
          <button type="submit" className="btn-send" disabled={!draft.trim() || sending} aria-label="Send">
            <Send size={16} />
          </button>
        </form>
      </aside>
    </div>
  );
}
