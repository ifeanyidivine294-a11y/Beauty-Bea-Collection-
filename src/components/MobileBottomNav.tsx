import React from 'react';
import { Home, ShoppingBag, User, Phone } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

export const MobileBottomNav: React.FC = () => {
  const { currentPath, navigate } = useNavigation();

  const items = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/shop', label: 'Shop', icon: ShoppingBag },
    { path: '/about', label: 'About', icon: User },
    { path: '/contact', label: 'Contact', icon: Phone },
  ] as const;

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#F0DCE5] px-2 py-1.5 shadow-[0_-4px_16px_rgba(41,21,31,0.06)]"
    >
      <div className="grid grid-cols-4 gap-1">
        {items.map(({ path, label, icon: Icon }) => {
          const isActive = currentPath === path;
          return (
            <button
              key={path}
              type="button"
              onClick={() => navigate(path)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center py-1.5 min-h-[44px] rounded-xl bb-transition cursor-pointer ${
                isActive
                  ? 'text-[#A80050] bg-[#FFF1F6]'
                  : 'text-[#786873] hover:text-[#29151F] active:bg-[#FFF1F6]/50'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className={`text-[11px] mt-0.5 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
