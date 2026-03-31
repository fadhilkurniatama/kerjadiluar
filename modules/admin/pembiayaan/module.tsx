'use client';

import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import {
  usePembiayaanSkema,
  usePembiayaanPengajuan,
  useCreateSkema,
  useUpdateSkema,
  useDeleteSkema,
  useApprovePengajuan,
  useRejectPengajuan,
} from '@/hooks/admin/pembiayaan/hook';
import {
  TPembiayaanSkema,
  TPembiayaanPengajuan,
  TPembiayaanSkemaForm,
  TPengajuanFilters,
} from '@/hooks/admin/pembiayaan/type.d';
import SkemaCards from './components/skema-cards';
import SkemaForm from './components/skema-form';
import PengajuanTable from './components/pengajuan-table';
import PengajuanReviewModal from './components/pengajuan-review-modal';

type Tab = 'skema' | 'pengajuan';

function Skeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-48 rounded-xl bg-gray-200" />
      ))}
    </div>
  );
}

export default function PembiayaanModule() {
  const [tab, setTab] = useState<Tab>('skema');
  const [showForm, setShowForm] = useState(false);
  const [editSkema, setEditSkema] = useState<TPembiayaanSkema | null>(null);
  const [reviewTarget, setReviewTarget] = useState<TPembiayaanPengajuan | null>(
    null
  );
  const [pengajuanFilters, setPengajuanFilters] = useState<TPengajuanFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(pengajuanFilters);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilters(pengajuanFilters), 300);
    return () => clearTimeout(t);
  }, [pengajuanFilters]);

  const { data: skema, isLoading: skemaLoading } = usePembiayaanSkema();
  const { data: pengajuan, isLoading: pengajuanLoading } =
    usePembiayaanPengajuan(debouncedFilters);
  const createSkema = useCreateSkema();
  const updateSkema = useUpdateSkema();
  const deleteSkema = useDeleteSkema();
  const approveMutation = useApprovePengajuan();
  const rejectMutation = useRejectPengajuan();

  const handleSkemaSubmit = (data: TPembiayaanSkemaForm) => {
    if (editSkema) {
      updateSkema.mutate(
        { id: editSkema.id, data },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditSkema(null);
          },
        }
      );
    } else {
      createSkema.mutate(data, { onSuccess: () => setShowForm(false) });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Pembiayaan
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Skema pembiayaan & pengajuan peserta
          </p>
        </div>
        {tab === 'skema' && (
          <button
            onClick={() => {
              setEditSkema(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            <Plus className="h-4 w-4" /> Buat Skema
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {(['skema', 'pengajuan'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors capitalize ${
                tab === t
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {t === 'skema' ? 'Skema Pembiayaan' : 'Pengajuan'}
            </button>
          ))}
        </nav>
      </div>

      {/* Modal Form Skema */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {editSkema ? 'Edit Skema' : 'Buat Skema Baru'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditSkema(null);
                }}
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <SkemaForm
              initial={editSkema}
              onSubmit={handleSkemaSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditSkema(null);
              }}
              isLoading={createSkema.isLoading || updateSkema.isLoading}
            />
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewTarget && (
        <PengajuanReviewModal
          pengajuan={reviewTarget}
          onApprove={(id, notes) =>
            approveMutation.mutate(
              { id, notes },
              { onSuccess: () => setReviewTarget(null) }
            )
          }
          onReject={(id, notes) =>
            rejectMutation.mutate(
              { id, notes },
              { onSuccess: () => setReviewTarget(null) }
            )
          }
          onClose={() => setReviewTarget(null)}
          isLoading={approveMutation.isLoading || rejectMutation.isLoading}
        />
      )}

      {tab === 'skema' &&
        (skemaLoading ? (
          <Skeleton />
        ) : (
          <SkemaCards
            skema={skema || []}
            onEdit={(s) => {
              setEditSkema(s);
              setShowForm(true);
            }}
            onDelete={(id) => {
              if (confirm('Hapus skema ini?')) deleteSkema.mutate(id);
            }}
          />
        ))}

      {tab === 'pengajuan' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Cari peserta atau skema..."
              value={pengajuanFilters.search || ''}
              onChange={(e) =>
                setPengajuanFilters((f) => ({
                  ...f,
                  search: e.target.value || undefined,
                  page: 1,
                }))
              }
              className="w-64 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none"
            />
            <select
              value={pengajuanFilters.status || ''}
              onChange={(e) =>
                setPengajuanFilters((f) => ({
                  ...f,
                  status:
                    (e.target.value as TPengajuanFilters['status']) ||
                    undefined,
                  page: 1,
                }))
              }
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
            >
              <option value="">Semua Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Disetujui</option>
              <option value="rejected">Ditolak</option>
              <option value="disbursed">Dicairkan</option>
            </select>
          </div>
          {pengajuanLoading ? (
            <div className="h-64 animate-pulse rounded-xl bg-gray-200" />
          ) : (
            pengajuan && (
              <PengajuanTable
                data={pengajuan}
                onPageChange={(p) =>
                  setPengajuanFilters((f) => ({ ...f, page: p }))
                }
                onLimitChange={(l) =>
                  setPengajuanFilters((f) => ({ ...f, limit: l, page: 1 }))
                }
                onReview={setReviewTarget}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}
