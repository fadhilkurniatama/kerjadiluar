'use client';

import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import {
  usePaket,
  usePaymentHistory,
  useCreatePaket,
  useUpdatePaket,
  useDeletePaket,
  useExportPayments,
} from '@/hooks/admin/paket/hook';
import {
  TPaket,
  TPaketForm,
  TPaymentFilters,
} from '@/hooks/admin/paket/type.d';
import PaketCards from './components/paket-cards';
import PaketForm from './components/paket-form';
import PaymentTable from './components/payment-table';

type Tab = 'paket' | 'pembayaran';

function Skeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-64 rounded-xl bg-gray-200" />
      ))}
    </div>
  );
}

export default function PaketModule() {
  const [tab, setTab] = useState<Tab>('paket');
  const [showForm, setShowForm] = useState(false);
  const [editPaket, setEditPaket] = useState<TPaket | null>(null);
  const [payFilters, setPayFilters] = useState<TPaymentFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(payFilters);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilters(payFilters), 300);
    return () => clearTimeout(t);
  }, [payFilters]);

  const { data: paket, isLoading: paketLoading } = usePaket();
  const { data: payments, isLoading: payLoading } =
    usePaymentHistory(debouncedFilters);
  const createMutation = useCreatePaket();
  const updateMutation = useUpdatePaket();
  const deleteMutation = useDeletePaket();
  const exportMutation = useExportPayments();

  const handleSubmit = (data: TPaketForm) => {
    if (editPaket) {
      updateMutation.mutate(
        { id: editPaket.id, data },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditPaket(null);
          },
        }
      );
    } else {
      createMutation.mutate(data, { onSuccess: () => setShowForm(false) });
    }
  };

  const handleExport = () => {
    exportMutation.mutate(undefined, {
      onSuccess: (csv) => {
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `riwayat-pembayaran-${
          new Date().toISOString().split('T')[0]
        }.csv`;
        a.click();
        URL.revokeObjectURL(url);
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Paket & Pembayaran
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manajemen paket harga dan riwayat transaksi
          </p>
        </div>
        {tab === 'paket' && (
          <button
            onClick={() => {
              setEditPaket(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            <Plus className="h-4 w-4" /> Buat Paket
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {(['paket', 'pembayaran'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                tab === t
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {t === 'paket' ? 'Kelola Paket' : 'Riwayat Pembayaran'}
            </button>
          ))}
        </nav>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {editPaket ? 'Edit Paket' : 'Buat Paket Baru'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditPaket(null);
                }}
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <PaketForm
              initial={editPaket}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditPaket(null);
              }}
              isLoading={createMutation.isLoading || updateMutation.isLoading}
            />
          </div>
        </div>
      )}

      {tab === 'paket' &&
        (paketLoading ? (
          <Skeleton />
        ) : (
          <PaketCards
            paket={paket || []}
            onEdit={(p) => {
              setEditPaket(p);
              setShowForm(true);
            }}
            onDelete={(id) => {
              if (confirm('Hapus paket ini?')) deleteMutation.mutate(id);
            }}
          />
        ))}

      {tab === 'pembayaran' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Cari peserta atau paket..."
              value={payFilters.search || ''}
              onChange={(e) =>
                setPayFilters((f) => ({
                  ...f,
                  search: e.target.value || undefined,
                  page: 1,
                }))
              }
              className="w-64 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none"
            />
            <select
              value={payFilters.status || ''}
              onChange={(e) =>
                setPayFilters((f) => ({
                  ...f,
                  status:
                    (e.target.value as TPaymentFilters['status']) || undefined,
                  page: 1,
                }))
              }
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
            >
              <option value="">Semua Status</option>
              <option value="paid">Lunas</option>
              <option value="pending">Pending</option>
              <option value="failed">Gagal</option>
              <option value="refunded">Refund</option>
            </select>
          </div>
          {payLoading ? (
            <div className="h-64 animate-pulse rounded-xl bg-gray-200" />
          ) : (
            payments && (
              <PaymentTable
                data={payments}
                onPageChange={(p) => setPayFilters((f) => ({ ...f, page: p }))}
                onLimitChange={(l) =>
                  setPayFilters((f) => ({ ...f, limit: l, page: 1 }))
                }
                onExport={handleExport}
                isExporting={exportMutation.isLoading}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}
