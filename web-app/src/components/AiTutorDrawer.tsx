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

const STARTERS = [
  'Explain Repo Rate, SDF, MSF, CRR & SLR in simple words',
  'Tell me about RBI Money Mule SOP & DMT 2026 cash limits',
  'Give me an easy shortcut for reverse percentages',
  'Explain "Only a few A are B" with a simple example',
];

function renderSimpleBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <strong key={idx}>{part.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function AiTutorDrawer({ open, onClose, questionContext, onClearContext }: Props) {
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
    Promise.all([fetchAiStatus().catch(() => null), fetchAiChatHistory('general').catch(() => null)])
      .then(([status, hist]) => {
        if (!alive) return;
        if (status) {
          setConfigured(status.configured);
        }
        if (hist?.messages) setMessages(hist.messages);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  if (!open) return null;

  const submit = async (text: string) => {
    const clean = text.trim();
    if (!clean || sending) return;
    setSending(true);
    setErr(null);
    setDraft('');
    try {
      const res = await sendAiChatMessage({
        message: clean,
        threadId: 'general',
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
      await clearAiChatThread('general');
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
        aria-label="QuantFlow AI Tutor"
      >
        <div className="ai-head">
          <div className="ai-head-left">
            <span className="ai-icon-wrap">
              <Sparkles size={17} />
            </span>
            <div>
              <h2>AI Mentor · GA, Quant &amp; Reasoning</h2>
              <p>{configured === false ? 'Offline mode' : 'Simple explanations for every topic'}</p>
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
              <span className="mono-xs">ATTACHED QUESTION</span>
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
              <span>Loading tutor history…</span>
            </div>
          ) : messages.length === 0 ? (
            <div className="ai-empty-start">
              <p>Ask anything about <strong>General Awareness</strong> (RBI circulars, reports, surveys, schemes, static GK), <strong>Quant</strong>, or <strong>Reasoning</strong> — answered in simple, easy English.</p>
              <div className="ai-starters">
                {STARTERS.map((s) => (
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
              <Loader2 size={15} className="spin" /> Thinking…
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
          <input
            type="text"
            placeholder={questionContext ? 'Ask about this question…' : 'Ask anything about GA, Quant, or Reasoning…'}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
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
