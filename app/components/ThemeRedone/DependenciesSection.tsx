interface Dependency {
  name: string;
  version: string;
}

interface DependenciesSectionProps {
  dependencies: Dependency[];
}

export function DependenciesSection({
  dependencies,
}: DependenciesSectionProps) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4">Dependencies:</h2>
      <ul className="space-y-2">
        {dependencies.map((dependency, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="font-semibold">{dependency.name}</span>
            <span className="text-gray-600 dark:text-gray-400">
              (version: {dependency.version})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
