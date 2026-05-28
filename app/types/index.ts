// ============================================================
// Central type definitions for the Ikodio Company Profile
// ============================================================

/** Leadership team member */
export interface Leader {
  name: string;
  position: string;
  bio: string;
  image: string;
}

/** Portfolio project entry */
export interface Project {
  title: string;
  area: string;
  category: string;
  year: string;
}

/** A single stat shown on a product showcase card */
export interface ProductStat {
  value: string;
  label: string;
}

/** Product showcase (e.g. Bug Bounty, Stock Prediction) */
export interface Product {
  name: string;
  tagLine: string;
  description: string;
  badge: string;
  link: string;
  /** Tailwind color key used to theme the card: 'blue' | 'green' */
  colorScheme: 'blue' | 'green';
  stats: ProductStat[];
}

/** Company statistic (e.g. "5+ Years Experience") */
export interface Stat {
  value: string;
  label: string;
}

/** Company core value */
export interface CompanyValue {
  title: string;
  description: string;
}

/** Contact information card entry */
export interface ContactInfo {
  title: string;
  content: string;
}

/** Navigation menu item */
export interface NavItem {
  label: string;
  sectionId: string;
}

/** Contact form field values */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
