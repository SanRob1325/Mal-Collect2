import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { stores, products } from '../data/products';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  TrendingUp, ShoppingBag, Clock, CheckCircle, Truck, Package, 
  ArrowUpRight, Bell, Search, LayoutDashboard, LogOut
} from 'lucide-react';
import { motion } from 'motion/react';
import { InventoryManager } from '../components/InventoryManager';

const salesData = [
  { name: 'Mon', sales: 450000 },
  { name: 'Tue', sales: 520000 },
  { name: 'Wed', sales: 380000 },
  { name: 'Thu', sales: 650000 },
  { name: 'Fri', sales: 890000 },
  { name: 'Sat', sales: 950000 },
  { name: 'Sun', sales: 720000 },
];

const prepTimeData = [
  { name: '9 AM', time: 15 },
  { name: '11 AM', time: 25 },
  { name: '1 PM', time: 45 },
  { name: '3 PM', time: 30 },
  { name: '5 PM', time: 55 },
  { name: '7 PM', time: 20 },
];

const accuracyData = [
  { name: 'Correct', value: 94 },
  { name: 'Substituted', value: 4 },
  { name: 'Refunded', value: 2 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export function StoreDashboard() {
  const { user, logout } = useAuth();
  const store = stores.find(s => s.id === user?.storeId);
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'inventory'>('dashboard');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  console.log('StoreDashboard rendering', { user, store, storeId: user?.storeId });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
          <p className="text-xl font-bold text-neutral-900">No user found. Redirecting...</p>
        </div>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
          <p className="text-xl font-bold text-red-600">Unauthorized Store Access</p>
          <p className="text-sm text-neutral-600 mt-2">Store ID: {user?.storeId}</p>
          <button 
            onClick={handleLogout}
            className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex font-sans overflow-x-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-900 text-white fixed h-full p-8 hidden lg:block overflow-y-auto z-20">
        <div className="mb-12">
          <span className="text-2xl font-black tracking-tighter text-emerald-500">MAL-COLLECT</span>
          <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mt-1">Merchant Panel</p>
        </div>

        <nav className="space-y-4">
          <button 
            onClick={() => setActiveView('dashboard')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all ${
              activeView === 'dashboard' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <LayoutDashboard className="h-5 w-5 mr-3" /> Dashboard
          </button>
          <button 
            onClick={() => setActiveView('inventory')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all text-left ${
              activeView === 'inventory' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Package className="h-5 w-5 mr-3" /> Inventory
          </button>
          <button className="flex items-center w-full p-4 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-2xl font-bold transition-all text-left">
            <ShoppingBag className="h-5 w-5 mr-3" /> Active Orders
          </button>
          <button className="flex items-center w-full p-4 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-2xl font-bold transition-all text-left">
            <Truck className="h-5 w-5 mr-3" /> Deliveries
          </button>
          <button className="flex items-center w-full p-4 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-2xl font-bold transition-all text-left">
            <TrendingUp className="h-5 w-5 mr-3" /> Analytics
          </button>
        </nav>

        <div className="mt-auto pt-20 space-y-4">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center py-3 bg-red-500/10 text-red-500 rounded-xl font-bold hover:bg-red-500/20 transition-all border border-red-500/20"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </button>
          <div className="p-4 bg-neutral-800 rounded-2xl">
            <p className="text-xs text-neutral-500 font-bold mb-2">Help Desk</p>
            <p className="text-sm font-bold text-white mb-4 leading-snug">Need help with your Malawi dashboard?</p>
            <button className="w-full py-2 bg-neutral-700 hover:bg-neutral-600 rounded-xl text-xs font-black transition-all">CONTACT DEV TEAM</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-8 min-h-screen overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Welcome, {store.name}</h1>
            <p className="text-neutral-500 font-medium">Monitoring Mal-Collect performance for {store.locations[0] || 'your branch'}.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative group hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input placeholder="Search orders..." className="bg-white border border-neutral-200 rounded-2xl pl-12 pr-6 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all w-64" />
            </div>
            <button className="p-3 bg-white border border-neutral-200 rounded-2xl relative"><Bell className="h-5 w-5 text-neutral-400" /></button>
            <div className="w-12 h-12 bg-white rounded-2xl border border-neutral-200 overflow-hidden"><img src={store.logo} className="w-full h-full object-cover" /></div>
          </div>
        </header>

        {/* Conditional Content Based on Active View */}
        {activeView === 'inventory' ? (
          <InventoryManager storeId={store.id} storeName={store.name} />
        ) : (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-[2rem] border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600"><TrendingUp className="h-6 w-6" /></div>
                  <span className="flex items-center text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg"><ArrowUpRight className="h-3 w-3 mr-1" /> 12%</span>
                </div>
                <p className="text-xs font-black text-neutral-400 uppercase tracking-widest">Weekly Sales</p>
                <h3 className="text-2xl font-black text-neutral-900 mt-1">MWK 4.5M</h3>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-[2rem] border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 rounded-2xl text-blue-600"><ShoppingBag className="h-6 w-6" /></div>
                  <span className="flex items-center text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg"><ArrowUpRight className="h-3 w-3 mr-1" /> 82</span>
                </div>
                <p className="text-xs font-black text-neutral-400 uppercase tracking-widest">Active Orders</p>
                <h3 className="text-2xl font-black text-neutral-900 mt-1">124</h3>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-[2rem] border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-amber-50 rounded-2xl text-amber-600"><Clock className="h-6 w-6" /></div>
                  <span className="flex items-center text-xs font-black text-amber-600 bg-amber-50 px-2 py-1 rounded-lg"><ArrowUpRight className="h-3 w-3 mr-1" /> 5m</span>
                </div>
                <p className="text-xs font-black text-neutral-400 uppercase tracking-widest">Avg. Prep Time</p>
                <h3 className="text-2xl font-black text-neutral-900 mt-1">28 mins</h3>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-[2rem] border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-50 rounded-2xl text-purple-600"><CheckCircle className="h-6 w-6" /></div>
                  <span className="flex items-center text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">98.5%</span>
                </div>
                <p className="text-xs font-black text-neutral-400 uppercase tracking-widest">Order Accuracy</p>
                <h3 className="text-2xl font-black text-neutral-900 mt-1">94.2%</h3>
              </motion.div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
              {/* Sales Chart */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-neutral-900">Revenue Trends (MWK)</h3>
                  <select className="bg-neutral-50 border-none text-xs font-bold rounded-xl px-4 py-2">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Prep Time & Accuracy Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-100 shadow-sm flex flex-col items-center justify-center">
                  <h3 className="text-sm font-black text-neutral-400 uppercase tracking-[0.2em] mb-8">Order Accuracy</h3>
                  <div className="h-48 w-48 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={accuracyData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {accuracyData.map((entry, index) => (
                            <Cell key={`accuracy-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-3xl font-black text-neutral-900">94%</span>
                      <span className="text-[10px] text-neutral-400 font-bold">SUCCESS</span>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-4">
                    <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-2" /><span className="text-xs font-bold text-neutral-500">Correct</span></div>
                    <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-amber-500 mr-2" /><span className="text-xs font-bold text-neutral-500">Substituted</span></div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black text-neutral-400 uppercase tracking-[0.2em] mb-4 text-center">Preparation Peak</h3>
                    <div className="h-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={prepTimeData}>
                          <Bar dataKey="time" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="text-center pt-4 border-t border-neutral-50">
                    <p className="text-xs text-neutral-500 font-medium">Busiest Hour: <strong>5 PM</strong></p>
                    <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">SLA Breach Risk (55m)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-[2.5rem] border border-neutral-100 shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-neutral-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-neutral-900">Live Order Feed</h3>
                <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700">View All Orders</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-neutral-50 text-neutral-500 text-[10px] font-black uppercase tracking-widest">
                      <th className="px-8 py-4">Order ID</th>
                      <th className="px-8 py-4">Customer</th>
                      <th className="px-8 py-4">Items</th>
                      <th className="px-8 py-4">Type</th>
                      <th className="px-8 py-4">Status</th>
                      <th className="px-8 py-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {[
                      { id: '#LX-9281', name: 'James Banda', items: 12, type: 'COLLECT', status: 'PREPARING', color: 'bg-amber-100 text-amber-700', total: 'MWK 42,000' },
                      { id: '#LX-9280', name: 'Mary Mwale', items: 3, type: 'DELIVERY', status: 'OUT FOR DELIVERY', color: 'bg-blue-100 text-blue-700', total: 'MWK 15,500' },
                      { id: '#LX-9279', name: 'Peter Phiri', items: 8, type: 'COLLECT', status: 'READY', color: 'bg-emerald-100 text-emerald-700', total: 'MWK 89,200' },
                    ].map((order) => (
                      <tr key={order.id} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="px-8 py-5 text-sm font-bold text-neutral-900">{order.id}</td>
                        <td className="px-8 py-5 text-sm text-neutral-600">{order.name}</td>
                        <td className="px-8 py-5 text-sm text-neutral-600 font-medium">{order.items} products</td>
                        <td className="px-8 py-5 text-xs font-bold text-neutral-500">{order.type}</td>
                        <td className="px-8 py-5">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${order.color}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-sm font-bold text-neutral-900 text-right">{order.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}