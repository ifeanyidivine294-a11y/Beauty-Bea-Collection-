import React, { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { Product, ProductColor } from '../types';
import { formatNaira } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { OptimizedImage } from './OptimizedImage';

interface ProductCardProps {
  product: Product;
  priorityImage?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, priorityImage = false }) => {
  const { addToCart } = useCart();
  const { navigate } = useNavigation();
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<number | undefined>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleOrderNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/contact', {
      preselectedProduct: {
        product,
        color: selectedColor,
        size: selectedSize,
      },
    });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedColor, selectedSize, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <article className="group bg-white border border-[#F0DCE5] rounded-2xl sm:rounded-3xl overflow-hidden p-3 sm:p-4 flex flex-col justify-between bb-transition hover:shadow-lg hover:border-[#C21865]/40">
      {/* Image Frame */}
      <div className="relative aspect-square bg-[#FFF1F6]/55 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center p-2.5 sm:p-3 mb-3">
        <OptimizedImage
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          priority={priorityImage}
          sizes="(max-width: 640px) 45vw, 25vw"
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Quick Add to Cart button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute top-2 right-2 w-9 h-9 bg-white/95 hover:bg-[#A80050] active:scale-95 text-[#29151F] hover:text-white rounded-full shadow-sm border border-[#F0DCE5] flex items-center justify-center bb-transition cursor-pointer"
          aria-label={`Add ${product.name} (${selectedColor.name}) to cart`}
          title="Add to Cart"
        >
          {addedFeedback ? (
            <Check className="w-4 h-4 text-emerald-600 group-hover:text-white" />
          ) : (
            <ShoppingBag className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Product Info */}
      <div className="space-y-2.5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#29151F] leading-snug line-clamp-1 group-hover:text-[#A80050] bb-transition">
            {product.name}
          </h3>
          <p className="font-mono text-sm sm:text-base font-bold text-[#29151F] mt-0.5 tabular-nums">
            {formatNaira(product.price)}
          </p>
        </div>

        {/* Colour Swatches */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#786873]">
            <span>Colour:</span>
            <span className="font-semibold text-[#29151F]">{selectedColor.name}</span>
          </div>
          <div className="flex items-center flex-wrap gap-1.5" role="radiogroup" aria-label={`Colour options for ${product.name}`}>
            {product.colors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              const lightBg = ['White', 'Clear', 'Gold', 'Silver', 'Nude', 'Pink'].includes(color.name);
              return (
                <button
                  key={color.name}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(color);
                  }}
                  className={`w-6 h-6 rounded-full bb-transition relative flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-[#A80050] scale-110'
                      : 'hover:scale-105 border border-black/15'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                >
                  {isSelected && (
                    <Check className={`w-3 h-3 ${lightBg ? 'text-black' : 'text-white'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Conditional Shoe Sizes (36 - 41) */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
            <span className="text-[11px] text-[#786873] shrink-0 mr-0.5">Size:</span>
            {product.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                aria-pressed={selectedSize === sz}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(sz);
                }}
                className={`px-2 py-1 text-[11px] font-mono rounded-md border bb-transition cursor-pointer shrink-0 ${
                  selectedSize === sz
                    ? 'bg-[#A80050] text-white border-[#A80050] font-bold'
                    : 'bg-white text-[#29151F] border-[#F0DCE5] hover:border-[#A80050]'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-1 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleOrderNow}
            className="w-full py-2.5 px-3 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-xs font-bold tracking-wide rounded-full bb-transition shadow-xs cursor-pointer text-center min-h-[40px]"
          >
            Order Now
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full py-2 px-3 bg-[#FFF1F6] hover:bg-[#F8DDE8] active:scale-95 text-[#A80050] text-[11px] font-bold rounded-full bb-transition cursor-pointer text-center"
          >
            {addedFeedback ? 'Added to Cart ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
};
