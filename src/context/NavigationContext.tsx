import React, { createContext, useContext, useState, useEffect } from 'react';
import { PageRoute, PreselectedProduct } from '../types';

interface NavigationContextType {
  currentPath: PageRoute;
  selectedShopCategory: string;
  setSelectedShopCategory: (cat: string) => void;
  preselectedProduct: PreselectedProduct | null;
  setPreselectedProduct: (val: PreselectedProduct | null) => void;
  navigate: (
    to: PageRoute | string,
    options?: {
      category?: string;
      preselectedProduct?: PreselectedProduct;
    }
  ) => void;
}

const ROUTE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Beauty Bea Collection — Elegance in Every Detail',
    description:
      'Discover timeless handbags, stylish shoes, elegant jewelry, and captivating perfumes from Beauty Bea Collection in Nigeria.',
  },
  '/shop': {
    title: 'Shop Collection — Beauty Bea Collection',
    description:
      'Browse our curated collection of luxury handbags, footwear, jewelry, and fragrances with Nigerian Naira pricing and easy WhatsApp ordering.',
  },
  '/about': {
    title: 'About Us — Beauty Bea Collection',
    description:
      'Learn about Beauty Bea Collection, our fashion and beauty boutique philosophy, and our leadership.',
  },
  '/contact': {
    title: 'Contact & Order — Beauty Bea Collection',
    description:
      'Place your Beauty Bea Collection order via WhatsApp, calculate Nigerian waybill fees or schedule office pickup.',
  },
};

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const normalizePath = (p: string): PageRoute => {
    if (p.includes('/shop')) return '/shop';
    if (p.includes('/about')) return '/about';
    if (p.includes('/contact')) return '/contact';
    return '/';
  };

  const [currentPath, setCurrentPath] = useState<PageRoute>(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });

  const [selectedShopCategory, setSelectedShopCategory] = useState<string>('All');
  const [preselectedProduct, setPreselectedProduct] = useState<PreselectedProduct | null>(null);

  // Sync page title & meta description on route change
  useEffect(() => {
    const meta = ROUTE_META[currentPath];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (
    to: PageRoute | string,
    options?: {
      category?: string;
      preselectedProduct?: PreselectedProduct;
    }
  ) => {
    const normalized = normalizePath(to);
    if (options?.category) {
      setSelectedShopCategory(options.category);
    }
    if (options?.preselectedProduct) {
      setPreselectedProduct(options.preselectedProduct);
    }
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <NavigationContext.Provider
      value={{
        currentPath,
        selectedShopCategory,
        setSelectedShopCategory,
        preselectedProduct,
        setPreselectedProduct,
        navigate,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export function useNavigation(): NavigationContextType {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
