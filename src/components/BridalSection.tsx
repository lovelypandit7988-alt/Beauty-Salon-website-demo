import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { EditorialImage } from './EditorialImage';
import { MagneticButton } from './MagneticButton';

interface BridalSectionProps {
  onBridalEnquiry: () => void;
}

export function BridalSection({ onBridalEnquiry }: BridalSectionProps) {
  const { config } = useBrandConfig();
  const { bridal } = config;

  return (
    <section
      id="bridal"
      className="relative overflow-hidden bg-[var(--studio-espresso)] py-24 text-[var(--studio-ivory)] md:py-32"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-stretch gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left column: Bridal storytelling & 4 pillars */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[var(--studio-champagne)]">
              {bridal.eyebrow}
            </p>

            <h2 className="font-editorial text-balance mt-5 text-[clamp(2.45rem,4.8vw,4.15rem)] font-light leading-[1.02] tracking-[0.01em] text-[var(--studio-ivory)]">
              {bridal.headline}
            </h2>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.8] tracking-[0.01em] text-[var(--studio-nude)]/82">
              {bridal.subtitle}
            </p>

            {/* 4 Bridal Pillars */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[var(--studio-champagne)]/25 pt-10 sm:grid-cols-2">
              {bridal.pillars.map((pillar, idx) => (
                <div key={pillar.title}>
                  <span className="font-sans-ui tabular-nums text-[11px] tracking-[0.22em] text-[var(--studio-champagne)]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--studio-ivory)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--studio-nude)]/72">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Illustrative bridal pricing & enquiry CTA */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[var(--studio-champagne)]/25 pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-editorial text-2xl text-[var(--studio-champagne)]">
                {bridal.startingPriceLabel}
              </p>
              <p className="mt-1 text-xs tracking-[0.14em] uppercase text-[var(--studio-nude)]/55">
                Illustrative concept pricing · Customised on consultation
              </p>
            </div>

            <MagneticButton
              onClick={onBridalEnquiry}
              className="gap-2.5 border border-[var(--studio-champagne)] bg-[var(--studio-champagne)] px-7 py-4 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-espresso)] hover:border-[var(--studio-ivory)] hover:bg-[var(--studio-ivory)]"
            >
              <span>Bridal Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right column: Large editorial Indian bridal portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative h-full min-h-[480px] w-full border border-[var(--studio-champagne)]/25 p-3 md:p-4">
            <EditorialImage
              src={bridal.imageUrl}
              alt={bridal.imageAlt}
              fallbackTitle="Signature Indian Bridal"
              onClick={onBridalEnquiry}
              className="h-full min-h-[460px] w-full cursor-pointer lg:h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
