'use client';

import { useState } from 'react';
import { Plus, Search, AlertTriangle, Eye, CheckCircle, Clock, XCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';

type TPrioritas = 'high' | 'medium' | 'low';
type TStatus = 'open' | 'in_progress' | 'resolved';

interface TTicket {
  id: string;
  peserta: string;
  email: string;
  kategori: string;
  prioritas: TPrioritas;
  status: TStatus;
  deskripsi: string;
  tanggal: string;
}

const MOCK_TICKETS: TTicket[] = [
  {
    id: 'TKT-001',
    peserta: 'Budi Santoso',
    email: 'budi@email.com',
    kategori: 'Dokumen Hilang',
    prioritas: 'high',
    status: 'open',
    deskripsi: 'Paspor hilang saat transit di bandara Narita.',
    tanggal: '2026-05-01',
  },
  {
    id: 'TKT-002',
    peserta: 'Siti Rahayu',
    email: 'siti@email.com',
    kategori: 'Masalah Akomodasi',
    prioritas: 'medium',
    status: 'in_progress',
    deskripsi: 'Kondisi tempat tinggal tidak sesuai kontrak.',
    tanggal: '2026-04-28',
  },
  {
    id: 'TKT-003',
    peserta: 'Ahmad Fauzi',
    email: 'ahmad@email.com',
    kategori: 'Masalah Gaji',
    prioritas: 'high',
    status: 'in_progress',
    deskripsi: 'Gaji bulan April belum diterima.',
    tanggal: '2026-04-25',
  },
  {
    id: 'TKT-004',
    peserta: 'Dewi Lestari',
    email: 'dewi@email.com',
    kategori: 'Kesehatan',
    prioritas: 'low',
    status: 'resolved',
    deskripsi: 'Butuh bantuan akses klinik terdekat.',
    tanggal: '2026-04-20',
  },
  {
    id: 'TKT-005',
    peserta: 'Rizky Pratama',
    email: 'rizky@email.com',
    kategori: 'Kontrak Kerja',
    prioritas: 'medium',
    status: 'open',
    deskripsi: 'Perubahan jam kerja tidak sesuai kontrak awal.',
    tanggal: '2026-05-02',
  },
];

const PRIORITAS_BADGE: Record<TPrioritas, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
};

const PRIORITAS_LABEL: Record<TPrioritas, string> = {
  high: 'Tinggi',
  medium: 'Sedang',
  low: 'Rendah',
};

const STATUS_BADGE: Record<TStatus, string> = {
  open: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-orange-100 text-orange-700',
  resolved: 'bg-green-100 text-green-700',
};

const STATUS_LABEL: Record<TStatus, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

type TTab = 'all' | TStatus;

function TableSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-10 bg-gray-100 rounded-lg mb-3" />
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-16 bg-gray-50 rounded-lg mb-2" />
      ))}
    </div>
  );
}

