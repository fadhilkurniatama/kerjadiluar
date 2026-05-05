'use client';

import { useState } from 'react';
import { Plus, Send, Bell, Users, Globe, CheckCircle, Clock, Eye } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

type TTarget = 'semua' | 'per_tahap' | 'per_negara';
type TBroadcastStatus = 'terkirim' | 'draft' | 'gagal';

interface TBroadcast {
  id: string;
  judul: string;
  pesan: string;
  target: TTarget;
  targetLabel: string;
  dikirimKe: number;
  tanggal: string;
  status: TBroadcastStatus;
}

interface TBroadcastForm {
  judul: string;
  pesan: string;
  target: TTarget;
  tahap: string;
  negara: string;
}

const MOCK_HISTORY: TBroadcast[] = [
  {
    id: 'BC-001',
    judul: 'Pengumuman Jadwal Tes Bahasa Jepang',
    pesan: 'Tes bahasa Jepang akan dilaksanakan pada 10 Mei 2026. Harap mempersiapkan diri.',
    target: 'per_tahap',
    targetLabel: 'Tahap: Tes Sertifikasi',
    dikirimKe: 45,
    tanggal: '2026-04-28',
    status: 'terkirim',
  },
  {
    id: 'BC-002',
    judul: 'Update Kebijakan Visa Korea Selatan',
    pesan: 'Terdapat perubahan persyaratan visa Korea Selatan. Silakan cek dokumen terbaru.',
    target: 'per_negara',
    targetLabel: 'Negara: Korea Selatan',
    dikirimKe: 78,
    tanggal: '2026-04-20',
    status: 'terkirim',
  },
  {
    id: 'BC-003',
    judul: 'Selamat Hari Buruh Internasional',
    pesan: 'Selamat Hari Buruh! Semangat terus dalam perjalanan karir Anda.',
    target: 'semua',
    targetLabel: 'Semua Peserta',
    dikirimKe: 312,
    tanggal: '2026-05-01',
    status: 'terkirim',
  },
];

const STATUS_BADGE: Record<TBroadcastStatus, string> = {
  terkirim: 'bg-green-100 text-green-700',
  draft: 'bg-gray-100 text-gray-600',
  gagal: 'bg-red-100 text-red-700',
};

const STATUS_ICON: Record<TBroadcastStatus, React.ReactNode> = {
  terkirim: <CheckCircle className="w-3 h-3" />,
  draft: <Clock className="w-3 h-3" />,
  gagal: <Bell className="w-3 h-3" />,
};

const TAHAP_OPTIONS = [
  'Pendaftaran',
  'Seleksi Berkas',
  'Tes Sertifikasi',
  'Pelatihan',
  'Pembekalan',
  'Wawancara',
  'Kontrak',
  'Visa',
  'Perjalanan',
];

const EMPTY_FORM: TBroadcastForm = {
  judul: '',
  pesan: '',
  target: 'semua',
  tahap: '',
  negara: '',
};

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-2">
      <div className="h-10 bg-gray-100 rounded-lg" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-16 bg-gray-50 rounded-lg" />
      ))}
    </div>
  );
}

