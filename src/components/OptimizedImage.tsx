import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Renders a WebP <picture> with automatic fallback to PNG/JPG,
 * explicit dimensions to prevent CLS, eager loading for LCP images,
 * lazy decoding for offscreen images, and a clean fallback if loading fails.
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  sizes,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const webpSrc = src.replace(/\.(png|jpe?g)$/i, '.webp');
  const hasWebpVariant = /\.(png|jpe?g)$/i.test(src) && src.startsWith('/images/');

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F8DDE8]/60 to-[#FFF1F6] text-[#A80050] p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 mb-1.5 opacity-70" />
        <span className="text-[11px] font-medium text-[#29151F]/80 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {hasWebpVariant && <source srcSet={webpSrc} type="image/webp" sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded || priority ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </picture>
  );
};
