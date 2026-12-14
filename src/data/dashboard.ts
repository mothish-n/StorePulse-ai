export type Range = '24h' | '7d' | '30d';
export type Metric = 'revenue' | 'orders' | 'conversion';

export interface Point {
  label: string;
  current: number;
  previous: number;
}

const labels: Record<Range, string[]> = {
  '24h': ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'].map((h) => `${h}:00`),
  '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  '30d': Array.from({ length: 15 }, (_, i) => `Day ${i * 2 + 1}`),
};

// Sized to match the Fern & Field store in the demo (about 1,100 orders a month).
const orders: Record<Range, { current: number[]; previous: number[] }> = {
  '24h': {
    current: [1, 1, 0, 1, 2, 4, 5, 4, 5, 6, 7, 4],
    previous: [1, 1, 0, 1, 2, 3, 4, 4, 4, 5, 5, 4],
  },
  '7d': {
    current: [34, 29, 36, 39, 46, 50, 44],
    previous: [30, 32, 34, 33, 40, 45, 41],
  },
  '30d': {
    current: [62, 60, 68, 71, 66, 74, 78, 72, 80, 84, 79, 86, 91, 86, 93],
    previous: [60, 61, 62, 64, 64, 67, 70, 68, 70, 72, 72, 74, 76, 75, 78],
  },
};

const sessionsPerOrder: Record<Range, { current: number; previous: number }> = {
  '24h': { current: 36, previous: 39 },
  '7d': { current: 37, previous: 40 },
  '30d': { current: 38, previous: 41 },
};

export const AVERAGE_ORDER_VALUE = 48;

export function seriesFor(range: Range, metric: Metric): Point[] {
  const data = orders[range];
  const convert = (value: number, index: number, period: 'current' | 'previous') => {
    if (metric === 'orders') return value;
    if (metric === 'revenue') return value * AVERAGE_ORDER_VALUE;
    const wobble = 1 + ((index % 4) - 1.5) * 0.035;
    return Number((100 / (sessionsPerOrder[range][period] * wobble)).toFixed(2));
  };

  return labels[range].map((label, index) => ({
    label,
    current: convert(data.current[index] ?? 0, index, 'current'),
    previous: convert(data.previous[index] ?? 0, index, 'previous'),
  }));
}

export function totalsFor(range: Range) {
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  const current = sum(orders[range].current);
  const previous = sum(orders[range].previous);
  const rate = sessionsPerOrder[range];
  return {
    revenue: { value: current * AVERAGE_ORDER_VALUE, change: current / previous - 1 },
    orders: { value: current, change: current / previous - 1 },
    conversion: { value: 1 / rate.current, change: rate.previous / rate.current - 1 },
  };
}

export const suggestedActions = [
  { id: 'restock', title: 'Reorder barrier repair serum', detail: '7 days of stock left, supplier needs 14.' },
  { id: 'cart', title: 'Remind 38 abandoned carts', detail: 'Carts from the last day with no order yet.' },
  { id: 'page', title: 'Rewrite the starter set page', detail: 'Plenty of views, very few add to cart.' },
];
