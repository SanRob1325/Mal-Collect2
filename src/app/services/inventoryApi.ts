/**
 * Inventory Management API Service
 * 
 * This file provides a mock implementation of inventory management operations.
 * To integrate with a real backend inventory system:
 * 
 * 1. Replace the mock functions with actual API calls using fetch or axios
 * 2. Update the BASE_URL to point to your inventory management system
 * 3. Add authentication headers (API keys, JWT tokens, etc.)
 * 4. Handle error responses appropriately
 * 
 * Example Integration with External Systems:
 * - SAP Business One
 * - Oracle NetSuite
 * - Microsoft Dynamics 365
 * - Odoo
 * - Custom REST APIs
 */

import { Product, products as mockProducts } from '../data/products';

// Configuration - Update these for your backend
const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_INVENTORY_API_URL || 'https://api.malcollect.mw/v1',
  API_KEY: import.meta.env.VITE_INVENTORY_API_KEY || 'YOUR_API_KEY_HERE',
  TIMEOUT: 10000, // 10 seconds
};

// Extended Product interface for inventory management
export interface InventoryItem extends Product {
  sku?: string;
  barcode?: string;
  stockQuantity: number;
  reorderLevel: number;
  supplier?: string;
  costPrice?: number;
  lastRestocked?: string;
  expiryDate?: string;
  approvalStatus: 'pending' | 'approved' | 'rejected';
  submittedBy?: string;
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
}

// API Response types
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Mock database - In production, this would be your actual database
let inventoryDatabase: InventoryItem[] = mockProducts.map((product, index) => ({
  ...product,
  sku: `SKU-${product.id.toUpperCase()}`,
  barcode: `${1000000000 + index}`,
  stockQuantity: Math.floor(Math.random() * 100) + 20,
  reorderLevel: 10,
  supplier: 'Local Supplier Ltd',
  costPrice: product.price * 0.6,
  lastRestocked: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  approvalStatus: 'approved',
  approvedBy: 'system',
  approvedAt: new Date().toISOString(),
}));

// Pending items database
let pendingItemsDatabase: InventoryItem[] = [];

/**
 * Helper function to simulate API delay
 */
const simulateApiDelay = () => new Promise(resolve => setTimeout(resolve, 300));

/**
 * Helper function to make authenticated requests
 * Replace this with your actual API integration
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    // Simulate API call - Replace with actual fetch
    await simulateApiDelay();
    
    /* PRODUCTION CODE EXAMPLE:
    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_CONFIG.API_KEY}`,
        'X-Store-ID': storeId, // If needed
        ...options.headers,
      },
      timeout: API_CONFIG.TIMEOUT,
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    
    return await response.json();
    */
    
    // Mock success response
    return { success: true } as ApiResponse<T>;
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Get all inventory items for a specific store
 */
export async function getInventoryByStore(storeId: string): Promise<ApiResponse<InventoryItem[]>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem[]>(`/inventory/store/${storeId}`, {
    method: 'GET',
  });
  */
  
  const storeInventory = inventoryDatabase.filter(item => item.storeId === storeId);
  return {
    success: true,
    data: storeInventory,
  };
}

/**
 * Get a single inventory item by ID
 */
export async function getInventoryItem(itemId: string): Promise<ApiResponse<InventoryItem>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem>(`/inventory/item/${itemId}`, {
    method: 'GET',
  });
  */
  
  const item = inventoryDatabase.find(i => i.id === itemId);
  if (!item) {
    return { success: false, error: 'Item not found' };
  }
  return { success: true, data: item };
}

/**
 * Create a new inventory item
 */
export async function createInventoryItem(
  item: Omit<InventoryItem, 'id'>
): Promise<ApiResponse<InventoryItem>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem>('/inventory/item', {
    method: 'POST',
    body: JSON.stringify(item),
  });
  */
  
  const newItem: InventoryItem = {
    ...item,
    id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    approvalStatus: 'pending',
    submittedBy: 'user',
    submittedAt: new Date().toISOString(),
  };
  
  pendingItemsDatabase.push(newItem);
  return {
    success: true,
    data: newItem,
    message: 'Item created successfully',
  };
}

