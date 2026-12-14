export type BillingCycle = 'monthly' | 'yearly';

export interface Plan {
  id: 'starter' | 'growth' | 'scale';
  name: string;
  summary: string;
  monthlyPrice: number;
  /** Highest monthly order volume the plan is designed for. */
  orderLimit: number;
  features: string[];
}

/** Yearly billing charges for this many months instead of twelve. */
export const PAID_MONTHS_PER_YEAR = 10;

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    summary: 'For a new store finding its first repeat buyers.',
    monthlyPrice: 19,
    orderLimit: 500,
    features: ['Sales and funnel dashboard', 'Low-stock alerts', 'Weekly action list', '1 staff seat'],
  },
  {
    id: 'growth',
    name: 'Growth',
    summary: 'For a steady store ready to automate the routine work.',
    monthlyPrice: 49,
    orderLimit: 3000,
    features: ['Everything in Starter', 'Customer segments', 'Automations with approval', 'Ask your store', '5 staff seats'],
  },
  {
    id: 'scale',
    name: 'Scale',
    summary: 'For high-volume teams running several workflows at once.',
    monthlyPrice: 129,
    orderLimit: 15000,
    features: ['Everything in Growth', 'Demand forecasts per SKU', 'Shopify Flow triggers', 'CSV and API exports', 'Unlimited seats'],
  },
];

export function priceFor(plan: Plan, cycle: BillingCycle) {
  const yearlyTotal = plan.monthlyPrice * PAID_MONTHS_PER_YEAR;
  if (cycle === 'monthly') {
    return { perMonth: plan.monthlyPrice, billed: plan.monthlyPrice, saving: 0 };
  }
  return {
    perMonth: yearlyTotal / 12,
    billed: yearlyTotal,
    saving: plan.monthlyPrice * 12 - yearlyTotal,
  };
}

/** Smallest plan that covers the volume, or null when the store needs a custom plan. */
export function recommendPlan(monthlyOrders: number): Plan | null {
  return plans.find((plan) => monthlyOrders <= plan.orderLimit) ?? null;
}
