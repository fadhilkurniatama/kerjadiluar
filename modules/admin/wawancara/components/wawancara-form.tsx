'use client';

import { useState } from 'react';
import { X, Video, Building2 } from 'lucide-react';
import { TWawancaraForm } from '@/hooks/admin/wawancara/type.d';
import { MOCK_PARTICIPANTS } from '@/hooks/admin/peserta/constant';

const DEFAULT_FORM: TWawancaraForm = {
  participantId: '',
  company: '',
  position: '',
  date: '',
  time: '',
  type: 'online',
  location: '',
  interviewer: '',
  notes: '',
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: TWawancaraForm) => void;
  isLoading?: boolean;
};

export default function WawancaraForm({
  open,
  onClose,
  onSubmit,
  isLoading,
}: Props) {
  const [form, setForm] = useState<TWawancaraForm>(DEFAULT_FORM);
  const [search, setSearch] = useState('');

  if (!open) return null;

  const set = (key: keyof TWawancaraForm, value: unknown) =>
    setForm((f) => ({ ...f, [key]: value }));

  const filteredParticipants = MOCK_PARTICIPANTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleClose = () => {
    setForm(DEFAULT_FORM);
    setSearch('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Jadwalkan Wawancara
          </h2>
          <button
            onClick={handleClose}
            className="rounded-lg p-1.5 hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {/* Peserta searchable */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Peserta *
            </label>
            <input
              type="text"
              placeholder="Cari nama atau email peserta..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none mb-1"
            />
            {search && (
              <div className="max-h-40 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-sm">
                {filteredParticipants.length === 0 ? (
                  <p className="px-3 py-2 text-sm text-gray-400">
                    Tidak ditemukan
                  </p>
                ) : (
                  filteredParticipants.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        set('participantId', p.id);
                        setSearch(p.name);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-xs font-medium text-red-600">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.email}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Perusahaan *
              </label>
              <input
                required
                value={form.company}
                onChange={(e) => set('company', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
                placeholder="Nama perusahaan"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Posisi *
              </label>
              <input
                required
                value={form.position}
                onChange={(e) => set('position', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
                placeholder="Posisi yang dilamar"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Tanggal *
              </label>
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Jam *
              </label>
              <input
                required
                type="time"
                value={form.time}
                onChange={(e) => set('time', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Tipe toggle */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Tipe Wawancara *
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => set('type', 'online')}
                className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  form.type === 'online'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Video className="h-4 w-4" /> Online
              </button>
              <button
                type="button"
                onClick={() => set('type', 'offline')}
                className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  form.type === 'offline'
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Building2 className="h-4 w-4" /> Offline
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {form.type === 'online' ? 'Link Meeting *' : 'Alamat Lokasi *'}
            </label>
            <input
              required
              value={form.location}
              onChange={(e) => set('location', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              placeholder={
                form.type === 'online'
                  ? 'https://zoom.us/j/...'
                  : 'Alamat lengkap lokasi wawancara'
              }
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Interviewer *
            </label>
            <input
              required
              value={form.interviewer}
              onChange={(e) => set('interviewer', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              placeholder="Nama interviewer"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Catatan (Opsional)
            </label>
            <textarea
              rows={3}
              value={form.notes || ''}
              onChange={(e) => set('notes', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none resize-none"
              placeholder="Instruksi atau catatan untuk peserta..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading || !form.participantId}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isLoading ? 'Menyimpan...' : 'Jadwalkan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