/**
 * Update an existing inventory item
 */
export async function updateInventoryItem(
  itemId: string,
  updates: Partial<InventoryItem>
): Promise<ApiResponse<InventoryItem>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem>(`/inventory/item/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
  */
  
  const index = inventoryDatabase.findIndex(i => i.id === itemId);
  if (index === -1) {
    return { success: false, error: 'Item not found' };
  }
  
  inventoryDatabase[index] = {
    ...inventoryDatabase[index],
    ...updates,
    id: itemId, // Ensure ID doesn't change
  };
  
  return {
    success: true,
    data: inventoryDatabase[index],
    message: 'Item updated successfully',
  };
}

/**
 * Delete an inventory item
 */
export async function deleteInventoryItem(itemId: string): Promise<ApiResponse<void>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<void>(`/inventory/item/${itemId}`, {
    method: 'DELETE',
  });
  */
  
  const index = inventoryDatabase.findIndex(i => i.id === itemId);
  if (index === -1) {
    return { success: false, error: 'Item not found' };
  }
  
  inventoryDatabase.splice(index, 1);
  return {
    success: true,
    message: 'Item deleted successfully',
  };
}

/**
 * Bulk update stock quantities (for stock takes or restocking)
 */
export async function bulkUpdateStock(
  updates: Array<{ itemId: string; quantity: number }>
): Promise<ApiResponse<InventoryItem[]>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem[]>('/inventory/bulk-update', {
    method: 'POST',
    body: JSON.stringify({ updates }),
  });
  */
  
  const updatedItems: InventoryItem[] = [];
  
  for (const update of updates) {
    const item = inventoryDatabase.find(i => i.id === update.itemId);
    if (item) {
      item.stockQuantity = update.quantity;
      item.lastRestocked = new Date().toISOString();
      updatedItems.push(item);
    }
  }
  
  return {
    success: true,
    data: updatedItems,
    message: `${updatedItems.length} items updated successfully`,
  };
}

/**
 * Search inventory items
 */
export async function searchInventory(
  storeId: string,
  query: string
): Promise<ApiResponse<InventoryItem[]>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem[]>(`/inventory/search?storeId=${storeId}&q=${encodeURIComponent(query)}`, {
    method: 'GET',
  });
  */
  
  const searchLower = query.toLowerCase();
  const results = inventoryDatabase.filter(
    item =>
      item.storeId === storeId &&
      (item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower) ||
        item.sku?.toLowerCase().includes(searchLower) ||
        item.barcode?.includes(query))
  );
  
  return {
    success: true,
    data: results,
  };
}

/**
 * Get low stock items (below reorder level)
 */
export async function getLowStockItems(storeId: string): Promise<ApiResponse<InventoryItem[]>> {
  await simulateApiDelay();
  
  /* PRODUCTION CODE:
  return apiRequest<InventoryItem[]>(`/inventory/low-stock?storeId=${storeId}`, {
    method: 'GET',
  });
  */
  
  const lowStock = inventoryDatabase.filter(
    item => item.storeId === storeId && item.stockQuantity <= item.reorderLevel
  );
  
  return {
    success: true,
    data: lowStock,
  };
}

/**
 * Export inventory to CSV
 */
export async function exportInventoryCSV(storeId: string): Promise<string> {
  const { data } = await getInventoryByStore(storeId);
  
  if (!data) return '';
  
  const headers = [
    'SKU',
    'Name',
    'Category',
    'Stock Quantity',
    'Reorder Level',
    'Price (MWK)',
    'Cost Price (MWK)',
    'In Stock',
    'Last Restocked',
  ];
  
  const rows = data.map(item => [
    item.sku || '',
    item.name,
    item.category,
    item.stockQuantity.toString(),
    item.reorderLevel.toString(),
    item.price.toString(),
    item.costPrice?.toString() || '',
    item.inStock ? 'Yes' : 'No',
    item.lastRestocked || '',
  ]);
  
  const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
  return csv;
}

/**
 * Import inventory from CSV
 * This would parse CSV data and bulk create/update items
 */
export async function importInventoryCSV(
  storeId: string,
  csvData: string
): Promise<ApiResponse<{ created: number; updated: number; errors: number }>> {
  await simulateApiDelay();
  
  // Basic CSV parsing (in production, use a proper CSV parser library)
  const lines = csvData.split('\n');
  const headers = lines[0].split(',');
  
  let created = 0;
  let updated = 0;
  let errors = 0;
  
  for (let i = 1; i < lines.length; i++) {
    try {
      // Parse and create/update logic here
      created++;
    } catch (error) {
      errors++;
    }
  }
  
  return {
    success: true,
    data: { created, updated, errors },
    message: `Import complete: ${created} created, ${updated} updated, ${errors} errors`,
  };
}

/**
 * Get all pending items awaiting approval
 */
export async function getPendingItems(storeId?: string): Promise<ApiResponse<InventoryItem[]>> {
  await simulateApiDelay();
  
  let items = pendingItemsDatabase;
  if (storeId) {
    items = items.filter(item => item.storeId === storeId);
  }
  
  return {
    success: true,
    data: items,
  };
}

/**
 * Approve a pending inventory item
 */
export async function approveInventoryItem(
  itemId: string,
  approvedBy: string
): Promise<ApiResponse<InventoryItem>> {
  await simulateApiDelay();
  
  const index = pendingItemsDatabase.findIndex(i => i.id === itemId);
  if (index === -1) {
    return { success: false, error: 'Pending item not found' };
  }
  
  const item = pendingItemsDatabase[index];
  const approvedItem: InventoryItem = {
    ...item,
    approvalStatus: 'approved',
    approvedBy,
    approvedAt: new Date().toISOString(),
  };
  
  // Move from pending to approved inventory
  inventoryDatabase.push(approvedItem);
  pendingItemsDatabase.splice(index, 1);
  
  return {
    success: true,
    data: approvedItem,
    message: 'Item approved and added to inventory',
  };
}

/**
 * Reject a pending inventory item
 */
export async function rejectInventoryItem(
  itemId: string,
  rejectedBy: string,
  reason: string
): Promise<ApiResponse<InventoryItem>> {
  await simulateApiDelay();
  
  const index = pendingItemsDatabase.findIndex(i => i.id === itemId);
  if (index === -1) {
    return { success: false, error: 'Pending item not found' };
  }
  
  const item = pendingItemsDatabase[index];
  const rejectedItem: InventoryItem = {
    ...item,
    approvalStatus: 'rejected',
    approvedBy: rejectedBy,
    approvedAt: new Date().toISOString(),
    rejectionReason: reason,
  };
  
  // Remove from pending database
  pendingItemsDatabase.splice(index, 1);
  
  return {
    success: true,
    data: rejectedItem,
    message: 'Item rejected',
  };
}

/**
 * Get approval statistics
 */
export async function getApprovalStats(storeId?: string): Promise<ApiResponse<{
  totalPending: number;
  totalApproved: number;
  totalRejected: number;
}>> {
  await simulateApiDelay();
  
  let pending = pendingItemsDatabase;
  let approved = inventoryDatabase.filter(i => i.approvalStatus === 'approved');
  
  if (storeId) {
    pending = pending.filter(i => i.storeId === storeId);
    approved = approved.filter(i => i.storeId === storeId);
  }
  
  return {
    success: true,
    data: {
      totalPending: pending.length,
      totalApproved: approved.length,
      totalRejected: 0, // Rejected items are removed
    },
  };
}