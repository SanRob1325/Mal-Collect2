import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';
import { promotions, Promotion } from '../data/promotions';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
  storeId: string;
  substituteAccepted: boolean;
}

export interface FavoriteItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  storeId: string;
  description: string;
  inStock: boolean;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  currentStoreId: string | null;
  toggleSubstitute: (productId: string) => void;
  favorites: FavoriteItem[];
  addToFavorites: (product: any) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  appliedPromotions: Promotion[];
  discountAmount: number;
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentStoreId, setCurrentStoreId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  const addToCart = (product: any) => {
    // Enforcement: One store at a time
    if (currentStoreId && product.storeId !== currentStoreId) {
      toast.error(`You have items from another store in your cart. Checkout or clear cart first.`, {
        description: `Your cart contains items from ${currentStoreId.toUpperCase()}.`
      });
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      if (!currentStoreId) setCurrentStoreId(product.storeId);
      return [...prev, { ...product, quantity: 1, substituteAccepted: true }];
    });
    toast.success(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const filtered = prev.filter((item) => item.id !== productId);
      if (filtered.length === 0) setCurrentStoreId(null);
      return filtered;
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const toggleSubstitute = (productId: string) => {
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, substituteAccepted: !item.substituteAccepted } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setCurrentStoreId(null);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Calculate applicable promotions
  const appliedPromotions: Promotion[] = promotions.filter((promo) => {
    if (!promo.isActive || !promo.autoApply) return false;
    if (new Date() > promo.validUntil) return false;
    if (!currentStoreId || !promo.applicableStores.includes(currentStoreId)) return false;
    if (promo.minPurchase && cartTotal < promo.minPurchase) return false;
    
    // Check if categories match
    if (promo.applicableCategories && promo.applicableCategories.length > 0) {
      const cartCategories = cart.map(item => item.category);
      const hasMatchingCategory = promo.applicableCategories.some(cat => cartCategories.includes(cat));
      if (!hasMatchingCategory) return false;
    }
    
    return true;
  });

  // Calculate discount amount
  const discountAmount = appliedPromotions.reduce((total, promo) => {
    if (promo.discountType === 'percentage') {
      // For category-specific promotions, only discount applicable items
      if (promo.applicableCategories && promo.applicableCategories.length > 0) {
        const categoryTotal = cart
          .filter(item => promo.applicableCategories?.includes(item.category))
          .reduce((sum, item) => sum + item.price * item.quantity, 0);
        return total + (categoryTotal * promo.discountValue / 100);
      }
      return total + (cartTotal * promo.discountValue / 100);
    } else if (promo.discountType === 'fixed') {
      return total + promo.discountValue;
    }
    return total;
  }, 0);

  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const addToFavorites = (product: any) => {
    setFavorites((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev;
      }
      return [...prev, { ...product, description: '', inStock: true }];
    });
    toast.success(`${product.name} added to favorites!`);
  };

  const removeFromFavorites = (productId: string) => {
    setFavorites((prev) => {
      const filtered = prev.filter((item) => item.id !== productId);
      return filtered;
    });
  };

  const isFavorite = (productId: string) => {
    return favorites.some((item) => item.id === productId);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        itemCount,
        currentStoreId,
        toggleSubstitute,
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        appliedPromotions,
        discountAmount,
        finalTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}