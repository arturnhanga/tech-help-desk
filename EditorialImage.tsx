import React, { useState } from 'react';
import { UndrawIllustration } from './UndrawIllustration';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackVariant?: string;
  aspectClass?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  fallbackVariant = 'computadores',
  aspectClass = 'aspect-video',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`w-full ${aspectClass} rounded-xl border border-[#E2E7E4] bg-[#F3F5F3] overflow-hidden flex items-center justify-center`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="p-6 w-full h-full flex items-center justify-center">
          <UndrawIllustration variant={fallbackVariant} className="w-full h-44" />
        </div>
      )}
    </div>
  );
};
