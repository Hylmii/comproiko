import type { Stat } from '../../types';

interface StatCardProps {
  stat: Stat;
}

/**
 * Renders a single statistic (e.g. "5+ Years Experience").
 */
export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="text-center">
      <div className="text-3xl sm:text-5xl font-bold text-blue-400 mb-1 sm:mb-2">
        {stat.value}
      </div>
      <div className="text-zinc-400 uppercase tracking-wider text-xs sm:text-sm">
        {stat.label}
      </div>
    </div>
  );
}
