import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { stores } from '../data/products';
import { toast } from 'sonner';
import { ShoppingBag, ArrowLeft, CreditCard, Truck, CheckCircle, ShieldCheck, Phone, Smartphone, User, MapPin, Receipt, Clock, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Checkout() {
  const { cart, cartTotal, clearCart, currentStoreId, appliedPromotions, discountAmount, finalTotal } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<'collect' | 'deliver'>('collect');
  const [paymentMethod, setPaymentMethod] = useState<'mpamba' | 'airtel' | 'card'>('mpamba');
  const [tip, setTip] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Lilongwe',
  });

  const [paymentStep, setPaymentStep] = useState<'selection' | 'ussd'>('selection');
  const [ussdStep, setUssdStep] = useState(1);

  const currentStore = stores.find(s => s.id === currentStoreId);

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 overflow-y-auto">
        <ShoppingBag className="h-16 w-16 text-neutral-200 mb-4" />
        <h2 className="text-2xl font-bold text-neutral-900 mb-4">Your basket is empty</h2>
        <p className="text-neutral-500 mb-8">Start adding items from a store to checkout.</p>
        <Link to="/" className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold">
          Start Shopping
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentSubmit = () => {
    if (paymentMethod === 'card') {
      toast.loading('Contacting National Bank Gateway...');
      setTimeout(() => {
        setStep(3);
        toast.dismiss();
        toast.success('Order placed successfully!');
      }, 2000);
    } else {
      setPaymentStep('ussd');
    }
  };

  const handleUssdConfirm = () => {
    toast.loading('Verifying USSD Transaction...');
    setTimeout(() => {
      setStep(3);
      toast.dismiss();
      toast.success('Payment Received!');
    }, 2500);
  };

  const nextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
  };

  const deliveryCost = method === 'deliver' ? 2500 : 0;
  const total = finalTotal + deliveryCost + tip;

  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {step < 3 && (
          <div className="mb-12">
            <Link to={`/products?store=${currentStoreId}`} className="inline-flex items-center text-sm font-bold text-neutral-500 hover:text-emerald-600 mb-8 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to {currentStore?.name}
            </Link>
            <h1 className="text-4xl font-bold text-neutral-900">Checkout</h1>
            <div className="flex items-center mt-8 space-x-4">
              <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-emerald-700' : 'text-neutral-400'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-neutral-300'}`}>1</div>
                <span className="text-sm font-bold">Details</span>
              </div>
              <div className="h-0.5 w-12 bg-neutral-200" />
              <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-emerald-700' : 'text-neutral-400'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-neutral-300'}`}>2</div>
                <span className="text-sm font-bold">Payment</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Form */}
          <div className={`${step === 3 ? 'lg:col-span-12' : 'lg:col-span-7'}`}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Fulfillment Choice */}
                  <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-6">Service Type</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setMethod('collect')}
                        className={`p-6 rounded-2xl border-2 text-left transition-all ${method === 'collect' ? 'border-emerald-600 bg-emerald-50' : 'border-neutral-100 hover:border-neutral-200'}`}
                      >
                        <ShoppingBag className={`h-8 w-8 mb-3 ${method === 'collect' ? 'text-emerald-600' : 'text-neutral-400'}`} />
                        <h3 className="font-bold text-neutral-900">Click & Collect</h3>
                        <p className="text-xs text-neutral-500 mt-1">Free pickup at store</p>
                      </button>
                      <button
                        onClick={() => setMethod('deliver')}
                        className={`p-6 rounded-2xl border-2 text-left transition-all ${method === 'deliver' ? 'border-emerald-600 bg-emerald-50' : 'border-neutral-100 hover:border-neutral-200'}`}
                      >
                        <Truck className={`h-8 w-8 mb-3 ${method === 'deliver' ? 'text-emerald-600' : 'text-neutral-400'}`} />
                        <h3 className="font-bold text-neutral-900">Delivery</h3>
                        <p className="text-xs text-neutral-500 mt-1">MWK 2,500 fee</p>
                      </button>
                    </div>
                    
                    {/* Delivery & Collection Notice */}
                    <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3"></div>
                        <p className="text-sm font-bold text-blue-900">
                          <span className="text-blue-600">Delivery:</span> Minimum spend MWK 30,000 required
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

                  <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-6 flex items-center">
                      <User className="mr-3 h-5 w-5" /> Profile Information
                    </h2>
                    <form onSubmit={nextStep} className="space-y-6">
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-neutral-700 mb-2">Full Name (for Receipt)</label>
                          <input
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className="w-full border-2 border-neutral-100 rounded-2xl px-5 py-4 text-base focus:border-emerald-600 focus:outline-none bg-neutral-50"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-neutral-700 mb-2">Malawi Mobile Number</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-5 rounded-l-2xl border-2 border-r-0 border-neutral-100 bg-neutral-100 text-neutral-500 font-bold">+265</span>
                            <input
                              required
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="881 234 567"
                              className="flex-1 border-2 border-neutral-100 rounded-r-2xl px-5 py-4 text-base focus:border-emerald-600 focus:outline-none bg-neutral-50"
                            />
                          </div>
                        </div>
                      </div>

                      {method === 'deliver' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                          <label className="block text-sm font-bold text-neutral-700 mb-2">Delivery Address</label>
                          <input
                            required
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder="Plot 47/12, Area 47 Sector 2"
                            className="w-full border-2 border-neutral-100 rounded-2xl px-5 py-4 text-base focus:border-emerald-600 focus:outline-none bg-neutral-50"
                          />
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center text-lg"
                      >
                        Continue to Payment
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <AnimatePresence mode="wait">
                    {paymentStep === 'selection' ? (
                      <motion.div key="payment-selection" className="space-y-6">
                        <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                          <h2 className="text-xl font-bold mb-6 flex items-center">
                            <CreditCard className="mr-3 h-5 w-5" /> Local Payment Methods
                          </h2>
                          <div className="space-y-3">
                            <button
                              onClick={() => setPaymentMethod('mpamba')}
                              className={`w-full p-6 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${paymentMethod === 'mpamba' ? 'border-emerald-600 bg-emerald-50' : 'border-neutral-100 hover:border-neutral-200'}`}
                            >
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white font-black text-xl mr-4 shadow-sm">M</div>
                                <div>
                                  <h3 className="font-bold text-neutral-900 text-lg">TNM Mpamba</h3>
                                  <p className="text-xs text-neutral-500 mt-1">Mobile Wallet Transfer</p>
                                </div>
                              </div>
                              {paymentMethod === 'mpamba' && <CheckCircle className="text-emerald-600 h-6 w-6" />}
                            </button>

                            <button
                              onClick={() => setPaymentMethod('airtel')}
                              className={`w-full p-6 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${paymentMethod === 'airtel' ? 'border-red-600 bg-red-50' : 'border-neutral-100 hover:border-neutral-200'}`}
                            >
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center text-white font-black text-xl mr-4 shadow-sm">A</div>
                                <div>
                                  <h3 className="font-bold text-neutral-900 text-lg">Airtel Money</h3>
                                  <p className="text-xs text-neutral-500 mt-1">Instant Payment</p>
                                </div>
                              </div>
                              {paymentMethod === 'airtel' && <CheckCircle className="text-red-600 h-6 w-6" />}
                            </button>

                            <button
                              onClick={() => setPaymentMethod('card')}
                              className={`w-full p-6 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-neutral-100 hover:border-neutral-200'}`}
                            >
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white mr-4 shadow-sm"><CreditCard /></div>
                                <div>
                                  <h3 className="font-bold text-neutral-900 text-lg">Bank Card</h3>
                                  <p className="text-xs text-neutral-500 mt-1">Visa / Mastercard / National Bank</p>
                                </div>
                              </div>
                              {paymentMethod === 'card' && <CheckCircle className="text-blue-600 h-6 w-6" />}
                            </button>
                          </div>
                        </div>

                        {method === 'deliver' && (
                          <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                            <h2 className="text-xl font-bold mb-6">Tip Your Driver</h2>
                            <div className="flex flex-wrap gap-3">
                              {[500, 1000, 2000, 5000].map((amount) => (
                                <button
                                  key={amount}
                                  onClick={() => setTip(tip === amount ? 0 : amount)}
                                  className={`px-6 py-3 rounded-xl font-bold transition-all ${tip === amount ? 'bg-emerald-600 text-white shadow-lg' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
                                >
                                  MWK {amount.toLocaleString()}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                          <button
                            onClick={handlePaymentSubmit}
                            className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center text-lg mb-4"
                          >
                            Proceed to {paymentMethod === 'card' ? 'National Bank Gateway' : 'Mobile PIN Entry'}
                          </button>
                          <button
                            onClick={() => setStep(1)}
                            className="w-full text-sm font-bold text-neutral-400 hover:text-neutral-900 py-2 transition-colors"
                          >
                            Wait, change my details
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="ussd-push" 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-12 rounded-[2.5rem] border-2 border-emerald-100 shadow-2xl text-center"
                      >
                        <div className={`w-20 h-20 rounded-3xl mx-auto mb-8 flex items-center justify-center text-white font-black text-3xl shadow-lg ${paymentMethod === 'mpamba' ? 'bg-amber-500' : 'bg-red-600'}`}>
                          {paymentMethod === 'mpamba' ? 'M' : 'A'}
                        </div>
                        <h2 className="text-2xl font-black text-neutral-900 mb-2">{paymentMethod.toUpperCase()} PIN PUSH</h2>
                        <p className="text-neutral-500 mb-8 max-w-xs mx-auto">Please check your phone (+265 {formData.phone}) and enter your PIN to authorize the payment of <strong>MWK {total.toLocaleString()}</strong>.</p>
                        
                        <div className="bg-neutral-50 p-6 rounded-2xl mb-8 border border-neutral-100 flex items-center justify-center">
                          <div className="flex gap-2">
                            {[1, 2, 3, 4].map(i => (
                              <div key={i} className="w-4 h-4 rounded-full bg-neutral-200 animate-pulse" />
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={handleUssdConfirm}
                          className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center text-lg mb-4"
                        >
                          I've Entered My PIN
                        </button>
                        <button
                          onClick={() => setPaymentStep('selection')}
                          className="w-full text-sm font-bold text-neutral-400 hover:text-red-500 py-2 transition-colors"
                        >
                          Cancel and change payment method
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-[2.5rem] border border-neutral-100 shadow-2xl overflow-hidden max-w-2xl mx-auto"
                >
                  <div className="bg-emerald-600 p-12 text-center text-white">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
                      <CheckCircle className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Order Successful!</h2>
                    <p className="text-emerald-100 mb-2">Order #LX-MW-{Math.floor(Math.random() * 1000000)}</p>
                    <p className="text-xs text-emerald-200 uppercase tracking-widest font-bold">Store: {currentStore?.name}</p>
                  </div>
                  
                  <div className="p-12 space-y-12">
                    <div className="flex flex-col items-center text-center">
                      <Receipt className="h-12 w-12 text-emerald-600 mb-4" />
                      <h3 className="text-2xl font-bold text-neutral-900">Digital Pickup Receipt</h3>
                      <p className="text-neutral-500 mt-2">Please present this receipt at the <strong>{currentStore?.name}</strong> collection point.</p>
                    </div>

                    <div className="bg-neutral-50 rounded-3xl p-8 border-2 border-dashed border-neutral-200">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Customer Name</p>
                            <p className="text-xl font-bold text-neutral-900">{formData.name}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Status</p>
                            <span className="inline-flex items-center px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">PREPARING</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 border-t border-neutral-100 pt-6">
                          <div>
                            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Collection</p>
                            <p className="text-sm font-bold text-neutral-900">{method === 'collect' ? 'In-Store Pickup' : 'Home Delivery'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Estimated Ready</p>
                            <p className="text-sm font-bold text-neutral-900">{currentStore?.preparationTime}</p>
                          </div>
                        </div>

                        <div className="space-y-3 border-t border-neutral-100 pt-6">
                          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Basket Items ({cart.length})</p>
                          {cart.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-neutral-700 font-medium">{item.quantity}x {item.name}</span>
                              <span className="text-neutral-900 font-bold">MWK {(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-neutral-100 pt-6 flex justify-between items-center">
                          <span className="text-lg font-bold text-neutral-900">Total Paid</span>
                          <span className="text-2xl font-black text-emerald-600 underline decoration-2 underline-offset-4">MWK {total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-neutral-400 mb-6 flex items-center justify-center">
                        <Clock className="h-4 w-4 mr-2" />
                        We will send a push notification to your phone (+265 {formData.phone}) when it's ready.
                      </p>
                      <Link
                        to="/"
                        onClick={() => clearCart()}
                        className="inline-flex items-center justify-center px-12 py-5 bg-neutral-900 text-white rounded-2xl font-bold hover:bg-neutral-800 transition-all shadow-xl"
                      >
                        Back to My Orders
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Order Summary */}
          {step < 3 && (
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-[2rem] border border-neutral-100 shadow-sm sticky top-24">
                <h2 className="text-xl font-bold mb-8">Summary • {currentStore?.name}</h2>
                <div className="space-y-6 mb-10 max-h-[40vh] overflow-y-auto pr-4 custom-scrollbar">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center">
                      <div className="h-20 w-20 rounded-2xl overflow-hidden flex-shrink-0 border border-neutral-100 bg-neutral-50 p-1">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-xl" />
                      </div>
                      <div className="ml-4 flex-1">
                        <h4 className="text-sm font-bold text-neutral-900 line-clamp-2 leading-tight">{item.name}</h4>
                        <p className="text-xs text-neutral-500 mt-1">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-sm font-bold text-neutral-900 whitespace-nowrap">
                        MWK {(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-8 border-t border-neutral-100">
                  <div className="flex justify-between text-base">
                    <span className="text-neutral-500 font-medium">Subtotal</span>
                    <span className="text-neutral-900 font-bold">MWK {cartTotal.toLocaleString()}</span>
                  </div>
                  {appliedPromotions.length > 0 && appliedPromotions.map((promo) => (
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
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-base font-bold text-emerald-600">
                      <span>Total Savings</span>
                      <span>-MWK {discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  {method === 'deliver' && (
                    <div className="flex justify-between text-base">
                      <span className="text-neutral-500 font-medium">Delivery</span>
                      <span className="text-neutral-900 font-bold">MWK {deliveryCost.toLocaleString()}</span>
                    </div>
                  )}
                  {tip > 0 && (
                    <div className="flex justify-between text-base">
                      <span className="text-neutral-500 font-medium">Tip</span>
                      <span className="text-neutral-900 font-bold">MWK {tip.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-2xl font-black text-emerald-600 pt-6 border-t border-neutral-100">
                    <span>Total</span>
                    <span>MWK {total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-10 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="flex items-center">
                    <div className="p-2 bg-white rounded-xl shadow-sm mr-4">
                      <ShieldCheck className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-emerald-900">Secure Malawi Platform</p>
                      <p className="text-xs text-emerald-700/70">Verified by {paymentMethod.toUpperCase()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}