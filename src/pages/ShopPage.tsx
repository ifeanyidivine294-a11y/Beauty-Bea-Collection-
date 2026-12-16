import React from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { OptimizedImage } from '../components/OptimizedImage';
import { useNavigation } from '../context/NavigationContext';

export const ShopPage: React.FC = () => {
  const { selectedShopCategory, setSelectedShopCategory, navigate } = useNavigation();

  const categories = ['All', 'Bags', 'Shoes', 'Jewelry', 'Perfumes'];

  // Filter products based on selected tab
  const filteredProducts = PRODUCTS.filter((product) => {
    if (selectedShopCategory === 'All') return true;
    if (selectedShopCategory === 'Bags') return product.category === 'HANDBAGS';
    if (selectedShopCategory === 'Shoes') return product.category === 'SHOES';
    if (selectedShopCategory === 'Jewelry') return product.category === 'JEWELRY';
    if (selectedShopCategory === 'Perfumes') return product.category === 'PERFUMES';
    return true;
  });

  return (
    <div className="space-y-10 sm:space-y-14 pb-28 md:pb-24">
      {/* 1. SHOP HEADER & SHOWCASE BANNER */}
      <section className="bg-gradient-to-r from-[#F8DDE8] via-[#FFF1F6] to-[#F8DDE8] border-b border-[#F0DCE5] py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-7 space-y-2.5 text-center md:text-left">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#29151F]">
                Our Collection
              </h1>
              <p className="text-sm sm:text-base text-[#5E4E58]">
                Shop premium fashion and beauty products curated for every occasion.
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="flex items-center gap-4 bg-white/75 backdrop-blur-md p-3 sm:p-4 rounded-3xl border border-white shadow-sm max-w-sm">
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <OptimizedImage
                    src="/images/product-bag-02.png"
                    alt="Luxury Handbag"
                    width={240}
                    height={240}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <OptimizedImage
                    src="/images/product-shoe-02.png"
                    alt="Pointed Stiletto Pumps"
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

      {/* 2. CATEGORY FILTER TABS & PRODUCT CATALOGUE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Category Pills Bar */}
        <div
          className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none"
          role="group"
          aria-label="Filter products by category"
        >
          {categories.map((cat) => {
            const isActive = selectedShopCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedShopCategory(cat)}
                className={`min-h-[44px] px-5 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold bb-transition active:scale-95 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#A80050] text-white shadow-sm'
                    : 'bg-white text-[#5E4E58] border border-[#F0DCE5] hover:text-[#29151F] hover:border-[#A80050]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Item Count */}
        <div className="flex items-center justify-between text-xs text-[#5E4E58] px-1">
          <span>
            Showing <strong className="text-[#29151F]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'item' : 'items'}
            {selectedShopCategory !== 'All' ? ` in ${selectedShopCategory}` : ''}
          </span>
        </div>

        {/* Product Grid: 2 columns on Mobile, 4 columns on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priorityImage={index < 4}
            />
          ))}
        </div>

        {/* Availability Statement at end of catalogue */}
        <div className="pt-8 pb-4 text-center border-t border-[#F0DCE5]">
          <p className="text-sm font-medium text-[#5E4E58]">
            More designs available.{' '}
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="text-[#A80050] font-bold hover:underline cursor-pointer"
            >
              Contact us.
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
