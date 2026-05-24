import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, stores } from '../data/products';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { Star, ShoppingBag, Heart, Share2, Check, ShieldCheck, Truck, RefreshCcw, ArrowLeft, Plus, Minus, AlertCircle, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart, currentStoreId } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const store = useMemo(() => stores.find(s => s.id === product?.storeId), [product]);
  
  const substituteProducts = useMemo(() => {
    if (!product?.substitutes) return [];
    return products.filter(p => product.substitutes?.includes(p.id));
  }, [product]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-2xl font-bold text-neutral-900 mb-4">Product Not Found</h2>
        <p className="text-neutral-500 mb-8">The product you are looking for doesn't exist or has been removed.</p>
        <Link to="/" className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (currentStoreId && product.storeId !== currentStoreId) {
      toast.error(`You have items from ${currentStoreId.toUpperCase()} in your cart.`, {
        description: `Please clear your current cart or checkout first.`
      });
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to={`/products?store=${product.storeId}`} className="inline-flex items-center text-sm font-bold text-neutral-500 hover:text-emerald-600 mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {store?.name}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div
              layoutId={`img-${product.id}`}
              className="aspect-square bg-neutral-100 rounded-3xl overflow-hidden border border-neutral-100 shadow-sm relative"
            >
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-cover object-center ${!product.inStock ? 'grayscale opacity-50' : ''}`}
              />
              {!product.inStock && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <div className="bg-red-500 text-white px-6 py-2 rounded-full font-bold uppercase tracking-widest text-sm shadow-xl">Sold Out</div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="border-b border-neutral-100 pb-8 mb-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-bold text-emerald-600 tracking-widest uppercase mb-2">{product.category} • {store?.name}</p>
                  <h1 className="text-4xl font-bold text-neutral-900 tracking-tight">{product.name}</h1>
                </div>
                <div className="flex space-x-2">
                  <button className="p-3 border border-neutral-200 rounded-2xl hover:bg-neutral-50 transition-colors">
                    <Heart className="h-5 w-5 text-neutral-400" />
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center text-emerald-600 text-sm font-bold">
                  {product.inStock ? (
                    <><Check className="h-4 w-4 mr-1" /> In Stock</>
                  ) : (
                    <><AlertCircle className="h-4 w-4 mr-1 text-red-500" /> <span className="text-red-500">Temporarily Sold Out</span></>
                  )}
                </div>
                <span className="text-neutral-300">|</span>
                <div className="flex items-center text-sm text-neutral-500">
                  <Clock className="h-4 w-4 mr-1" /> Preparation: {store?.preparationTime}
                </div>
              </div>

              <div className="text-3xl font-bold text-neutral-900">
                MWK {product.price.toLocaleString()}
              </div>
            </div>

            <div className="space-y-8 mb-10">
              <div>
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-4">Description</h3>
                <p className="text-neutral-600 leading-relaxed">{product.description}</p>
              </div>

              {product.inStock ? (
                <div className="flex items-center space-x-6">
                  <div className="flex items-center border border-neutral-200 rounded-2xl overflow-hidden h-14 bg-neutral-50">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 hover:bg-neutral-100 h-full border-r border-neutral-200 transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-6 font-bold text-neutral-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 hover:bg-neutral-100 h-full border-l border-neutral-200 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-emerald-600 text-white h-14 rounded-2xl font-bold flex items-center justify-center hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 active:scale-95"
                  >
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Add to Collection List
                  </button>
                </div>
              ) : (
                <div className="bg-neutral-50 p-6 rounded-3xl border border-neutral-200">
                  <div className="flex items-start mb-6">
                    <div className="p-2 bg-amber-100 rounded-lg mr-4">
                      <RefreshCcw className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900">Stock Replacement</h4>
                      <p className="text-sm text-neutral-500 mt-1">This item is sold out. We recommend these similar products available in {store?.name}.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {substituteProducts.map((sub) => (
                      <div key={sub.id} className="flex items-center justify-between p-3 bg-white border border-neutral-100 rounded-xl">
                        <div className="flex items-center">
                          <img src={sub.image} alt={sub.name} className="w-10 h-10 object-cover rounded-lg mr-3" />
                          <div>
                            <p className="text-sm font-bold text-neutral-900">{sub.name}</p>
                            <p className="text-xs text-neutral-500">MWK {sub.price.toLocaleString()}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => addToCart(sub)}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          <Plus className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                    {substituteProducts.length === 0 && (
                      <p className="text-xs text-neutral-400 italic">Checking inventory for more similar items...</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-neutral-100">
              <div className="flex items-start">
                <div className="p-3 bg-emerald-50 rounded-2xl mr-4 text-emerald-600">
                  <ShoppingCart className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900">Click & Collect</h4>
                  <p className="text-sm text-neutral-500 mt-1">Pick up in store for free once prepared.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-3 bg-blue-50 rounded-2xl mr-4 text-blue-600">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900">Delivery Option</h4>
                  <p className="text-sm text-neutral-500 mt-1">Available at checkout for a small fee.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
