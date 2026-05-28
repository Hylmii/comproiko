'use client';

import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProductSection from './components/sections/ProductSection';
import LeadershipSection from './components/sections/LeadershipSection';
import PortfolioSection from './components/sections/PortfolioSection';
import CompanyProfileSection from './components/sections/CompanyProfileSection';
import ContactSection from './components/sections/ContactSection';

/**
 * Homepage — composes all sections into a single scrollable page.
 *
 * Each section is self-contained with its own data, state, and UI.
 * To modify a section, go to the corresponding file in `components/sections/`.
 * To update data, go to the corresponding file in `data/`.
 */
export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <AboutSection />
      <ProductSection />
      <LeadershipSection />
      <PortfolioSection />
      <CompanyProfileSection />
      <ContactSection />
    </div>
  );
}
