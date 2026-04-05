'use client';

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/config/api/apiConfig';
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  ChevronLeft,
  ChevronRight,
  Video,
} from 'lucide-react';

type TLamaran = {
  id: string;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  cvFileName: string;
  portfolioLink: string | null;
  suratLamaranFileName: string | null;
  suratLamaranLink: string | null;
  status: string;
  catatanAdmin: string | null;
  createdAt: string;
  user: { id: string; fullName: string; email: string; avatar: string | null };
  lowongan: { id: string; judul: string; perusahaan: string; negara: string; kota: string };
  wawancara: { id: string; statusUser: string } | null;
};

const STATUS_MAP: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'Menunggu', color: 'bg-yellow-100 text-yellow-800', icon: <Clock size={14} /> },
  review: { label: 'Direview', color: 'bg-blue-100 text-blue-800', icon: <Eye size={14} /> },
  approved: { label: 'Disetujui', color: 'bg-green-100 text-green-800', icon: <CheckCircle size={14} /> },
  rejected: { label: 'Ditolak', color: 'bg-red-100 text-red-800', icon: <XCircle size={14} /> },
};

function LamaranSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-gray-200" />
      <div className="flex gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 w-36 rounded-lg bg-gray-200" />
        ))}
      </div>
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

const LamaranModule = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selectedLamaran, setSelectedLamaran] = useState<TLamaran | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showWawancaraForm, setShowWawancaraForm] = useState(false);
  const [adminNote, setAdminNote] = useState('');
  const [wawancaraForm, setWawancaraForm] = useState({
    tanggal: '',
    waktu: '',
    linkZoom: '',
    catatanAdmin: '',
  });

  const { data: response, isLoading } = useQuery({
    queryKey: ['admin-lamaran', search, statusFilter, page],
    queryFn: async () => {
      const params: any = { page, limit: 10 };
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const { data } = await api.get('/admin/lamaran', { params });
      return data;
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status, catatanAdmin }: { id: string; status: string; catatanAdmin?: string }) => {
      const { data } = await api.patch(`/admin/lamaran/${id}`, { status, catatanAdmin });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-lamaran'] });
      setShowDetail(false);
      setSelectedLamaran(null);
      setAdminNote('');
    },
  });

  const createWawancaraMutation = useMutation({
    mutationFn: async (data: { lamaranId: string; tanggal: string; waktu: string; linkZoom: string; catatanAdmin?: string }) => {
      const { data: res } = await api.post('/admin/wawancara', data);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-lamaran'] });
      setShowWawancaraForm(false);
      setWawancaraForm({ tanggal: '', waktu: '', linkZoom: '', catatanAdmin: '' });
      alert('Jadwal wawancara berhasil dibuat!');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Gagal membuat jadwal wawancara');
    },
  });

  const lamaranList: TLamaran[] = response?.data || [];
  const meta = response?.meta || { total: 0, page: 1, totalPages: 1 };

  const handleUpdateStatus = (id: string, status: string) => {
    updateStatusMutation.mutate({ id, status, catatanAdmin: adminNote || undefined });
  };

  const handleCreateWawancara = (lamaranId: string) => {
    if (!wawancaraForm.tanggal || !wawancaraForm.waktu || !wawancaraForm.linkZoom) {
      alert('Tanggal, waktu, dan link Zoom wajib diisi');
      return;
    }
    createWawancaraMutation.mutate({
      lamaranId,
      tanggal: wawancaraForm.tanggal,
      waktu: wawancaraForm.waktu,
      linkZoom: wawancaraForm.linkZoom,
      catatanAdmin: wawancaraForm.catatanAdmin || undefined,
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  if (isLoading) return <LamaranSkeleton />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kelola Lamaran</h1>
        <p className="mt-1 text-sm text-gray-500">
          Total {meta.total} lamaran masuk
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama, email, atau posisi..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Semua Status</option>
          <option value="pending">Menunggu</option>
          <option value="review">Direview</option>
          <option value="approved">Disetujui</option>
          <option value="rejected">Ditolak</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Pelamar</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Posisi</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Perusahaan</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Tanggal</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {lamaranList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                    Belum ada lamaran masuk
                  </td>
                </tr>
              ) : (
                lamaranList.map((lamaran) => {
                  const statusInfo = STATUS_MAP[lamaran.status] || STATUS_MAP.pending;
                  return (
                    <tr key={lamaran.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-gray-900">{lamaran.namaLengkap}</p>
                          <p className="text-xs text-gray-500">{lamaran.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{lamaran.lowongan.judul}</td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-gray-700">{lamaran.lowongan.perusahaan}</p>
                          <p className="text-xs text-gray-500">{lamaran.lowongan.kota}, {lamaran.lowongan.negara}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500">{formatDate(lamaran.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                          {statusInfo.icon}
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setSelectedLamaran(lamaran); setShowDetail(true); }}
                            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600"
                            title="Lihat Detail"
                          >
                            <Eye size={16} />
                          </button>
                          {lamaran.status === 'approved' && !lamaran.wawancara && (
                            <button
                              onClick={() => { setSelectedLamaran(lamaran); setShowWawancaraForm(true); }}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-green-600"
                              title="Buat Jadwal Wawancara"
                            >
                              <Video size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {meta.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Halaman {meta.page} dari {meta.totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                disabled={page === meta.totalPages}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showDetail && selectedLamaran && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Detail Lamaran</h2>
              <button onClick={() => { setShowDetail(false); setAdminNote(''); }} className="text-gray-400 hover:text-gray-600">
                <XCircle size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Nama Lengkap</p>
                  <p className="font-medium">{selectedLamaran.namaLengkap}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-medium">{selectedLamaran.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Telepon</p>
                  <p className="font-medium">{selectedLamaran.nomorTelepon}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Tanggal Lamar</p>
                  <p className="font-medium">{formatDate(selectedLamaran.createdAt)}</p>
                </div>
              </div>

              <hr />

              <div>
                <p className="text-xs text-gray-500 mb-1">Posisi</p>
                <p className="font-medium">{selectedLamaran.lowongan.judul} — {selectedLamaran.lowongan.perusahaan}</p>
                <p className="text-sm text-gray-500">{selectedLamaran.lowongan.kota}, {selectedLamaran.lowongan.negara}</p>
              </div>

              <hr />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">CV</p>
                  <p className="flex items-center gap-1 text-sm"><FileText size={14} /> {selectedLamaran.cvFileName}</p>
                </div>
                {selectedLamaran.suratLamaranFileName && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Surat Lamaran</p>
                    <p className="flex items-center gap-1 text-sm"><FileText size={14} /> {selectedLamaran.suratLamaranFileName}</p>
                  </div>
                )}
                {selectedLamaran.suratLamaranLink && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Link Surat Lamaran</p>
                    <a href={selectedLamaran.suratLamaranLink} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                      Buka Link
                    </a>
                  </div>
                )}
                {selectedLamaran.portfolioLink && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Portfolio</p>
                    <a href={selectedLamaran.portfolioLink} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                      Buka Portfolio
                    </a>
                  </div>
                )}
              </div>

              {/* Admin Actions */}
              {(selectedLamaran.status === 'pending' || selectedLamaran.status === 'review') && (
                <>
                  <hr />
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Catatan Admin (opsional)</label>
                    <textarea
                      value={adminNote}
                      onChange={(e) => setAdminNote(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tambahkan catatan..."
                    />
                  </div>
                  <div className="flex gap-3">
                    {selectedLamaran.status === 'pending' && (
                      <button
                        onClick={() => handleUpdateStatus(selectedLamaran.id, 'review')}
                        disabled={updateStatusMutation.isLoading}
                        className="flex-1 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                      >
                        Tandai Review
                      </button>
                    )}
                    <button
                      onClick={() => handleUpdateStatus(selectedLamaran.id, 'approved')}
                      disabled={updateStatusMutation.isLoading}
                      className="flex-1 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedLamaran.id, 'rejected')}
                      disabled={updateStatusMutation.isLoading}
                      className="flex-1 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                </>
              )}

              {selectedLamaran.catatanAdmin && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Catatan Admin</p>
                  <p className="text-sm">{selectedLamaran.catatanAdmin}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Wawancara Form Modal */}
      {showWawancaraForm && selectedLamaran && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Buat Jadwal Wawancara</h2>
              <button onClick={() => setShowWawancaraForm(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle size={24} />
              </button>
            </div>

            <div className="mb-4 bg-blue-50 rounded-lg p-3">
              <p className="text-sm font-medium text-blue-900">{selectedLamaran.namaLengkap}</p>
              <p className="text-xs text-blue-700">{selectedLamaran.lowongan.judul} — {selectedLamaran.lowongan.perusahaan}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Wawancara *</label>
                <input
                  type="date"
                  value={wawancaraForm.tanggal}
                  onChange={(e) => setWawancaraForm((f) => ({ ...f, tanggal: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Waktu *</label>
                <input
                  type="time"
                  value={wawancaraForm.waktu}
                  onChange={(e) => setWawancaraForm((f) => ({ ...f, waktu: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Link Zoom *</label>
                <input
                  type="url"
                  value={wawancaraForm.linkZoom}
                  onChange={(e) => setWawancaraForm((f) => ({ ...f, linkZoom: e.target.value }))}
                  placeholder="https://zoom.us/j/..."
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Catatan (opsional)</label>
                <textarea
                  value={wawancaraForm.catatanAdmin}
                  onChange={(e) => setWawancaraForm((f) => ({ ...f, catatanAdmin: e.target.value }))}
                  rows={2}
                  placeholder="Catatan untuk peserta..."
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={() => handleCreateWawancara(selectedLamaran.id)}
                disabled={createWawancaraMutation.isLoading}
                className="w-full py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 disabled:opacity-50"
              >
                {createWawancaraMutation.isLoading ? 'Membuat...' : 'Buat Jadwal Wawancara'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LamaranModule;
