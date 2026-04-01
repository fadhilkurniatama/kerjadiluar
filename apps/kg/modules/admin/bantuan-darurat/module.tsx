'use client';

import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  useEmergencyContacts,
  useEmergencyReports,
  useCreateEmergencyContact,
  useUpdateEmergencyContact,
  useDeleteEmergencyContact,
  TEmergencyFilters,
  TReportFilters,
  TEmergencyContact,
} from '../../../hooks/admin/bantuan-darurat';
import { ContactTable } from './components/contact-table';
import { ContactForm } from './components/contact-form';
import { ReportTable } from './components/report-table';

function ListSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="animate-pulse bg-gray-200 h-16 rounded-lg" />
      ))}
    </div>
  );
}

export default function BantuanDaruratModule() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'contacts' | 'reports'>(
    'contacts'
  );
  const [contactFilters, setContactFilters] = useState<TEmergencyFilters>({
    page: 1,
    limit: 10,
  });
  const [reportFilters, setReportFilters] = useState<TReportFilters>({
    page: 1,
    limit: 10,
  });
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<TEmergencyContact | null>(null);
  const [localSearch, setLocalSearch] = useState('');

  // Queries
  const {
    data: contactsData,
    isLoading: contactsLoading,
    error: contactsError,
  } = useEmergencyContacts(contactFilters);
  const {
    data: reportsData,
    isLoading: reportsLoading,
    error: reportsError,
  } = useEmergencyReports(reportFilters);

  // Mutations
  const createContact = useCreateEmergencyContact();
  const updateContact = useUpdateEmergencyContact();
  const deleteContact = useDeleteEmergencyContact();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'contacts') {
      setContactFilters((prev) => ({ ...prev, search: localSearch, page: 1 }));
    } else {
      setReportFilters((prev) => ({ ...prev, search: localSearch, page: 1 }));
    }
  };

  const handleCreate = () => {
    setEditData(null);
    setShowForm(true);
  };

  const handleEdit = (contact: TEmergencyContact) => {
    setEditData(contact);
    setShowForm(true);
  };

  const handleFormSubmit = (formData: any) => {
    if (editData) {
      updateContact.mutate(
        { id: editData.id, data: formData },
        { onSuccess: () => setShowForm(false) }
      );
    } else {
      createContact.mutate(formData, {
        onSuccess: () => setShowForm(false),
      });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus kontak ini?')) {
      deleteContact.mutate(id);
    }
  };

  const handleViewReportDetail = (id: string) => {
    router.push(`/admin/bantuan-darurat/${id}`);
  };

  if (contactsError || reportsError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="text-red-800">
          Terjadi kesalahan saat memuat data. Silakan coba lagi.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Bantuan Darurat
          </h1>
          <p className="text-gray-600">
            Kelola kontak darurat dan laporan darurat
          </p>
        </div>
        {activeTab === 'contacts' && (
          <button
            onClick={handleCreate}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kontak</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('contacts')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'contacts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Kontak Darurat
            {contactsData && (
              <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                {contactsData.total}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'reports'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Laporan Darurat
            {reportsData && (
              <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                {reportsData.data.filter((r) => r.status !== 'resolved').length}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border">
        <form onSubmit={handleSearchSubmit} className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder={`Cari ${
              activeTab === 'contacts' ? 'kontak' : 'laporan'
            }...`}
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </form>
      </div>

      {/* Content */}
      {activeTab === 'contacts' && (
        <>
          {contactsLoading ? (
            <ListSkeleton />
          ) : contactsData ? (
            <ContactTable
              data={contactsData}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : null}
        </>
      )}

      {activeTab === 'reports' && (
        <>
          {reportsLoading ? (
            <ListSkeleton />
          ) : reportsData ? (
            <ReportTable
              data={reportsData}
              onViewDetail={handleViewReportDetail}
            />
          ) : null}
        </>
      )}

      {/* Form Modal */}
      <ContactForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditData(null);
        }}
        onSubmit={handleFormSubmit}
        editData={editData}
        isLoading={createContact.isLoading || updateContact.isLoading}
      />
    </div>
  );
}
