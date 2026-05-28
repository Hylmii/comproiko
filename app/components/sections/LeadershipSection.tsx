import ScrollReveal from '../ScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import LeaderCard from '../ui/LeaderCard';
import { leaders } from '../../data/leaders';
import { visionStatement } from '../../data/company-text';

/**
 * Leadership section — team members + vision statement.
 */
export default function LeadershipSection() {
  return (
    <section id="leadership" className="relative min-h-screen pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader title="LEADERSHIP" subtitle="Meet the visionaries driving innovation forward" />

          {/* Leaders grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {leaders.map((leader, index) => (
              <LeaderCard key={leader.name} leader={leader} index={index} />
            ))}
          </div>

          {/* Vision */}
          <div className="mt-12 sm:mt-20 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 sm:mb-6">
              OUR <span className="text-blue-400">VISION</span>
            </h2>
            <p className="text-base sm:text-xl text-zinc-400 leading-relaxed px-4">
              {visionStatement}
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
