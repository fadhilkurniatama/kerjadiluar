'use client';

import { useState } from 'react';
import { TTiketForm, TTiketKategori } from '@/hooks/customer-care-user/type.d';
import { useCreateTiketUser } from '@/hooks/customer-care-user/hook';

const KATEGORIS: { value: TTiketKategori; label: string }[] = [
  { value: 'visa', label: 'Visa & Dokumen' },
  { value: 'kontrak', label: 'Kontrak & Gaji' },
  { value: 'akomodasi', label: 'Akomodasi' },
  { value: 'pembayaran', label: 'Pembayaran' },
  { value: 'lainnya', label: 'Lainnya' },
];

export default function TiketForm() {
  const [form, setForm] = useState<TTiketForm>({ subjek: '', kategori: 'lainnya', pesan: '' });
  const [sent, setSent] = useState(false);
  const { mutate, isLoading } = useCreateTiketUser();

  const set = (k: keyof TTiketForm, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const valid = form.subjek.trim() && form.pesan.trim();

  if (sent) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center space-y-2">
        <p className="text-2xl">✅</p>
        <p className="font-semibold text-green-800">Tiket berhasil dikirim!</p>
        <p className="text-sm text-green-600">Tim kami akan merespons dalam 1×24 jam.</p>
        <button onClick={() => setSent(false)} className="mt-2 text-sm text-green-700 underline">Buat tiket baru</button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-4">
      <p className="font-semibold text-gray-900">Buat Tiket Baru</p>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Subjek</label>
        <input value={form.subjek} onChange={(e) => set('subjek', e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Ringkasan masalah Anda" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Kategori</label>
        <select value={form.kategori} onChange={(e) => set('kategori', e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
          {KATEGORIS.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Pesan</label>
        <textarea rows={4} value={form.pesan} onChange={(e) => set('pesan', e.target.value)}
          className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Jelaskan masalah Anda secara detail..." />
      </div>
      <button onClick={() => mutate(form, { onSuccess: () => setSent(true) })} disabled={!valid || isLoading}
        className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
        {isLoading ? 'Mengirim...' : 'Kirim Tiket'}
      </button>
    </div>
  );
}
