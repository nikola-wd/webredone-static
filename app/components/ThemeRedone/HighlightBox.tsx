interface HighlightBoxProps {
  children: React.ReactNode;
  variant?: 'info' | 'warning' | 'success' | 'error';
  className?: string;
}

export function HighlightBox({
  children,
  variant = 'info',
  className = '',
}: HighlightBoxProps) {
  const variantStyles = {
    info: 'bg-gradient-to-br from-blue-50 via-blue-100/50 to-blue-50 border-blue-200/50 text-blue-800 dark:from-blue-900/30 dark:via-blue-800/20 dark:to-blue-900/30 dark:border-blue-700/50 dark:text-blue-200',
    warning:
      'bg-gradient-to-br from-yellow-50 via-yellow-100/50 to-yellow-50 border-yellow-200/50 text-yellow-800 dark:from-yellow-900/30 dark:via-yellow-800/20 dark:to-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-200',
    success:
      'bg-gradient-to-br from-green-50 via-green-100/50 to-green-50 border-green-200/50 text-green-800 dark:from-green-900/30 dark:via-green-800/20 dark:to-green-900/30 dark:border-green-700/50 dark:text-green-200',
    error:
      'bg-gradient-to-br from-red-50 via-red-100/50 to-red-50 border-red-200/50 text-red-800 dark:from-red-900/30 dark:via-red-800/20 dark:to-red-900/30 dark:border-red-700/50 dark:text-red-200',
  };

  return (
    <div
      className={`p-8 rounded-2xl border-2 shadow-lg backdrop-blur-sm ${variantStyles[variant]} ${className} relative overflow-hidden`}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
