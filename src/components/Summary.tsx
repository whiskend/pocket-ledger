import { calcMonthlyTotals } from '../utils/calc';
import { formatCurrency } from '../utils/format';
import type { Entry } from '../types/entry';

type Props = {
  entries: Entry[];
  month: string; // YYYY-MM
  onChangeMonth: (m: string) => void;
};

export default function Summary({ entries, month, onChangeMonth }: Props) {
  const { income, expense, net } = calcMonthlyTotals(entries, month);

  return (
    <section style={{ marginTop: 16, marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ margin: 0 }}>요약</h2>
        <label style={{ fontWeight: 400 }}>
          월 선택&nbsp;
          <input
            type="month"
            value={month}
            onChange={(e) => onChangeMonth(e.target.value)}
          />
        </label>
      </div>
      <div style={{ display: 'flex', gap: 24, marginTop: 8, justifyContent: 'center' }}>
        <div>수입: {formatCurrency(income)}원</div>
        <div>지출: {formatCurrency(expense)}원</div>
        <div>순익: {formatCurrency(net)}원</div>
      </div>
    </section>
  );
}