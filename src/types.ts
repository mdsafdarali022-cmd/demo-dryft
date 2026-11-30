export type ProductCategory = 'jeans' | 'tees' | 'combos';

export type StyleVibe =
  | 'minimal-monochrome'
  | 'skate-grunge'
  | 'campus-utility'
  | 'heavy-oversized';

export interface ProductSpec {
  fabric: string;
  fit: string;
  washCare: string;
  origin: string;
  silhouetteNote: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  compareAtPrice: number;
  sizes: string[];
  colorName: string;
  colorHex: string;
  image: string;
  imageFilterClass?: string;
  shortNote: string;
  description: string;
  vibes: StyleVibe[];
  badgeText?: string;
  inStock: boolean;
  specs: ProductSpec;
  flatPatternType: 'wide-denim' | 'carpenter-denim' | 'boxy-tee' | 'acid-tee' | 'combo-set';
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface VideoReel {
  id: string;
  handle: string;
  title: string;
  category: 'Creative Process' | 'Styling Tips' | 'Campus Lookbook' | 'Fit Breakdown';
  durationSec: number;
  viewsLabel: string;
  likesCount: number;
  posterImage: string;
  secondaryImage: string;
  caption: string;
  stylingSteps: string[];
  featuredProductIds: string[];
  instagramUrl: string;
}

export interface CustomerReview {
  id: string;
  authorName: string;
  collegeOrArea: string;
  purchasedItem: string;
  sizeOrdered: string;
  fitFeedback: 'True to baggy fit' | 'Relaxed & roomy' | 'Oversized drape';
  rating: number;
  comment: string;
  dateLabel: string;
  verified: boolean;
}

export type PaymentMethod = 'upi' | 'cod' | 'card';

export interface OrderTimelineStep {
  label: string;
  detail: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface TrackedOrder {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  pinCode: string;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  totalAmount: number;
  itemsSummary: string;
  estimatedDelivery: string;
  courierNote: string;
  steps: OrderTimelineStep[];
}
