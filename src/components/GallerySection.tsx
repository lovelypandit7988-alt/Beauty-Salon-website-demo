import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import type { GalleryCategory } from '../types/studio';
import { EditorialImage } from './EditorialImage';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Bridal Portraits',
  'Party Makeup',
  'Hair Transformations',
  'Skincare',
  'Nail Art',
  'Editorial',
];

export function GallerySection() {
  const { config } = useBrandConfig();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? config.gallery
      : config.gallery.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="bg-[var(--studio-ivory)] py-24 md:py-32">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Header & editorial disclosure */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Visual Portfolio
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2.3rem,4.5vw,3.85rem)] font-light leading-[1.04] text-[var(--studio-espresso)]">
              Our Beauty Gallery
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed tracking-[0.08em] text-[var(--studio-espresso)]/60 lg:text-right">
            Illustrative editorial concept photography showcasing bridal couture, hair artistry,
            skincare rituals, and nail finishes—not presented as actual client portfolios.
          </p>
        </div>

        {/* Clean interactive filter bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by beauty category"
          className="mt-10 flex flex-wrap items-center gap-2 border-y border-[var(--studio-champagne)]/45 py-4"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                data-cursor="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`whitespace-nowrap px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
                  active
                    ? 'bg-[var(--studio-espresso)] text-[var(--studio-ivory)]'
                    : 'bg-transparent text-[var(--studio-espresso)]/72 hover:bg-[var(--studio-nude)]/70 hover:text-[var(--studio-espresso)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item, idx) => {
            // Dynamic asymmetric bento spans on desktop when viewing full gallery
            let colSpanClass = 'lg:col-span-4';
            let aspectClass = 'aspect-[4/3]';

            if (selectedCategory === 'All') {
              if (item.aspect === 'wide') {
                colSpanClass = 'sm:col-span-2 lg:col-span-8';
                aspectClass = 'aspect-[16/9]';
              } else if (item.aspect === 'tall') {
                colSpanClass = 'lg:col-span-4';
                aspectClass = 'aspect-[3/4]';
              } else {
                colSpanClass = 'lg:col-span-4';
                aspectClass = 'aspect-[4/3]';
              }
            } else {
              colSpanClass = idx === 0 ? 'sm:col-span-2 lg:col-span-7' : 'lg:col-span-5';
              aspectClass = idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]';
            }

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden ${colSpanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} in fullscreen gallery`}
                  className="block w-full text-left"
                >
                  <EditorialImage
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.category}`}
                    fallbackTitle={item.title}
                    className={`w-full ${aspectClass}`}
                  />
                  <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-editorial text-xl text-[var(--studio-espresso)] transition-colors group-hover:text-[var(--studio-gold)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs tracking-[0.12em] text-[var(--studio-espresso)]/60">
                        {item.category}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] tracking-[0.2em] uppercase text-[var(--studio-gold)] opacity-75 transition-opacity group-hover:opacity-100">
                      Open
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#1B1513]/96 p-5 text-[var(--studio-ivory)] backdrop-blur-sm md:p-10"
          >
            {/* Top controls */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs tracking-[0.2em] uppercase text-[var(--studio-champagne)]">
                <span className="tabular-nums">
                  0{lightboxIndex + 1} / 0{filteredItems.length}
                </span>
                <span className="mx-3 opacity-40">·</span>
                <span>{activeLightboxItem.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen gallery"
                className="flex h-11 w-11 items-center justify-center border border-[var(--studio-champagne)]/35 text-[var(--studio-ivory)] transition-colors hover:border-[var(--studio-champagne)] hover:bg-[var(--studio-champagne)] hover:text-[var(--studio-espresso)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main image viewport */}
            <div className="relative mx-auto my-4 flex max-h-[72vh] w-full max-w-5xl flex-1 items-center justify-center">
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label="Previous gallery photograph"
                  className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center border border-[var(--studio-champagne)]/35 bg-[#1B1513]/75 text-[var(--studio-ivory)] transition-colors hover:border-[var(--studio-champagne)] hover:bg-[var(--studio-champagne)] hover:text-[var(--studio-espresso)]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.img
                key={activeLightboxItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] max-w-full object-contain shadow-2xl"
              />

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label="Next gallery photograph"
                  className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center border border-[var(--studio-champagne)]/35 bg-[#1B1513]/75 text-[var(--studio-ivory)] transition-colors hover:border-[var(--studio-champagne)] hover:bg-[var(--studio-champagne)] hover:text-[var(--studio-espresso)]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Bottom caption */}
            <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-2 border-t border-[var(--studio-champagne)]/20 pt-5 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="font-editorial text-2xl text-[var(--studio-ivory)]">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--studio-nude)]/75">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <p className="shrink-0 text-[11px] tracking-[0.18em] uppercase text-[var(--studio-champagne)]/75">
                Concept Editorial Visual
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
