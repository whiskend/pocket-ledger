import type { Entry } from '../types/entry';
import { formatCurrency } from '../utils/format';

type Props = {
  entries: Entry[];
  onDelete: (id: string) => void;
};

export default function EntryList({ entries, onDelete }: Props) {
  if (entries.length === 0) return <p style={{ marginTop: 24 }}>기록이 없습니다.</p>;

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section style={{ marginTop: 24 }}>
      <h2>목록</h2>
      <ul style={{ padding: 0, listStyle: 'none', display: 'grid', gap: 8, maxWidth: 480, margin: 'auto' }}>
        {sorted.map((e) => (
          <li
            key={e.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div>
                <strong>{e.type === 'income' ? '수입' : '지출'}</strong> · {e.category} · {e.date}
              </div>
              {e.memo && <div style={{ color: '#666', fontSize: 12 }}>{e.memo}</div>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ minWidth: 100, textAlign: 'right' }}>
                {e.type === 'income' ? '+' : '-'}
                {formatCurrency(e.amount)}
              </span>
              <button onClick={() => onDelete(e.id)}>삭제</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}