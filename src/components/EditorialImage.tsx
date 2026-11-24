import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
  interactiveCursor?: boolean;
  onClick?: () => void;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
  priority = false,
  interactiveCursor = true,
  onClick,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      onClick={onClick}
      data-cursor={interactiveCursor ? 'image' : undefined}
      className={`group relative overflow-hidden bg-[var(--studio-nude)] ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.04] ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-8 text-center"
          style={{
            background:
              'linear-gradient(145deg, var(--studio-ivory) 0%, var(--studio-nude) 55%, var(--studio-champagne) 100%)',
          }}
        >
          <Sparkles className="mb-3 h-6 w-6 text-[var(--studio-gold)]" strokeWidth={1.3} />
          <p className="font-editorial text-xl text-[var(--studio-espresso)]">
            {fallbackTitle || alt}
          </p>
          <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[var(--studio-espresso)]/60">
            Editorial Concept Visual
          </p>
        </div>
      )}
    </div>
  );
}
