export interface Store {
  id: string;
  name: string;
  logo: string;
  description: string;
  locations: string[];
  preparationTime: string;
  rating: number;
  category: 'grocery' | 'building' | 'warehouse';
}

export const stores: Store[] = [
  // GROCERY STORES
  {
    id: 'chipiku-clock-tower',
    name: 'Chipiku Clock Tower',
    logo: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200',
    description: 'A Malawian favorite at Clock Tower. Quality groceries at the best prices.',
    locations: ['Lilongwe, Clock Tower'],
    preparationTime: '20-30 mins',
    rating: 4.5,
    category: 'grocery',
  },
  {
    id: 'chipiku-mall-of-africa',
    name: 'Chipiku Mall of Africa',
    logo: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200',
    description: 'Shopping convenience at the Mall of Africa. Premium service, local prices.',
    locations: ['Lilongwe, Mall of Africa'],
    preparationTime: '25-35 mins',
    rating: 4.6,
    category: 'grocery',
  },
  {
    id: 'shoprite-chichiri',
    name: 'ShopRite Chichiri Shopping Mall',
    logo: 'https://images.unsplash.com/photo-1534723452862-4c874e70d6f3?auto=format&fit=crop&q=80&w=200',
    description: 'Low prices you can trust, every day at Chichiri Mall, Blantyre.',
    locations: ['Blantyre, Chichiri Shopping Mall'],
    preparationTime: '40-55 mins',
    rating: 4.2,
    category: 'grocery',
  },
  {
    id: 'sana-ginery',
    name: 'SANA The Ginery',
    logo: 'https://images.unsplash.com/photo-1604719312563-8912e9223c6a?auto=format&fit=crop&q=80&w=200',
    description: 'Fresh products and premium grocery experience at The Ginery.',
    locations: ['Lilongwe, The Ginery'],
    preparationTime: '15-25 mins',
    rating: 4.7,
    category: 'grocery',
  },
  // BUILDING MATERIALS
  {
    id: 'builders-warehouse-lilongwe',
    name: 'Builders Warehouse Lilongwe',
    logo: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=200',
    description: 'Complete building supplies from cement to fixtures. Everything for your construction project.',
    locations: ['Lilongwe, Area 9', 'Lilongwe, Area 47'],
    preparationTime: '45-60 mins',
    rating: 4.4,
    category: 'building',
  },
  {
    id: 'chibuku-hardware',
    name: 'Chibuku Hardware & Building Supplies',
    logo: 'https://images.unsplash.com/photo-1590839973871-d3f6a1184bdf?auto=format&fit=crop&q=80&w=200',
    description: 'Local hardware store with competitive prices. Paint, tools, timber, and more.',
    locations: ['Blantyre, Limbe'],
    preparationTime: '30-40 mins',
    rating: 4.3,
    category: 'building',
  },
  {
    id: 'national-hardware',
    name: 'National Hardware',
    logo: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=200',
    description: 'Malawi\'s trusted hardware chain. Quality materials for homes and businesses.',
    locations: ['Lilongwe City Centre', 'Mzuzu'],
    preparationTime: '35-50 mins',
    rating: 4.6,
    category: 'building',
  },
  // WAREHOUSE DISTRIBUTORS
  {
    id: 'cash-n-carry-lilongwe',
    name: 'Cash n Carry Lilongwe',
    logo: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=200',
    description: 'Bulk wholesale for businesses. From food to office supplies in large quantities.',
    locations: ['Lilongwe Industrial Area'],
    preparationTime: '60-90 mins',
    rating: 4.5,
    category: 'warehouse',
  },
  {
    id: 'metro-wholesale',
    name: 'Metro Wholesale',
    logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=200',
    description: 'Trade-only wholesaler serving businesses across Malawi with bulk discounts.',
    locations: ['Blantyre, Makata'],
    preparationTime: '90-120 mins',
    rating: 4.4,
    category: 'warehouse',
  },
];

// Standardized Categories
export const CATEGORIES = {
  GROCERY: [
    'Fresh Produce',
    'Meat & Poultry',
    'Dairy & Eggs',
    'Bakery',
    'Beverages',
    'Pantry & Staples',
    'Condiments & Sauces',
    'Snacks & Confectionery'
  ],
  BUILDING: [
    'Cement & Aggregates',
    'Bricks & Blocks',
    'Paint & Finishes',
    'Roofing Materials',
    'Timber & Wood',
    'Tools & Equipment',
    'Plumbing & Piping',
    'Electrical & Lighting',
    'Fixtures & Fittings',
    'Security & Hardware'
  ],
  WAREHOUSE: [
    'Bulk Food & Ingredients',
    'Beverages & Drinks',
    'Office Supplies',
    'Cleaning & Janitorial',
    'Catering Supplies',
    'Packaging Materials'
  ]
} as const;

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
  substitutes?: string[]; // IDs of similar products
}

