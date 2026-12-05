import Image from 'next/image';

interface ImageWithCaptionProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Screenshot in a "window" frame. Rendered at (max) its intrinsic width and
 * never upscaled or hover-zoomed — upscaling made small screenshots blurry.
 */
export function ImageWithCaption({
  src,
  alt,
  caption,
  className = '',
  width = 800,
  height = 600,
}: ImageWithCaptionProps) {
  return (
    <figure className={`not-prose my-10 ${className}`}>
      <div
        className="mx-auto w-fit max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-28px_rgba(22,40,56,0.45)] dark:border-white/10 dark:bg-[#0f1b27]"
        style={{ width }}
      >
        <div
          className="flex h-9 items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 dark:border-white/10 dark:bg-white/5"
          aria-hidden="true"
        >
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={`(max-width: ${width}px) 100vw, ${width}px`}
          className="block h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-4 text-center text-sm italic text-slate-600 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
