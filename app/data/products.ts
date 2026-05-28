import type { Product } from '../types';

/**
 * Product showcase data.
 * Each product gets its own themed card on the homepage.
 */
export const products: Product[] = [
  {
    name: 'IKODIO BUG BOUNTY FRAMEWORK',
    tagLine: 'Bug Bounty',
    description:
      'Next-generation fuzzing framework powered by AI. Similar to American Fuzzy Lop (AFL) but significantly faster and smarter. Automated vulnerability discovery with intelligent test case generation and adaptive fuzzing strategies.',
    badge: 'New Product',
    link: 'http://bugbounty.ikodio.com/',
    colorScheme: 'blue',
    stats: [
      { value: '5x', label: 'Faster than AFL' },
      { value: 'AI-Powered', label: 'Smart Fuzzing' },
      { value: '10k+', label: 'Bugs Found' },
    ],
  },
  {
    name: 'IKODIO STOCK PREDICTION',
    tagLine: 'Stock Prediction',
    description:
      'Advanced AI-powered stock market prediction platform. Leveraging machine learning and deep neural networks to analyze market trends, patterns, and provide accurate predictions for informed investment decisions.',
    badge: 'New Product',
    link: 'http://stock.ikodio.com/',
    colorScheme: 'green',
    stats: [
      { value: '95%', label: 'Accuracy Rate' },
      { value: 'Real-time', label: 'Analysis' },
      { value: '500+', label: 'Stocks Tracked' },
    ],
  },
];
