import ScrollReveal from '../ScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import ContactForm from '../ui/ContactForm';
import ContactInfoCard from '../ui/ContactInfoCard';
import { contactInfo } from '../../data/contact-info';

/**
 * Contact section — form + contact info cards.
 */
export default function ContactSection() {
  return (
    <section id="contact" className="relative min-h-screen pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader title="GET IN" highlight="TOUCH" subtitle="Let&apos;s discuss how we can help bring your vision to life" />

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <ContactForm />

            {/* Info cards */}
            <div className="space-y-4 sm:space-y-8">
              {contactInfo.map((info) => (
                <ContactInfoCard key={info.title} info={info} />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
