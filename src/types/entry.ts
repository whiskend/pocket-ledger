export type EntryType = 'income' | 'expense';

export interface Entry {
  id: string;
  type: EntryType;
  amount: number;
  date: string; // YYYY-MM-DD
  category: string;
  memo?: string;
}
