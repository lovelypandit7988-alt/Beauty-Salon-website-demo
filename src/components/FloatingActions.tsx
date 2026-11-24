import { Calendar, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { useBrandConfig } from '../context/BrandConfigContext';

interface FloatingActionsProps {
  onBookClick: () => void;
  onOpenStudioEditor: () => void;
}

export function FloatingActions({
  onBookClick,
  onOpenStudioEditor,
}: FloatingActionsProps) {
  const { config } = useBrandConfig();
  const digits = config.contact.whatsappNumber.replace(/\D/g, '') || '919800000000';
  const quickWhatsappHref = `https://wa.me/${digits}?text=${encodeURIComponent(
    `Hello ${config.brandName}, I would like to enquire about beauty services and appointment availability.`
  )}`;

  return (
    <>
      {/* Desktop subtle bottom-right floating WhatsApp + Studio Editor access */}
      <div className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 md:flex">
        <button
          type="button"
          data-cursor="button"
          onClick={onOpenStudioEditor}
          aria-label="Open Studio Editor and Salon Presets"
          className="inline-flex h-11 items-center gap-2 border border-[var(--studio-champagne)]/75 bg-[var(--studio-ivory)]/95 px-4 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)] shadow-[0_10px_28px_rgba(36,28,25,0.12)] backdrop-blur-sm transition-colors hover:border-[var(--studio-espresso)] hover:bg-[var(--studio-white)]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--studio-gold)]" />
          <span>Customize Studio</span>
        </button>

        <a
          href={quickWhatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="button"
          aria-label="Enquire on WhatsApp"
          className="inline-flex h-11 items-center gap-2 bg-[var(--studio-espresso)] px-4 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)] shadow-[0_10px_28px_rgba(36,28,25,0.18)] transition-colors hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile slim sticky bar (52px tall, strictly <= 15% mobile viewport cap) */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex h-[52px] items-center border-t border-[var(--studio-champagne)]/55 bg-[var(--studio-ivory)]/96 shadow-[0_-6px_24px_rgba(36,28,25,0.08)] backdrop-blur-md md:hidden">
        <a
          href={quickWhatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full flex-1 items-center justify-center gap-2 border-r border-[var(--studio-champagne)]/45 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]"
        >
          <MessageCircle className="h-4 w-4 text-[var(--studio-gold)]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="flex h-full flex-1 items-center justify-center gap-2 bg-[var(--studio-espresso)] text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)]"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Book Enquiry</span>
        </button>
      </div>
    </>
  );
}
