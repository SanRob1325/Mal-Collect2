import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, AlertCircle, Eye, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  InventoryItem,
  getPendingItems,
  approveInventoryItem,
  rejectInventoryItem,
  getApprovalStats,
} from '../services/inventoryApi';
import { stores } from '../data/products';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';

export function ApprovalManager() {
  const { user } = useAuth();
  const [pendingItems, setPendingItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [stats, setStats] = useState({ totalPending: 0, totalApproved: 0, totalRejected: 0 });
  const [showRejectModal, setShowRejectModal] = useState(false);

  useEffect(() => {
    loadPendingItems();
    loadStats();
  }, []);

  const loadPendingItems = async () => {
    setLoading(true);
    const response = await getPendingItems();
    if (response.success && response.data) {
      setPendingItems(response.data);
    } else {
      toast.error('Failed to load pending items');
    }
    setLoading(false);
  };

  const loadStats = async () => {
    const response = await getApprovalStats();
    if (response.success && response.data) {
      setStats(response.data);
    }
  };

  const handleApprove = async (item: InventoryItem) => {
    const response = await approveInventoryItem(item.id, user?.name || 'Manager');
    if (response.success) {
      toast.success(`${item.name} approved successfully!`);
      loadPendingItems();
      loadStats();
    } else {
      toast.error(response.error || 'Failed to approve item');
    }
  };

  const handleReject = async () => {
    if (!selectedItem || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    const response = await rejectInventoryItem(
      selectedItem.id,
      user?.name || 'Manager',
      rejectionReason
    );

    if (response.success) {
      toast.success(`${selectedItem.name} rejected`);
      loadPendingItems();
      loadStats();
      setShowRejectModal(false);
      setSelectedItem(null);
      setRejectionReason('');
    } else {
      toast.error(response.error || 'Failed to reject item');
    }
  };

  const openRejectModal = (item: InventoryItem) => {
    setSelectedItem(item);
    setShowRejectModal(true);
  };

  const getStoreName = (storeId: string) => {
    const store = stores.find(s => s.id === storeId);
    return store?.name || storeId;
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div whileHover={{ y: -2 }} className="bg-white p-6 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase mb-2">Pending Approval</p>
              <p className="text-3xl font-black text-amber-600">{stats.totalPending}</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl">
              <Clock className="h-8 w-8 text-amber-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} className="bg-white p-6 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase mb-2">Total Approved</p>
              <p className="text-3xl font-black text-emerald-600">{stats.totalApproved}</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl">
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} className="bg-white p-6 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={() => { loadPendingItems(); loadStats(); }}
                className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 uppercase mb-2"
              >
                <RefreshCw className="h-3 w-3" />
                Refresh
              </button>
              <p className="text-3xl font-black text-neutral-900">{pendingItems.length}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <AlertCircle className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pending Items List */}
      <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
        <div className="p-6 border-b border-neutral-100">
          <h2 className="text-xl font-black text-neutral-900">Items Awaiting Approval</h2>
          <p className="text-sm text-neutral-500 mt-1">Review and approve new inventory submissions from store owners</p>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center text-neutral-500">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-neutral-200 border-t-emerald-600 mx-auto mb-4"></div>
              Loading pending items...
            </div>
          ) : pendingItems.length === 0 ? (
            <div className="p-12 text-center text-neutral-500">
              <CheckCircle className="h-16 w-16 text-neutral-200 mx-auto mb-4" />
              <p className="text-lg font-bold text-neutral-900 mb-2">All caught up!</p>
              <p>No items pending approval at this time</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Store</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Submitted</th>
                  <th className="px-6 py-4 text-right text-xs font-black text-neutral-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {pendingItems.map((item) => (
                  <tr key={item.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-neutral-100">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-neutral-400">
                              <Eye className="h-6 w-6" />
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <p className="font-bold text-neutral-900">{item.name}</p>
                          <p className="text-xs text-neutral-500 line-clamp-1">{item.description}</p>
                          {item.sku && <p className="text-xs text-neutral-400 font-mono mt-1">SKU: {item.sku}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 bg-blue-50 rounded-lg text-xs font-bold text-blue-700">
                        {getStoreName(item.storeId)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-neutral-700">{item.category}</td>
                    <td className="px-6 py-4 text-sm font-bold text-neutral-900">
                      MWK {item.price.toLocaleString()}
                      {item.costPrice && (
                        <p className="text-xs text-neutral-500">Cost: MWK {item.costPrice.toLocaleString()}</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-neutral-700">
                      {item.stockQuantity} units
                      {item.reorderLevel && (
                        <p className="text-xs text-neutral-500">Min: {item.reorderLevel}</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-neutral-500">
                      {item.submittedAt && new Date(item.submittedAt).toLocaleDateString()}
                      {item.submittedBy && (
                        <p className="text-xs text-neutral-400">by {item.submittedBy}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleApprove(item)}
                          className="flex items-center gap-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs transition-all"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => openRejectModal(item)}
                          className="flex items-center gap-1 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-bold text-xs transition-all"
                        >
                          <XCircle className="h-4 w-4" />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Rejection Modal */}
      <AnimatePresence>
        {showRejectModal && selectedItem && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-neutral-900">Reject Item</h3>
                  <p className="text-sm text-neutral-500">Provide a reason for rejection</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-bold text-neutral-700 mb-2">Item: {selectedItem.name}</p>
                <p className="text-xs text-neutral-500 mb-4">Store: {getStoreName(selectedItem.storeId)}</p>

                <label className="block text-sm font-bold text-neutral-700 mb-2">Rejection Reason *</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-red-500 transition-all"
                  rows={4}
                  placeholder="Please explain why this item is being rejected..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleReject}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all"
                >
                  Confirm Rejection
                </button>
                <button
                  onClick={() => {
                    setShowRejectModal(false);
                    setSelectedItem(null);
                    setRejectionReason('');
                  }}
                  className="px-6 py-3 bg-neutral-100 hover:bg-neutral-200 rounded-xl font-bold transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
