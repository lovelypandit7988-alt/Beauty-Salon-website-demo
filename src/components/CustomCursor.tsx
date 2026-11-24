import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'button' | 'image' | 'service' | 'hidden';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const orbRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const haloPosRef = useRef({ x: -100, y: -100 });
  const variantRef = useRef<CursorVariant>('default');
  const visibleRef = useRef(false);

  useEffect(() => {
    const coarseMedia = window.matchMedia('(pointer: coarse)');
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(!coarseMedia.matches && !reducedMedia.matches && window.innerWidth >= 1024);
    };

    evaluate();
    coarseMedia.addEventListener('change', evaluate);
    reducedMedia.addEventListener('change', evaluate);
    window.addEventListener('resize', evaluate);

    return () => {
      coarseMedia.removeEventListener('change', evaluate);
      reducedMedia.removeEventListener('change', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        return 'hidden';
      }
      const explicit = target.closest('[data-cursor]');
      if (explicit) {
        const mode = explicit.getAttribute('data-cursor');
        if (mode === 'image' || mode === 'button' || mode === 'service' || mode === 'hidden') {
          return mode;
        }
      }
      if (target.closest('button, a, [role="button"]')) {
        return 'button';
      }
      return 'default';
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;

      if (!visibleRef.current) {
        posRef.current.x = e.clientX;
        posRef.current.y = e.clientY;
        haloPosRef.current.x = e.clientX;
        haloPosRef.current.y = e.clientY;
        visibleRef.current = true;
        setVisible(true);
      }

      const nextVariant = resolveVariant(e.target);
      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
    };

    const handlePointerDown = () => setPressed(true);
    const handlePointerUp = () => setPressed(false);
    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const animate = () => {
      const easeMain = 0.22;
      const easeHalo = 0.12;

      posRef.current.x += (targetRef.current.x - posRef.current.x) * easeMain;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * easeMain;

      haloPosRef.current.x += (targetRef.current.x - haloPosRef.current.x) * easeHalo;
      haloPosRef.current.y += (targetRef.current.y - haloPosRef.current.y) * easeHalo;

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloPosRef.current.x}px, ${haloPosRef.current.y}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHidden = !visible || variant === 'hidden';
  const isImage = variant === 'image';
  const isButton = variant === 'button';
  const isService = variant === 'service';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Trailing ambient champagne halo for depth & perspective */}
      <div
        ref={haloRef}
        className="fixed left-0 top-0 -ml-6 -mt-6 will-change-transform"
        style={{
          opacity: isHidden ? 0 : isImage ? 0.55 : isButton ? 0.75 : 0.45,
          transition: 'opacity 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          className="h-12 w-12 rounded-full border"
          style={{
            borderColor: 'color-mix(in srgb, var(--studio-gold) 55%, transparent)',
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.45), rgba(215,193,163,0.16) 55%, rgba(173,139,98,0.04) 100%)',
            transform: `scale(${
              pressed ? 0.8 : isImage ? 1.55 : isButton ? 1.32 : isService ? 1.22 : 1
            })`,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>

      {/* Primary 3D-shaded translucent champagne sphere */}
      <div
        ref={orbRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{
          opacity: isHidden ? 0 : 1,
          transition: 'opacity 180ms ease-out',
        }}
      >
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          style={{
            width: isImage ? '68px' : isButton ? '40px' : isService ? '34px' : '22px',
            height: isImage ? '68px' : isButton ? '40px' : isService ? '34px' : '22px',
            background: isImage
              ? 'radial-gradient(circle at 30% 28%, rgba(255,252,247,0.92) 0%, rgba(215,193,163,0.88) 45%, rgba(173,139,98,0.82) 100%)'
              : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(232,217,203,0.72) 42%, rgba(173,139,98,0.52) 100%)',
            boxShadow: isImage
              ? '0 14px 32px rgba(36, 28, 25, 0.22), inset 0 2px 5px rgba(255, 255, 255, 0.85), inset 0 -4px 8px rgba(133, 98, 58, 0.35)'
              : '0 8px 20px rgba(173, 139, 98, 0.28), inset 0 2px 4px rgba(255, 255, 255, 0.9), inset 0 -3px 6px rgba(133, 98, 58, 0.3)',
            transform: `scale(${pressed ? 0.84 : 1})`,
            transition:
              'width 240ms cubic-bezier(0.16, 1, 0.3, 1), height 240ms cubic-bezier(0.16, 1, 0.3, 1), transform 140ms ease-out',
          }}
        >
          {isImage && (
            <span className="font-sans-ui text-[10px] font-medium tracking-[0.22em] text-[#241C19]">
              VIEW
            </span>
          )}
          {isButton && !isImage && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#241C19]/75" />
          )}
          {isService && !isImage && !isButton && (
            <span className="font-sans-ui text-[9px] font-medium tracking-[0.15em] text-[#241C19]">
              +
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
