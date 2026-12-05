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
    info: 'border-secondary bg-secondary/[0.06] dark:border-blue-bright dark:bg-blue-bright/10',
    warning: 'border-amber-500 bg-amber-50 dark:bg-amber-400/10',
    success: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-400/10',
    error: 'border-red-500 bg-red-50 dark:bg-red-400/10',
  };

  return (
    <div
      className={`my-8 rounded-r-2xl border-l-4 px-6 py-5 md:px-8 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
