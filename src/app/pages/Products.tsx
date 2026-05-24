import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products, stores, CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { Filter, ChevronDown, Star, ShoppingBag, LayoutGrid, List, ArrowLeft, RefreshCw, Heart, Grid3x3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, currentStoreId, addToFavorites, removeFromFavorites, isFavorite } = useCart();
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const storeId = searchParams.get('store');
  const categoryFilter = searchParams.get('category');

  const currentStore = useMemo(() => stores.find(s => s.id === storeId), [storeId]);

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => p.storeId === storeId);

    if (categoryFilter) {
      result = result.filter(p => p.category === categoryFilter);
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        // result.sort((a, b) => b.rating - a.rating); // Add rating if needed
        break;
      default:
        break;
    }

    return result;
  }, [storeId, categoryFilter, sortBy]);

  const categories = useMemo(() => {
    const storeProducts = products.filter(p => p.storeId === storeId);
    return Array.from(new Set(storeProducts.map(p => p.category)));
  }, [storeId]);

  if (!storeId || !currentStore) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-2xl font-bold text-neutral-900 mb-4">Please Select a Store</h2>
        <Link to="/" className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold">
          Go to Store Selection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Store Header */}
      <div className="bg-neutral-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link to="/" className="text-emerald-400 flex items-center hover:text-emerald-300 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              All Stores
            </Link>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="flex items-center">
              <div className="w-16 h-16 rounded-2xl bg-white overflow-hidden mr-4 border-2 border-emerald-500">
                <img src={currentStore.logo} alt={currentStore.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight">{currentStore.name}</h1>
                <p className="text-neutral-400 mt-2">Prep time: {currentStore.preparationTime}</p>
              </div>
            </div>
            {currentStoreId && currentStoreId !== storeId && (
              <div className="bg-amber-100/10 text-amber-400 px-4 py-2 rounded-xl border border-amber-400/20 text-sm">
                Careful: You have items from {currentStoreId.toUpperCase()} in your cart.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              {categoryFilter ? categoryFilter : 'Full Inventory'}
            </h2>
            <p className="mt-1 text-neutral-500">Showing {filteredProducts.length} items from {currentStore.name}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2 border rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-400'}`}
              >
                <LayoutGrid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-400'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            <div className="relative group">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-neutral-200 rounded-xl px-4 py-2 pr-10 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-4">Categories</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSearchParams({ store: storeId })}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${!categoryFilter ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-neutral-500 hover:bg-neutral-50'}`}
                  >
                    All Items
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSearchParams({ store: storeId, category: cat })}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${categoryFilter === cat ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-neutral-500 hover:bg-neutral-50'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={viewMode + categoryFilter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8" : "space-y-6"}
              >
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    className={`group bg-white rounded-2xl overflow-hidden border border-neutral-100 transition-all ${viewMode === 'grid' ? 'shadow-sm hover:shadow-lg' : 'flex items-center'}`}
                  >
                    <Link
                      to={`/products/${product.id}`}
                      className={`relative overflow-hidden bg-neutral-100 ${viewMode === 'grid' ? 'aspect-square w-full' : 'w-48 aspect-square flex-shrink-0'}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${!product.inStock ? 'grayscale opacity-50' : ''}`}
                      />
                      {!product.inStock && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                          <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Sold Out</span>
                        </div>
                      )}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          if (isFavorite(product.id)) {
                            removeFromFavorites(product.id);
                          } else {
                            addToFavorites(product);
                          }
                        }}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                          isFavorite(product.id)
                            ? 'bg-red-500 text-white'
                            : 'bg-white/80 text-neutral-400 hover:bg-white hover:text-red-500'
                        }`}
                      >
                        <Heart className={`h-5 w-5 ${isFavorite(product.id) ? 'fill-current' : ''}`} />
                      </button>
                    </Link>
                    <div className={`p-6 flex flex-col ${viewMode === 'grid' ? '' : 'flex-1'}`}>
                      <div className="mb-4">
                        <p className="text-xs text-emerald-600 font-bold mb-1">{product.category}</p>
                        <Link to={`/products/${product.id}`} className="text-lg font-bold text-neutral-900 group-hover:text-emerald-600 transition-colors">
                          {product.name}
                        </Link>
                      </div>
                      
                      <div className={`flex items-center justify-between mt-auto`}>
                        <span className="text-xl font-bold text-neutral-900">MWK {product.price.toLocaleString()}</span>
                        {product.inStock ? (
                          <button
                            onClick={() => addToCart(product)}
                            className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-md active:scale-95"
                          >
                            <ShoppingBag className="h-4 w-4 mr-2" />
                            Add
                          </button>
                        ) : (
                          <Link
                            to={`/products/${product.id}`}
                            className="flex items-center px-4 py-2 border border-emerald-600 text-emerald-600 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-all"
                          >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Substitutes
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}