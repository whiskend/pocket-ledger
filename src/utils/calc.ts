import type { Entry } from '../types/entry';

export function calcMonthlyTotals(entries: Entry[], month: string) {
  const monthly = entries.filter((e) => e.date.startsWith(month));
  const income = monthly.filter((e) => e.type === 'income').reduce((s, e) => s + e.amount, 0);
  const expense = monthly.filter((e) => e.type === 'expense').reduce((s, e) => s + e.amount, 0);
  return { income, expense, net: income - expense };
}
