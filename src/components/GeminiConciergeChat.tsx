import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  modelUsed?: string;
}

interface GeminiConciergeChatProps {
  open: boolean;
  onClose: () => void;
  onBookFromChat: (serviceName?: string) => void;
}

const STARTER_PROMPTS = [
  'Suggest a bridal beauty & skincare prep timeline',
  'Compare packages for a sangeet evening',
  'Which service gives a luminous glass-skin glow?',
  'How do bridal consultations and WhatsApp enquiries work?',
];

export function GeminiConciergeChat({
  open,
  onClose,
  onBookFromChat,
}: GeminiConciergeChatProps) {
  const { config } = useBrandConfig();
  const [mode, setMode] = useState<'standard' | 'fast'>('standard');
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      role: 'model',
      text: `Welcome to ${config.brandName}. I am your private beauty concierge—ask me about bridal artistry, occasion makeup, skincare rituals, illustrative packages, or preparing for your studio visit.`,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending, open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextThread = [...messages, userMsg];
    setMessages(nextThread);
    setInput('');
    setErrorMsg(null);
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          messages: nextThread
            .filter((m) => m.id !== 'welcome-1')
            .map((m) => ({ role: m.role, text: m.text })),
          studioContext: {
            brandName: config.brandName,
            tagline: config.tagline,
            address: config.contact.address,
            openingHours: config.contact.openingHours,
            services: config.services.map((s) => ({
              name: s.name,
              priceDisplay: s.priceDisplay,
              duration: s.duration,
            })),
            packages: config.packages.map((p) => ({
              name: p.name,
              priceDisplay: p.priceDisplay,
              description: p.description,
            })),
          },
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        model?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            'The studio concierge could not respond right now. Please check your Gemini API key in Settings > Secrets.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
          modelUsed: data.model,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the beauty concierge. Please try again.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleResetChat = () => {
    setErrorMsg(null);
    setMessages([
      {
        id: 'welcome-1',
        role: 'model',
        text: `Welcome to ${config.brandName}. I am your private beauty concierge—ask me about bridal artistry, occasion makeup, skincare rituals, illustrative packages, or preparing for your studio visit.`,
      },
    ]);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${config.shortMark} Beauty Concierge Chat`}
          className="fixed inset-0 z-[75] flex items-end justify-end p-0 sm:p-5"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B1513]/45 backdrop-blur-xs"
          />

          {/* Concierge Drawer Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-[88vh] max-h-[720px] w-full flex-col overflow-hidden border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)] text-[var(--studio-espresso)] shadow-[0_28px_70px_rgba(36,28,25,0.28)] sm:max-w-[440px]"
          >
            {/* Header */}
            <div className="border-b border-[var(--studio-champagne)]/45 bg-[var(--studio-espresso)] px-5 py-4 text-[var(--studio-ivory)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[var(--studio-champagne)]">
                    {config.shortMark} Private Concierge
                  </p>
                  <h2 className="font-editorial mt-0.5 text-2xl font-light text-[var(--studio-ivory)]">
                    Beauty &amp; Bridal Stylist
                  </h2>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleResetChat}
                    aria-label="Reset conversation"
                    title="New conversation"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--studio-champagne)]/30 text-[var(--studio-champagne)] transition-colors hover:border-[var(--studio-champagne)] hover:text-[var(--studio-ivory)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close beauty concierge"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--studio-champagne)]/30 text-[var(--studio-champagne)] transition-colors hover:border-[var(--studio-champagne)] hover:text-[var(--studio-ivory)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Response Mode Selector: gemini-4-hydrogen (Standard) vs gemini-3.1-flash-lite (Fast) */}
              <div className="mt-3.5 flex items-center gap-2 border-t border-[var(--studio-champagne)]/20 pt-3">
                <button
                  type="button"
                  onClick={() => setMode('standard')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors ${
                    mode === 'standard'
                      ? 'bg-[var(--studio-champagne)] text-[var(--studio-espresso)]'
                      : 'border border-[var(--studio-champagne)]/30 text-[var(--studio-nude)]/80 hover:border-[var(--studio-champagne)]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Detailed Stylist</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('fast')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors ${
                    mode === 'fast'
                      ? 'bg-[var(--studio-champagne)] text-[var(--studio-espresso)]'
                      : 'border border-[var(--studio-champagne)]/30 text-[var(--studio-nude)]/80 hover:border-[var(--studio-champagne)]'
                  }`}
                >
                  <Zap className="h-3 w-3" />
                  <span>Fast Replies</span>
                </button>
              </div>
            </div>

            {/* Scrollable Multi-Turn Message Thread */}
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <span className="mb-1 text-[10px] tracking-[0.18em] uppercase text-[var(--studio-espresso)]/50">
                      {isUser ? 'You' : `${config.shortMark} Concierge`}
                    </span>
                    <div
                      className={`max-w-[88%] whitespace-pre-wrap px-4 py-3 text-sm leading-[1.68] ${
                        isUser
                          ? 'bg-[var(--studio-espresso)] text-[var(--studio-ivory)]'
                          : 'border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] text-[var(--studio-espresso)]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {sending && (
                <div className="flex flex-col items-start">
                  <span className="mb-1 text-[10px] tracking-[0.18em] uppercase text-[var(--studio-espresso)]/50">
                    {config.shortMark} Concierge
                  </span>
                  <div className="inline-flex items-center gap-2.5 border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] px-4 py-3 text-xs tracking-[0.1em] text-[var(--studio-espresso)]/70">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--studio-gold)]" />
                    <span>Curating your recommendation...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="border border-[#9A3412]/30 bg-[#FEF2F2] px-4 py-3 text-xs leading-relaxed text-[#9A3412]"
                >
                  {errorMsg}
                </div>
              )}

              {/* Quick Starter Prompts on first turn */}
              {messages.length === 1 && !sending && (
                <div className="pt-2">
                  <p className="mb-2.5 text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                    Suggested Questions
                  </p>
                  <div className="space-y-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="group flex w-full items-center justify-between gap-2 border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)]/80 px-3.5 py-2.5 text-left text-xs text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-espresso)] hover:bg-[var(--studio-white)]"
                      >
                        <span>{prompt}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-[var(--studio-gold)] transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Footer Action Strip & Message Input */}
            <div className="border-t border-[var(--studio-champagne)]/50 bg-[var(--studio-white)] p-4">
              <div className="mb-3 flex items-center justify-between text-[11px] text-[var(--studio-espresso)]/60">
                <span>Ready to schedule a visit?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookFromChat();
                  }}
                  className="inline-flex items-center gap-1.5 font-medium tracking-[0.14em] uppercase text-[var(--studio-espresso)] hover:text-[var(--studio-gold)]"
                >
                  <Calendar className="h-3 w-3 text-[var(--studio-gold)]" />
                  <span>Go to Booking Form</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex items-stretch gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={sending}
                  placeholder="Ask about bridal looks, facials, packages..."
                  aria-label="Message the beauty concierge"
                  className="flex-1 border border-[var(--studio-champagne)]/75 bg-[var(--studio-ivory)]/50 px-3.5 py-2.5 text-sm text-[var(--studio-espresso)] placeholder:text-[var(--studio-espresso)]/42 focus:border-[var(--studio-espresso)] focus:bg-[var(--studio-white)] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center bg-[var(--studio-espresso)] px-4 text-[var(--studio-ivory)] transition-colors hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
