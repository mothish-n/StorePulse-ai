import type { StoreModel } from '../lib/simulation';

export interface SampleStore extends StoreModel {
  id: string;
  name: string;
  category: string;
}

/** Invented stores. None of these figures come from a real merchant. */
export const sampleStores: SampleStore[] = [
  {
    id: 'fern',
    name: 'Fern & Field',
    category: 'Skincare',
    monthlySessions: 42000,
    addToCartRate: 0.092,
    checkoutRate: 0.56,
    purchaseRate: 0.52,
    averageOrderValue: 48,
    products: [
      { sku: 'FF-SRM-30', name: 'Barrier repair serum', price: 34, units30d: 410, stock: 96, views30d: 7800, leadTimeDays: 14 },
      { sku: 'FF-CLN-150', name: 'Oat milk cleanser', price: 22, units30d: 365, stock: 540, views30d: 6100, leadTimeDays: 14 },
      { sku: 'FF-SPF-50', name: 'Mineral sunscreen SPF 50', price: 28, units30d: 290, stock: 88, views30d: 5200, leadTimeDays: 21 },
      { sku: 'FF-BLM-15', name: 'Night lip balm', price: 14, units30d: 240, stock: 610, views30d: 2900, leadTimeDays: 10 },
      { sku: 'FF-MST-50', name: 'Ceramide moisturiser', price: 39, units30d: 175, stock: 220, views30d: 6900, leadTimeDays: 14 },
      { sku: 'FF-SET-01', name: 'Three-step starter set', price: 74, units30d: 62, stock: 140, views30d: 4100, leadTimeDays: 14 },
    ],
  },
  {
    id: 'kettle',
    name: 'Second Kettle',
    category: 'Coffee',
    monthlySessions: 26000,
    addToCartRate: 0.118,
    checkoutRate: 0.61,
    purchaseRate: 0.58,
    averageOrderValue: 36,
    products: [
      { sku: 'SK-ETH-250', name: 'Ethiopia washed, 250 g', price: 18, units30d: 520, stock: 130, views30d: 4800, leadTimeDays: 10 },
      { sku: 'SK-HSE-1K', name: 'House blend, 1 kg', price: 42, units30d: 260, stock: 300, views30d: 3900, leadTimeDays: 10 },
      { sku: 'SK-DCF-250', name: 'Swiss water decaf', price: 19, units30d: 140, stock: 35, views30d: 2100, leadTimeDays: 12 },
      { sku: 'SK-DRP-V2', name: 'Ceramic dripper', price: 26, units30d: 74, stock: 210, views30d: 3300, leadTimeDays: 30 },
      { sku: 'SK-FLT-100', name: 'Paper filters, 100 pack', price: 7, units30d: 310, stock: 900, views30d: 1700, leadTimeDays: 14 },
      { sku: 'SK-SUB-3M', name: 'Three month gift box', price: 68, units30d: 41, stock: 60, views30d: 2600, leadTimeDays: 14 },
    ],
  },
  {
    id: 'loom',
    name: 'Loomwell',
    category: 'Apparel',
    monthlySessions: 68000,
    addToCartRate: 0.064,
    checkoutRate: 0.49,
    purchaseRate: 0.47,
    averageOrderValue: 82,
    products: [
      { sku: 'LW-TEE-M', name: 'Heavyweight tee', price: 32, units30d: 430, stock: 760, views30d: 11200, leadTimeDays: 30 },
      { sku: 'LW-OSH-M', name: 'Canvas overshirt', price: 96, units30d: 210, stock: 115, views30d: 9800, leadTimeDays: 45 },
      { sku: 'LW-CHN-32', name: 'Pleated chino', price: 84, units30d: 165, stock: 340, views30d: 7400, leadTimeDays: 45 },
      { sku: 'LW-KNT-M', name: 'Merino crew knit', price: 110, units30d: 120, stock: 60, views30d: 8600, leadTimeDays: 35 },
      { sku: 'LW-SCK-3P', name: 'Rib sock, 3 pack', price: 18, units30d: 380, stock: 1200, views30d: 3100, leadTimeDays: 21 },
      { sku: 'LW-CAP-01', name: 'Washed cotton cap', price: 28, units30d: 96, stock: 210, views30d: 4400, leadTimeDays: 30 },
    ],
  },
];
