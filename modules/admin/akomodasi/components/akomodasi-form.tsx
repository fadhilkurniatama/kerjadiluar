'use client';

import { useState } from 'react';
import { useCreateAkomodasi, useUpdateAkomodasi, TAkomodasi, TAkomodasiForm } from '@/hooks/admin/akomodasi';
import { X, Plus, Trash2 } from 'lucide-react';

interface AkomodasiFormProps {
  akomodasi?: TAkomodasi;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AkomodasiForm({ akomodasi, onClose, onSuccess }: AkomodasiFormProps) {
  const createAkomodasi = useCreateAkomodasi();
  const updateAkomodasi = useUpdateAkomodasi();

  const [formData, setFormData] = useState<TAkomodasiForm>({
    name: akomodasi?.name || '',
    type: akomodasi?.type || 'asrama',
    country: akomodasi?.country || 'jp',
    city: akomodasi?.city || '',
    monthlyFee: akomodasi?.monthlyFee || 0,
    isFree: akomodasi?.isFree || false,
    description: akomodasi?.description || '',
    facilities: akomodasi?.facilities || [''],
    capacity: akomodasi?.capacity || 0,
    availableUnits: akomodasi?.availableUnits || 0,
    images: akomodasi?.images || [],
    status: akomodasi?.status || 'active',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (akomodasi) {
        await updateAkomodasi.mutateAsync({ id: akomodasi.id, data: formData });
      } else {
        await createAkomodasi.mutateAsync(formData);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error saving akomodasi:', error);
    }
  };

  const addFacility = () => {
    setFormData({ ...formData, facilities: [...formData.facilities, ''] });
  };

  const removeFacility = (index: number) => {
    const newFacilities = formData.facilities.filter((_, i) => i !== index);
    setFormData({ ...formData, facilities: newFacilities });
  };

  const updateFacility = (index: number, value: string) => {
    const newFacilities = [...formData.facilities];
    newFacilities[index] = value;
    setFormData({ ...formData, facilities: newFacilities });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <h2 className="text-xl font-semibold text-gray-900">
            {akomodasi ? 'Edit Akomodasi' : 'Tambah Akomodasi'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipe</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="asrama">Asrama</option>
                <option value="share-house">Share House</option>
                <option value="apartemen">Apartemen</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Negara</label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="jp">Jepang</option>
                <option value="kr">Korea</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kota</label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isFree}
                onChange={(e) => setFormData({ ...formData, isFree: e.target.checked, monthlyFee: e.target.checked ? 0 : formData.monthlyFee })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Gratis</span>
            </label>
          </div>
          {!formData.isFree && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Biaya per Bulan (Rp)</label>
              <input
                type="number"
                required
                value={formData.monthlyFee}
                onChange={(e) => setFormData({ ...formData, monthlyFee: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fasilitas</label>
            <div className="space-y-2">
              {formData.facilities.map((facility, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={facility}
                    onChange={(e) => updateFacility(index, e.target.value)}
                    placeholder={`Fasilitas ${index + 1}`}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  {formData.facilities.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFacility(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addFacility}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-4 h-4" />
                Tambah Fasilitas
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kapasitas Total</label>
              <input
                type="number"
                required
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unit Tersedia</label>
              <input
                type="number"
                required
                value={formData.availableUnits}
                onChange={(e) => setFormData({ ...formData, availableUnits: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={createAkomodasi.isLoading || updateAkomodasi.isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {createAkomodasi.isLoading || updateAkomodasi.isLoading ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
