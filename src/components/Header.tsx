import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Clock, Phone, Mail, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { useStoreStatus } from '../utils/time';
import { BUSINESS_CONFIG } from '../config/business';
import { SearchModal } from './SearchModal';

export const Header: React.FC = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const { currentPath, navigate } = useNavigation();
  const storeStatus = useStoreStatus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Business Info Strip (Non-sticky so mobile sticky height stays minimal) */}
      <div className="bg-gradient-to-r from-[#5B002B] via-[#7A003A] to-[#5B002B] text-white text-[11px] sm:text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Clock className="w-3.5 h-3.5 text-[#F8DDE8] shrink-0" aria-hidden="true" />
            <span className="truncate">{BUSINESS_CONFIG.hours.display}</span>
            <span aria-hidden="true" className="text-white/40">|</span>
            <span
              className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap shrink-0"
              title={`Africa/Lagos Time: ${storeStatus.lagosTimeFormatted}`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  storeStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                }`}
                aria-hidden="true"
              />
              <span className={storeStatus.isOpen ? 'text-emerald-300' : 'text-amber-200'}>
                {storeStatus.isOpen ? 'Open Now' : 'Closed'}
              </span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 shrink-0">
            <a
              href={BUSINESS_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#F8DDE8]" aria-hidden="true" />
              <span>WhatsApp: {BUSINESS_CONFIG.whatsappNumber}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#F8DDE8]" aria-hidden="true" />
              <span>Email: {BUSINESS_CONFIG.email}</span>
            </a>
          </div>

          <a
            href={BUSINESS_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden inline-flex items-center gap-1 text-[#F8DDE8] hover:text-white font-semibold whitespace-nowrap shrink-0"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#F0DCE5] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#A80050] rounded-lg cursor-pointer shrink-0"
            aria-label="Beauty Bea Collection Home"
          >
            <Logo size="md" />
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium" aria-label="Primary Navigation">
            {[
              { path: '/', label: 'Home' },
              { path: '/shop', label: 'Shop' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' },
            ].map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavClick(item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 relative whitespace-nowrap shrink-0 bb-transition cursor-pointer ${
                    isActive
                      ? 'text-[#A80050] font-bold'
                      : 'text-[#29151F] hover:text-[#A80050]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#A80050] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search, Cart & CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 text-[#29151F] hover:text-[#A80050] hover:bg-[#FFF1F6] active:scale-95 rounded-full bb-transition cursor-pointer"
              aria-label="Search collection"
              title="Search collection"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-[#29151F] hover:text-[#A80050] hover:bg-[#FFF1F6] active:scale-95 rounded-full bb-transition cursor-pointer"
              aria-label={`Shopping bag with ${totalItems} items`}
              title="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#A80050] text-white text-[10px] font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center shadow-sm tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/shop')}
              className="hidden lg:inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-xs font-bold tracking-wide rounded-full shadow-sm bb-transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Shop the Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 text-[#29151F] hover:text-[#A80050] hover:bg-[#FFF1F6] active:scale-95 rounded-lg bb-transition cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FFF1F6] border-b border-[#F0DCE5] px-4 py-5 shadow-xl space-y-3">
            <nav className="flex flex-col gap-1.5 text-base font-medium" aria-label="Mobile Navigation">
              {[
                { path: '/', label: 'Home' },
                { path: '/shop', label: 'Shop Collection' },
                { path: '/about', label: 'About Us' },
                { path: '/contact', label: 'Contact & Order' },
              ].map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNavClick(item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-left py-3 px-4 rounded-xl min-h-[44px] bb-transition cursor-pointer ${
                      isActive
                        ? 'bg-[#A80050] text-white font-bold shadow-xs'
                        : 'text-[#29151F] bg-white/70 hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#F0DCE5] flex flex-col gap-2 text-xs text-[#786873]">
              <a
                href={BUSINESS_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2.5 px-4 bg-white rounded-xl border border-[#F0DCE5] text-[#29151F] font-semibold"
              >
                <span>WhatsApp Support</span>
                <span className="text-[#A80050]">{BUSINESS_CONFIG.whatsappNumber}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
