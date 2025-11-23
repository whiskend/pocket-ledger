import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Entry } from './types/entry';
import EntryForm from './components/EntryForm';
import EntryList from './components/EntryList';
import Summary from './components/Summary';

function currentMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export default function App() {
  const [entries, setEntries] = useLocalStorage<Entry[]>('entries', []);
  const [month, setMonth] = useState(currentMonth());

  function handleAdd(entry: Entry) {
    setEntries((prev) => [...prev, entry]);
  }

  function handleDelete(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'start center', // 수직: 위쪽, 수평: 가운데
        padding: '40px 16px',
      }}
    >
      {/* 컨테이너: 너비 제한 + 가운데 배치 */}
      <main style={{ width: '100%', maxWidth: 720 }}>
        <h1>포켓장부</h1>
        <Summary entries={entries} month={month} onChangeMonth={setMonth} />
        <EntryForm onAdd={handleAdd} />
        <EntryList entries={entries} onDelete={handleDelete} />
      </main>
    </div>
  );
}