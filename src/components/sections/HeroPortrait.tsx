'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Server } from 'lucide-react';

interface HeroPortraitProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  sizes: string;
  className: string;
  iconClassName?: string;
}

export function HeroPortrait({
  src,
  alt,
  fallbackLabel,
  sizes,
  className,
  iconClassName = 'h-10 w-10',
}: HeroPortraitProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]">
        <Server className={`${iconClassName} text-[var(--color-primary)]`} aria-hidden="true" />
        <span className="text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority
      sizes={sizes}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
