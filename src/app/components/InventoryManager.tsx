import React, { useState, useEffect } from 'react';
import { 
  Package, Plus, Search, Edit3, Trash2, 
  AlertTriangle, Download, Upload, Save, X,
  TrendingDown, DollarSign, BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  InventoryItem,
  getInventoryByStore,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  searchInventory,
  getLowStockItems,
  exportInventoryCSV,
} from '../services/inventoryApi';
import { toast } from 'sonner';

interface InventoryManagerProps {
  storeId: string;
  storeName: string;
}

export function InventoryManager({ storeId, storeName }: InventoryManagerProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [filteredInventory, setFilteredInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterView, setFilterView] = useState<'all' | 'lowStock' | 'outOfStock'>('all');
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  // Form state for add/edit
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    inStock: true,
    stockQuantity: 0,
    reorderLevel: 10,
    sku: '',
    barcode: '',
    supplier: '',
    costPrice: 0,
  });

  // Load inventory on mount
  useEffect(() => {
    loadInventory();
  }, [storeId]);

  // Filter inventory based on search and view
  useEffect(() => {
    let filtered = inventory;

    // Apply view filter
    if (filterView === 'lowStock') {
      filtered = filtered.filter(item => item.stockQuantity <= item.reorderLevel && item.stockQuantity > 0);
    } else if (filterView === 'outOfStock') {
      filtered = filtered.filter(item => item.stockQuantity === 0);
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.sku?.toLowerCase().includes(query) ||
          item.barcode?.includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    setFilteredInventory(filtered);
  }, [inventory, searchQuery, filterView]);

  const loadInventory = async () => {
    setLoading(true);
    const response = await getInventoryByStore(storeId);
    if (response.success && response.data) {
      setInventory(response.data);
    } else {
      toast.error('Failed to load inventory');
    }
    setLoading(false);
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length > 2) {
      const response = await searchInventory(storeId, query);
      if (response.success && response.data) {
        setFilteredInventory(response.data);
      }
    }
  };

  const handleAddItem = async () => {
    if (!formData.name || !formData.price) {
      toast.error('Please fill in required fields');
      return;
    }

    const response = await createInventoryItem({
      ...formData as InventoryItem,
      storeId,
    });

    if (response.success && response.data) {
      toast.success('Item submitted for approval', {
        description: 'A manager will review your submission shortly.'
      });
      resetForm();
    } else {
      toast.error(response.error || 'Failed to add item');
    }
  };

  const handleUpdateItem = async () => {
    if (!editingItem) return;

    const response = await updateInventoryItem(editingItem.id, formData);

    if (response.success && response.data) {
      setInventory(inventory.map(item => (item.id === editingItem.id ? response.data! : item)));
      toast.success('Item updated successfully');
      resetForm();
    } else {
      toast.error(response.error || 'Failed to update item');
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    const response = await deleteInventoryItem(itemId);

    if (response.success) {
      setInventory(inventory.filter(item => item.id !== itemId));
      toast.success('Item deleted successfully');
    } else {
      toast.error(response.error || 'Failed to delete item');
    }
  };

  const handleExportCSV = async () => {
    const csv = await exportInventoryCSV(storeId);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventory-${storeId}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Inventory exported');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: '',
      image: '',
      inStock: true,
      stockQuantity: 0,
      reorderLevel: 10,
      sku: '',
      barcode: '',
      supplier: '',
      costPrice: 0,
    });
    setIsAddingItem(false);
    setEditingItem(null);
  };

  const startEdit = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData(item);
    setIsAddingItem(true);
  };

  const lowStockCount = inventory.filter(i => i.stockQuantity <= i.reorderLevel && i.stockQuantity > 0).length;
  const outOfStockCount = inventory.filter(i => i.stockQuantity === 0).length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.stockQuantity), 0);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div whileHover={{ y: -2 }} className="bg-white p-4 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase">Total Items</p>
              <p className="text-2xl font-black text-neutral-900 mt-1">{inventory.length}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} className="bg-white p-4 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase">Low Stock</p>
              <p className="text-2xl font-black text-orange-600 mt-1">{lowStockCount}</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-xl">
              <TrendingDown className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} className="bg-white p-4 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase">Out of Stock</p>
              <p className="text-2xl font-black text-red-600 mt-1">{outOfStockCount}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-xl">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} className="bg-white p-4 rounded-2xl border border-neutral-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase">Total Value</p>
              <p className="text-2xl font-black text-emerald-600 mt-1">MWK {(totalValue / 1000).toFixed(1)}K</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl">
              <DollarSign className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl border border-neutral-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Search by name, SKU, or barcode..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-neutral-100 rounded-xl p-1">
              <button
                onClick={() => setFilterView('all')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  filterView === 'all' ? 'bg-white shadow-sm text-emerald-600' : 'text-neutral-500'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterView('lowStock')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  filterView === 'lowStock' ? 'bg-white shadow-sm text-orange-600' : 'text-neutral-500'
                }`}
              >
                Low Stock
              </button>
              <button
                onClick={() => setFilterView('outOfStock')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  filterView === 'outOfStock' ? 'bg-white shadow-sm text-red-600' : 'text-neutral-500'
                }`}
              >
                Out of Stock
              </button>
            </div>

            <button
              onClick={handleExportCSV}
              className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export
            </button>

            <button
              onClick={() => setIsAddingItem(true)}
              className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm transition-all flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Item
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-black text-neutral-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-black text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-neutral-500">
                    Loading inventory...
                  </td>
                </tr>
              ) : filteredInventory.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-neutral-500">
                    No items found
                  </td>
                </tr>
              ) : (
                filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div className="ml-4">
                          <p className="font-bold text-neutral-900">{item.name}</p>
                          <p className="text-xs text-neutral-500 line-clamp-1">{item.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-neutral-600">{item.sku}</td>
                    <td className="px-6 py-4 text-sm font-medium text-neutral-700">{item.category}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-sm font-bold ${
                          item.stockQuantity === 0
                            ? 'text-red-600'
                            : item.stockQuantity <= item.reorderLevel
                            ? 'text-orange-600'
                            : 'text-emerald-600'
                        }`}
                      >
                        {item.stockQuantity} units
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-neutral-900">MWK {item.price.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      {item.stockQuantity === 0 ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-600">
                          Out of Stock
                        </span>
                      ) : item.stockQuantity <= item.reorderLevel ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-600">
                          Low Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600">
                          In Stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => startEdit(item)}
                          className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                        >
                          <Edit3 className="h-4 w-4 text-neutral-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isAddingItem && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-neutral-900">
                  {editingItem ? 'Edit Item' : 'Add New Item'}
                </h3>
                <button onClick={resetForm} className="p-2 hover:bg-neutral-100 rounded-lg">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Product Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="e.g., All Gold Tomato Sauce"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Category *</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="e.g., Condiments"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                    rows={2}
                    placeholder="Brief description..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">SKU</label>
                    <input
                      type="text"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="SKU-12345"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Barcode</label>
                    <input
                      type="text"
                      value={formData.barcode}
                      onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="1234567890"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Price (MWK) *</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="3200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Cost Price (MWK)</label>
                    <input
                      type="number"
                      value={formData.costPrice}
                      onChange={(e) => setFormData({ ...formData, costPrice: Number(e.target.value) })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="2000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Supplier</label>
                    <input
                      type="text"
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="Supplier name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Stock Quantity *</label>
                    <input
                      type="number"
                      value={formData.stockQuantity}
                      onChange={(e) => setFormData({ ...formData, stockQuantity: Number(e.target.value) })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-neutral-700 mb-2">Reorder Level</label>
                    <input
                      type="number"
                      value={formData.reorderLevel}
                      onChange={(e) => setFormData({ ...formData, reorderLevel: Number(e.target.value) })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                      placeholder="10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-2">Image URL</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-emerald-500"
                    placeholder="https://..."
                  />
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <button
                    onClick={editingItem ? handleUpdateItem : handleAddItem}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="h-5 w-5" />
                    {editingItem ? 'Update Item' : 'Add Item'}
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 bg-neutral-100 hover:bg-neutral-200 rounded-xl font-bold transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}