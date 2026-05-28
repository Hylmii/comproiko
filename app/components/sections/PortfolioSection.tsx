'use client';

import ScrollReveal from '../ScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import ProjectCard from '../ui/ProjectCard';
import PaginationControls from '../ui/PaginationControls';
import { usePagination } from '../../hooks/usePagination';
import { projects } from '../../data/projects';

const PROJECTS_PER_PAGE = 9;

/**
 * Portfolio section — paginated project grid.
 * This is the only section that needs client-side state (pagination).
 */
export default function PortfolioSection() {
  const { page, pageCount, canPrev, canNext, prev, next, startIndex, endIndex } = usePagination({
    totalItems: projects.length,
    itemsPerPage: PROJECTS_PER_PAGE,
  });

  const visibleProjects = projects.slice(startIndex, endIndex);

  return (
    <section id="portfolio" className="relative min-h-screen pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader title="OUR" highlight="PROJECTS" subtitle="Showcasing our latest projects and innovations" />

          {/* Desktop pagination (top) */}
          <div className="mb-4 flex items-center justify-between">
            <PaginationControls
              page={page}
              pageCount={pageCount}
              canPrev={canPrev}
              canNext={canNext}
              onPrev={prev}
              onNext={next}
              className="hidden sm:flex"
              size="sm"
            />
            <div className="text-zinc-400 text-sm">
              Page {page + 1} / {pageCount}
            </div>
          </div>

          {/* Project grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visibleProjects.map((project, idx) => (
              <ProjectCard key={startIndex + idx} project={project} />
            ))}
          </div>

          {/* Mobile pagination (bottom) */}
          <PaginationControls
            page={page}
            pageCount={pageCount}
            canPrev={canPrev}
            canNext={canNext}
            onPrev={prev}
            onNext={next}
            className="sm:hidden mt-4 justify-center"
            size="lg"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
