import type { Product } from '../../types';

/** Color-scheme → Tailwind class map */
const COLORS = {
  blue: {
    gradientFrom: 'from-blue-900/20',
    gradientTo: 'to-purple-900/20',
    border: 'border-blue-500/30',
    badgeBg: 'bg-blue-500/20',
    badgeBorder: 'border-blue-500/50',
    badgeText: 'text-blue-400',
    statText: 'text-blue-400',
    btnBg: 'bg-blue-500',
    btnHover: 'hover:bg-blue-600',
    glowBg: 'bg-blue-500/10',
  },
  green: {
    gradientFrom: 'from-green-900/20',
    gradientTo: 'to-emerald-900/20',
    border: 'border-green-500/30',
    badgeBg: 'bg-green-500/20',
    badgeBorder: 'border-green-500/50',
    badgeText: 'text-green-400',
    statText: 'text-green-400',
    btnBg: 'bg-green-500',
    btnHover: 'hover:bg-green-600',
    glowBg: 'bg-green-500/10',
  },
} as const;

interface ProductShowcaseProps {
  product: Product;
}

/**
 * A themed product showcase card.
 * Colour scheme is driven entirely by `product.colorScheme`.
 */
export default function ProductShowcase({ product }: ProductShowcaseProps) {
  const c = COLORS[product.colorScheme];

  return (
    <div
      className={`bg-linear-to-br ${c.gradientFrom} ${c.gradientTo} border-2 ${c.border} p-4 sm:p-8 relative overflow-hidden`}
    >
      {/* Decorative glow */}
      <div className={`absolute top-0 right-0 w-48 h-48 ${c.glowBg} rounded-full blur-3xl`} />

      <div className="relative z-10">
        {/* Badge */}
        <div
          className={`inline-block px-3 py-1 ${c.badgeBg} border ${c.badgeBorder} ${c.badgeText} text-xs uppercase tracking-wider mb-3 sm:mb-4`}
        >
          {product.badge}
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
          {product.name.split(product.tagLine).map((part, i, arr) =>
            i < arr.length - 1 ? (
              <span key={i}>
                {part}
                <span className={c.statText}>{product.tagLine.toUpperCase()}</span>
              </span>
            ) : (
              <span key={i}>{part}</span>
            ),
          )}
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 sm:mb-6">
          {product.description}
        </p>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
          {product.stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-2 sm:p-4 bg-black/30 border border-zinc-700 min-h-[100px] sm:min-h-[120px] flex flex-col justify-center"
            >
              <div
                className={`text-lg sm:text-xl md:text-3xl font-bold ${c.statText} mb-1 min-h-[32px] sm:min-h-[40px] flex items-center justify-center`}
              >
                {stat.value}
              </div>
              <div className="text-zinc-400 text-xs uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 ${c.btnBg} text-white uppercase tracking-wider text-sm font-light ${c.btnHover} transition-colors text-center`}
        >
          Learn More →
        </a>
      </div>
    </div>
  );
}
