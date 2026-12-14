import { toProductRow, type Product } from './inventory';

export interface StoreModel {
  monthlySessions: number;
  addToCartRate: number;
  checkoutRate: number;
  purchaseRate: number;
  averageOrderValue: number;
  products: Product[];
}

export type ActionId = 'recovery' | 'shipping' | 'productPage' | 'restock';
export type Scenario = 'cautious' | 'expected' | 'hopeful';

/** Every assumption lives here so it can be shown to the visitor, not hidden in the maths. */
export const actions: { id: ActionId; label: string; assumption: string }[] = [
  { id: 'recovery', label: 'Send cart recovery reminders', assumption: 'Checkout completion rises 8%' },
  { id: 'shipping', label: 'Add a free shipping threshold', assumption: 'Order value rises 7%, checkout completion falls 2%' },
  { id: 'productPage', label: 'Fix weak product pages', assumption: 'Add-to-cart rate rises 6%' },
  { id: 'restock', label: 'Reorder before stockouts', assumption: 'Recovers the sales lost while a product is sold out' },
];

export const scenarioWeight: Record<Scenario, number> = {
  cautious: 0.5,
  expected: 1,
  hopeful: 1.5,
};

/** Monthly revenue a store loses if at-risk products sell out before the reorder lands. */
export function stockoutLoss(products: Product[]): number {
  return products.map(toProductRow).reduce((total, row) => {
    if (!row.atRisk) return total;
    const emptyDays = row.leadTimeDays - row.daysOfCover;
    return total + emptyDays * (row.units30d / 30) * row.price;
  }, 0);
}

export function monthlyRevenue(
  store: StoreModel,
  enabled: ReadonlySet<ActionId>,
  scenario: Scenario,
): number {
  const weight = scenarioWeight[scenario];
  const lift = (id: ActionId, amount: number) => (enabled.has(id) ? 1 + amount * weight : 1);

  const orders =
    store.monthlySessions *
    store.addToCartRate * lift('productPage', 0.06) *
    store.checkoutRate *
    store.purchaseRate * lift('recovery', 0.08) * lift('shipping', -0.02);

  const revenue = orders * store.averageOrderValue * lift('shipping', 0.07);
  const loss = stockoutLoss(store.products);
  const recovered = enabled.has('restock') ? loss * Math.min(1, weight) : 0;

  return revenue - loss + recovered;
}

export function projectWeeks(
  store: StoreModel,
  enabled: ReadonlySet<ActionId>,
  scenario: Scenario,
  weeks = 8,
) {
  const toWeekly = 7 / 30;
  const baseline = monthlyRevenue(store, new Set(), scenario) * toWeekly;
  const target = monthlyRevenue(store, enabled, scenario) * toWeekly;

  return Array.from({ length: weeks }, (_, index) => {
    // Changes are assumed to take four weeks to reach full effect.
    const ramp = Math.min(1, (index + 1) / 4);
    return {
      week: `Week ${index + 1}`,
      baseline: Math.round(baseline),
      projected: Math.round(baseline + (target - baseline) * ramp),
    };
  });
}
