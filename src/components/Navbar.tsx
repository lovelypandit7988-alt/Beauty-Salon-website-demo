import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onBookClick: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Packages', href: '#packages' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const { config } = useBrandConfig();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-out ${
          scrolled
            ? 'border-b border-[var(--studio-champagne)]/40 bg-[var(--studio-ivory)]/94 py-3.5 shadow-[0_6px_28px_rgba(36,28,25,0.05)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hero"
            data-cursor="button"
            className="font-editorial shrink-0 whitespace-nowrap text-2xl font-medium tracking-[0.22em] text-[var(--studio-espresso)] transition-opacity hover:opacity-80 md:text-[28px]"
          >
            {config.shortMark}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="button"
                className="group relative shrink-0 whitespace-nowrap py-1 text-[13px] font-normal tracking-[0.14em] uppercase text-[var(--studio-espresso)]/85 transition-colors hover:text-[var(--studio-espresso)]"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[var(--studio-gold)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA on desktop + Menu trigger on mobile */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden md:block">
              <MagneticButton
                onClick={() => onBookClick()}
                className="border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-ivory)] hover:border-[var(--studio-gold)] hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
              >
                Book Experience
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center border border-[var(--studio-espresso)]/20 text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-gold)] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height editorial menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--studio-ivory)] px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col gap-1 border-t border-[var(--studio-champagne)]/45 pt-6">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[var(--studio-champagne)]/35 py-4 font-editorial text-3xl text-[var(--studio-espresso)]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans-ui text-xs tracking-[0.18em] text-[var(--studio-gold)]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#faq"
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between border-b border-[var(--studio-champagne)]/35 py-4 font-editorial text-3xl text-[var(--studio-espresso)]"
              >
                <span>FAQ</span>
                <span className="font-sans-ui text-xs tracking-[0.18em] text-[var(--studio-gold)]">
                  06
                </span>
              </a>
            </nav>

            <div className="space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[var(--studio-espresso)]/65">
                {config.tagline}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full bg-[var(--studio-espresso)] px-6 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[var(--studio-ivory)]"
              >
                Book Your Experience
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
