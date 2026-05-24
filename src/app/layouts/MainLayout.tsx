import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Github, Twitter, Instagram, Facebook, MapPin, Store, Bell, User, LogOut, Terminal, LayoutDashboard, Heart, Tag, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { stores } from '../data/products';
import { motion, AnimatePresence } from 'motion/react';

export function MainLayout() {
  const { itemCount, cart, removeFromCart, updateQuantity, cartTotal, currentStoreId, toggleSubstitute, favorites, appliedPromotions, discountAmount, finalTotal } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStoreDropdownOpen, setIsStoreDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const currentStore = stores.find(s => s.id === currentStoreId);

  const handleProfileClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      if (user?.role === 'DEVELOPER') navigate('/admin');
      else if (user?.role === 'STORE_OWNER') navigate('/dashboard');
      else navigate('/profile');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans overflow-x-hidden">
      {/* Top Banner */}
      <div className="bg-emerald-600 text-white text-center py-2 text-xs font-bold uppercase tracking-widest">
        Groceries • Building Materials • Wholesale — Click & Collect across Malawi
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <button
                onClick={toggleMenu}
                aria-label="Open menu"
                className="inline-flex items-center justify-center p-2 rounded-xl text-neutral-400 hover:text-emerald-600 hover:bg-emerald-50 lg:hidden transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
              <Link to="/" className="flex-shrink-0 flex items-center ml-4 lg:ml-0">
                <span className="text-3xl font-black tracking-tighter text-emerald-600">MAL-COLLECT</span>
              </Link>
              <div className="hidden lg:ml-12 lg:flex lg:space-x-8">
                <div className="relative">
                  <button
                    onClick={() => setIsStoreDropdownOpen(!isStoreDropdownOpen)}
                    className="flex items-center text-neutral-500 hover:text-emerald-600 px-3 py-2 text-sm font-bold transition-colors"
                  >
                    Find a Store
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isStoreDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isStoreDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-neutral-100 py-2 z-50">
                      <div className="px-4 py-2 text-xs font-black text-neutral-400 uppercase tracking-widest">Grocery Stores</div>
                      {stores.filter(s => s.category === 'grocery').map(store => (
                        <Link
                          key={store.id}
                          to={`/products?store=${store.id}`}
                          onClick={() => setIsStoreDropdownOpen(false)}
                          className="block px-4 py-2 text-sm font-bold text-neutral-900 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                        >
                          {store.name}
                        </Link>
                      ))}
                      <div className="px-4 py-2 text-xs font-black text-neutral-400 uppercase tracking-widest mt-2">Building Materials</div>
                      {stores.filter(s => s.category === 'building').map(store => (
                        <Link
                          key={store.id}
                          to={`/products?store=${store.id}`}
                          onClick={() => setIsStoreDropdownOpen(false)}
                          className="block px-4 py-2 text-sm font-bold text-neutral-900 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                        >
                          {store.name}
                        </Link>
                      ))}
                      <div className="px-4 py-2 text-xs font-black text-neutral-400 uppercase tracking-widest mt-2">Wholesale</div>
                      {stores.filter(s => s.category === 'warehouse').map(store => (
                        <Link
                          key={store.id}
                          to={`/products?store=${store.id}`}
                          onClick={() => setIsStoreDropdownOpen(false)}
                          className="block px-4 py-2 text-sm font-bold text-neutral-900 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          {store.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link to="/promotions" className="text-neutral-500 hover:text-emerald-600 px-3 py-2 text-sm font-bold transition-colors">Promotions</Link>
              </div>
            </div>
            <div className="flex items-center space-x-2 md:space-x-4">
              {user?.role === 'DEVELOPER' && (
                <Link to="/admin" className="p-3 text-emerald-600 bg-emerald-50 rounded-xl transition-colors hidden md:flex" title="Admin Control">
                  <Terminal className="h-6 w-6" />
                </Link>
              )}
              {user?.role === 'STORE_OWNER' && (
                <Link to="/dashboard" className="p-3 text-blue-600 bg-blue-50 rounded-xl transition-colors hidden md:flex" title="Store Dashboard">
                  <LayoutDashboard className="h-6 w-6" />
                </Link>
              )}
              <button aria-label="Notifications" className="p-3 text-neutral-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors relative">
                <Bell className="h-6 w-6" />
              </button>
              <Link to="/favorites" className="p-3 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors relative">
                <Heart className="h-6 w-6" />
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-black leading-none text-white bg-red-500 rounded-full shadow-lg border-2 border-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <button onClick={toggleCart} className="flex flex-col items-center justify-center p-3 text-neutral-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl relative transition-colors gap-1">
                <div className="relative">
                  <ShoppingCart className="h-6 w-6" />
                  {itemCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-black leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full shadow-lg border-2 border-white">
                      {itemCount}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">Cart</span>
              </button>
              <button 
                onClick={handleProfileClick}
                className="hidden sm:flex items-center px-5 py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
              >
                <User className="h-4 w-4 mr-2" />
                {isAuthenticated ? user?.name.split(' ')[0] : 'Sign In'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={toggleMenu} />
            <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-6 py-8 border-b">
                <span className="text-2xl font-black text-emerald-600">Menu</span>
                <button onClick={toggleMenu} aria-label="Close menu" className="p-3 bg-neutral-50 rounded-xl"><X /></button>
              </div>
              <div className="flex-1 overflow-y-auto py-8 px-6 space-y-2">
                <Link to="/" onClick={toggleMenu} className="flex items-center p-4 text-lg font-bold text-neutral-900 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-all">
                  <Store className="h-5 w-5 mr-3" /> Find Stores
                </Link>
                <Link to="/promotions" onClick={toggleMenu} className="flex items-center p-4 text-lg font-bold text-neutral-900 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                  <Tag className="h-5 w-5 mr-3" /> Promotions
                </Link>
                <div className="pt-6 pb-2 px-4 text-xs font-black text-neutral-400 uppercase tracking-widest">Available Stores</div>
                <Link to="/products?store=chipiku" onClick={toggleMenu} className="flex items-center p-4 text-lg font-bold text-neutral-900 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-all">Chipiku Plus</Link>
                <Link to="/products?store=shoprite" onClick={toggleMenu} className="flex items-center p-4 text-lg font-bold text-neutral-900 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-all">ShopRite</Link>
                <Link to="/products?store=sana" onClick={toggleMenu} className="flex items-center p-4 text-lg font-bold text-neutral-900 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-all">SANA</Link>
              </div>
              <div className="p-6 border-t">
                <button className="w-full flex items-center justify-center py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-50">
                  <User className="h-5 w-5 mr-2" />
                  Sign In / Create Account
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[70] overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
              onClick={toggleCart}
            />
            <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-screen max-w-md"
              >
                <div className="flex h-full flex-col bg-white shadow-2xl rounded-l-[2rem]">
                  <div className="flex items-center justify-between p-8 border-b">
                    <div>
                      <h2 className="text-2xl font-black text-neutral-900">Your Basket</h2>
                      {currentStore && (
                        <p className="text-sm text-emerald-600 font-bold mt-1">Shopping from {currentStore.name}</p>
                      )}
                    </div>
                    <button onClick={toggleCart} aria-label="Close cart" className="p-3 text-neutral-400 hover:bg-neutral-50 rounded-2xl transition-all">
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Delivery & Collection Notice */}
                  <div className="px-8 pt-6 pb-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3"></div>
                        <p className="text-sm font-bold text-blue-900">
                          <span className="text-blue-600">Delivery:</span> Minimum spend MWK 30,000
                        </p>
                      </div>
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-emerald-500 rounded-full mt-1.5 mr-3"></div>
                        <p className="text-sm font-bold text-emerald-900">
                          <span className="text-emerald-600">Collection:</span> No minimum spend required
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {cart.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="w-24 h-24 bg-neutral-50 rounded-full flex items-center justify-center mb-6">
                          <ShoppingCart className="h-10 w-10 text-neutral-200" />
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">No items yet</h3>
                        <p className="text-neutral-500 max-w-[200px]">Add some local groceries to start your collection order.</p>
                        <button
                          onClick={() => { toggleCart(); }}
                          className="mt-8 px-8 py-3 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-all shadow-xl"
                        >
                          Explore Stores
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        <ul className="divide-y divide-neutral-100">
                          {cart.map((item) => (
                            <li key={item.id} className="py-6 flex flex-col">
                              <div className="flex">
                                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-50 p-1">
                                  <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-xl" />
                                </div>
                                <div className="ml-5 flex-1 flex flex-col">
                                  <div>
                                    <div className="flex justify-between text-base font-bold text-neutral-900 mb-1 leading-tight">
                                      <h3>{item.name}</h3>
                                      <p className="ml-4">MWK {item.price.toLocaleString()}</p>
                                    </div>
                                    <p className="text-xs text-emerald-600 font-black uppercase tracking-widest">{item.category}</p>
                                  </div>
                                  <div className="flex flex-1 items-end justify-between">
                                    <div className="flex items-center bg-neutral-50 rounded-xl overflow-hidden h-10 border border-neutral-100">
                                      <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="px-3 hover:bg-neutral-100 h-full font-bold"
                                      >-</button>
                                      <span className="px-3 font-black text-sm">{item.quantity}</span>
                                      <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="px-3 hover:bg-neutral-100 h-full font-bold"
                                      >+</button>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(item.id)}
                                      className="text-xs font-black text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition-all"
                                    >
                                      REMOVE
                                    </button>
                                  </div>
                                </div>
                              </div>
                              {/* Substitutions Option */}
                              <div className="mt-4 px-4 py-3 bg-amber-50 rounded-xl flex items-center justify-between border border-amber-100">
                                <div className="flex items-center">
                                  <input 
                                    type="checkbox" 
                                    checked={item.substituteAccepted} 
                                    onChange={() => toggleSubstitute(item.id)}
                                    aria-label={`Allow replacement for ${item.name}`}
                                    className="w-4 h-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                                  />
                                  <span className="ml-3 text-xs font-bold text-amber-900">Allow similar replacement</span>
                                </div>
                                <div className="text-[10px] text-amber-600 font-bold uppercase tracking-widest">Recommended</div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="border-t border-neutral-100 p-8 bg-neutral-50 rounded-bl-[2rem]">
                      <div className="space-y-3 mb-8">
                        <div className="flex justify-between text-base text-neutral-500">
                          <p className="font-medium">Subtotal</p>
                          <p className="font-bold">MWK {cartTotal.toLocaleString()}</p>
                        </div>
                        {appliedPromotions.length > 0 && (
                          <>
                            {appliedPromotions.map((promo) => (
                              <div key={promo.id} className="flex justify-between items-center text-sm">
                                <div className="flex items-center text-emerald-600">
                                  <Tag className="h-4 w-4 mr-2" />
                                  <span className="font-bold">{promo.title}</span>
                                </div>
                                <span className="font-bold text-emerald-600">-MWK {(promo.discountType === 'percentage' 
                                  ? (promo.applicableCategories && promo.applicableCategories.length > 0
                                    ? cart.filter(item => promo.applicableCategories?.includes(item.category)).reduce((sum, item) => sum + item.price * item.quantity, 0) * promo.discountValue / 100
                                    : cartTotal * promo.discountValue / 100)
                                  : promo.discountValue).toLocaleString()}</span>
                              </div>
                            ))}
                          </>
                        )}
                        {discountAmount > 0 && (
                          <div className="pt-3 border-t border-neutral-200">
                            <div className="flex justify-between text-base font-bold text-emerald-600">
                              <p>Total Savings</p>
                              <p>-MWK {discountAmount.toLocaleString()}</p>
                            </div>
                          </div>
                        )}
                        <div className="flex justify-between text-2xl font-black text-neutral-900 pt-3 border-t border-neutral-200">
                          <p>Total</p>
                          <p>MWK {finalTotal.toLocaleString()}</p>
                        </div>
                      </div>
                      <Link
                        to="/checkout"
                        onClick={toggleCart}
                        className="flex items-center justify-center rounded-2xl bg-emerald-600 px-8 py-5 text-lg font-black text-white shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all w-full active:scale-[0.98]"
                      >
                        Proceed to Checkout
                      </Link>
                      <p className="mt-6 text-center text-xs text-neutral-400 font-bold">Secure Click & Collect platform for Malawi</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-neutral-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-1">
              <span className="text-3xl font-black tracking-tighter text-emerald-500">MAL-COLLECT</span>
              <p className="mt-6 text-neutral-400 leading-relaxed text-sm">Empowering Malawi with a seamless Click & Collect experience across groceries, building materials, and wholesale supplies.</p>
              <div className="flex space-x-4 mt-8">
                <Link to="#" className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center hover:bg-emerald-600 transition-all"><Facebook className="h-5 w-5" /></Link>
                <Link to="#" className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center hover:bg-emerald-600 transition-all"><Instagram className="h-5 w-5" /></Link>
                <Link to="#" className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center hover:bg-emerald-600 transition-all"><Twitter className="h-5 w-5" /></Link>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-neutral-500">Partner Stores</h3>
              <ul className="space-y-4 font-bold text-neutral-300">
                <li><Link to="/products?store=chipiku" className="hover:text-emerald-500 transition-colors">Chipiku Plus</Link></li>
                <li><Link to="/products?store=shoprite" className="hover:text-emerald-500 transition-colors">ShopRite Malawi</Link></li>
                <li><Link to="/products?store=sana" className="hover:text-emerald-500 transition-colors">SANA Marketplace</Link></li>
                <li><Link to="#" className="text-emerald-500/50 italic pointer-events-none">Coming Soon: Ekhaya</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-neutral-500">How it Works</h3>
              <ul className="space-y-4 font-bold text-neutral-300">
                <li><Link to="#" className="hover:text-emerald-500 transition-colors">Order Tracking</Link></li>
                <li><Link to="#" className="hover:text-emerald-500 transition-colors">Payment Methods</Link></li>
                <li><Link to="#" className="hover:text-emerald-500 transition-colors">Collection Points</Link></li>
                <li><Link to="#" className="hover:text-emerald-500 transition-colors">Merchant Login</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-neutral-500">Support</h3>
              <p className="text-neutral-400 text-sm mb-6 font-medium">Have issues with an order? Contact our Lilongwe-based support team.</p>
              <a href="tel:+265888123456" className="text-xl font-black text-emerald-500">+265 888 123 456</a>
            </div>
          </div>
          
          <div className="pt-12 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-neutral-500 uppercase tracking-widest gap-6">
            <p>© 2026 MAL-COLLECT. Developed for the Heart of Africa.</p>
            <div className="flex space-x-8">
              <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}