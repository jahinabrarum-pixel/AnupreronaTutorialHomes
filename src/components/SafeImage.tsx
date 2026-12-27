import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { resolveMediaUrl } from '../firebase/mediaStore';
import { isMediaRef, sanitizeUrl } from '../utils/validation';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [resolvedMedia, setResolvedMedia] = useState<string | null>(null);
  const isMedia = isMediaRef(src);

  useEffect(() => {
    setFailed(false);
    if (!isMedia || !src) {
      setResolvedMedia(null);
      return;
    }
    let active = true;
    resolveMediaUrl(src).then((dataUrl) => {
      if (!active) return;
      if (dataUrl) {
        setResolvedMedia(dataUrl);
      } else {
        setFailed(true);
      }
    });
    return () => {
      active = false;
    };
  }, [src, isMedia]);

  const effectiveSrc = isMedia ? resolvedMedia || '' : sanitizeUrl(src);

  if (isMedia && !resolvedMedia && !failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#EAF6FF] animate-pulse"
      />
    );
  }

  if (!effectiveSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF6FF] to-[#dceeff] text-[#102A56]/60 p-4 text-center"
      >
        <BookOpen className="w-8 h-8 mb-2 text-[#102A56]/35" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#102A56]/65 line-clamp-2">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
