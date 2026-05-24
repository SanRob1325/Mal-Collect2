import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { stores, products } from '../data/products';
import { 
  Shield, Store, Settings, Database, 
  Activity, Plus, Edit3, Trash2, 
  Zap, Terminal, Code, CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ApprovalManager } from '../components/ApprovalManager';

export function DeveloperDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'stores' | 'inventory' | 'approval' | 'config'>('overview');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (user?.role !== 'DEVELOPER') return <div className="p-20 text-center font-bold text-white bg-[#0a0a0b] min-h-screen">Access Restricted to Dev Team</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white flex overflow-x-hidden">
      {/* Dev Sidebar */}
      <aside className="w-72 bg-[#121214] border-r border-white/5 fixed h-full p-8 hidden lg:block overflow-y-auto z-20">
        <div className="mb-12 flex items-center space-x-3">
          <div className="p-2 bg-emerald-500 rounded-lg"><Terminal className="h-6 w-6 text-black" /></div>
          <div>
            <span className="text-xl font-black tracking-tighter text-white">DEV-SYSTEM</span>
            <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest leading-none mt-1">v4.2.0-stable</p>
          </div>
        </div>

        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'overview' ? 'bg-white text-black' : 'text-neutral-500 hover:bg-white/5 hover:text-white'}`}
          >
            <Activity className="h-5 w-5 mr-3" /> System Health
          </button>
          <button 
            onClick={() => setActiveTab('stores')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'stores' ? 'bg-white text-black' : 'text-neutral-500 hover:bg-white/5 hover:text-white'}`}
          >
            <Store className="h-5 w-5 mr-3" /> Store Entities
          </button>
          <button 
            onClick={() => setActiveTab('approval')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'approval' ? 'bg-white text-black' : 'text-neutral-500 hover:bg-white/5 hover:text-white'}`}
          >
            <CheckCircle className="h-5 w-5 mr-3" /> Approvals
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'inventory' ? 'bg-white text-black' : 'text-neutral-500 hover:bg-white/5 hover:text-white'}`}
          >
            <Database className="h-5 w-5 mr-3" /> Global Schema
          </button>
          <button 
            onClick={() => setActiveTab('config')}
            className={`flex items-center w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'config' ? 'bg-white text-black' : 'text-neutral-500 hover:bg-white/5 hover:text-white'}`}
          >
            <Settings className="h-5 w-5 mr-3" /> Global Config
          </button>
        </nav>

        <div className="mt-12 pt-12 border-t border-white/5 space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-600 mb-6 px-4">Active Services</h4>
          <div className="flex items-center px-4"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-3 animate-pulse" /><span className="text-xs font-bold">AUTH SERVICE</span></div>
          <div className="flex items-center px-4"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-3 animate-pulse" /><span className="text-xs font-bold">PAYMENT GATEWAY</span></div>
          <div className="flex items-center px-4"><div className="w-2 h-2 rounded-full bg-blue-500 mr-3 animate-pulse" /><span className="text-xs font-bold">MOCK DATABASE</span></div>
        </div>

        <div className="mt-auto py-8">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center py-4 bg-red-500/10 text-red-500 rounded-2xl font-bold hover:bg-red-500/20 transition-all border border-red-500/20"
          >
            Exit Dev Mode
          </button>
        </div>
      </aside>

      {/* Dev Main Content */}
      <main className="flex-1 lg:ml-72 p-12 min-h-screen overflow-y-auto overflow-x-hidden">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-4">
              <Code className="h-10 w-10 text-emerald-500" /> System Control Center
            </h1>
            <p className="text-neutral-500 font-medium mt-2">Managing Malawi's #1 Click & Collect infrastructure.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="px-6 py-3 bg-[#1a1a1e] rounded-2xl border border-white/5 flex items-center">
              <div className="w-3 h-3 bg-emerald-500 rounded-full mr-3 animate-pulse" />
              <span className="text-sm font-black text-emerald-500">SYSTEM STABLE</span>
            </div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-[#121214] rounded-[2rem] border border-white/5">
                <p className="text-xs font-black text-neutral-600 uppercase tracking-widest mb-4">API Requests</p>
                <h3 className="text-3xl font-black">1.2M <span className="text-sm text-emerald-500 font-bold ml-2">+24%</span></h3>
              </div>
              <div className="p-8 bg-[#121214] rounded-[2rem] border border-white/5">
                <p className="text-xs font-black text-neutral-600 uppercase tracking-widest mb-4">Active Sessions</p>
                <h3 className="text-3xl font-black">4,529 <span className="text-sm text-blue-500 font-bold ml-2">Live</span></h3>
              </div>
              <div className="p-8 bg-[#121214] rounded-[2rem] border border-white/5">
                <p className="text-xs font-black text-neutral-600 uppercase tracking-widest mb-4">Error Rate</p>
                <h3 className="text-3xl font-black text-red-500">0.02% <span className="text-sm text-emerald-500 font-bold ml-2">Optimum</span></h3>
              </div>
            </div>

            <div className="bg-[#121214] p-10 rounded-[2.5rem] border border-white/5">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black">System Logs</h3>
                <button 
                  onClick={() => toast.success('Cache purged successfully')}
                  className="px-6 py-3 bg-emerald-600 text-black font-black rounded-xl hover:bg-emerald-500 transition-all text-xs"
                >
                  PURGE CDN CACHE
                </button>
              </div>
              <div className="space-y-4 font-mono text-xs text-neutral-500">
                <div className="p-4 bg-black/50 border-l-4 border-emerald-500 rounded-lg flex justify-between">
                  <span className="text-emerald-500 font-bold">[2026-02-18 10:45:01] INFO: Payment gateway heartbeat successful via TNM Mpamba.</span>
                  <span className="text-neutral-600">LIL-01</span>
                </div>
                <div className="p-4 bg-black/50 border-l-4 border-blue-500 rounded-lg flex justify-between">
                  <span className="text-blue-500 font-bold">[2026-02-18 10:44:45] UPDATE: {stores[0].name} updated {products.filter(p => p.storeId === stores[0].id).length} inventory units.</span>
                  <span className="text-neutral-600">DB-WRITE</span>
                </div>
                <div className="p-4 bg-black/50 border-l-4 border-amber-500 rounded-lg flex justify-between">
                  <span className="text-amber-500 font-bold">[2026-02-18 10:44:20] WARN: High latency detected from Airtel Money API (240ms).</span>
                  <span className="text-neutral-600">NET-MWR</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stores' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black">Managed Entities</h2>
              <button className="flex items-center px-8 py-4 bg-emerald-600 text-black rounded-2xl font-black hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-900/40">
                <Plus className="h-5 w-5 mr-3" /> ONSHORE NEW STORE
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {stores.map(store => (
                <div key={store.id} className="p-8 bg-[#121214] rounded-[2.5rem] border border-white/5 group hover:border-emerald-500/30 transition-all text-left">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10 p-1 mr-5">
                        <img src={store.logo} className="w-full h-full object-cover rounded-xl" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{store.name}</h3>
                        <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest">{store.id}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"><Edit3 className="h-4 w-4" /></button>
                      <button className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-colors"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl">
                      <p className="text-[10px] text-neutral-500 font-bold uppercase mb-1">Products</p>
                      <p className="text-lg font-black">{products.filter(p => p.storeId === store.id).length}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl">
                      <p className="text-[10px] text-neutral-500 font-bold uppercase mb-1">Status</p>
                      <span className="text-[10px] font-black uppercase text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">PROVISIONED</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'approval' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">Pending Approvals</h2>
            <ApprovalManager />
          </div>
        )}

        {activeTab === 'config' && (
          <div className="max-w-2xl bg-[#121214] p-10 rounded-[2.5rem] border border-white/5 text-left">
            <h3 className="text-2xl font-black mb-8 flex items-center text-white"><Zap className="h-6 w-6 mr-3 text-amber-500" /> Environment Variables</h3>
            <div className="space-y-6">
              {[
                { label: 'DELIVERY_BASE_FEE', value: '2500', type: 'MWK' },
                { label: 'PLATFORM_FEE_PERCENT', value: '3.5', type: '%' },
                { label: 'MAX_COLLECTION_WINDOW_MINS', value: '120', type: 'MINS' },
                { label: 'PUSH_NOTIFICATION_PROVIDER', value: 'MAL_COLLECT_INTL', type: 'INTERNAL' },
              ].map(conf => (
                <div key={conf.label} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                  <div>
                    <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-1">{conf.label}</p>
                    <p className="text-lg font-mono font-bold text-emerald-500">{conf.value} <span className="text-xs text-neutral-600 ml-1">{conf.type}</span></p>
                  </div>
                  <button className="px-4 py-2 bg-white/10 rounded-xl text-xs font-bold hover:bg-white/20 transition-all">UPDATE</button>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-red-500/5 rounded-2xl border border-red-500/20">
              <h4 className="text-sm font-black text-red-500 mb-2 uppercase tracking-widest">Danger Zone</h4>
              <p className="text-xs text-red-400/70 mb-6 font-medium">Operations here will affect the entire Malawi platform immediately.</p>
              <button className="px-8 py-4 bg-red-500 text-white font-black rounded-xl text-xs hover:bg-red-600 transition-all shadow-xl shadow-red-900/20">RESET GLOBAL INVENTORY MAPPING</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}