interface NoteSectionProps {
  content: string;
}

export function NoteSection({ content }: NoteSectionProps) {
  return (
    <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 dark:border-blue-500 rounded-r-lg">
      <p className="text-gray-700 dark:text-gray-300">
        <span className="font-semibold">Note:</span> {content}
      </p>
    </div>
  );
}
