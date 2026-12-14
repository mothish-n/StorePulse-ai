import { useEffect, useState } from 'react';

export interface Order {
  id: number;
  item: string;
  city: string;
  total: number;
}

const items = [
  ['Barrier repair serum', 34],
  ['Oat milk cleanser', 22],
  ['Three-step starter set', 74],
  ['Mineral sunscreen', 28],
  ['Ceramide moisturiser', 39],
  ['Night lip balm', 14],
] as const;
const cities = ['Pune', 'Austin', 'Leeds', 'Toronto', 'Chennai', 'Melbourne', 'Berlin'];

function makeOrder(id: number): Order {
  const [item, price] = items[id % items.length]!;
  const quantity = id % 5 === 0 ? 2 : 1;
  return { id, item, city: cities[(id * 3) % cities.length]!, total: price * quantity };
}

const FIRST_ID = 1042;

/** Simulated order feed. Emits one invented order every few seconds while active. */
export function useOrderStream(active: boolean) {
  const [state, setState] = useState(() => ({
    latest: makeOrder(FIRST_ID),
    added: 0,
    addedRevenue: 0,
  }));

  useEffect(() => {
    if (!active) return;
    let timer: number;
    const schedule = (delay: number) => {
      timer = window.setTimeout(() => {
        setState((previous) => {
          const latest = makeOrder(previous.latest.id + 1);
          return { latest, added: previous.added + 1, addedRevenue: previous.addedRevenue + latest.total };
        });
        schedule(1800 + Math.random() * 1800);
      }, delay);
    };
    schedule(900);
    return () => window.clearTimeout(timer);
  }, [active]);

  return state;
}
