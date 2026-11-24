import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { HeroPerfumeScene } from './HeroPerfumeScene';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onBookClick: (serviceName?: string) => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const { config } = useBrandConfig();
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const y = Math.min(window.scrollY, 700);
      setParallaxY(y * 0.14);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[96vh] w-full flex-col justify-between overflow-hidden bg-[var(--studio-ivory)] pt-24"
    >
      {/* Full-bleed luxury campaign portrait with subtle scroll depth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.07, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        >
          <img
            src={config.heroImageUrl}
            alt={`${config.brandName} luxury beauty campaign portrait`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[68%_center] md:object-[62%_center]"
          />
        </motion.div>

        {/* Carefully measured warm ivory scrim for WCAG AAA editorial legibility on left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, color-mix(in srgb, var(--studio-ivory) 96%, transparent) 0%, color-mix(in srgb, var(--studio-ivory) 88%, transparent) 38%, color-mix(in srgb, var(--studio-ivory) 38%, transparent) 64%, rgba(36, 28, 25, 0.08) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              'linear-gradient(to top, var(--studio-ivory) 0%, color-mix(in srgb, var(--studio-ivory) 0%, transparent) 100%)',
          }}
        />
      </div>

      {/* Main editorial campaign stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 items-center gap-10 px-6 pb-12 pt-8 md:px-10 lg:grid-cols-12 lg:pb-16 lg:pt-10">
        {/* Left editorial typography & CTAs */}
        <div className="max-w-2xl lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]"
          >
            <span>{config.brandName}</span>
            <span aria-hidden="true" className="text-[var(--studio-champagne)]">
              /
            </span>
            <span className="text-[var(--studio-espresso)]/75">{config.tagline}</span>
          </motion.p>

          <h1 className="font-editorial text-balance text-[clamp(2.85rem,6.2vw,5.4rem)] font-light leading-[0.98] tracking-[-0.015em] text-[var(--studio-espresso)]">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              {config.heroHeadlineLine1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="block italic font-normal text-[var(--studio-espresso)]"
            >
              {config.heroHeadlineLine2}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-lg text-[15px] leading-[1.72] text-[var(--studio-espresso)]/82 md:text-[16px]"
          >
            {config.heroSupportingText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#services"
              className="gap-2.5 border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] px-7 py-4 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-ivory)] hover:border-[var(--studio-gold)] hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onBookClick()}
              className="border border-[var(--studio-espresso)]/40 bg-[var(--studio-ivory)]/80 px-7 py-4 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-espresso)] hover:border-[var(--studio-espresso)] hover:bg-[var(--studio-white)]"
            >
              Book Your Experience
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.78 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--studio-champagne)]/55 pt-5 text-xs tracking-[0.14em] text-[var(--studio-espresso)]/65"
          >
            <span>{config.contact.cityLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Bridal Couture, Skin &amp; Hair Artistry</span>
            <span aria-hidden="true">·</span>
            <span>By Appointment</span>
          </motion.div>
        </div>

        {/* Right foreground interactive 3D glass perfume bottle & champagne rings */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-end justify-end lg:col-span-5 lg:self-end"
        >
          <div className="relative h-[300px] w-full max-w-[330px] sm:h-[340px] sm:max-w-[360px] lg:h-[420px] lg:max-w-[400px]">
            <HeroPerfumeScene monogram={config.shortMark} />
          </div>
          <div className="mt-1 hidden items-center gap-2 text-right text-[11px] tracking-[0.2em] uppercase text-[var(--studio-espresso)]/70 lg:flex">
            <span>Signature Elixir · Interactive 3D</span>
          </div>
        </motion.div>
      </div>

      {/* Elegant bottom scroll indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between px-6 pb-7 md:px-10">
        <span className="text-[11px] tracking-[0.2em] uppercase text-[var(--studio-espresso)]/55">
          Concept Flagship Experience
        </span>
        <a
          href="#statistics"
          data-cursor="button"
          className="group inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[var(--studio-espresso)]/75 transition-colors hover:text-[var(--studio-gold)]"
        >
          <span>Scroll to Explore</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--studio-espresso)]/25 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:border-[var(--studio-gold)]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
