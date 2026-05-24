export interface Promotion {
  id: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed' | 'bogo' | 'freeShipping';
  discountValue: number;
  minPurchase?: number;
  validUntil: Date;
  applicableStores: string[];
  applicableCategories?: string[];
  code?: string;
  autoApply: boolean;
  isActive: boolean;
  image?: string;
}

export const promotions: Promotion[] = [
  {
    id: 'promo-1',
    title: '10% Off Groceries',
    description: 'Get 10% off all grocery items when you spend MWK 20,000 or more',
    discountType: 'percentage',
    discountValue: 10,
    minPurchase: 20000,
    validUntil: new Date('2026-05-01'),
    applicableStores: ['chipiku', 'shoprite', 'sana'],
    applicableCategories: ['Fresh Produce', 'Dairy & Eggs', 'Bakery', 'Meat & Seafood', 'Beverages'],
    autoApply: true,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'promo-2',
    title: 'MWK 5,000 Off Building Materials',
    description: 'Save MWK 5,000 on orders over MWK 50,000 for building materials',
    discountType: 'fixed',
    discountValue: 5000,
    minPurchase: 50000,
    validUntil: new Date('2026-04-30'),
    applicableStores: ['home-depot', 'builders-warehouse', 'cemex'],
    applicableCategories: ['Cement & Concrete', 'Timber & Wood', 'Paint & Finishing', 'Tools & Equipment', 'Plumbing', 'Electrical'],
    autoApply: true,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'promo-3',
    title: 'Free Collection on Orders Over MWK 30,000',
    description: 'No collection fees when your order reaches MWK 30,000',
    discountType: 'freeShipping',
    discountValue: 0,
    minPurchase: 30000,
    validUntil: new Date('2026-12-31'),
    applicableStores: ['chipiku', 'shoprite', 'sana', 'home-depot', 'builders-warehouse', 'cemex', 'wholesale-direct', 'mega-distributors'],
    autoApply: true,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'promo-4',
    title: '15% Off Wholesale Orders',
    description: 'Bulk buyers save 15% on orders over MWK 100,000',
    discountType: 'percentage',
    discountValue: 15,
    minPurchase: 100000,
    validUntil: new Date('2026-06-15'),
    applicableStores: ['wholesale-direct', 'mega-distributors'],
    autoApply: true,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'promo-5',
    title: 'Weekend Special: 20% Off Fresh Produce',
    description: 'Fresh fruits and vegetables at 20% off every weekend',
    discountType: 'percentage',
    discountValue: 20,
    validUntil: new Date('2026-04-30'),
    applicableStores: ['chipiku', 'shoprite', 'sana'],
    applicableCategories: ['Fresh Produce'],
    autoApply: false,
    code: 'FRESHWEEKEND',
    isActive: true,
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=800'
  }
];
