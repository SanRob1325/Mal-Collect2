import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, ShoppingBag, CreditCard, Bell, LogOut, 
  MapPin, Share2, Receipt, Phone
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

export function CustomerProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (user?.role !== 'CUSTOMER') return <div className="p-20 text-center font-bold min-h-screen">Please log in as a customer</div>;

  const pastOrders = [
    { id: '#LX-MW-1029', store: 'Chipiku Clock Tower', date: 'Feb 15, 2026', total: 'MWK 14,200', status: 'COLLECTED' },
    { id: '#LX-MW-0982', store: 'ShopRite Chichiri', date: 'Feb 10, 2026', total: 'MWK 52,100', status: 'DELIVERED' },
    { id: '#LX-MW-0841', store: 'SANA The Ginery', date: 'Feb 1, 2026', total: 'MWK 8,500', status: 'COLLECTED' },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-80">
            <div className="bg-white rounded-[2.5rem] p-10 border border-neutral-100 shadow-sm text-center">
              <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 border-4 border-white shadow-lg">
                <User className="h-16 w-16" />
              </div>
              <h2 className="text-2xl font-black text-neutral-900 tracking-tight">{user.name}</h2>
              <p className="text-neutral-500 font-medium mb-8">{user.email}</p>
              
              <div className="space-y-2">
                <button className="flex items-center w-full p-4 bg-emerald-50 text-emerald-700 rounded-2xl font-bold transition-all border border-emerald-100 text-left">
                  <User className="h-5 w-5 mr-3" /> Profile Details
                </button>
                <button className="flex items-center w-full p-4 text-neutral-500 hover:bg-neutral-50 rounded-2xl font-bold transition-all text-left">
                  <MapPin className="h-5 w-5 mr-3" /> Saved Addresses
                </button>
                <button className="flex items-center w-full p-4 text-neutral-500 hover:bg-neutral-50 rounded-2xl font-bold transition-all text-left">
                  <CreditCard className="h-5 w-5 mr-3" /> Payment Wallets
                </button>
                <button className="flex items-center w-full p-4 text-neutral-500 hover:bg-neutral-50 rounded-2xl font-bold transition-all text-left">
                  <Bell className="h-5 w-5 mr-3" /> Notifications
                </button>
                <button 
                  onClick={handleLogout}
                  className="flex items-center w-full p-4 text-red-500 hover:bg-red-50 rounded-2xl font-bold transition-all mt-8 text-left"
                >
                  <LogOut className="h-5 w-5 mr-3" /> Logout
                </button>
              </div>
            </div>

            <div className="mt-8 bg-neutral-900 rounded-[2.5rem] p-10 text-white shadow-xl shadow-neutral-200 text-left">
              <h3 className="text-xl font-bold mb-4">Mal-Collect Points</h3>
              <p className="text-neutral-400 text-sm mb-6 font-medium">Earn points on every collection in Malawi.</p>
              <div className="flex items-end justify-between mb-2">
                <span className="text-4xl font-black text-emerald-500 tracking-tighter">4,280</span>
                <span className="text-xs font-bold text-neutral-500 mb-2 uppercase tracking-widest">Points</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[60%]" />
              </div>
              <p className="text-[10px] font-bold text-neutral-500 mt-4 uppercase tracking-widest">1,720 points until next tier</p>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-12">
            {/* Active Collection */}
            <section className="bg-emerald-600 rounded-[3rem] p-10 text-white shadow-xl shadow-emerald-100 text-left">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                <div>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md mb-4 inline-block">Active Collection Order</span>
                  <h3 className="text-3xl font-black tracking-tight">Ready in ~12 mins</h3>
                  <p className="text-emerald-100 font-medium mt-1">Collecting from Chipiku Clock Tower, Lilongwe</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md"><Phone className="h-6 w-6" /></div>
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md"><Share2 className="h-6 w-6" /></div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg"><Receipt className="h-10 w-10 text-emerald-600" /></div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-emerald-200">Receipt Code</p>
                    <p className="text-2xl font-black">LX-MW-1045</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Link to="/checkout" className="px-8 py-4 bg-white text-emerald-600 rounded-2xl font-black hover:bg-emerald-50 transition-all text-sm">VIEW RECEIPT</Link>
                </div>
              </div>
            </section>

            {/* Order History */}
            <section className="text-left">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-neutral-900 tracking-tight">Past Orders</h3>
                <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700">View All Orders</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pastOrders.map((order) => (
                  <motion.div key={order.id} whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2.5rem] border border-neutral-100 shadow-sm group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-neutral-50 rounded-2xl group-hover:bg-emerald-50 transition-colors">
                          <ShoppingBag className="h-6 w-6 text-neutral-400 group-hover:text-emerald-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-neutral-900">{order.store}</h4>
                          <p className="text-xs text-neutral-500 font-medium">{order.date}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${order.status === 'COLLECTED' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-6 border-t border-neutral-50">
                      <p className="text-sm font-bold text-neutral-400">ORDER ID: {order.id}</p>
                      <p className="text-xl font-black text-neutral-900">{order.total}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
