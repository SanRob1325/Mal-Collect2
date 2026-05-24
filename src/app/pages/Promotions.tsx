import React from 'react';
import { promotions } from '../data/promotions';
import { Tag, Calendar, ShoppingBag, TrendingDown, Gift } from 'lucide-react';
import { motion } from 'motion/react';

export function Promotions() {
  const activePromotions = promotions.filter(p => p.isActive && new Date() <= p.validUntil);

  const getPromotionIcon = (type: string) => {
    switch (type) {
      case 'percentage':
      case 'fixed':
        return TrendingDown;
      case 'bogo':
        return Gift;
      case 'freeShipping':
        return ShoppingBag;
      default:
        return Tag;
    }
  };

  const formatDiscount = (promo: any) => {
    if (promo.discountType === 'percentage') {
      return `${promo.discountValue}% OFF`;
    } else if (promo.discountType === 'fixed') {
      return `MWK ${promo.discountValue.toLocaleString()} OFF`;
    } else if (promo.discountType === 'freeShipping') {
      return 'FREE COLLECTION';
    }
    return 'SPECIAL OFFER';
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-3xl mb-6">
            <Tag className="h-10 w-10 text-red-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Current Promotions
          </h1>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
            Save more on your Click & Collect orders with our latest deals and offers
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {activePromotions.map((promo, index) => {
            const Icon = getPromotionIcon(promo.discountType);
            const daysLeft = Math.ceil((promo.validUntil.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

            return (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-neutral-100 group"
              >
                {promo.image && (
                  <div className="h-48 overflow-hidden bg-neutral-100">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mr-3">
                        <Icon className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <div className="text-xs font-black text-red-600 uppercase tracking-wider mb-1">
                          {formatDiscount(promo)}
                        </div>
                        {promo.autoApply && (
                          <div className="inline-flex items-center px-2 py-1 bg-emerald-50 rounded-lg">
                            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Auto-Applied</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {promo.title}
                  </h3>
                  
                  <p className="text-sm text-neutral-500 mb-4 leading-relaxed">
                    {promo.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    {promo.minPurchase && (
                      <div className="flex items-center text-xs text-neutral-600">
                        <ShoppingBag className="h-4 w-4 mr-2 text-emerald-600" />
                        Minimum purchase: MWK {promo.minPurchase.toLocaleString()}
                      </div>
                    )}
                    
                    <div className="flex items-center text-xs text-neutral-600">
                      <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                      {daysLeft > 0 ? `Expires in ${daysLeft} days` : 'Expires today'}
                    </div>
                  </div>

                  {promo.code && (
                    <div className="mt-4 p-3 bg-neutral-50 rounded-xl border border-neutral-200 border-dashed">
                      <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-1">Promo Code</div>
                      <div className="text-lg font-black text-neutral-900 tracking-wider">{promo.code}</div>
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t border-neutral-100">
                    <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider mb-2">
                      Valid at
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {promo.applicableStores.slice(0, 3).map((store) => (
                        <span
                          key={store}
                          className="inline-flex items-center px-2 py-1 bg-neutral-50 rounded-lg text-xs font-bold text-neutral-700"
                        >
                          {store.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </span>
                      ))}
                      {promo.applicableStores.length > 3 && (
                        <span className="inline-flex items-center px-2 py-1 bg-neutral-50 rounded-lg text-xs font-bold text-neutral-700">
                          +{promo.applicableStores.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl p-12 border border-neutral-100">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
            How Promotions Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-emerald-600">1</span>
              </div>
              <h3 className="font-bold text-neutral-900 mb-2">Add Items to Cart</h3>
              <p className="text-sm text-neutral-500">
                Shop from your favorite stores and add items to your basket
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-blue-600">2</span>
              </div>
              <h3 className="font-bold text-neutral-900 mb-2">Automatic Discounts</h3>
              <p className="text-sm text-neutral-500">
                Eligible promotions are automatically applied to your cart
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-purple-600">3</span>
              </div>
              <h3 className="font-bold text-neutral-900 mb-2">Save Money</h3>
              <p className="text-sm text-neutral-500">
                See your savings at checkout and enjoy reduced prices
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
