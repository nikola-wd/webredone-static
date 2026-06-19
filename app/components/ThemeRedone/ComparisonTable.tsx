interface ComparisonTableProps {
  headers: string[];
  rows: string[][];
  className?: string;
}

export function ComparisonTable({
  headers,
  rows,
  className = '',
}: ComparisonTableProps) {
  return (
    <div className={`overflow-x-auto my-12 ${className}`}>
      <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200/30 dark:border-gray-700/30">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-[#1d81cc] via-blue-600 to-[#1d81cc]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="px-8 py-6 text-left font-bold text-white text-base uppercase tracking-wider relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                  <span className="relative z-10">{header}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-gray-200/50 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-gray-50/50 hover:to-gray-100/50 dark:hover:from-gray-800/30 dark:hover:to-gray-700/30 transition-all duration-300 group"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="px-8 py-6 text-gray-700 dark:text-gray-300 text-base group-hover:text-gray-900 dark:group-hover:text-white transition-colors"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
