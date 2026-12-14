import { describe, expect, it } from 'vitest';
import { sampleStores } from '../data/stores';
import { toCsv } from './csv';
import { daysOfCover } from './inventory';
import { plans, priceFor, recommendPlan } from './pricing';
import { monthlyRevenue, projectWeeks, type ActionId } from './simulation';

const store = sampleStores[0]!;

describe('pricing', () => {
  it('charges ten months for a yearly plan', () => {
    const growth = plans[1]!;
    expect(priceFor(growth, 'yearly')).toMatchObject({ billed: 490, saving: 98 });
  });

  it('picks the smallest plan that covers the order volume', () => {
    expect(recommendPlan(500)?.id).toBe('starter');
    expect(recommendPlan(501)?.id).toBe('growth');
    expect(recommendPlan(20000)).toBeNull();
  });
});

describe('simulation', () => {
  it('matches the baseline when no action is enabled', () => {
    for (const week of projectWeeks(store, new Set(), 'expected')) {
      expect(week.projected).toBe(week.baseline);
    }
  });

  it('gives a larger result for a more hopeful scenario', () => {
    const enabled = new Set<ActionId>(['recovery']);
    expect(monthlyRevenue(store, enabled, 'hopeful')).toBeGreaterThan(
      monthlyRevenue(store, enabled, 'cautious'),
    );
  });

  it('never divides by zero for a product with no sales', () => {
    expect(daysOfCover(10, 0)).toBe(Infinity);
  });
});

describe('csv export', () => {
  it('escapes commas and neutralises formulas', () => {
    expect(toCsv(['a'], [['x,y'], ['=1+1'], [-3]])).toBe('a\n"x,y"\n\'=1+1\n-3');
  });
});
