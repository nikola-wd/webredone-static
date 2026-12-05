import React from 'react';

interface Feature {
  text: string;
  icon: string;
}

interface FeaturesSectionProps {
  title: string;
  features: Feature[];
}

export function FeaturesSection({ title, features }: FeaturesSectionProps) {
  return (
    <div className="mb-8">
      <h3 className="text-2xl font-semibold mb-6 text-[#162838] dark:text-white">
        {title}
      </h3>

      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <span className="text-green-700 dark:text-green-400 font-bold text-lg">
              {feature.icon}
            </span>
            <div
              className="text-gray-700 dark:text-gray-300 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: feature.text.replace(
                  /\[([^\]]+)\]\(([^)]+)\)/g,
                  '<a href="$2" class="text-[#1d81cc] hover:text-[#162838] dark:text-blue-400 dark:hover:text-blue-300 underline">$1</a>'
                ),
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
