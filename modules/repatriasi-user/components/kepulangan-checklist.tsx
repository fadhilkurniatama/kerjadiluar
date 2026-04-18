'use client';

import { useState } from 'react';
import { TChecklistKepulangan } from '@/hooks/repatriasi-user/type.d';

export default function KepulanganChecklist({ items: initial }: { items: TChecklistKepulangan[] }) {
  const [items, setItems] = useState(initial);
  const done = items.filter((i) => i.done).length;
  const pct = Math.round((done / items.length) * 100);

  const toggle = (id: string) =>
    setItems((prev) => prev.map((it) => it.id === id ? { ...it, done: !it.done } : it));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-gray-900">Checklist Kepulangan</p>
        <div className="relative flex h-14 w-14 items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" stroke="#e5e7eb" strokeWidth="4" />
            <circle cx="24" cy="24" r="20" fill="none" stroke="#f97316" strokeWidth="4"
              strokeDasharray={`${pct * 1.257} 125.7`} strokeLinecap="round" />
          </svg>
          <span className="text-xs font-bold text-gray-700">{done}/{items.length}</span>
        </div>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <label key={item.id} className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-gray-50">
            <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)}
              className="h-4 w-4 accent-orange-500 cursor-pointer" />
            <span className={`text-sm ${item.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{item.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
