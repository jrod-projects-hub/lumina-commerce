// --- Categorization & Enums ---

export enum ProductStatus {
  Draft = 'Draft',
  Active = 'Active',
  Archived = 'Archived'
}

export enum OrderStatus {
  PendingPayment = 'Pending Payment',
  Processing = 'Processing',
  Shipped = 'Shipped',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled'
}

export enum PaymentMethod {
  CreditCard = 'Credit Card',
  PayPal = 'PayPal',
  ApplePay = 'Apple Pay'
}

export enum PaymentStatus {
  Paid = 'Paid',
  Refunded = 'Refunded',
  Failed = 'Failed',
  Pending = 'Pending'
}

// --- Product Information (Catalog) ---

export interface ProductVariant {
  id: string;
  sku: string;
  optionType: string; // e.g., "Size", "Color"
  optionValue: string; // e.g., "Medium", "Red"
  priceModifier: number; // 0 if same as standard
  stockLevel: number;
}

export interface ProductDimensions {
  weight: number; // in kg
  length: number; // in cm
  width: number; // in cm
  height: number; // in cm
}

export interface Product {
  // Identity
  id: string;
  sku: string;
  name: string;
  status: ProductStatus;

  // Description
  shortDescription: string;
  longDescription: string;

  // Pricing
  standardPrice: number;
  salePrice?: number;
  costOfGoodsSold: number;

  // Inventory
  stockLevel: number;
  lowStockThreshold: number;

  // Media
  imageUrls: string[];
  videoUrl?: string;

  // Categorization
  category: string;
  tags: string[];

  // Variants
  variants?: ProductVariant[];

  // Shipping
  dimensions: ProductDimensions;
  taxCode?: string;
}

// --- Customer Information (Users) ---

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  
  // Account
  passwordHash: string; // Mocked
  accountCreationDate: string; // ISO Date

  // Addresses
  billingAddress: Address;
  shippingAddresses: Address[];

  // History
  orderHistoryIds: string[];
}

// --- Order Information (Transactions) ---

export interface OrderLineItem {
  productId: string;
  productName: string; // Snapshot at time of purchase
  sku: string;
  quantity: number;
  priceAtPurchase: number;
  total: number;
}

export interface Order {
  id: string;
  customerId: string;
  orderDate: string; // ISO Date
  status: OrderStatus;

  // Shipping
  shippingAddress: Address;
  shippingMethod: string;
  trackingNumber?: string;
  shippingCost: number;

  // Billing
  billingAddress: Address;

  // Items
  items: OrderLineItem[];

  // Financials
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;

  // Payment
  paymentMethod: PaymentMethod;
  transactionId: string;
  paymentStatus: PaymentStatus;
}