'use client';

import { useState } from 'react';
import VisaStats from './components/visa-stats';
import VisaTypeTable from './components/visa-type-table';
import VisaApplicationTable from './components/visa-application-table';
import VisaTypeForm from './components/visa-type-form';
import { TVisaType } from '@/hooks/admin/visa';

export default function VisaModule() {
  const [activeTab, setActiveTab] = useState<'types' | 'applications'>('types');
  const [showForm, setShowForm] = useState(false);
  const [editingVisaType, setEditingVisaType] = useState<TVisaType | undefined>();

  const handleEdit = (visaType: TVisaType) => {
    setEditingVisaType(visaType);
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingVisaType(undefined);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingVisaType(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Visa & Perizinan</h1>
          <p className="mt-1 text-sm text-gray-500">Kelola tipe visa dan pengajuan peserta</p>
        </div>
      </div>

      <VisaStats />

      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('types')}
              className={`px-6 py-4 text-sm font-medium border-b-2 ${
                activeTab === 'types'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Tipe Visa
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-6 py-4 text-sm font-medium border-b-2 ${
                activeTab === 'applications'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pengajuan Peserta
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'types' && (
        <VisaTypeTable onEdit={handleEdit} onCreate={handleCreate} />
      )}
      {activeTab === 'applications' && <VisaApplicationTable />}

      {showForm && (
        <VisaTypeForm
          visaType={editingVisaType}
          onClose={handleCloseForm}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}