export default function BantuanDaruratModule() {
  const [activeTab, setActiveTab] = useState<TTab>('all');
  const [search, setSearch] = useState('');
  const [isLoading] = useState(false);
  const [tickets, setTickets] = useState<TTicket[]>(MOCK_TICKETS);
  const [resolveConfirm, setResolveConfirm] = useState<{ show: boolean; id: string | null }>({
    show: false,
    id: null,
  });
  const [viewTicket, setViewTicket] = useState<TTicket | null>(null);

  const filtered = tickets.filter((t) => {
    const matchTab = activeTab === 'all' || t.status === activeTab;
    const matchSearch =
      t.peserta.toLowerCase().includes(search.toLowerCase()) ||
      t.kategori.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const handleResolve = (id: string) => {
    setResolveConfirm({ show: true, id });
  };

  const confirmResolve = () => {
    if (!resolveConfirm.id) return;
    setTickets((prev) =>
      prev.map((t) => (t.id === resolveConfirm.id ? { ...t, status: 'resolved' as TStatus } : t))
    );
    toast.success('Tiket berhasil diselesaikan!', {
      duration: 3000,
      position: 'top-right',
      style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
    });
    setResolveConfirm({ show: false, id: null });
  };

  const tabs: { key: TTab; label: string; count: number }[] = [
    { key: 'all', label: 'Semua', count: tickets.length },
    { key: 'open', label: 'Open', count: tickets.filter((t) => t.status === 'open').length },
    {
      key: 'in_progress',
      label: 'In Progress',
      count: tickets.filter((t) => t.status === 'in_progress').length,
    },
    {
      key: 'resolved',
      label: 'Resolved',
      count: tickets.filter((t) => t.status === 'resolved').length,
    },
  ];

  return (
    <>
      <Toaster />
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bantuan Darurat</h1>
          <p className="text-gray-600 mt-1">Kelola tiket bantuan darurat peserta di luar negeri</p>
        </div>
        <button
          onClick={() =>
            toast('Fitur buat tiket akan segera tersedia.', { position: 'top-right' })
          }
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Buat Tiket
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Tiket', value: tickets.length, color: 'text-gray-900', bg: 'bg-gray-50' },
          {
            label: 'Open',
            value: tickets.filter((t) => t.status === 'open').length,
            color: 'text-blue-700',
            bg: 'bg-blue-50',
          },
          {
            label: 'In Progress',
            value: tickets.filter((t) => t.status === 'in_progress').length,
            color: 'text-orange-700',
            bg: 'bg-orange-50',
          },
          {
            label: 'Resolved',
            value: tickets.filter((t) => t.status === 'resolved').length,
            color: 'text-green-700',
            bg: 'bg-green-50',
          },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs + Search */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.key ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari peserta atau kategori..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <TableSkeleton />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">ID</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Peserta</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Kategori</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Prioritas</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Tanggal</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-gray-400">
                      <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                      Tidak ada tiket ditemukan
                    </td>
                  </tr>
                ) : (
                  filtered.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{ticket.id}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{ticket.peserta}</p>
                        <p className="text-xs text-gray-400">{ticket.email}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{ticket.kategori}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${PRIORITAS_BADGE[ticket.prioritas]}`}
                        >
                          {PRIORITAS_LABEL[ticket.prioritas]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[ticket.status]}`}
                        >
                          {STATUS_LABEL[ticket.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">
                        {new Date(ticket.tanggal).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setViewTicket(ticket)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {ticket.status !== 'resolved' && (
                            <button
                              onClick={() => handleResolve(ticket.id)}
                              className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                              title="Tandai Selesai"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Ticket Modal */}
      {viewTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Detail Tiket {viewTicket.id}</h2>
                <button
                  onClick={() => setViewTicket(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Peserta</p>
                    <p className="font-medium text-gray-900">{viewTicket.peserta}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Kategori</p>
                    <p className="font-medium text-gray-900">{viewTicket.kategori}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Prioritas</p>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${PRIORITAS_BADGE[viewTicket.prioritas]}`}
                    >
                      {PRIORITAS_LABEL[viewTicket.prioritas]}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Status</p>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[viewTicket.status]}`}
                    >
                      {STATUS_LABEL[viewTicket.status]}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Deskripsi</p>
                  <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                    {viewTicket.deskripsi}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Tanggal Dibuat</p>
                  <p className="text-sm text-gray-700">
                    {new Date(viewTicket.tanggal).toLocaleDateString('id-ID', {
                      dateStyle: 'long',
                    })}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                {viewTicket.status !== 'resolved' && (
                  <button
                    onClick={() => {
                      setViewTicket(null);
                      handleResolve(viewTicket.id);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Tandai Selesai
                  </button>
                )}
                <button
                  onClick={() => setViewTicket(null)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Resolve */}
      <ConfirmDialog
        isOpen={resolveConfirm.show}
        title="Tandai tiket sebagai selesai?"
        message="Tiket akan ditandai sebagai Resolved. Tindakan ini dapat diubah kembali jika diperlukan."
        confirmText="Selesaikan"
        cancelText="Batal"
        onConfirm={confirmResolve}
        onCancel={() => setResolveConfirm({ show: false, id: null })}
        variant="info"
      />
    </div>
    </>
  );
}
