import React from 'react';
import Link from 'next/link';
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
} from 'lucide-react';

interface NextLink {
  text: string;
  href: string;
}

interface SocialNewsletterProps {
  socialTitle: string;
  newsletterTitle: string;
  newsletterSubtitle: string;
  nextLink?: NextLink;
  prevLink?: NextLink;
}

export function SocialNewsletter({
  socialTitle,
  newsletterTitle,
  newsletterSubtitle,
  nextLink,
  prevLink,
}: SocialNewsletterProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-6 md:p-10 shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Social Media Section */}
      <div className="mb-10">
        <h5 className="text-xl font-bold mb-6 text-[#162838] dark:text-white flex items-center">
          <div className="w-1 h-6 bg-gradient-to-b from-[#1d81cc] to-blue-600 rounded-full mr-3"></div>
          {socialTitle}
        </h5>

        <div className="flex flex-wrap gap-3 sm:gap-4">
          <Link
            href="https://www.facebook.com/webredone/"
            className="group p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook className="w-6 h-6 text-[#1877F2] group-hover:scale-110 transition-transform duration-200" />
          </Link>

          <Link
            href="https://www.instagram.com/webredone/"
            className="group p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className="w-6 h-6 text-[#E4405F] group-hover:scale-110 transition-transform duration-200" />
          </Link>

          <Link
            href="https://www.linkedin.com/company/webredone"
            className="group p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-6 h-6 text-[#0A66C2] group-hover:scale-110 transition-transform duration-200" />
          </Link>

          <Link
            href="https://twitter.com/webredone"
            className="group p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Twitter className="w-6 h-6 text-[#1DA1F2] group-hover:scale-110 transition-transform duration-200" />
          </Link>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="mb-10">
        <h5 className="text-xl font-bold mb-3 text-[#162838] dark:text-white flex items-center">
          <div className="w-1 h-6 bg-gradient-to-b from-[#1d81cc] to-blue-600 rounded-full mr-3"></div>
          {newsletterTitle}
        </h5>

        <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
          {newsletterSubtitle}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Your Email Address"
            className="min-w-0 flex-1 px-5 py-3.5 border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-[#1d81cc]/20 focus:border-[#1d81cc] transition-all duration-200 text-lg"
          />
          <button className="px-8 py-4 bg-gradient-to-r from-[#1d81cc] to-blue-600 text-white rounded-xl hover:from-[#162838] hover:to-[#1d81cc] transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 shrink-0">
            Subscribe
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="mb-8 flex justify-between items-center">
        {prevLink && (
          <Link
            href={prevLink.href}
            className="group inline-flex items-center space-x-3 text-[#1d81cc] hover:text-[#162838] dark:text-blue-400 dark:hover:text-blue-300 font-semibold bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" />
            <span className="text-sm">Prev</span>
            <strong className="text-base">{prevLink.text}</strong>
          </Link>
        )}

        {nextLink && (
          <Link
            href={nextLink.href}
            className="group inline-flex items-center space-x-3 text-[#1d81cc] hover:text-[#162838] dark:text-blue-400 dark:hover:text-blue-300 font-semibold bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
          >
            <span className="text-sm">Next</span>
            <strong className="text-base">{nextLink.text}</strong>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        )}
      </div>

      {/* To Top Link */}
      <div className="text-center">
        <Link
          href="#tr-docs-top"
          className="group inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-[#162838] dark:hover:text-white bg-gray-100 dark:bg-gray-800 px-6 py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-200" />
          <span className="font-medium">Back to Top</span>
        </Link>
      </div>
    </div>
  );
}
