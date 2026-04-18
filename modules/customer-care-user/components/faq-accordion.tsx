'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TFaqItem } from '@/hooks/customer-care-user/type.d';

export default function FaqAccordion({ items }: { items: TFaqItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="space-y-2">
      {items.map((f) => (
        <div key={f.id} className="rounded-xl border border-gray-200 bg-white">
          <button onClick={() => setOpen(open === f.id ? null : f.id)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-900">
            {f.question}
            <ChevronDown className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${open === f.id ? 'rotate-180' : ''}`} />
          </button>
          {open === f.id && (
            <div className="border-t border-gray-100 px-4 pb-4 pt-3">
              <p className="text-sm text-gray-600">{f.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
