'use client';

import { useState } from 'react';
import AkomodasiTable from './components/akomodasi-table';
import AkomodasiForm from './components/akomodasi-form';
import { TAkomodasi } from '@/hooks/admin/akomodasi';

export default function AkomodasiModule() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<TAkomodasi | undefined>();

  const handleEdit = (item: TAkomodasi) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingItem(undefined);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingItem(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Kelola Akomodasi</h1>
      </div>

      <AkomodasiTable onEdit={handleEdit} onCreate={handleCreate} />

      {showForm && (
        <AkomodasiForm
          akomodasi={editingItem}
          onClose={handleCloseForm}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}