export default function NotifikasiModule() {
  const [history, setHistory] = useState<TBroadcast[]>(MOCK_HISTORY);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<TBroadcastForm>(EMPTY_FORM);
  const [isSending, setIsSending] = useState(false);
  const [isLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const getTargetLabel = () => {
    if (form.target === 'semua') return 'Semua Peserta';
    if (form.target === 'per_tahap') return form.tahap ? `Tahap: ${form.tahap}` : 'Pilih tahap...';
    if (form.target === 'per_negara')
      return form.negara ? `Negara: ${form.negara}` : 'Pilih negara...';
    return '';
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.judul.trim() || !form.pesan.trim()) {
      toast.error('Judul dan pesan wajib diisi.', { position: 'top-right' });
      return;
    }
    setIsSending(true);
    await new Promise((r) => setTimeout(r, 500));

    const newBroadcast: TBroadcast = {
      id: `BC-${String(history.length + 1).padStart(3, '0')}`,
      judul: form.judul,
      pesan: form.pesan,
      target: form.target,
      targetLabel: getTargetLabel(),
      dikirimKe: form.target === 'semua' ? 312 : form.target === 'per_tahap' ? 45 : 78,
      tanggal: new Date().toISOString().split('T')[0],
      status: 'terkirim',
    };

    setHistory((prev) => [newBroadcast, ...prev]);
    toast.success('Broadcast berhasil dikirim!', {
      duration: 3000,
      position: 'top-right',
      style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
    });
    setIsSending(false);
    setShowForm(false);
    setForm(EMPTY_FORM);
    setPreviewMode(false);
  };

  return (
    <>
      <Toaster />
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifikasi Broadcast</h1>
          <p className="text-gray-600 mt-1">Kirim pengumuman dan notifikasi ke peserta</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Buat Broadcast
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Send className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Total Broadcast</p>
            <p className="text-2xl font-bold text-blue-700">{history.length}</p>
          </div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Terkirim</p>
            <p className="text-2xl font-bold text-green-700">
              {history.filter((h) => h.status === 'terkirim').length}
            </p>
          </div>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Total Penerima</p>
            <p className="text-2xl font-bold text-purple-700">
              {history.reduce((sum, h) => sum + h.dikirimKe, 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Broadcast Form */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Buat Broadcast Baru</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  previewMode
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setForm(EMPTY_FORM);
                  setPreviewMode(false);
                }}
                className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200 transition-colors"
              >
                Batal
              </button>
            </div>
          </div>

          {previewMode ? (
            <div className="bg-gray-50 rounded-xl p-6 border border-dashed border-gray-300">
              <div className="max-w-sm mx-auto bg-white rounded-xl shadow-sm p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <Bell className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-900">Kerjadiluar</p>
                    <p className="text-xs text-gray-400">Notifikasi</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900 text-sm mb-1">
                  {form.judul || 'Judul notifikasi...'}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {form.pesan || 'Isi pesan notifikasi...'}
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-1 text-xs text-gray-400">
                  <Globe className="w-3 h-3" />
                  <span>{getTargetLabel()}</span>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                <input
                  type="text"
                  required
                  value={form.judul}
                  onChange={(e) => setForm({ ...form, judul: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Judul notifikasi..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                <textarea
                  required
                  rows={4}
                  value={form.pesan}
                  onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                  placeholder="Isi pesan broadcast..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {(
                    [
                      { key: 'semua', label: 'Semua Peserta', icon: Users },
                      { key: 'per_tahap', label: 'Per Tahap', icon: Bell },
                      { key: 'per_negara', label: 'Per Negara', icon: Globe },
                    ] as const
                  ).map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setForm({ ...form, target: key })}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        form.target === key
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  ))}
                </div>
                {form.target === 'per_tahap' && (
                  <select
                    value={form.tahap}
                    onChange={(e) => setForm({ ...form, tahap: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Pilih tahap...</option>
                    {TAHAP_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                )}
                {form.target === 'per_negara' && (
                  <select
                    value={form.negara}
                    onChange={(e) => setForm({ ...form, negara: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Pilih negara...</option>
                    <option value="Jepang">Jepang</option>
                    <option value="Korea Selatan">Korea Selatan</option>
                  </select>
                )}
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {isSending ? 'Mengirim...' : 'Kirim Broadcast'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* History Table */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Riwayat Broadcast</h2>
        {isLoading ? (
          <TableSkeleton />
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Judul</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Target</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Dikirim ke</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Tanggal</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {history.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-gray-400">
                        <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                        Belum ada broadcast
                      </td>
                    </tr>
                  ) : (
                    history.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900">{item.judul}</p>
                          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{item.pesan}</p>
                        </td>
                        <td className="px-4 py-3 text-gray-600 text-xs">{item.targetLabel}</td>
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-1 text-gray-700">
                            <Users className="w-3.5 h-3.5 text-gray-400" />
                            {item.dikirimKe} peserta
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {new Date(item.tanggal).toLocaleDateString('id-ID')}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[item.status]}`}
                          >
                            {STATUS_ICON[item.status]}
                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
