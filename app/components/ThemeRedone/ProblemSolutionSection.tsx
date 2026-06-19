interface ProblemSolutionSectionProps {
  title: string;
  solutions: string[];
}

export function ProblemSolutionSection({
  title,
  solutions,
}: ProblemSolutionSectionProps) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold mb-4 text-[#162838] dark:text-white">
        <strong>{title}</strong>
      </h3>

      <ol className="space-y-3">
        {solutions.map((solution, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-[#1d81cc] text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
              {index + 1}
            </span>
            <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {solution}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
