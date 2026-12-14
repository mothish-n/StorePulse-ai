export interface Product {
  sku: string;
  name: string;
  price: number;
  units30d: number;
  stock: number;
  views30d: number;
  leadTimeDays: number;
}

export interface ProductRow extends Product {
  daysOfCover: number;
  conversion: number;
  revenue30d: number;
  atRisk: boolean;
}

export function daysOfCover(stock: number, units30d: number): number {
  if (units30d <= 0) return Infinity;
  return stock / (units30d / 30);
}

export function toProductRow(product: Product): ProductRow {
  const cover = daysOfCover(product.stock, product.units30d);
  return {
    ...product,
    daysOfCover: cover,
    conversion: product.views30d > 0 ? product.units30d / product.views30d : 0,
    revenue30d: product.units30d * product.price,
    // At risk when the shelf empties before a reorder could arrive.
    atRisk: cover < product.leadTimeDays,
  };
}
