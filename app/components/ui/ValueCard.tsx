import type { CompanyValue } from '../../types';

interface ValueCardProps {
  value: CompanyValue;
}

/**
 * Card displaying a company value (e.g. "Innovation", "Excellence").
 */
export default function ValueCard({ value }: ValueCardProps) {
  return (
    <div className="border-l-4 border-blue-500 pl-4 sm:pl-6">
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
        {value.title}
      </h3>
      <p className="text-zinc-400 text-sm sm:text-base">
        {value.description}
      </p>
    </div>
  );
}
