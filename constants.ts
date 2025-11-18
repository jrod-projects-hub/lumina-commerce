import { Product, Customer, Order, ProductStatus, OrderStatus, PaymentMethod, PaymentStatus } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p-001',
    sku: 'TSHIRT-ORG-001',
    name: 'Lumina Organic Cotton Tee',
    status: ProductStatus.Active,
    shortDescription: 'A breathable, sustainable basic for everyday wear.',
    longDescription: 'Crafted from 100% certified organic cotton, the Lumina Tee offers a relaxed fit and superior softness. Pre-shrunk and designed to last, this t-shirt is the foundation of a modern, eco-conscious wardrobe. Available in earth tones.',
    standardPrice: 35.00,
    salePrice: 29.00,
    costOfGoodsSold: 12.50,
    stockLevel: 150,
    lowStockThreshold: 20,
    imageUrls: ['https://picsum.photos/400/400?random=1', 'https://picsum.photos/400/400?random=2'],
    category: "Men's Apparel",
    tags: ['organic', 'sustainable', 'cotton', 'summer'],
    dimensions: { weight: 0.2, length: 30, width: 20, height: 2 },
    variants: [
      { id: 'v-001', sku: 'TSHIRT-ORG-S', optionType: 'Size', optionValue: 'Small', priceModifier: 0, stockLevel: 50 },
      { id: 'v-002', sku: 'TSHIRT-ORG-M', optionType: 'Size', optionValue: 'Medium', priceModifier: 0, stockLevel: 50 },
    ]
  },
  {
    id: 'p-002',
    sku: 'LAMP-DESK-002',
    name: 'Artisan Desk Lamp',
    status: ProductStatus.Active,
    shortDescription: 'Minimalist industrial design meets warm ambient lighting.',
    longDescription: 'This hand-assembled desk lamp features a matte black finish with brass accents. The adjustable arm allows for precise lighting control, making it perfect for late-night reading or detailed work. Includes an energy-efficient LED bulb.',
    standardPrice: 120.00,
    costOfGoodsSold: 45.00,
    stockLevel: 45,
    lowStockThreshold: 5,
    imageUrls: ['https://picsum.photos/400/400?random=3'],
    category: "Home Goods",
    tags: ['lighting', 'office', 'industrial', 'minimalist'],
    dimensions: { weight: 1.5, length: 40, width: 15, height: 15 }
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'c-001',
    firstName: 'Alice',
    lastName: 'Freeman',
    email: 'alice@example.com',
    passwordHash: 'hashed_secret_123',
    accountCreationDate: '2023-01-15T10:00:00Z',
    billingAddress: { street: '123 Maple Ave', city: 'Springfield', state: 'IL', postalCode: '62704', country: 'USA' },
    shippingAddresses: [{ street: '123 Maple Ave', city: 'Springfield', state: 'IL', postalCode: '62704', country: 'USA' }],
    orderHistoryIds: ['o-1001']
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o-1001',
    customerId: 'c-001',
    orderDate: '2023-10-25T14:30:00Z',
    status: OrderStatus.Delivered,
    shippingAddress: { street: '123 Maple Ave', city: 'Springfield', state: 'IL', postalCode: '62704', country: 'USA' },
    billingAddress: { street: '123 Maple Ave', city: 'Springfield', state: 'IL', postalCode: '62704', country: 'USA' },
    shippingMethod: 'Standard Ground',
    trackingNumber: '1Z999AA10123456784',
    shippingCost: 5.00,
    items: [
      { productId: 'p-001', productName: 'Lumina Organic Cotton Tee', sku: 'TSHIRT-ORG-M', quantity: 2, priceAtPurchase: 29.00, total: 58.00 }
    ],
    subtotal: 58.00,
    taxAmount: 4.64,
    discountAmount: 0,
    grandTotal: 67.64,
    paymentMethod: PaymentMethod.CreditCard,
    transactionId: 'tx_stripe_12345',
    paymentStatus: PaymentStatus.Paid
  }
];