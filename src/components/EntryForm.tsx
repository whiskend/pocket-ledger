import { useState } from 'react';
import { parseAmount, parseDate } from '../utils/parse';
import type { Entry, EntryType } from '../types/entry';

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

type Props = { onAdd: (e: Entry) => void };

export default function EntryForm({ onAdd }: Props) {
  const [type, setType] = useState<EntryType>('expense');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [category, setCategory] = useState('');
  const [memo, setMemo] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const amt = parseAmount(amount);
      const dateISO = parseDate(date);

      const memoText = memo.trim();
      if (memoText.length > 100) {
        throw new Error('[ERROR] 메모는 100자 이하로 입력해주세요.');
      }

      const entry: Entry = {
        id: crypto.randomUUID(),
        type,
        amount: amt,
        date: dateISO,
        category: (category || '').trim() || '기타',
        memo: memoText || undefined,
      };

      onAdd(entry);
      // 성공 후 일부 필드 초기화
      setAmount('');
      setMemo('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <section style={{ marginTop: 24 }}>
      <h2>새 항목</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        <div>
          <label>
            유형&nbsp;
            <select
              aria-label="유형"
              value={type}
              onChange={(e) => setType(e.target.value as EntryType)}
            >
              <option value="expense">지출</option>
              <option value="income">수입</option>
            </select>
          </label>
        </div>

        <div>
          <label>
            금액(원)&nbsp;
            <input
              aria-label="금액(원)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              inputMode="numeric"
              pattern="\d*"
              placeholder="예: 12000"
            />
          </label>
        </div>

        <div>
          <label>
            날짜&nbsp;
            <input
              aria-label="날짜"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            카테고리&nbsp;
            <input
              aria-label="카테고리"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="식비 등"
            />
          </label>
        </div>

        <div>
          <label>
            메모&nbsp;
            <input
              aria-label="메모"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder=""
            />
          </label>
        </div>

        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        <button type="submit">추가</button>
      </form>
    </section>
  );
}