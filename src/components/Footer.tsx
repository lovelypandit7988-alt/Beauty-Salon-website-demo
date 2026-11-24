import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { MagneticButton } from './MagneticButton';

const NEWSLETTER_STORAGE_KEY = 'eleve_newsletter_email_v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FooterProps {
  onBookClick: (serviceName?: string) => void;
  onOpenStudioEditor: () => void;
}

export function Footer({ onBookClick, onOpenStudioEditor }: FooterProps) {
  const { config } = useBrandConfig();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem(NEWSLETTER_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleChangeEmail = () => {
    setSubscribedEmail(null);
    setError(null);
    try {
      localStorage.removeItem(NEWSLETTER_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <footer className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-espresso)] text-[var(--studio-ivory)]">
      {/* Minimalist Warm Ivory & Espresso Newsletter Band */}
      <div className="border-b border-[var(--studio-champagne)]/35 bg-[var(--studio-ivory)] text-[var(--studio-espresso)]">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Private Notes &amp; Invitations
            </p>
            <h2 className="font-editorial text-balance mt-3.5 text-[clamp(2rem,3.6vw,3.15rem)] font-light leading-[1.08] text-[var(--studio-espresso)]">
              Stay Close to the Atelier
            </h2>
            <p className="mt-3.5 max-w-lg text-[15px] leading-[1.72] text-[var(--studio-espresso)]/75">
              Receive seasonal bridal lookbooks, quiet skincare rituals, and early notice of private
              appointment openings at {config.shortMark}.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!subscribedEmail ? (
              <form onSubmit={handleNewsletterSubmit} noValidate className="max-w-xl lg:ml-auto">
                <label
                  htmlFor="footer-newsletter-email"
                  className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/70"
                >
                  Email Address
                </label>

                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'footer-newsletter-error' : 'footer-newsletter-note'}
                    className="h-13 flex-1 border-b border-[var(--studio-espresso)]/35 bg-transparent px-1 py-3 text-[15px] text-[var(--studio-espresso)] placeholder:text-[var(--studio-espresso)]/40 transition-colors focus:border-[var(--studio-espresso)]"
                  />

                  <MagneticButton
                    type="submit"
                    className="h-13 gap-2.5 border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] px-7 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-ivory)] hover:border-[var(--studio-gold)] hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>

                {error ? (
                  <p
                    id="footer-newsletter-error"
                    role="alert"
                    className="mt-2.5 text-xs font-medium text-[#9A3412]"
                  >
                    {error}
                  </p>
                ) : (
                  <p
                    id="footer-newsletter-note"
                    className="mt-3 text-xs tracking-[0.06em] text-[var(--studio-espresso)]/55"
                  >
                    Thoughtful seasonal dispatches only · Unsubscribe anytime · Demo signup
                  </p>
                )}
              </form>
            ) : (
              <div
                role="status"
                className="max-w-xl border border-[var(--studio-espresso)]/18 bg-[var(--studio-white)] p-6 lg:ml-auto"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] text-[var(--studio-ivory)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-editorial text-2xl font-normal text-[var(--studio-espresso)]">
                        You Are on the List
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--studio-espresso)]/75">
                        Private atelier notes will be noted for{' '}
                        <span className="font-medium text-[var(--studio-espresso)]">
                          {subscribedEmail}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--studio-champagne)]/40 pt-3.5 text-xs text-[var(--studio-espresso)]/60">
                  <span>Saved locally for this concept demo</span>
                  <button
                    type="button"
                    data-cursor="button"
                    onClick={handleChangeEmail}
                    className="whitespace-nowrap font-medium tracking-[0.14em] uppercase text-[var(--studio-espresso)] underline-offset-4 hover:text-[var(--studio-gold)] hover:underline"
                  >
                    Use Another Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 border-b border-[var(--studio-champagne)]/20 pb-16 lg:grid-cols-12">
          {/* Brand statement */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              className="font-editorial text-3xl font-medium tracking-[0.22em] text-[var(--studio-ivory)]"
            >
              {config.shortMark}
            </a>
            <p className="mt-2 text-[11px] tracking-[0.22em] uppercase text-[var(--studio-champagne)]">
              {config.tagline}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--studio-nude)]/72">
              {config.aboutCopy}
            </p>
            <div className="mt-8">
              <MagneticButton
                onClick={() => onBookClick()}
                className="gap-2 border border-[var(--studio-champagne)] bg-transparent px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-champagne)] hover:bg-[var(--studio-champagne)] hover:text-[var(--studio-espresso)]"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--studio-champagne)]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[var(--studio-nude)]/78">
              {[
                { label: 'About Studio', href: '#about' },
                { label: 'Services Menu', href: '#services' },
                { label: 'Bridal Atelier', href: '#bridal' },
                { label: 'Beauty Gallery', href: '#gallery' },
                { label: 'Packages', href: '#packages' },
                { label: 'Questions & FAQ', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[var(--studio-ivory)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services quick list */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--studio-champagne)]">
              Signature Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[var(--studio-nude)]/78">
              {config.services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onBookClick(service.name)}
                    className="text-left transition-colors hover:text-[var(--studio-ivory)]"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--studio-champagne)]">
              Contact &amp; Hours
            </h3>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--studio-nude)]/78">
              <p>{config.contact.address}</p>
              <p>{config.contact.openingHours}</p>
              <p>{config.contact.phoneDisplay}</p>
              <p>{config.contact.email}</p>
            </div>

            <div className="mt-6 flex items-center gap-5 text-xs tracking-[0.18em] uppercase text-[var(--studio-champagne)]">
              <a
                href={config.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--studio-ivory)]"
              >
                Instagram
              </a>
              <a
                href={config.contact.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--studio-ivory)]"
              >
                Pinterest
              </a>
              <a
                href={config.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--studio-ivory)]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Quiet bottom copyright + Dedicated Studio Editor launch */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 text-xs text-[var(--studio-nude)]/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {config.brandName}. Fictional concept flagship showcase
            with illustrative rates &amp; figures.
          </p>

          <button
            type="button"
            data-cursor="button"
            onClick={onOpenStudioEditor}
            className="inline-flex items-center gap-2 whitespace-nowrap border border-[var(--studio-champagne)]/35 px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-champagne)] transition-colors hover:border-[var(--studio-champagne)] hover:bg-[var(--studio-champagne)] hover:text-[var(--studio-espresso)]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Studio Editor &amp; Presets</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
