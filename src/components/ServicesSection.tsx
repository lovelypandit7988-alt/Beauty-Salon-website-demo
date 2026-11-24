import { useEffect, useState } from 'react';
import { ArrowRight, Check, Clock, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import type { ServiceItem } from '../types/studio';
import { EditorialImage } from './EditorialImage';
import { MagneticButton } from './MagneticButton';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const { config } = useBrandConfig();
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const services = config.services;

  return (
    <section
      id="services"
      className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-white)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--studio-champagne)]/45 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Curated Menu
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2.3rem,4.5vw,3.85rem)] font-light leading-[1.04] text-[var(--studio-espresso)]">
              Artistry Tailored to Every Occasion
            </h2>
          </div>

          <div className="max-w-sm space-y-2 lg:text-right">
            <p className="text-sm leading-relaxed text-[var(--studio-espresso)]/72">
              Each ritual begins with personal consultation and quiet attention to finish, longevity,
              and comfort.
            </p>
            <p className="text-xs tracking-[0.14em] uppercase text-[var(--studio-gold)]">
              Illustrative concept pricing in INR
            </p>
          </div>
        </div>

        {/* Asymmetric editorial service compositions */}
        <div className="mt-16 space-y-20 md:space-y-24">
          {services.map((service, index) => {
            const isHeroSpread = index % 3 === 0;
            const imageOnRight = index % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 items-center gap-10 border-b border-[var(--studio-champagne)]/35 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14 ${
                  isHeroSpread ? '' : 'lg:pt-2'
                }`}
              >
                {/* Imagery column with asymmetric proportions */}
                <div
                  className={`${
                    isHeroSpread ? 'lg:col-span-7' : 'lg:col-span-6'
                  } ${imageOnRight ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <EditorialImage
                    src={service.imageUrl}
                    alt={service.imageAlt || service.name}
                    fallbackTitle={service.name}
                    onClick={() => setActiveService(service)}
                    className={`w-full cursor-pointer ${
                      isHeroSpread ? 'aspect-[16/11]' : 'aspect-[4/3]'
                    }`}
                  />
                </div>

                {/* Editorial service copy & pricing column */}
                <div
                  className={`${
                    isHeroSpread ? 'lg:col-span-5' : 'lg:col-span-6 lg:px-4'
                  } ${imageOnRight ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                    <span className="tabular-nums">0{index + 1}</span>
                    <span aria-hidden="true">/</span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="font-editorial mt-4 text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] text-[var(--studio-espresso)]">
                    {service.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-sans-ui tabular-nums text-lg font-medium text-[var(--studio-espresso)]">
                      {service.priceDisplay}
                    </span>
                    <span className="text-xs tracking-[0.12em] text-[var(--studio-espresso)]/55">
                      {service.duration} · Illustrative rate
                    </span>
                  </div>

                  <p className="mt-5 max-w-lg text-[15px] leading-[1.75] text-[var(--studio-espresso)]/75">
                    {service.shortDescription}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton
                      onClick={() => onBookService(service.name)}
                      className="border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-ivory)] hover:border-[var(--studio-gold)] hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
                    >
                      Book Service
                    </MagneticButton>

                    <button
                      type="button"
                      data-cursor="service"
                      onClick={() => setActiveService(service)}
                      className="group inline-flex items-center gap-2 whitespace-nowrap px-2 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)] transition-colors hover:text-[var(--studio-gold)]"
                    >
                      <span>Discover More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Discover More Service Detail Drawer */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveService(null)}
              className="fixed inset-0 bg-[#241C19]/55 backdrop-blur-xs"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={`${activeService.name} details`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[var(--studio-ivory)] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--studio-champagne)]/45 px-7 py-5">
                <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--studio-gold)]">
                  {activeService.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="flex h-10 w-10 items-center justify-center border border-[var(--studio-espresso)]/20 text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-gold)] hover:text-[var(--studio-gold)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 px-7 py-7">
                <EditorialImage
                  src={activeService.imageUrl}
                  alt={activeService.imageAlt || activeService.name}
                  fallbackTitle={activeService.name}
                  interactiveCursor={false}
                  className="aspect-[16/10] w-full"
                />

                <h3 className="font-editorial mt-7 text-4xl font-light text-[var(--studio-espresso)]">
                  {activeService.name}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[var(--studio-espresso)]/75">
                  <span className="tabular-nums font-medium text-[var(--studio-espresso)]">
                    {activeService.priceDisplay}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[var(--studio-gold)]" />
                    {activeService.duration}
                  </span>
                </div>

                <p className="mt-6 text-[15px] leading-[1.78] text-[var(--studio-espresso)]/80">
                  {activeService.fullDescription}
                </p>

                <div className="mt-8 border-t border-[var(--studio-champagne)]/45 pt-6">
                  <h4 className="text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-gold)]">
                    Illustrative Ritual Highlights
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {activeService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--studio-espresso)]/82"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--studio-gold)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-7 text-xs leading-relaxed text-[var(--studio-espresso)]/55">
                  Note: Displayed rates and ritual highlights are illustrative concept figures. Final
                  pricing and duration are confirmed during personal consultation.
                </p>
              </div>

              <div className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-white)] px-7 py-5">
                <button
                  type="button"
                  onClick={() => {
                    const name = activeService.name;
                    setActiveService(null);
                    onBookService(name);
                  }}
                  className="w-full bg-[var(--studio-espresso)] px-6 py-4 text-xs font-medium tracking-[0.22em] uppercase text-[var(--studio-ivory)] transition-colors hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
                >
                  Enquire &amp; Book {activeService.name}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
