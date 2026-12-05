interface InstallationStep {
  title: string;
  content: string;
  subContent?: string;
  code?: string;
  link?: {
    text: string;
    href: string;
  };
}

interface InstallationStepsProps {
  steps: InstallationStep[];
}

export function InstallationSteps({ steps }: InstallationStepsProps) {
  return (
    <div className="mb-8">
      <hr className="mb-6 border-gray-300 dark:border-gray-600" />

      {steps.map((step, index) => (
        <div key={index} className="mb-6">
          <h3 className="text-lg font-semibold mb-3">{step.title}</h3>

          {step.link && (
            <div className="mb-3">
              <a
                href={step.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-brand dark:text-blue-bright dark:hover:text-white underline font-medium"
              >
                {step.link.text}
              </a>
            </div>
          )}

          <p className="mb-2 text-gray-700 dark:text-gray-300">
            {step.content}
          </p>

          {step.subContent && (
            <p className="mb-2 text-gray-600 dark:text-gray-400 text-sm">
              {step.subContent}
            </p>
          )}

          {step.code && (
            <div className="mt-3">
              <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg overflow-x-auto">
                <code className="text-sm font-mono text-gray-800 dark:text-gray-200">
                  {step.code}
                </code>
              </pre>
            </div>
          )}
        </div>
      ))}

      <hr className="mt-6 border-gray-300 dark:border-gray-600" />
    </div>
  );
}
