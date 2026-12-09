import { Camera } from 'lucide-react';
import { useState } from 'react';
import './field-notes.css';

interface PhotoSlotProps {
  label: string;
  crop?: string;
  number?: string;
  tone?: 'sage' | 'clay' | 'oat';
  className?: string;
  src?: string;
  alt?: string;
  objectPosition?: string;
}

export default function PhotoSlot({ label, crop = '4:3 landscape', number, tone = 'sage', className = '', src, alt, objectPosition = 'center' }: PhotoSlotProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  if (src && failedSrc !== src) {
    return (
      <figure className={`photo-slot photo-slot--filled ${className}`}>
        <img src={src} alt={alt || label} loading="lazy" style={{ objectPosition }} onError={() => setFailedSrc(src)} />
      </figure>
    );
  }
  return (
    <figure className={`photo-slot photo-slot--${tone} ${className}`}>
      {number && <span className="photo-slot__number" aria-hidden="true">{number}</span>}
      <Camera size={24} strokeWidth={1.5} aria-hidden="true" />
      <figcaption>
        <strong>{label}</strong>
        <small>{crop}</small>
      </figcaption>
    </figure>
  );
}
