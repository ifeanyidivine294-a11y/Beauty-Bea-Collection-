import React from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_CONFIG } from '../config/business';
import { useNavigation } from '../context/NavigationContext';
import { useStoreStatus } from '../utils/time';

export const Footer: React.FC = () => {
  const { navigate } = useNavigation();
  const storeStatus = useStoreStatus();

  return (
    <footer className="relative bg-gradient-to-b from-[#29151F] via-[#200E17] to-[#14080F] text-white pt-14 pb-24 md:pb-12 border-t border-[#3A222F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Contact Channels */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="cursor-pointer inline-block text-left"
              aria-label="Back to Home"
            >
              <Logo variant="dark" size="md" />
            </button>
            <p className="font-serif italic text-base text-[#F8DDE8]">
              Style. Confidence. You.
            </p>
            <p className="text-xs text-[#C7BCC3] leading-relaxed max-w-xs">
              Curated Nigerian fashion and beauty boutique offering handbags, footwear, jewelry, and fragrances.
            </p>

            {/* Real clickable communication channels */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={BUSINESS_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#A80050] bb-transition text-white text-xs font-semibold inline-flex items-center gap-1.5"
                aria-label="Message us on WhatsApp"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#A80050] bb-transition text-white text-xs font-semibold inline-flex items-center gap-1.5"
                aria-label="Send us an email"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-[#C7BCC3]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer py-0.5"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: 'All' })}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer py-0.5"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer py-0.5"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer py-0.5"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop Categories */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold tracking-wider text-white">
              Shop Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-[#C7BCC3]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: 'Bags' })}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer text-left py-0.5"
                >
                  Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: 'Shoes' })}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer text-left py-0.5"
                >
                  Shoes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: 'Jewelry' })}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer text-left py-0.5"
                >
                  Jewelry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: 'Perfumes' })}
                  className="hover:text-[#F8DDE8] bb-transition cursor-pointer text-left py-0.5"
                >
                  Perfumes
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold tracking-wider text-white">
              Contact Us
            </h4>
            <ul className="space-y-3 text-xs text-[#C7BCC3]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F8DDE8] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={BUSINESS_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8DDE8] bb-transition text-white font-medium"
                >
                  {BUSINESS_CONFIG.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F8DDE8] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="hover:text-[#F8DDE8] bb-transition break-all"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F8DDE8] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block">{BUSINESS_CONFIG.hours.display} (Africa/Lagos)</span>
                  <span className="inline-flex items-center gap-1.5 mt-1 font-semibold">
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
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8DDE8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.town}, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C7BCC3]">
          <p>© 2026 Beauty Bea Collection. All rights reserved.</p>
          <p className="font-serif italic text-sm text-[#F8DDE8]">
            Look Elegant. Feel Beautiful.
          </p>
        </div>
      </div>
    </footer>
  );
};
