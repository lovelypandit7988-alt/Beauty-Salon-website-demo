import React, { useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
  cursorMode?: 'button' | 'service';
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  strength = 0.22,
  ariaLabel,
  cursorMode = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== 'mouse') return;
    const node = elRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    node.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const node = elRef.current;
    if (!node) return;
    node.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const sharedProps = {
    ref: elRef as React.RefObject<never>,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    onClick,
    'data-cursor': cursorMode,
    'aria-label': ariaLabel,
    className: `inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-[transform,background-color,color,border-color] duration-200 ease-out active:scale-[0.98] ${className}`,
  };

  if (href) {
    return (
      <a {...sharedProps} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button {...sharedProps} type={type} disabled={disabled}>
      {children}
    </button>
  );
}
