import { ArrowUpRight, Send, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CINEMATIC_VIDEOS,
  CONTACT_DETAILS,
  REELS_SHOWCASE_VIDEOS,
  type BriefFormat,
} from '../data/studioData';
import {
  INITIAL_GREETING,
  QUICK_QUESTIONS,
  answerStudioQuestion,
  type GuideAction,
  type StudioAnswer,
} from '../utils/studioAnswer';

interface ChatMessage {
  id: string;
  sender: 'user' | 'yava';
  text: string;
  actions?: GuideAction[];
}

interface StudioGuideWidgetProps {
  onOpenBrief: (format: BriefFormat) => void;
  hidden?: boolean;
}

export function StudioGuideWidget({ onOpenBrief, hidden = false }: StudioGuideWidgetProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'ask' | 'about'>('ask');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: INITIAL_GREETING.id,
      sender: 'yava',
      text: INITIAL_GREETING.text,
      actions: INITIAL_GREETING.actions,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, open, tab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (hidden) return null;

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const reply: StudioAnswer = answerStudioQuestion(trimmed);
    const stamp = Date.now().toString(36);
    setTab('ask');
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: trimmed },
      { id: `a-${stamp}`, sender: 'yava', text: reply.text, actions: reply.actions },
    ]);
    setInput('');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  const handleAction = (action: GuideAction) => {
    if (action.type === 'brief') {
      setOpen(false);
      onOpenBrief(action.format);
    } else if (action.type === 'scroll') {
      setOpen(false);
      document.getElementById(action.targetId)?.scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'tab') {
      setTab(action.tab);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[55] max-[640px]:bottom-4 max-[640px]:right-4">
      {/* Compact Floating About & Studio Q&A Chat Box with Glowing Crimson Edge */}
      {open && (
        <div
          id="yava-guide-panel"
          data-testid="studio-guide-panel"
          role="dialog"
          aria-modal="false"
          aria-label="About YAVA and studio questions"
          className="fixed bottom-[72px] right-5 max-[640px]:bottom-[68px] max-[640px]:right-4 w-[min(324px,calc(100vw-2rem))] max-h-[min(450px,calc(100vh-104px))] flex flex-col overflow-hidden rounded-[10px] bg-[#0e0e0e] border border-[#ff2c21]/70 shadow-[0_0_0_1px_rgba(255,44,33,0.28),0_0_26px_rgba(255,44,33,0.32),0_22px_58px_rgba(0,0,0,0.94)] animate-[yavaFlipOpen_0.3s_cubic-bezier(0.22,1,0.36,1)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 bg-[#141414] border-b border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <span className="slashes shrink-0 scale-90" aria-hidden="true" />
              <div className="min-w-0">
                <div className="font-display uppercase font-bold text-[0.98rem] leading-none tracking-[-0.02em] text-[#f7f7f4]">
                  YAVA Studio
                </div>
                <div className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#9e9e9e] truncate">
                  Chat to know us
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close YAVA studio guide"
              className="inline-flex items-center justify-center w-7 h-7 rounded-[5px] text-[#bdbdbd] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Segmented Tabs */}
          <div
            role="tablist"
            aria-label="YAVA guide views"
            className="grid grid-cols-2 border-b border-white/10 bg-[#111111]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'ask'}
              onClick={() => {
                setTab('ask');
                window.setTimeout(() => inputRef.current?.focus(), 0);
              }}
              className={`py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-colors border-b-2 ${
                tab === 'ask'
                  ? 'border-[#ff2c21] text-white bg-white/[0.03]'
                  : 'border-transparent text-[#9e9e9e] hover:text-white'
              }`}
            >
              Ask
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'about'}
              onClick={() => setTab('about')}
              className={`py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-colors border-b-2 ${
                tab === 'about'
                  ? 'border-[#ff2c21] text-white bg-white/[0.03]'
                  : 'border-transparent text-[#9e9e9e] hover:text-white'
              }`}
            >
              About Us
            </button>
          </div>

          {tab === 'about' ? (
            <div className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-2.5 text-[0.83rem] leading-[1.45] text-[#d4d4d4]">
              <div className="shrink-0">
                <h3 className="font-display uppercase font-bold text-[1.2rem] leading-[1.05] tracking-[-0.02em] text-[#f7f7f4]">
                  You shoot. <span className="text-[#ff2c21]">We edit.</span>
                </h3>
                <p className="mt-1 text-[#bdbdbd]">
                  <strong className="text-white">YAVA</strong> is led by{' '}
                  <strong className="text-white">{CONTACT_DETAILS.owner}</strong> ({CONTACT_DETAILS.role}). We cut Reels &amp; Shorts, 16:9 films, YouTube videos, and brand ads worldwide.
                </p>
              </div>

              <dl className="shrink-0 grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-[6px] overflow-hidden">
                <div className="bg-[#141414] px-2.5 py-2">
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#9e9e9e]">
                    Trial Reel
                  </dt>
                  <dd className="mt-0.5 font-bold text-[0.84rem] text-white">$20 · 30s</dd>
                </div>
                <div className="bg-[#141414] px-2.5 py-2">
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#9e9e9e]">
                    First Cut
                  </dt>
                  <dd className="mt-0.5 font-bold text-[0.84rem] text-white">24–72 hrs</dd>
                </div>
                <div className="bg-[#141414] px-2.5 py-2">
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#9e9e9e]">
                    Reels Deck
                  </dt>
                  <dd className="mt-0.5 font-bold text-[0.84rem] text-white">
                    {REELS_SHOWCASE_VIDEOS.length} edits
                  </dd>
                </div>
                <div className="bg-[#141414] px-2.5 py-2">
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#9e9e9e]">
                    Cinematic
                  </dt>
                  <dd className="mt-0.5 font-bold text-[0.84rem] text-white">
                    {CINEMATIC_VIDEOS.length} films
                  </dd>
                </div>
              </dl>

              <div className="shrink-0 border-t border-white/10 pt-2.5 flex flex-col gap-0.5">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#9e9e9e]">
                  Direct Email &amp; WhatsApp
                </span>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="font-bold text-[0.86rem] text-white hover:text-[#ff2c21] transition-colors w-fit"
                >
                  {CONTACT_DETAILS.email}
                </a>
                <a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[0.84rem] text-[#f7f7f4] hover:text-[#ff2c21] transition-colors w-fit tabular-nums"
                >
                  WhatsApp: {CONTACT_DETAILS.whatsapp}
                </a>
                <span className="text-[0.76rem] text-[#9e9e9e]">{CONTACT_DETAILS.location}</span>
              </div>

              <div className="mt-auto pt-1.5 flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenBrief('Trial reel · $20');
                  }}
                  className="flex-1 inline-flex items-center justify-center bg-[#dd2018] text-white font-bold text-[0.8rem] min-h-[36px] px-3 rounded-[5px] hover:bg-[#ff352a] transition-colors"
                >
                  Try a reel · $20
                </button>
                <button
                  type="button"
                  onClick={() => setTab('ask')}
                  className="inline-flex items-center justify-center border border-white/25 text-white font-bold text-[0.8rem] min-h-[36px] px-3 rounded-[5px] hover:border-white/60 transition-colors"
                >
                  Ask Q&amp;A
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Conversation thread */}
              <div
                data-testid="studio-guide-messages"
                className="flex-1 overflow-y-auto p-3 flex flex-col gap-2.5"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col gap-1 ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[92%] text-[0.82rem] leading-[1.44] px-3 py-2 ${
                        msg.sender === 'user'
                          ? 'bg-[#dd2018] text-white rounded-[6px_6px_2px_6px] font-medium'
                          : 'bg-[#171717] text-[#e8e8e4] border-l-2 border-[#ff2c21] rounded-[2px_6px_6px_6px]'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {msg.actions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleAction(act)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-white/[0.06] border border-white/15 text-[0.71rem] font-medium text-[#f7f7f4] hover:border-[#ff2c21] hover:text-[#ff6b63] transition-colors"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Quick suggested prompts */}
                <div className="pt-2 border-t border-white/10">
                  <div className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8f8f8f] mb-1.5">
                    Quick questions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_QUESTIONS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => submitQuestion(prompt)}
                        className="text-left px-2 py-1 rounded-[4px] bg-[#161616] border border-white/15 text-[0.72rem] text-[#d4d4d4] hover:border-[#ff2c21] hover:text-white transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                <div ref={endRef} />
              </div>

              {/* Ask input form */}
              <form
                onSubmit={handleFormSubmit}
                className="flex items-center gap-1.5 px-2.5 py-2 bg-[#141414] border-t border-white/10"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask price, time, edits…"
                  aria-label="Ask a question about YAVA"
                  data-testid="studio-guide-input"
                  className="flex-1 min-w-0 bg-[#1c1c1c] border border-[#363636] rounded-[5px] px-2.5 py-1.5 text-[0.82rem] text-white placeholder:text-[#8f8f8f] focus:outline-none focus:border-[#ff2c21]/80"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  data-testid="studio-guide-send"
                  className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded-[5px] bg-[#dd2018] text-white hover:bg-[#ff352a] active:scale-95 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          )}
        </div>
      )}

      {/* Small Glowing Trigger Button with Hover Tooltip: "Chat to know us" */}
      <div className="group relative flex items-center justify-end">
        {!open && (
          <span
            role="tooltip"
            data-testid="studio-guide-tooltip"
            className="pointer-events-none absolute right-[56px] whitespace-nowrap rounded-[5px] bg-[#101010]/95 border border-[#ff2c21]/60 px-2.5 py-1 font-mono text-[0.7rem] tracking-[0.04em] text-[#f7f7f4] shadow-[0_0_16px_rgba(255,44,33,0.28),0_8px_22px_rgba(0,0,0,0.85)] opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
          >
            Chat to know us
          </span>
        )}

        {/* Glowing halo + orbiting glint ring + glittering sparkles next to closed circle */}
        {!open && (
          <div
            aria-hidden="true"
            data-testid="studio-guide-glitter"
            className="pointer-events-none absolute -inset-3 flex items-center justify-center"
          >
            {/* Soft breathing crimson outer glow */}
            <span className="guide-halo-pulse absolute inset-1.5 rounded-full bg-[radial-gradient(circle,rgba(255,44,33,0.42)_0%,rgba(255,44,33,0.12)_52%,transparent_74%)]" />

            {/* Subtle rotating luminous glint around the circle edge */}
            <span
              className="guide-orbit-ring absolute inset-2.5 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg 235deg, rgba(255,107,99,0.85) 285deg, rgba(255,255,255,0.95) 315deg, rgba(255,44,33,0.9) 340deg, transparent 360deg)',
                WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))',
                mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))',
              }}
            />

            {/* Glittering 4-point star — upper left next to circle */}
            <svg
              viewBox="0 0 24 24"
              className="guide-glitter absolute -top-1 left-0.5 w-3.5 h-3.5 text-[#fff4f2] drop-shadow-[0_0_6px_rgba(255,44,33,0.95)]"
            >
              <path
                fill="currentColor"
                d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5z"
              />
            </svg>

            {/* Glittering 4-point star — upper right */}
            <svg
              viewBox="0 0 24 24"
              className="guide-glitter absolute top-1 -right-0.5 w-2.5 h-2.5 text-[#ff6b63] drop-shadow-[0_0_6px_rgba(255,44,33,0.95)] [animation-delay:0.75s]"
            >
              <path
                fill="currentColor"
                d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5z"
              />
            </svg>

            {/* Tiny glowing glint — left side beside circle */}
            <span className="guide-glitter absolute left-0 bottom-2.5 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_7px_2px_rgba(255,44,33,0.95)] [animation-delay:1.3s]" />

            {/* Tiny glowing glint — bottom right */}
            <span className="guide-glitter absolute bottom-1 right-1.5 w-1 h-1 rounded-full bg-[#ffaba6] shadow-[0_0_6px_2px_rgba(255,44,33,0.9)] [animation-delay:0.4s]" />
          </div>
        )}

        <button
          type="button"
          data-testid="studio-guide-trigger"
          aria-expanded={open}
          aria-controls="yava-guide-panel"
          aria-label={open ? 'Close chat' : 'Chat to know us'}
          title={open ? 'Close chat' : 'Chat to know us'}
          onClick={() => setOpen((prev) => !prev)}
          className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0f0f0f]/95 border border-[#ff2c21]/80 text-[#f7f7f4] backdrop-blur-md shadow-[0_0_0_1px_rgba(255,44,33,0.32),0_0_20px_rgba(255,44,33,0.45),0_12px_30px_rgba(0,0,0,0.9)] transition-all duration-200 hover:border-[#ff2c21] hover:shadow-[0_0_0_1px_rgba(255,44,33,0.55),0_0_28px_rgba(255,44,33,0.68),0_14px_34px_rgba(0,0,0,0.94)] hover:scale-105 active:scale-95"
        >
          {open ? (
            <X className="w-4 h-4 text-white" />
          ) : (
            <span className="slashes scale-90" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