export const products: Product[] = [
  // Chipiku Clock Tower
  {
    id: 'c1-ct',
    storeId: 'chipiku-clock-tower',
    name: 'All Gold Tomato Sauce 700ml',
    description: 'South Africa\'s favorite tomato sauce.',
    price: 3200,
    category: 'Condiments & Sauces',
    image: 'https://images.unsplash.com/photo-1594412229239-251c5f6087d0?auto=format&fit=crop&q=80&w=400',
    inStock: true,
    substitutes: ['c2-ct'],
  },
  {
    id: 'c2-ct',
    storeId: 'chipiku-clock-tower',
    name: 'Heinz Tomato Ketchup 570g',
    description: 'The world\'s favorite ketchup.',
    price: 4500,
    category: 'Condiments & Sauces',
    image: 'https://images.unsplash.com/photo-1528658129304-40bd6afb5a2b?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'c3-ct',
    storeId: 'chipiku-clock-tower',
    name: 'Ngwerewere Maize Flour 5kg',
    description: 'Premium quality maize flour for the perfect nsima.',
    price: 8500,
    category: 'Pantry & Staples',
    image: 'https://images.unsplash.com/photo-1536511118291-36c92d52f66e?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // Chipiku Mall of Africa
  {
    id: 'c1-moa',
    storeId: 'chipiku-mall-of-africa',
    name: 'All Gold Tomato Sauce 700ml',
    description: 'South Africa\'s favorite tomato sauce.',
    price: 3350, // Slightly different price to show independent stores
    category: 'Condiments & Sauces',
    image: 'https://images.unsplash.com/photo-1594412229239-251c5f6087d0?auto=format&fit=crop&q=80&w=400',
    inStock: true,
    substitutes: ['c2-moa'],
  },
  {
    id: 'c3-moa',
    storeId: 'chipiku-mall-of-africa',
    name: 'Ngwerewere Maize Flour 5kg',
    description: 'Premium quality maize flour for the perfect nsima.',
    price: 8600,
    category: 'Pantry & Staples',
    image: 'https://images.unsplash.com/photo-1536511118291-36c92d52f66e?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'c4-moa',
    storeId: 'chipiku-mall-of-africa',
    name: 'SOBO Orange Squash 2L',
    description: 'Original Malawian orange concentrate.',
    price: 4800,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc27b?auto=format&fit=crop&q=80&w=400',
    inStock: false,
    substitutes: ['s4'],
  },

  // Shoprite Chichiri
  {
    id: 's1-ch',
    storeId: 'shoprite-chichiri',
    name: 'Ritebrand Sunflower Oil 2L',
    description: 'High quality cooking oil for everyday use.',
    price: 5200,
    category: 'Pantry & Staples',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 's2-ch',
    storeId: 'shoprite-chichiri',
    name: 'Fresh Chicken Braai Pack 1.5kg',
    description: 'Locally sourced fresh chicken portions.',
    price: 9800,
    category: 'Meat & Poultry',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 's3-ch',
    storeId: 'shoprite-chichiri',
    name: 'Bakerman White Bread',
    description: 'Soft and fresh everyday bread.',
    price: 1100,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // SANA The Ginery
  {
    id: 'n1-gy',
    storeId: 'sana-ginery',
    name: 'Organic Avocados (Pack of 3)',
    description: 'Creamy, fresh Malawian avocados.',
    price: 1500,
    category: 'Fresh Produce',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'n2-gy',
    storeId: 'sana-ginery',
    name: 'Basmati Rice 2kg',
    description: 'Premium long-grain fragrant rice.',
    price: 6500,
    category: 'Pantry & Staples',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'n3-gy',
    storeId: 'sana-ginery',
    name: 'Illovo Sugar 1kg',
    description: 'Pure Malawian cane sugar.',
    price: 2100,
    category: 'Pantry & Staples',
    image: 'https://images.unsplash.com/photo-1622484211148-716499480119?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // Builders Warehouse Lilongwe
  {
    id: 'bw1-ll',
    storeId: 'builders-warehouse-lilongwe',
    name: 'Lafarge Cement 50kg Bag',
    description: 'High strength Portland cement for all construction needs.',
    price: 28500,
    category: 'Cement & Aggregates',
    image: 'https://images.unsplash.com/photo-1581092918484-8313e1f7e8d6?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'bw2-ll',
    storeId: 'builders-warehouse-lilongwe',
    name: 'Red Clay Bricks (100 pieces)',
    description: 'Standard size red bricks for construction.',
    price: 45000,
    category: 'Bricks & Blocks',
    image: 'https://images.unsplash.com/photo-1590834258218-4cd7e2f3fc1a?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'bw3-ll',
    storeId: 'builders-warehouse-lilongwe',
    name: 'Dulux Paint 20L - Brilliant White',
    description: 'Premium quality interior/exterior paint.',
    price: 125000,
    category: 'Paint & Finishes',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'bw4-ll',
    storeId: 'builders-warehouse-lilongwe',
    name: 'Steel Roofing Sheets 3m (Pack of 10)',
    description: 'Corrugated galvanized iron sheets.',
    price: 185000,
    category: 'Roofing Materials',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'bw5-ll',
    storeId: 'builders-warehouse-lilongwe',
    name: 'Timber Planks 4x2 (6 meters)',
    description: 'Treated softwood timber for framing.',
    price: 35000,
    category: 'Timber & Wood',
    image: 'https://images.unsplash.com/photo-1551316679-9c6ae9dec224?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // Chibuku Hardware
  {
    id: 'ch1-hw',
    storeId: 'chibuku-hardware',
    name: 'Power Drill Set with Bits',
    description: 'Professional cordless drill with accessories.',
    price: 45000,
    category: 'Tools & Equipment',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'ch2-hw',
    storeId: 'chibuku-hardware',
    name: 'Wheelbarrow Heavy Duty',
    description: 'Durable steel wheelbarrow for construction.',
    price: 28000,
    category: 'Tools & Equipment',
    image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'ch3-hw',
    storeId: 'chibuku-hardware',
    name: 'PVC Pipes 4 inch (3 meters)',
    description: 'Quality PVC drainage pipes.',
    price: 8500,
    category: 'Plumbing & Piping',
    image: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // National Hardware
  {
    id: 'nh1-hw',
    storeId: 'national-hardware',
    name: 'LED Bulbs 12W (Pack of 6)',
    description: 'Energy-efficient LED lighting.',
    price: 12000,
    category: 'Electrical & Lighting',
    image: 'https://images.unsplash.com/photo-1550985543-f47f38aeee65?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'nh2-hw',
    storeId: 'national-hardware',
    name: 'Bathroom Sink with Taps',
    description: 'Complete ceramic sink installation kit.',
    price: 55000,
    category: 'Fixtures & Fittings',
    image: 'https://images.unsplash.com/photo-1584622781867-8e7debf34e46?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'nh3-hw',
    storeId: 'national-hardware',
    name: 'Padlocks Heavy Duty (Set of 3)',
    description: 'Security padlocks with keys.',
    price: 6500,
    category: 'Security & Hardware',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // Cash n Carry Lilongwe
  {
    id: 'cc1-ll',
    storeId: 'cash-n-carry-lilongwe',
    name: 'Rice 25kg Bulk Sack',
    description: 'Wholesale rice for restaurants and retailers.',
    price: 75000,
    category: 'Bulk Food & Ingredients',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'cc2-ll',
    storeId: 'cash-n-carry-lilongwe',
    name: 'Cooking Oil 25L Jerrycan',
    description: 'Bulk cooking oil for commercial kitchens.',
    price: 62000,
    category: 'Bulk Food & Ingredients',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'cc3-ll',
    storeId: 'cash-n-carry-lilongwe',
    name: 'A4 Paper Carton (10 Reams)',
    description: 'Bulk office paper supply.',
    price: 48000,
    category: 'Office Supplies',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784587?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },

  // Metro Wholesale
  {
    id: 'mw1-bt',
    storeId: 'metro-wholesale',
    name: 'Soft Drinks Crate (24 bottles)',
    description: 'Wholesale beverage crate for retailers.',
    price: 18000,
    category: 'Beverages & Drinks',
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'mw2-bt',
    storeId: 'metro-wholesale',
    name: 'Cleaning Supplies Bundle',
    description: 'Bulk cleaning materials for businesses.',
    price: 95000,
    category: 'Cleaning & Janitorial',
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
  {
    id: 'mw3-bt',
    storeId: 'metro-wholesale',
    name: 'Disposable Plates & Cups (1000 pcs)',
    description: 'Bulk catering supplies.',
    price: 42000,
    category: 'Catering Supplies',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=400',
    inStock: true,
  },
];