import ScrollReveal from '../ScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import ProductShowcase from '../ui/ProductShowcase';
import { products } from '../../data/products';

/**
 * Product section — showcases company products.
 * To add a new product, just add an entry in `data/products.ts`.
 */
export default function ProductSection() {
  return (
    <section id="product" className="relative min-h-screen pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header — keep the gradient style specific to this section */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-white tracking-wider mb-4 sm:mb-6">
              OUR
            </h1>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 tracking-wider">
              <span className="bg-linear-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                PRODUCT
              </span>
            </h1>
            <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto px-4">
              Revolutionary framework that powers limitless innovation
            </p>
          </div>

          {/* Product grid */}
          <div className="max-w-7xl mx-auto mb-12 sm:mb-20">
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              {products.map((product) => (
                <ProductShowcase key={product.name} product={product} />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
