const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const compactCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});

const integer = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export const formatMoney = (value: number) => currency.format(value);
export const formatMoneyCompact = (value: number) => compactCurrency.format(value);
export const formatNumber = (value: number) => integer.format(value);
export const formatPercent = (ratio: number, digits = 1) => `${(ratio * 100).toFixed(digits)}%`;
export const formatSigned = (ratio: number) => `${ratio >= 0 ? '+' : ''}${formatPercent(ratio)}`;
