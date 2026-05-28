interface SectionHeaderProps {
  /** Primary heading text */
  title: string;
  /** Highlighted (colored) portion of the title — rendered after `title` */
  highlight?: string;
  /** Subtitle shown below the heading */
  subtitle?: string;
}

/**
 * Consistent section heading used across all homepage sections.
 *
 * Examples:
 *   <SectionHeader title="ABOUT" highlight="US" subtitle="..." />
 *   <SectionHeader title="OUR" highlight="PROJECTS" subtitle="..." />
 */
export default function SectionHeader({ title, highlight, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-white tracking-wider mb-4 sm:mb-6">
        {title}{' '}
        {highlight && (
          <span className="text-blue-400 inline-block transform hover:scale-105 transition-transform">
            {highlight}
          </span>
        )}
      </h1>
      {subtitle && (
        <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto px-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}
