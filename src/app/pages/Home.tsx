import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Star, ShoppingBag, Shield, Bell, User, Package, Hammer, Warehouse, ChevronDown, ChevronUp } from 'lucide-react';
import { stores } from '../data/products';
import { motion } from 'motion/react';
import { FAQSection } from '../components/FAQSection';

export function Home() {
  const navigate = useNavigate();

  const groceryStores = stores.filter(s => s.category === 'grocery');
  const buildingStores = stores.filter(s => s.category === 'building');
  const warehouseStores = stores.filter(s => s.category === 'warehouse');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-emerald-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000"
            alt="Malawian Market"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Click & Collect in Malawi</h1>
            <p className="text-xl text-emerald-100 mb-8 max-w-lg">Shop groceries, building materials, and wholesale supplies. Pick up when ready. No more long queues.</p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.getElementById('stores')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-emerald-900 bg-white hover:bg-emerald-50 transition-colors"
              >
                Browse All Stores
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Store Categories */}
      <section id="stores" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Choose Your Store Category</h2>
            <p className="text-neutral-500">Select from groceries, building materials, or wholesale distributors</p>
          </div>

          {/* Grocery Stores Section */}
          <div className="mb-20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mr-4">
                <ShoppingBag className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-neutral-900">Grocery Stores</h3>
                <p className="text-sm text-neutral-500">Fresh food, household items, and everyday essentials</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {groceryStores.map((store) => (
                <Link
                  key={store.id}
                  to={`/products?store=${store.id}`}
                  className="block"
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-neutral-100 cursor-pointer h-full"
                  >
                    <div className="h-40 overflow-hidden bg-neutral-100">
                      <img src={store.logo} alt={store.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="text-lg font-bold text-neutral-900 leading-tight">{store.name}</h4>
                        <div className="flex items-center bg-emerald-50 px-2 py-1 rounded text-emerald-700">
                          <Star className="h-3 w-3 fill-current mr-1" />
                          <span className="text-xs font-bold">{store.rating}</span>
                        </div>
                      </div>
                      <p className="text-neutral-500 text-xs mb-4 line-clamp-2">{store.description}</p>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-xs text-neutral-600">
                          <Clock className="h-3 w-3 mr-2 text-emerald-600" />
                          {store.preparationTime}
                        </div>
                        <div className="flex items-center text-xs text-neutral-600">
                          <MapPin className="h-3 w-3 mr-2 text-emerald-600" />
                          {store.locations[0]}
                        </div>
                      </div>

                      <div className="flex items-center justify-center w-full py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors">
                        Start Shopping
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Building Materials Section */}
          <div className="mb-20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mr-4">
                <Hammer className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-neutral-900">Building Materials & Hardware</h3>
                <p className="text-sm text-neutral-500">Cement, tools, paint, timber, and construction supplies</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {buildingStores.map((store) => (
                <Link
                  key={store.id}
                  to={`/products?store=${store.id}`}
                  className="block"
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-neutral-100 cursor-pointer h-full"
                  >
                    <div className="h-48 overflow-hidden bg-neutral-100">
                      <img src={store.logo} alt={store.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="text-lg font-bold text-neutral-900 leading-tight">{store.name}</h4>
                        <div className="flex items-center bg-orange-50 px-2 py-1 rounded text-orange-700">
                          <Star className="h-3 w-3 fill-current mr-1" />
                          <span className="text-xs font-bold">{store.rating}</span>
                        </div>
                      </div>
                      <p className="text-neutral-500 text-xs mb-4 line-clamp-2">{store.description}</p>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-xs text-neutral-600">
                          <Clock className="h-3 w-3 mr-2 text-orange-600" />
                          {store.preparationTime}
                        </div>
                        <div className="flex items-center text-xs text-neutral-600">
                          <MapPin className="h-3 w-3 mr-2 text-orange-600" />
                          {store.locations[0]}
                        </div>
                      </div>

                      <div className="flex items-center justify-center w-full py-3 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 transition-colors">
                        View Products
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Warehouse Distributors Section */}
          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mr-4">
                <Warehouse className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-neutral-900">Wholesale & Warehouse</h3>
                <p className="text-sm text-neutral-500">Bulk quantities for businesses, restaurants, and retailers</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {warehouseStores.map((store) => (
                <Link
                  key={store.id}
                  to={`/products?store=${store.id}`}
                  className="block"
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-neutral-100 cursor-pointer h-full"
                  >
                    <div className="h-56 overflow-hidden bg-neutral-100">
                      <img src={store.logo} alt={store.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="text-xl font-bold text-neutral-900">{store.name}</h4>
                        <div className="flex items-center bg-blue-50 px-2 py-1 rounded text-blue-700">
                          <Star className="h-3 w-3 fill-current mr-1" />
                          <span className="text-xs font-bold">{store.rating}</span>
                        </div>
                      </div>
                      <p className="text-neutral-500 text-sm mb-4">{store.description}</p>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-xs text-neutral-600">
                          <Clock className="h-3 w-3 mr-2 text-blue-600" />
                          {store.preparationTime}
                        </div>
                        <div className="flex items-center text-xs text-neutral-600">
                          <MapPin className="h-3 w-3 mr-2 text-blue-600" />
                          {store.locations[0]}
                        </div>
                      </div>

                      <div className="flex items-center justify-center w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors">
                        Browse Catalog
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-white border-y border-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-neutral-500">Everything you need to know about MAL-COLLECT</p>
          </div>

          <FAQSection />
        </div>
      </section>

      {/* Local Features */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Safe Payments</h3>
              <p className="text-neutral-500">Pay securely with Mpamba, Airtel Money, or local Bank Cards.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Bell className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Updates</h3>
              <p className="text-neutral-500">Get notified the second your order is ready for collection or delivery.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <User className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Digital Receipts</h3>
              <p className="text-neutral-500">Fast-track collection with your digital profile receipt.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}