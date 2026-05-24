import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { stores } from '../data/products';
import { Heart, ShoppingBag, Store as StoreIcon } from 'lucide-react';
import { motion } from 'motion/react';

export function Favorites() {
  const { favorites, addToCart, removeFromFavorites, isFavorite } = useCart();

  // Group favorites by store
  const favoritesByStore = useMemo(() => {
    const grouped: { [storeId: string]: typeof favorites } = {};
    favorites.forEach((fav) => {
      if (!grouped[fav.storeId]) {
        grouped[fav.storeId] = [];
      }
      grouped[fav.storeId].push(fav);
    });
    return grouped;
  }, [favorites]);

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <Heart className="h-12 w-12 text-red-200" />
        </div>
        <h2 className="text-3xl font-bold text-neutral-900 mb-4">No Favorites Yet</h2>
        <p className="text-neutral-500 mb-8 max-w-md">
          Start favoriting items you love by clicking the heart icon on product cards. They'll be saved here for easy access later!
        </p>
        <Link to="/" className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors">
          Browse Stores
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center mb-4">
            <Heart className="h-8 w-8 text-red-500 fill-current mr-3" />
            <h1 className="text-4xl font-bold text-neutral-900">My Favorites</h1>
          </div>
          <p className="text-neutral-500">
            You have {favorites.length} favorite {favorites.length === 1 ? 'item' : 'items'} across {Object.keys(favoritesByStore).length} {Object.keys(favoritesByStore).length === 1 ? 'store' : 'stores'}
          </p>
        </div>

        <div className="space-y-12">
          {Object.entries(favoritesByStore).map(([storeId, storeItems]) => {
            const store = stores.find((s) => s.id === storeId);
            if (!store) return null;

            return (
              <div key={storeId} className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-xl bg-neutral-100 overflow-hidden mr-4">
                      <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-neutral-900">{store.name}</h2>
                      <p className="text-sm text-neutral-500">{storeItems.length} favorite items</p>
                    </div>
                  </div>
                  <Link
                    to={`/products?store=${storeId}`}
                    className="flex items-center px-4 py-2 border border-emerald-600 text-emerald-600 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors"
                  >
                    <StoreIcon className="h-4 w-4 mr-2" />
                    Visit Store
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {storeItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-lg transition-all"
                    >
                      <Link to={`/products/${item.id}`} className="relative block aspect-square overflow-hidden bg-neutral-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            removeFromFavorites(item.id);
                          }}
                          className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full backdrop-blur-md transition-all hover:bg-red-600"
                        >
                          <Heart className="h-5 w-5 fill-current" />
                        </button>
                      </Link>
                      <div className="p-4">
                        <p className="text-xs text-emerald-600 font-bold mb-1">{item.category}</p>
                        <Link
                          to={`/products/${item.id}`}
                          className="text-sm font-bold text-neutral-900 group-hover:text-emerald-600 transition-colors line-clamp-2 mb-3"
                        >
                          {item.name}
                        </Link>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-neutral-900">MWK {item.price.toLocaleString()}</span>
                          <button
                            onClick={() => addToCart(item)}
                            className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all active:scale-95"
                            title="Add to cart"
                          >
                            <ShoppingBag className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
