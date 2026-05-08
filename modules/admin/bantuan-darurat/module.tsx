'use client';

import { useState } from 'react';
import { Search, AlertTriangle, Eye, CheckCircle, XCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { useTickets, useResolveTicket, TTicket, TStatusTiket, TPrioritas, TTicketFilters } from '@/hooks/admin/bantuan-darurat';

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

const STATUS_BADGE: Record<TStatusTiket, string> = {
  open: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-orange-100 text-orange-700',
  resolved: 'bg-green-100 text-green-700',
};

const STATUS_LABEL: Record<TStatusTiket, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

type TTab = 'all' | TStatusTiket;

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
  const [filters, setFilters] = useState<TTicketFilters>({ page: 1, limit: 20 });
  const [resolveConfirm, setResolveConfirm] = useState<{ show: boolean; id: string | null }>({ show: false, id: null });
  const [viewTicket, setViewTicket] = useState<TTicket | null>(null);

  const { data, isLoading, isError, refetch } = useTickets({
    ...filters,
    search: search || undefined,
    status: activeTab === 'all' ? undefined : activeTab,
  });
  const resolveMutation = useResolveTicket();

  const tickets = data?.data ?? [];
  const total = data?.total ?? 0;

  const handleTabChange = (tab: TTab) => {
    setActiveTab(tab);
    setFilters((f) => ({ ...f, page: 1 }));
  };

  const handleResolve = (id: string) => setResolveConfirm({ show: true, id });

  const confirmResolve = async () => {
    if (!resolveConfirm.id) return;
    try {
      await resolveMutation.mutateAsync(resolveConfirm.id);
      toast.success('Tiket berhasil diselesaikan!', {
        duration: 3000,
        position: 'top-right',
        style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
      });
    } catch {
      toast.error('Gagal menyelesaikan tiket.', { position: 'top-right' });
    }
    setResolveConfirm({ show: false, id: null });
  };

  const tabs: { key: TTab; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'open', label: 'Open' },
    { key: 'in_progress', label: 'In Progress' },
    { key: 'resolved', label: 'Resolved' },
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
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Tiket', value: total, color: 'text-gray-900', bg: 'bg-gray-50' },
            { label: 'Open', value: tickets.filter((t) => t.status === 'open').length, color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'In Progress', value: tickets.filter((t) => t.status === 'in_progress').length, color: 'text-orange-700', bg: 'bg-orange-50' },
            { label: 'Resolved', value: tickets.filter((t) => t.status === 'resolved').length, color: 'text-green-700', bg: 'bg-green-50' },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari subjek atau pesan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <TableSkeleton />
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-gray-500">Gagal memuat data tiket.</p>
            <button
              onClick={() => refetch()}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
            >
              Coba Lagi
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Subjek</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Kategori</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Prioritas</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Tanggal</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {tickets.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-gray-400">
                        <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                        Tidak ada tiket ditemukan
                      </td>
                    </tr>
                  ) : (
                    tickets.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900 truncate max-w-xs">{ticket.subject}</p>
                          <p className="text-xs text-gray-400 truncate max-w-xs">{ticket.message}</p>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{ticket.category}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${PRIORITAS_BADGE[ticket.priority]}`}>
                            {PRIORITAS_LABEL[ticket.priority]}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[ticket.status]}`}>
                            {STATUS_LABEL[ticket.status]}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {new Date(ticket.created_at).toLocaleDateString('id-ID')}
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
                  <h2 className="text-lg font-bold text-gray-900">Detail Tiket</h2>
                  <button onClick={() => setViewTicket(null)} className="text-gray-400 hover:text-gray-600">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-500">Kategori</p>
                      <p className="font-medium text-gray-900">{viewTicket.category}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Prioritas</p>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${PRIORITAS_BADGE[viewTicket.priority]}`}>
                        {PRIORITAS_LABEL[viewTicket.priority]}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Status</p>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[viewTicket.status]}`}>
                        {STATUS_LABEL[viewTicket.status]}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Tanggal Dibuat</p>
                      <p className="text-sm text-gray-700">
                        {new Date(viewTicket.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Subjek</p>
                    <p className="text-sm font-medium text-gray-900">{viewTicket.subject}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Pesan</p>
                    <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{viewTicket.message}</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  {viewTicket.status !== 'resolved' && (
                    <button
                      onClick={() => { setViewTicket(null); handleResolve(viewTicket.id); }}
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
          message="Tiket akan ditandai sebagai Resolved."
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
