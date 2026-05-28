import ScrollReveal from '../ScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import StatCard from '../ui/StatCard';
import ValueCard from '../ui/ValueCard';
import { stats } from '../../data/stats';
import { companyValues } from '../../data/values';
import { companyStory } from '../../data/company-text';

/**
 * About section — company story, statistics, and core values.
 * All data is imported from `data/` so this component stays clean.
 */
export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <SectionHeader title="ABOUT" highlight="US" subtitle="Pioneering innovation through technology and creativity" />

          {/* Story */}
          <div className="max-w-4xl mx-auto mb-12 sm:mb-20">
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-6 sm:p-12">
              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4 sm:mb-6">Our Story</h2>
              {companyStory.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-zinc-400 text-base sm:text-lg leading-relaxed ${
                    index < companyStory.length - 1 ? 'mb-3 sm:mb-4' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mb-12 sm:mb-20">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>

          {/* Values */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 sm:mb-12 text-center">
              Our <span className="text-blue-400">Values</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
              {companyValues.map((value) => (
                <ValueCard key={value.title} value={value} />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
