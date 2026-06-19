import React from 'react';

interface HeroVideoProps {
  title: string;
  subtitle: string;
  videoUrl: string;
  features: string[];
}

export function HeroVideo({
  title,
  subtitle,
  videoUrl,
  features,
}: HeroVideoProps) {
  // Extract video ID from YouTube URL
  const getVideoId = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/
    );
    return match ? match[1] : '';
  };

  const videoId = getVideoId(videoUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="mb-12">
      {/* Main Title */}
      <h2 className="text-3xl font-bold mb-4 text-[#162838] dark:text-white">
        {title}
      </h2>

      {/* Subtitle */}
      <h3 className="text-2xl font-semibold mb-8 text-[#162838] dark:text-white">
        {subtitle}
      </h3>

      {/* YouTube Video */}
      <div className="mb-8">
        <iframe
          width="100%"
          height="315"
          src={embedUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg shadow-lg"
        />
      </div>

      {/* Features */}
      <div className="space-y-4">
        {features.map((feature, index) => (
          <h4
            key={index}
            className="text-lg font-semibold text-[#162838] dark:text-white"
          >
            <strong>{feature}</strong>
          </h4>
        ))}
      </div>

      {/* Separator */}
      <hr className="my-8 border-gray-300 dark:border-gray-600" />
    </div>
  );
}
