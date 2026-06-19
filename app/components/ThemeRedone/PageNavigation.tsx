import Link from 'next/link';
import Image from 'next/image';

interface NavigationLink {
  text: string;
  href: string;
}

interface PageNavigationProps {
  prevLink?: NavigationLink;
  nextLink?: NavigationLink;
}

export function PageNavigation({ prevLink, nextLink }: PageNavigationProps) {
  return (
    <div className="flex justify-between items-center mt-8 pt-8 border-t border-gray-300 dark:border-gray-600">
      {prevLink ? (
        <Link
          href={prevLink.href}
          className="inline-flex items-center space-x-2 text-[#1d81cc] hover:text-[#162838] dark:text-blue-400 dark:hover:text-blue-300 font-semibold"
        >
          <Image
            src="/img/icons/arrow-left.svg"
            alt="Arrow Left"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          <span>Prev</span>
          <strong>{prevLink.text}</strong>
        </Link>
      ) : (
        <div></div>
      )}

      {nextLink && (
        <Link
          href={nextLink.href}
          className="inline-flex items-center space-x-2 text-[#1d81cc] hover:text-[#162838] dark:text-blue-400 dark:hover:text-blue-300 font-semibold"
        >
          <span>Next</span>
          <Image
            src="/img/icons/arrow-right.svg"
            alt="Arrow Right"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          <strong>{nextLink.text}</strong>
        </Link>
      )}
    </div>
  );
}
