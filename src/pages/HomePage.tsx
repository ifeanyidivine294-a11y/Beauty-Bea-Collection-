import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Lock, Headphones } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { OptimizedImage } from '../components/OptimizedImage';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

const CATEGORY_CARDS = [
  {
    title: 'Bags',
    description: 'Stylish and elegant handbags for every occasion.',
    cta: 'See All Bags',
    image: '/images/product-bag-01.png',
    alt: 'Structured black handbag from Beauty Bea Collection',
    category: 'Bags',
  },
  {
    title: 'Shoes',
    description: 'Step out in style with our premium shoes.',
    cta: 'See All Shoes',
    image: '/images/product-shoe-03.png',
    alt: 'Nude block heel shoes from Beauty Bea Collection',
    category: 'Shoes',
  },
  {
    title: 'Jewelry',
    description: 'Timeless jewellery for your unique style.',
    cta: 'See All Jewelry',
    image: '/images/product-jewelry-01.png',
    alt: 'Golden Aura Necklace on display stand',
    category: 'Jewelry',
  },
  {
    title: 'Perfumes',
    description: 'Captivating fragrances for lasting impressions.',
    cta: 'See All Perfumes',
    image: '/images/product-perfume-01.png',
    alt: 'Velvet Bloom EDP 100ml crystal perfume bottle',
    category: 'Perfumes',
  },
] as const;

const FEATURED_PRODUCT_IDS = ['bag-01', 'shoe-03', 'jewelry-01', 'perfume-01'];

export const HomePage: React.FC = () => {
  const { navigate } = useNavigation();

  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-14 sm:space-y-20 pb-24 md:pb-20">
      {/* 1. HERO SECTION */}
      <section
        aria-label="Featured Collection"
        className="relative overflow-hidden bg-gradient-to-br from-[#F8DDE8] via-[#FFF1F6] to-[#F5C9DC] border-b border-[#F0DCE5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline, Copy & Dual CTAs */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#29151F] leading-[1.08] text-balance">
                Elegance in{' '}
                <span className="text-[#A80050] block sm:inline lg:block">
                  Every Detail
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5E4E58] leading-relaxed max-w-lg mx-auto lg:mx-0">
                Discover timeless fashion and beauty with Beauty Bea Collection.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="w-full sm:w-auto min-h-[46px] px-7 py-3.5 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-xs sm:text-sm font-bold tracking-wide rounded-full bb-transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Shop the Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="w-full sm:w-auto min-h-[46px] px-7 py-3.5 bg-white/80 hover:bg-white active:scale-95 text-[#29151F] hover:text-[#A80050] border border-[#C21865]/40 text-xs sm:text-sm font-bold tracking-wide rounded-full bb-transition shadow-xs flex items-center justify-center cursor-pointer"
                >
                  <span>Explore Our Story</span>
                </button>
              </div>
            </div>

            {/* Right Column: Hero Fashion Photography */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/4] bg-[#F8DDE8]">
                  <OptimizedImage
                    src="/images/hero-fashion-editorial.jpg"
                    alt="Elegance in Every Detail — Beauty Bea Collection"
                    width={960}
                    height={1080}
                    priority
                    sizes="(max-width: 1024px) 92vw, 45vw"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29151F]/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO — FOUR CATEGORY CARDS */}
      <section aria-labelledby="what-we-do-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 sm:w-20 bg-[#A80050]/40" aria-hidden="true" />
            <h2 id="what-we-do-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#29151F]">
              What We Do
            </h2>
            <span className="h-px w-10 sm:w-20 bg-[#A80050]/40" aria-hidden="true" />
          </div>
          <p className="text-sm sm:text-base text-[#5E4E58] leading-relaxed">
            We bring elegance, confidence and style together through carefully selected fashion and beauty essentials.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {CATEGORY_CARDS.map((card) => (
            <article
              key={card.category}
              className="bg-white/95 border border-[#F0DCE5] rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 flex flex-col justify-between items-center text-center hover:shadow-lg hover:border-[#C21865]/40 bb-transition group"
            >
              <div className="w-full aspect-square bg-[#FFF1F6]/70 rounded-xl sm:rounded-2xl p-3 sm:p-4 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden">
                <OptimizedImage
                  src={card.image}
                  alt={card.alt}
                  width={500}
                  height={500}
                  sizes="(max-width: 640px) 42vw, 22vw"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-2 sm:space-y-3 w-full">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#29151F]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#5E4E58] leading-snug line-clamp-2">
                    {card.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: card.category })}
                  className="w-full min-h-[40px] py-2 px-3 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-[11px] sm:text-xs font-bold rounded-full bb-transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTION & AVAILABILITY STATEMENT */}
      <section aria-labelledby="featured-products-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 id="featured-products-heading" className="font-serif text-2xl sm:text-3xl font-bold text-[#29151F]">
            Featured Selections
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#5E4E58]">
            These are some of our products. We have many more available. Contact us for the full collection.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/shop', { category: 'All' })}
            className="w-full sm:w-auto min-h-[44px] px-7 py-3 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-xs sm:text-sm font-bold rounded-full bb-transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Browse All 14 Items</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto min-h-[44px] px-7 py-3 bg-white border border-[#A80050] text-[#A80050] hover:bg-[#A80050] hover:text-white active:scale-95 text-xs sm:text-sm font-bold rounded-full bb-transition cursor-pointer"
          >
            Contact Us for Full Collection
          </button>
        </div>
      </section>

      {/* 4. WHY CHOOSE US? — TRUST & SERVICE HIGHLIGHTS */}
      <section aria-labelledby="why-choose-us-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-blush rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-3 text-center lg:text-left space-y-1.5">
              <h2 id="why-choose-us-heading" className="font-serif text-2xl sm:text-3xl font-bold text-[#A80050]">
                Why Choose Us?
              </h2>
              <p className="text-xs sm:text-sm text-[#5E4E58] leading-relaxed">
                Experience the perfect blend of quality, style and convenience.
              </p>
            </div>

            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
              <div className="flex flex-col items-center text-center gap-2 lg:border-l lg:border-[#A80050]/15 lg:pl-4">
                <div className="w-11 h-11 rounded-full bg-white/90 border border-[#F0DCE5] flex items-center justify-center text-[#A80050] shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#29151F]">Premium Quality</h3>
                  <p className="text-[11px] text-[#5E4E58] mt-0.5">Only the best for you.</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center gap-2 lg:border-l lg:border-[#A80050]/15 lg:pl-4">
                <div className="w-11 h-11 rounded-full bg-white/90 border border-[#F0DCE5] flex items-center justify-center text-[#A80050] shadow-xs">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#29151F]">Fast Delivery</h3>
                  <p className="text-[11px] text-[#5E4E58] mt-0.5">Get your order quickly.</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center gap-2 lg:border-l lg:border-[#A80050]/15 lg:pl-4">
                <div className="w-11 h-11 rounded-full bg-white/90 border border-[#F0DCE5] flex items-center justify-center text-[#A80050] shadow-xs">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#29151F]">Secure Payments</h3>
                  <p className="text-[11px] text-[#5E4E58] mt-0.5">Shop with confidence.</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center gap-2 lg:border-l lg:border-[#A80050]/15 lg:pl-4">
                <div className="w-11 h-11 rounded-full bg-white/90 border border-[#F0DCE5] flex items-center justify-center text-[#A80050] shadow-xs">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#29151F]">Excellent Customer Support</h3>
                  <p className="text-[11px] text-[#5E4E58] mt-0.5">We&apos;re here to help.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
