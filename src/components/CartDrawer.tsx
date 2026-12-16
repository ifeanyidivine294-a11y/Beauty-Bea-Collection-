import React, { useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { formatNaira } from '../utils/currency';
import { OptimizedImage } from './OptimizedImage';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalItems,
  } = useCart();
  const { navigate } = useNavigation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/contact');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div
        className="fixed inset-0 bg-[#29151F]/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-[#F0DCE5]">
          <div className="p-5 sm:p-6 border-b border-[#F0DCE5] flex items-center justify-between bg-[#FFF1F6]/60">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#A80050]" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-bold text-[#29151F]">
                Your Cart
              </h2>
              <span className="text-xs px-2.5 py-0.5 bg-white border border-[#F0DCE5] rounded-full text-[#786873] font-semibold tabular-nums">
                {totalItems}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2.5 text-[#786873] hover:text-[#29151F] hover:bg-white rounded-full bb-transition cursor-pointer"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FFF1F6]/30">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F8DDE8] flex items-center justify-center text-[#A80050]">
                  <ShoppingBag className="w-8 h-8" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-semibold text-[#29151F]">
                    Your cart is empty
                  </h3>
                  <p className="text-xs text-[#786873] max-w-xs">
                    Explore our handbags, footwear, jewelry, and fragrances.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/shop');
                  }}
                  className="mt-2 px-6 py-3 bg-[#A80050] hover:bg-[#8B0042] text-white text-xs font-bold tracking-wider uppercase rounded-full bb-transition shadow-sm cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 sm:p-4 bg-white border border-[#F0DCE5] rounded-2xl flex gap-3.5 sm:gap-4 bb-transition hover:shadow-xs"
                >
                  <div className="w-20 h-20 bg-[#FFF1F6] rounded-xl overflow-hidden shrink-0 border border-[#F0DCE5] flex items-center justify-center p-1.5">
                    <OptimizedImage
                      src={item.product.image}
                      alt={item.product.name}
                      width={120}
                      height={120}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-[#29151F] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#786873] hover:text-[#A80050] p-1.5 bb-transition cursor-pointer"
                          title="Remove item"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs text-[#786873]">
                        <span className="flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 rounded-full border border-black/15 inline-block shrink-0"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                          <span>{item.selectedColor.name}</span>
                        </span>
                        {item.selectedSize && <span>· Size {item.selectedSize}</span>}
                      </div>

                      <p className="font-mono text-sm font-bold text-[#A80050] mt-1 tabular-nums">
                        {formatNaira(item.product.price)}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center border border-[#F0DCE5] rounded-lg bg-[#FFF1F6] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 text-[#786873] hover:text-[#29151F] hover:bg-white bb-transition cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#29151F] font-mono tabular-nums min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 text-[#786873] hover:text-[#29151F] hover:bg-white bb-transition cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-semibold text-xs text-[#29151F] font-mono tabular-nums">
                        {formatNaira(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-5 sm:p-6 bg-white border-t border-[#F0DCE5] space-y-3.5">
              <div className="flex items-center justify-between text-base font-bold text-[#29151F]">
                <span>Subtotal:</span>
                <span className="font-mono tabular-nums text-lg text-[#A80050]">
                  {formatNaira(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 bg-[#A80050] hover:bg-[#8B0042] active:scale-[0.99] text-white text-xs font-bold tracking-wider uppercase rounded-full bb-transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/shop');
                }}
                className="w-full py-1.5 text-center text-xs text-[#786873] hover:text-[#A80050] font-semibold cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
