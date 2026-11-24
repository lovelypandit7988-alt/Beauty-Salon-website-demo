import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';

export function ExperienceAndTestimonialsSection() {
  const { config } = useBrandConfig();
  const [activeStage, setActiveStage] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const testimonials = config.testimonials;
  const safeTestimonialIndex =
    testimonials.length > 0 ? testimonialIndex % testimonials.length : 0;
  const activeTestimonial = testimonials[safeTestimonialIndex];

  return (
    <>
      {/* SECTION 11: THE ÉLÉVÉ EXPERIENCE (Horizontal Desktop / Vertical Mobile) */}
      <section
        id="experience"
        className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-white)] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              The {config.shortMark} Experience
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2.3rem,4.4vw,3.75rem)] font-light leading-[1.05] text-[var(--studio-espresso)]">
              Four Unhurried Steps from Inspiration to Radiance
            </h2>
          </div>

          {/* Desktop horizontal animated storytelling layout */}
          <div className="mt-16 hidden lg:block">
            {/* Progress hairline track */}
            <div className="relative mb-12 h-[1px] w-full bg-[var(--studio-champagne)]/45">
              <motion.div
                className="absolute left-0 top-0 h-[2px] bg-[var(--studio-gold)]"
                animate={{
                  width: `${((activeStage + 1) / Math.max(config.journey.length, 1)) * 100}%`,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="grid grid-cols-4 gap-8">
              {config.journey.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    data-cursor="service"
                    onMouseEnter={() => setActiveStage(idx)}
                    onFocus={() => setActiveStage(idx)}
                    onClick={() => setActiveStage(idx)}
                    className={`group flex flex-col justify-between border-t-2 pt-7 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-[var(--studio-espresso)] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-95'
                    }`}
                  >
                    <div>
                      <span className="font-editorial tabular-nums text-4xl font-light text-[var(--studio-gold)]">
                        {stage.number}
                      </span>
                      <h3 className="mt-5 text-sm font-semibold tracking-[0.22em] uppercase text-[var(--studio-espresso)]">
                        {stage.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--studio-espresso)]/85">
                        {stage.description}
                      </p>
                    </div>
                    <p
                      className={`mt-5 border-t border-[var(--studio-champagne)]/45 pt-4 text-xs leading-relaxed text-[var(--studio-espresso)]/65 transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-70'
                      }`}
                    >
                      {stage.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet vertical editorial timeline */}
          <div className="mt-12 space-y-8 border-l border-[var(--studio-champagne)]/60 pl-6 lg:hidden">
            {config.journey.map((stage, idx) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative pb-2"
              >
                <span className="font-editorial tabular-nums text-3xl text-[var(--studio-gold)]">
                  {stage.number} — {stage.title}
                </span>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--studio-espresso)]/85">
                  {stage.description}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--studio-espresso)]/62">
                  {stage.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: EDITORIAL TESTIMONIALS CAROUSEL */}
      {activeTestimonial && (
        <section
          id="testimonials"
          className="border-y border-[var(--studio-champagne)]/45 bg-[var(--studio-nude)]/55 py-24 md:py-28"
        >
          <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Guest Impressions
            </p>
            <p className="mt-2 text-xs tracking-[0.14em] text-[var(--studio-espresso)]/55">
              Illustrative concept testimonials · Fictional demo feedback only
            </p>

            <div className="relative mt-10 min-h-[190px] sm:min-h-[165px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto max-w-3xl"
                >
                  <p className="font-editorial text-balance text-[clamp(1.85rem,3.6vw,3rem)] font-light italic leading-[1.28] text-[var(--studio-espresso)]">
                    “{activeTestimonial.quote}”
                  </p>
                  <footer className="mt-7 flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-3">
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--studio-espresso)]">
                      {activeTestimonial.author}
                    </span>
                    <span aria-hidden="true" className="hidden text-[var(--studio-gold)] sm:inline">
                      ·
                    </span>
                    <span className="text-xs tracking-[0.12em] text-[var(--studio-espresso)]/65">
                      {activeTestimonial.occasion}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                data-cursor="button"
                onClick={() =>
                  setTestimonialIndex(
                    (safeTestimonialIndex - 1 + testimonials.length) % testimonials.length
                  )
                }
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center border border-[var(--studio-espresso)]/25 text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-espresso)] hover:bg-[var(--studio-espresso)] hover:text-[var(--studio-ivory)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5" role="tablist" aria-label="Select testimonial">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeTestimonialIndex}
                    aria-label={`View testimonial ${idx + 1}`}
                    onClick={() => setTestimonialIndex(idx)}
                    className={`h-[2px] transition-all duration-300 ${
                      idx === safeTestimonialIndex
                        ? 'w-10 bg-[var(--studio-espresso)]'
                        : 'w-5 bg-[var(--studio-espresso)]/25 hover:bg-[var(--studio-gold)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                data-cursor="button"
                onClick={() =>
                  setTestimonialIndex((safeTestimonialIndex + 1) % testimonials.length)
                }
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center border border-[var(--studio-espresso)]/25 text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-espresso)] hover:bg-[var(--studio-espresso)] hover:text-[var(--studio-ivory)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
