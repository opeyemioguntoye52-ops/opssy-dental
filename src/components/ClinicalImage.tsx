import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ClinicalImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function ClinicalImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}: ClinicalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EEF4FC] text-[#1463E0] p-6 text-center ${className}`}
      >
        <ShieldCheck className="w-7 h-7 stroke-[1.5] mb-2 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-[#4A5A75] max-w-[180px] leading-relaxed">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
    />
  );
}
