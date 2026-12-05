import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  className?: string;
}

const SIZE_MAP = {
  sm: { width: 48, height: 44, boxClass: 'h-11 w-12 rounded-xl' },
  md: { width: 72, height: 64, boxClass: 'h-16 w-[72px] rounded-xl' },
} as const;

export function BrandLogo({ size = 'sm', className }: BrandLogoProps) {
  const { width, height, boxClass } = SIZE_MAP[size];

  return (
    <span
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden border border-[#DFBF6A]/45 bg-black shadow-sm',
        boxClass,
        className
      )}
    >
      <Image
        src="/images/logo.png"
        alt=""
        width={width}
        height={height}
        unoptimized
        priority={size === 'sm'}
        className="h-full w-full scale-105 object-cover"
      />
    </span>
  );
}
