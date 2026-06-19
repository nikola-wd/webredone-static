import React from 'react';
import Image from 'next/image';

interface ThemeRedoneImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface ImagesSectionProps {
  images: Array<string | ThemeRedoneImage>;
}

export function ImagesSection({ images }: ImagesSectionProps) {
  return (
    <div className="mb-8">
      <div className="space-y-4">
        {images.map((image, index) => {
          const imageData =
            typeof image === 'string'
              ? {
                  src: image,
                  alt: `Theme Redone Screenshot ${index + 1}`,
                  width: 800,
                  height: 400,
                }
              : image;

          return (
            <div key={index} className="w-full">
              <Image
                src={imageData.src}
                alt={imageData.alt}
                width={imageData.width}
                height={imageData.height}
                className="w-full h-auto rounded-lg shadow-lg"
                priority={index === 0}
              />
            </div>
          );
        })}
      </div>

      {/* Separator */}
      <hr className="my-8 border-gray-300 dark:border-gray-600" />
    </div>
  );
}
