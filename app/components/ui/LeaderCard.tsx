import type { Leader } from '../../types';

interface LeaderCardProps {
  leader: Leader;
  /** Index in the list — used for special styling (e.g. white bg for CTO) */
  index: number;
}

/**
 * Card displaying a team leader (photo, name, position, bio).
 */
export default function LeaderCard({ leader, index }: LeaderCardProps) {
  return (
    <div className="group relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 hover:border-blue-500 transition-all duration-300 p-6 sm:p-8">
      {/* Avatar */}
      <div
        className={`w-36 h-44 sm:w-44 sm:h-52 mx-auto mb-4 sm:mb-6 overflow-hidden border-2 border-zinc-700 group-hover:border-blue-400 transition-colors relative ${
          index === 1 ? 'bg-white' : ''
        } flex items-center justify-center`}
      >
        <img
          src={leader.image}
          alt={leader.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      </div>

      {/* Info */}
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors text-center">
        {leader.name}
      </h3>
      <p className="text-blue-400 uppercase tracking-wider text-xs sm:text-sm mb-3 sm:mb-4 text-center">
        {leader.position}
      </p>
      <p className="text-zinc-400 leading-relaxed text-sm sm:text-base text-center">
        {leader.bio}
      </p>
    </div>
  );
}
