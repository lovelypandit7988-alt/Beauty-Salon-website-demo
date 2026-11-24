import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { EditorialImage } from './EditorialImage';
import { MagneticButton } from './MagneticButton';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return;
    }

    const duration = 1350;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

interface StatsAndAboutSectionProps {
  onBookClick: (serviceName?: string) => void;
}

export function StatsAndAboutSection({ onBookClick }: StatsAndAboutSectionProps) {
  const { config } = useBrandConfig();

  return (
    <>
      {/* SECTION 6: EDITORIAL CONCEPT STATISTICS */}
      <section
        id="statistics"
        className="border-y border-[var(--studio-champagne)]/50 bg-[var(--studio-ivory)] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-6 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Studio Presence
            </p>
            <p className="text-xs tracking-[0.12em] text-[var(--studio-espresso)]/55">
              Concept brand figures · Illustrative showcase metrics
            </p>
          </div>

          <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {config.stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between pr-6 ${
                  idx !== 0 ? 'lg:border-l lg:border-[var(--studio-champagne)]/50 lg:pl-8' : ''
                }`}
              >
                <div className="font-editorial text-[clamp(2.5rem,4.4vw,4rem)] font-light leading-none text-[var(--studio-espresso)]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-4 text-xs font-medium tracking-[0.18em] uppercase text-[var(--studio-espresso)]/72">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: ABOUT THE BRAND */}
      <section id="about" className="bg-[var(--studio-ivory)] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric editorial photography column */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-[84%]"
            >
              <EditorialImage
                src={config.aboutImageUrl}
                alt={`${config.brandName} sunlit beauty sanctuary interior`}
                fallbackTitle="The ÉLÉVÉ Sanctuary"
                className="aspect-[3/4] w-full shadow-[0_24px_60px_rgba(36,28,25,0.08)]"
              />
            </motion.div>

            {/* Offset editorial detail portrait */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 w-2/3 sm:absolute sm:-bottom-10 sm:right-0 sm:mt-0 sm:w-[46%] sm:border-[10px] sm:border-[var(--studio-ivory)] sm:shadow-[0_20px_50px_rgba(36,28,25,0.12)]"
            >
              <EditorialImage
                src={config.aboutDetailImageUrl}
                alt="Editorial beauty detail in golden sunlight"
                fallbackTitle="Artistry in Detail"
                className="aspect-[4/3] w-full"
              />
            </motion.div>
          </div>

          {/* Editorial philosophy storytelling column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pl-6"
          >
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              The Philosophy
            </p>

            <h2 className="font-editorial text-balance mt-5 text-[clamp(2.2rem,4.2vw,3.65rem)] font-light leading-[1.06] text-[var(--studio-espresso)]">
              {config.aboutHeading}
            </h2>

            <div className="my-8 h-[1px] w-16 bg-[var(--studio-gold)]" />

            <p className="font-editorial text-2xl font-normal leading-[1.48] text-[var(--studio-espresso)]/90 md:text-[26px]">
              “{config.aboutCopy}”
            </p>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.78] text-[var(--studio-espresso)]/75">
              {config.aboutExtendedCopy}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--studio-champagne)]/50 pt-7">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--studio-espresso)]">
                  Bespoke Artistry
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--studio-espresso)]/68">
                  Tailored to natural skin tone, light, and individual poise.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--studio-espresso)]">
                  Quiet Sanctuary
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--studio-espresso)]/68">
                  Unhurried appointments crafted around calm preparation.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <MagneticButton
                onClick={() => onBookClick('Personal Consultation')}
                className="border border-[var(--studio-espresso)] bg-transparent px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-espresso)] hover:bg-[var(--studio-espresso)] hover:text-[var(--studio-ivory)]"
              >
                Schedule a Consultation
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
