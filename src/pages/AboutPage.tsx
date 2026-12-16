import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { OptimizedImage } from '../components/OptimizedImage';

export const AboutPage: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <div className="space-y-12 sm:space-y-20 pb-28 md:pb-24">
      {/* 1. ABOUT HEADER & TOP SHOWCASE BANNER */}
      <section className="bg-gradient-to-r from-[#F8DDE8] via-[#FFF1F6] to-[#F8DDE8] border-b border-[#F0DCE5] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-7 space-y-2.5 text-center md:text-left">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#29151F]">
                About Us
              </h1>
              <p className="text-sm sm:text-base text-[#5E4E58]">
                Style. Quality. You.
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="flex items-center gap-4 bg-white/75 backdrop-blur-md p-3 sm:p-4 rounded-3xl border border-white shadow-sm max-w-sm">
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <OptimizedImage
                    src="/images/product-bag-01.png"
                    alt="Beauty Bea Handbag"
                    width={240}
                    height={240}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <OptimizedImage
                    src="/images/product-perfume-01.png"
                    alt="Velvet Bloom Perfume"
                    width={240}
                    height={240}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE, WHAT WE DO & CEO MESSAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-8">
            <div className="space-y-2.5">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#29151F]">
                Who We Are
              </h2>
              <p className="text-sm sm:text-base text-[#29151F]/85 leading-relaxed font-sans">
                Beauty Bea Collection is a fashion and accessories brand in Nigeria, dedicated to helping you look and feel your best. We offer a curated selection of handbags, shoes, jewelry and perfumes for every occasion.
              </p>
            </div>

            <div className="w-16 h-0.5 bg-[#A80050]" aria-hidden="true" />

            <div className="space-y-2.5">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#29151F]">
                What We Do
              </h2>
              <p className="text-sm sm:text-base text-[#29151F]/85 leading-relaxed font-sans">
                We bring you stylish, carefully selected products with responsive customer service, nationwide waybill delivery, scheduled office pickup, and a seamless ordering experience via WhatsApp.
              </p>
            </div>

            {/* CEO Message */}
            <blockquote className="space-y-4 p-5 sm:p-6 bg-white/90 border border-[#F0DCE5] rounded-2xl shadow-xs">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#29151F]">
                Our CEO&apos;s Message
              </h3>
              <p className="text-sm sm:text-base italic text-[#29151F]/90 leading-relaxed font-serif">
                &ldquo;At Beauty Bea Collection, our goal is to make elegance accessible to every woman in Nigeria. Thank you for being part of our fashion journey.&rdquo;
              </p>
              <footer className="flex items-center justify-between pt-2 border-t border-[#F0DCE5]">
                <cite className="not-italic text-xs font-bold uppercase tracking-wider text-[#A80050]">
                  &mdash; Beauty Bea, CEO
                </cite>
                <span className="font-serif italic text-2xl sm:text-3xl text-[#A80050]" aria-hidden="true">
                  Beauty Bea
                </span>
              </footer>
            </blockquote>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="min-h-[46px] px-7 py-3 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-xs sm:text-sm font-bold tracking-wider uppercase rounded-full bb-transition shadow-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Shop Our Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: CEO Portrait Photography */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#F8DDE8] aspect-[3/4]">
                <OptimizedImage
                  src="/images/ceo-beauty-bea.jpg"
                  alt="CEO of Beauty Bea Collection"
                  width={900}
                  height={1200}
                  priority
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29151F]/30 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
