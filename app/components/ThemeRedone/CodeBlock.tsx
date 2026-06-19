import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import {
  oneDark,
  oneLight,
} from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
  language: string;
  code: string;
  fileName?: string;
}

export function CodeBlock({ language, code, fileName }: CodeBlockProps) {
  const normalizedLanguage = language.toLowerCase();
  const isLatte = normalizedLanguage === 'latte';
  const lines = code.split('\n');

  const renderPlainCode = (theme: 'light' | 'dark') => {
    const isDark = theme === 'dark';

    return (
      <pre
        className={isDark ? 'hidden dark:block' : 'dark:hidden'}
        style={{
          backgroundColor: isDark ? '#1F2937' : '#FAFAFA',
          color: isDark ? 'hsl(220, 14%, 71%)' : 'hsl(230, 8%, 24%)',
          padding: '1.5rem',
          margin: 0,
          overflow: 'auto',
          fontSize: '0.875rem',
          lineHeight: '1.6',
          fontFamily:
            '"Fira Code", "Fira Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace',
        }}
      >
        <code className={`language-${normalizedLanguage}`}>
          {lines.map((line, index) => (
            <span key={index} className="block whitespace-pre">
              <span
                className="inline-block min-w-[3rem] pr-4 mr-4 text-right select-none italic"
                style={{
                  color: isDark ? '#6B7280' : '#9CA3AF',
                  borderRight: `1px solid ${isDark ? '#374151' : '#E5E7EB'}`,
                }}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span>{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    );
  };

  return (
    <div className="my-8 rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
      {/* Code Block Header */}
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 px-6 py-3 border-b border-gray-200 dark:border-gray-600">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            {fileName && (
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-t-md bg-white/80 dark:bg-gray-900/60 text-gray-600 dark:text-gray-200 border border-gray-200 dark:border-gray-600 shadow-sm backdrop-blur whitespace-nowrap max-w-[60vw] md:max-w-[36ch] truncate text-[11px]"
                title={fileName}
              >
                {fileName}
              </span>
            )}
          </div>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wider">
            {language}
          </span>
        </div>
      </div>

      {/* Code Content */}
      <div className="relative">
        {isLatte ? (
          <>
            {renderPlainCode('light')}
            {renderPlainCode('dark')}
          </>
        ) : (
          <>
            <SyntaxHighlighter
              language={language}
              style={oneLight}
              showLineNumbers={true}
              lineNumberStyle={{
                color: '#9CA3AF',
                paddingRight: '1rem',
                borderRight: '1px solid #E5E7EB',
                marginRight: '1rem',
                minWidth: '3rem',
                textAlign: 'right',
                userSelect: 'none',
              }}
              customStyle={{
                backgroundColor: '#FAFAFA',
                padding: '1.5rem',
                margin: 0,
                fontSize: '0.875rem',
                lineHeight: '1.6',
                fontFamily:
                  '"Fira Code", "Fira Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace',
              }}
              className="dark:hidden"
            >
              {code}
            </SyntaxHighlighter>
            <SyntaxHighlighter
              language={language}
              style={oneDark}
              showLineNumbers={true}
              lineNumberStyle={{
                color: '#6B7280',
                paddingRight: '1rem',
                borderRight: '1px solid #374151',
                marginRight: '1rem',
                minWidth: '3rem',
                textAlign: 'right',
                userSelect: 'none',
              }}
              customStyle={{
                backgroundColor: '#1F2937',
                padding: '1.5rem',
                margin: 0,
                fontSize: '0.875rem',
                lineHeight: '1.6',
                fontFamily:
                  '"Fira Code", "Fira Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace',
              }}
              className="hidden dark:block"
            >
              {code}
            </SyntaxHighlighter>
          </>
        )}
      </div>
    </div>
  );
}
