import React from 'react';

interface DescriptionSectionProps {
  content: string;
}

export function DescriptionSection({ content }: DescriptionSectionProps) {
  return (
    <div className="mb-8">
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <div
          className="text-gray-700 dark:text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }}
        />
      </div>

      {/* Separator */}
      <hr className="my-8 border-gray-300 dark:border-gray-600" />
    </div>
  );
}
