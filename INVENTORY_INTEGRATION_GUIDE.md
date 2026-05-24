# Inventory Management System - Backend Integration Guide

## Overview

MAL-COLLECT includes a comprehensive inventory management system with a **backend-ready architecture**. The current implementation uses mock data, but is specifically designed for easy integration with existing inventory management systems.

## Quick Start

### For Store Owners
1. Login as a store manager (e.g., `manager@chipiku.mw` / `chipiku123`)
2. Navigate to Dashboard → Click "Inventory" in the sidebar
3. You can now:
   - View all inventory items with stock levels
   - Add new products
   - Edit existing products
   - Delete items
   - Search by name, SKU, or barcode
   - Filter by stock status (All, Low Stock, Out of Stock)
   - Export inventory to CSV

### For Developers
The inventory API is located in `/src/app/services/inventoryApi.ts` and is ready for backend integration.

---

## Backend Integration

### Architecture

The inventory system is structured with clear separation between:
- **UI Components** (`/src/app/components/InventoryManager.tsx`) - The user interface
- **API Layer** (`/src/app/services/inventoryApi.ts`) - Backend communication
- **Data Types** - TypeScript interfaces for type safety

### Integration Steps

#### 1. **Configure API Endpoint**

Edit `/src/app/services/inventoryApi.ts`:

```typescript
const API_CONFIG = {
  BASE_URL: 'https://your-backend-api.com/v1',  // ← Update this
  API_KEY: process.env.REACT_APP_INVENTORY_API_KEY,
  TIMEOUT: 10000,
};
```

#### 2. **Add Environment Variables**

Create a `.env` file in your project root:

```bash
REACT_APP_INVENTORY_API_URL=https://api.yourcompany.com/v1
REACT_APP_INVENTORY_API_KEY=your_secret_api_key_here
```

#### 3. **Replace Mock Functions with Real API Calls**

Each function in `inventoryApi.ts` has commented examples showing how to replace mock implementations:

**Example: Get Inventory**
```typescript
// CURRENT (Mock):
export async function getInventoryByStore(storeId: string) {
  await simulateApiDelay();
  const storeInventory = inventoryDatabase.filter(item => item.storeId === storeId);
  return { success: true, data: storeInventory };
}

// REPLACE WITH (Real API):
export async function getInventoryByStore(storeId: string) {
  const response = await fetch(`${API_CONFIG.BASE_URL}/inventory/store/${storeId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_CONFIG.API_KEY}`,
    },
  });
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }
  
  return await response.json();
}
```

---

## Supported Inventory Management Systems

This architecture works with popular systems including:

### 1. **SAP Business One**
- REST API integration
- Use SAP Service Layer endpoints
- Authentication via session tokens

```typescript
headers: {
  'Content-Type': 'application/json',
  'Cookie': 'B1SESSION=' + sessionId,
  'Prefer': 'odata.maxpagesize=50'
}
```

### 2. **Oracle NetSuite**
- RESTlet or SuiteTalk integration
- OAuth 1.0 authentication
- Map InventoryItem to NetSuite Item records

```typescript
headers: {
  'Authorization': 'OAuth ...',
  'Content-Type': 'application/json',
}
```

### 3. **Microsoft Dynamics 365**
- Web API (OData v4.0)
- Azure AD authentication
- Entity: `products` or `inventoryitems`

```typescript
const response = await fetch(
  `https://your-org.api.crm.dynamics.com/api/data/v9.1/products?$filter=_parentaccountid_value eq '${storeId}'`,
  {
    headers: {
      'Authorization': 'Bearer ' + accessToken,
      'OData-MaxVersion': '4.0',
      'OData-Version': '4.0',
    }
  }
);
```

### 4. **Odoo (Open ERP)**
- JSON-RPC or REST API
- Simple authentication
- `stock.quant` model for inventory

```typescript
const response = await fetch(`${BASE_URL}/api/stock.quant`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    jsonrpc: '2.0',
    method: 'call',
    params: {
      service: 'object',
      method: 'execute',
      args: ['stock.quant', 'search_read', filters]
    }
  })
});
```

### 5. **Custom REST API**
If you have a custom backend, implement these endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/inventory/store/:storeId` | Get all items for a store |
| GET | `/inventory/item/:itemId` | Get single item |
| POST | `/inventory/item` | Create new item |
| PUT | `/inventory/item/:itemId` | Update item |
| DELETE | `/inventory/item/:itemId` | Delete item |
| GET | `/inventory/search?storeId=X&q=query` | Search items |
| GET | `/inventory/low-stock?storeId=X` | Get low stock items |
| POST | `/inventory/bulk-update` | Bulk update quantities |

---

## Data Model

### InventoryItem Interface

```typescript
interface InventoryItem {
  id: string;                // Unique identifier
  storeId: string;           // Reference to store
  name: string;              // Product name
  description: string;       // Product description
  price: number;             // Selling price (MWK)
  category: string;          // Product category
  image: string;             // Image URL
  inStock: boolean;          // Availability flag
  stockQuantity: number;     // Current stock level
  reorderLevel: number;      // Minimum stock threshold
  sku?: string;              // Stock Keeping Unit
  barcode?: string;          // Barcode number
  supplier?: string;         // Supplier name
  costPrice?: number;        // Cost price (MWK)
  lastRestocked?: string;    // ISO 8601 date
  expiryDate?: string;       // ISO 8601 date (optional)
}
```

