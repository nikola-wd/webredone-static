interface SectionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, children, className = '' }: SectionProps) {
  return (
    <section className={`mb-20 last:mb-0 ${className}`}>
      {title && (
        <div className="relative mb-8 mt-16">
          <h2 className="text-4xl font-bold text-[#162838] dark:text-white mb-4 relative">
            <span className="relative z-10">{title}</span>
            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[#1d81cc] to-blue-600 rounded-full"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#1d81cc] to-blue-600 rounded-full"></div>
        </div>
      )}
      <div className="prose prose-xl max-w-none prose-headings:text-[#162838] prose-headings:dark:text-white prose-headings:font-bold prose-headings:mt-16 prose-h1:mt-20 prose-h2:mt-16 prose-h3:mt-12 prose-h4:mt-10 prose-h5:mt-8 prose-h6:mt-6 prose-p:text-gray-700 prose-p:dark:text-gray-300 prose-p:leading-relaxed prose-p:text-lg prose-a:text-[#1d81cc] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#162838] prose-strong:dark:text-white prose-code:text-[#1d81cc] prose-code:bg-gray-100 prose-code:dark:bg-gray-800 prose-code:px-3 prose-code:py-1 prose-code:rounded-lg prose-code:text-sm prose-pre:bg-gray-900 prose-pre:dark:bg-gray-800 prose-pre:rounded-2xl prose-pre:shadow-lg">
        {children}
      </div>
    </section>
  );
}
