import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { MagneticButton } from './MagneticButton';

interface PackagesAndFaqSectionProps {
  onEnquirePackage: (packageName: string) => void;
}

export function PackagesAndFaqSection({ onEnquirePackage }: PackagesAndFaqSectionProps) {
  const { config } = useBrandConfig();
  const [openFaqId, setOpenFaqId] = useState<string | null>(config.faqs[0]?.id ?? null);

  return (
    <>
      {/* SECTION 13: BEAUTY PACKAGES */}
      <section id="packages" className="bg-[var(--studio-ivory)] py-24 md:py-32">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
                Curated Ensembles
              </p>
              <h2 className="font-editorial text-balance mt-4 text-[clamp(2.3rem,4.5vw,3.85rem)] font-light leading-[1.04] text-[var(--studio-espresso)]">
                Beauty Packages
              </h2>
            </div>

            <p className="max-w-sm text-xs leading-relaxed tracking-[0.1em] text-[var(--studio-espresso)]/60 lg:text-right">
              Illustrative concept pricing &amp; sample inclusions. Bespoke studio packages are
              confirmed upon consultation.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
            {config.packages.map((pkg, idx) => {
              const isRecommended = Boolean(pkg.recommended);

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col justify-between p-8 md:p-10 ${
                    isRecommended
                      ? 'border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] text-[var(--studio-ivory)] shadow-[0_24px_60px_rgba(36,28,25,0.16)]'
                      : 'border border-[var(--studio-champagne)]/60 bg-[var(--studio-white)] text-[var(--studio-espresso)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[11px] font-medium tracking-[0.22em] uppercase ${
                          isRecommended ? 'text-[var(--studio-champagne)]' : 'text-[var(--studio-gold)]'
                        }`}
                      >
                        0{idx + 1} · {isRecommended ? 'Recommended' : 'Concept Tier'}
                      </span>
                      <span
                        className={`text-[11px] tracking-[0.12em] ${
                          isRecommended ? 'text-[var(--studio-nude)]/60' : 'text-[var(--studio-espresso)]/50'
                        }`}
                      >
                        Illustrative
                      </span>
                    </div>

                    <h3 className="font-editorial mt-5 text-3xl font-normal leading-tight">
                      {pkg.name}
                    </h3>

                    <p
                      className={`mt-2 text-xs tracking-[0.12em] uppercase ${
                        isRecommended ? 'text-[var(--studio-champagne)]/85' : 'text-[var(--studio-espresso)]/60'
                      }`}
                    >
                      {pkg.tagline}
                    </p>

                    <div
                      className={`mt-7 border-y py-5 ${
                        isRecommended
                          ? 'border-[var(--studio-champagne)]/25'
                          : 'border-[var(--studio-champagne)]/45'
                      }`}
                    >
                      <p className="font-editorial tabular-nums text-4xl font-light">
                        {pkg.priceDisplay}
                      </p>
                    </div>

                    <p
                      className={`mt-6 text-sm leading-relaxed ${
                        isRecommended ? 'text-[var(--studio-nude)]/80' : 'text-[var(--studio-espresso)]/75'
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-3 text-sm leading-relaxed">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isRecommended ? 'text-[var(--studio-champagne)]' : 'text-[var(--studio-gold)]'
                            }`}
                          />
                          <span
                            className={
                              isRecommended ? 'text-[var(--studio-ivory)]/90' : 'text-[var(--studio-espresso)]/82'
                            }
                          >
                            {inc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 pt-2">
                    <MagneticButton
                      onClick={() => onEnquirePackage(pkg.name)}
                      className={`w-full px-6 py-4 text-[11px] font-medium tracking-[0.22em] uppercase ${
                        isRecommended
                          ? 'border border-[var(--studio-champagne)] bg-[var(--studio-champagne)] text-[var(--studio-espresso)] hover:border-[var(--studio-ivory)] hover:bg-[var(--studio-ivory)]'
                          : 'border border-[var(--studio-espresso)] bg-transparent text-[var(--studio-espresso)] hover:bg-[var(--studio-espresso)] hover:text-[var(--studio-ivory)]'
                      }`}
                    >
                      Enquire About Package
                    </MagneticButton>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 14: REALISTIC EDITABLE FAQ ACCORDION */}
      <section
        id="faq"
        className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-white)] py-24 md:py-32"
      >
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Studio Guidance
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2.25rem,4vw,3.4rem)] font-light leading-[1.06] text-[var(--studio-espresso)]">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 text-sm leading-[1.78] text-[var(--studio-espresso)]/70">
              Everything you need to know about consultations, bridal preparation, timing, and
              WhatsApp appointment enquiries.
            </p>
          </div>

          <div className="border-t border-[var(--studio-champagne)]/50 lg:col-span-8">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-[var(--studio-champagne)]/45"
                >
                  <button
                    type="button"
                    data-cursor="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[var(--studio-gold)]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-sans-ui tabular-nums text-[11px] tracking-[0.18em] text-[var(--studio-gold)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-editorial text-2xl font-normal text-[var(--studio-espresso)]">
                        {faq.question}
                      </span>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--studio-champagne)]/60 text-[var(--studio-espresso)]">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 pr-4 text-[15px] leading-[1.78] text-[var(--studio-espresso)]/75">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
