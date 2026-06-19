import Image from 'next/image';

interface ImageWithCaptionProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  width?: number;
  height?: number;
}

export function ImageWithCaption({
  src,
  alt,
  caption,
  className = 'w-full my-12',
  width = 800,
  height = 600,
}: ImageWithCaptionProps) {
  return (
    <figure className={className}>
      <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-200/30 dark:border-gray-700/30 group">
        {/* Image Header with 3 dots */}
        <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>

        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      {caption && (
        <figcaption className="text-base text-gray-600 dark:text-gray-400 mt-6 text-center italic bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-900/50 py-4 px-6 rounded-2xl border border-gray-200/30 dark:border-gray-700/30 backdrop-blur-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
