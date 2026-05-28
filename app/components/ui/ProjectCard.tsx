import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
}

/**
 * Card displaying a single portfolio project.
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative bg-zinc-900/40 backdrop-blur border border-zinc-800 hover:border-blue-500 transition-all duration-200 overflow-hidden">
      {/* Accent strip */}
      <div className="h-1 w-full bg-linear-to-r from-blue-400 to-blue-600" />

      <div className="p-3 sm:p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-blue-400 text-[11px] sm:text-xs uppercase tracking-wider">
            {project.area}
          </span>
          <span className="text-zinc-500 text-[11px]">{project.year}</span>
        </div>

        <h3 className="text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>

        <div className="mt-2">
          <span className="text-zinc-400 text-sm">{project.category}</span>
        </div>
      </div>
    </div>
  );
}