### Mapping to Your System

If your backend uses different field names, create a mapping function:

```typescript
function mapToInventoryItem(backendItem: any): InventoryItem {
  return {
    id: backendItem.item_id,
    storeId: backendItem.location_id,
    name: backendItem.product_name,
    price: backendItem.unit_price,
    stockQuantity: backendItem.qty_on_hand,
    // ... map other fields
  };
}
```

---

## API Response Format

All API functions expect this response structure:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
```

Ensure your backend returns responses in this format, or create an adapter:

```typescript
async function apiRequest<T>(endpoint: string, options: RequestInit) {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, options);
    const data = await response.json();
    
    // Adapt your backend response to match our format
    return {
      success: response.ok,
      data: response.ok ? data : undefined,
      error: !response.ok ? data.message : undefined,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}
```

---

## Security Considerations

### 1. **API Key Management**
- Never commit API keys to version control
- Use environment variables
- Rotate keys regularly

### 2. **Authentication**
Current options supported:
- Bearer tokens (JWT)
- API keys
- OAuth 2.0
- Session-based authentication

Add authentication in the `apiRequest` helper:

```typescript
headers: {
  'Authorization': `Bearer ${getAuthToken()}`,
  'X-API-Key': API_CONFIG.API_KEY,
  // or
  'Cookie': `session=${getSessionCookie()}`,
}
```

### 3. **Rate Limiting**
Implement client-side rate limiting to avoid overwhelming your backend:

```typescript
import pThrottle from 'p-throttle';

const throttle = pThrottle({
  limit: 10,    // max 10 requests
  interval: 1000 // per 1 second
});

const throttledFetch = throttle(fetch);
```

### 4. **Data Validation**
Validate all data before sending to backend:

```typescript
function validateInventoryItem(item: Partial<InventoryItem>): boolean {
  if (!item.name || item.name.trim() === '') return false;
  if (!item.price || item.price <= 0) return false;
  if (!item.stockQuantity || item.stockQuantity < 0) return false;
  return true;
}
```

---

## Testing Integration

### 1. **Test with Mock Server**

Use tools like [JSON Server](https://github.com/typicode/json-server) for local testing:

```bash
npm install -g json-server
json-server --watch db.json --port 3001
```

### 2. **Create Test Data**

`db.json`:
```json
{
  "inventory": [
    {
      "id": "1",
      "storeId": "chipiku-clock-tower",
      "name": "Test Product",
      "price": 5000,
      "stockQuantity": 50
    }
  ]
}
```

### 3. **Update API Config**

```typescript
const API_CONFIG = {
  BASE_URL: 'http://localhost:3001',
  // ...
};
```

---

## CSV Import/Export

### Export Functionality
Already implemented - click "Export" button in the inventory interface.

### Import (To Implement)
For bulk imports, send CSV data to your backend:

```typescript
export async function importInventoryCSV(storeId: string, csvData: string) {
  const formData = new FormData();
  formData.append('file', new Blob([csvData], { type: 'text/csv' }));
  formData.append('storeId', storeId);

  const response = await fetch(`${API_CONFIG.BASE_URL}/inventory/import`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_CONFIG.API_KEY}`,
    },
    body: formData,
  });

  return await response.json();
}
```

---

## Webhook Support (Future Enhancement)

To receive real-time inventory updates from your backend:

1. **Register webhook endpoint** in your inventory system
2. **Create webhook handler**:

```typescript
// POST /api/webhooks/inventory
export async function handleInventoryWebhook(req, res) {
  const { event, item } = req.body;
  
  switch(event) {
    case 'item.updated':
      // Update local cache
      updateInventoryCache(item);
      break;
    case 'item.low_stock':
      // Send notification
      notifyLowStock(item);
      break;
  }
  
  res.status(200).json({ received: true });
}
```

---

## Troubleshooting

### Common Issues

**CORS Errors**
```
Access to fetch has been blocked by CORS policy
```
**Solution**: Configure your backend to allow requests from your frontend domain:
```javascript
// Express.js example
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

**Authentication Failures**
```
401 Unauthorized
```
**Solution**: Check API key/token is correctly set and not expired.

**Type Mismatches**
```
Property 'stockQuantity' does not exist on type...
```
**Solution**: Create a mapping function to convert your backend schema to `InventoryItem`.

---

## Support & Next Steps

For questions or integration assistance:
1. Check this documentation
2. Review code comments in `/src/app/services/inventoryApi.ts`
3. Consult your backend API documentation
4. Test with mock server first before connecting to production

---

## License & Credits

This inventory system is part of MAL-COLLECT and designed specifically for Malawian retailers (Chipiku, ShopRite, SANA).

Built with React, TypeScript, and Tailwind CSS.
