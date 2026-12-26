'use client';

import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  variant?: 'photo' | 'blueprint';
  label?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  variant = 'photo',
  label,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (variant === 'blueprint') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[#00529C] dark:bg-[#071525] flex items-center justify-center ${className}`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 600 400"
          aria-hidden="true"
        >
          <defs>
            <pattern id="tsemex-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00AEEF" strokeWidth="0.7" opacity="0.45" />
            </pattern>
          </defs>
          <rect width="600" height="400" fill="url(#tsemex-grid)" />
          <line x1="0" y1="310" x2="600" y2="80" stroke="#00AEEF" strokeWidth="1" opacity="0.7" />
          <line x1="120" y1="0" x2="120" y2="400" stroke="#F8EF22" strokeWidth="0.75" opacity="0.5" />
          <rect x="170" y="90" width="260" height="220" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
          <rect x="200" y="120" width="200" height="160" fill="none" stroke="#ED1C24" strokeWidth="1" opacity="0.7" />
        </svg>
        <div className="relative z-10 text-center px-6 py-4">
          <div className="w-10 h-[2px] bg-[#F8EF22] mx-auto mb-3" />
          <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-white">
            {label || 'Tsemex Group'}
          </p>
          <div className="w-10 h-[2px] bg-[#ED1C24] mx-auto mt-3" />
        </div>
      </div>
    );
  }

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#00529C] via-[#003A70] to-[#071525] flex flex-col items-center justify-center text-white/85 ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#00AEEF] mb-2" strokeWidth={1.5} />
        <span className="text-xs tracking-[0.08em] uppercase text-white/75 px-4 text-center">
          {label || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
