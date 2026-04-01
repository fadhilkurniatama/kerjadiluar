'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Trash2, GripVertical } from 'lucide-react';
import {
  TPembekalanForm,
  TPembekalan,
  TPembekalanModule,
} from '@/hooks/admin/pembekalan/type.d';

type Props = {
  pembekalan?: TPembekalan | null;
  onSubmit: (data: TPembekalanForm) => void;
  onCancel: () => void;
  isLoading?: boolean;
};

type ModuleFormData = Omit<TPembekalanModule, 'id'>;

export default function PembekalanForm({
  pembekalan,
  onSubmit,
  onCancel,
  isLoading,
}: Props) {
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    status: 'draft' | 'published' | 'archived';
  }>({
    title: '',
    description: '',
    status: 'draft',
  });

  const [modules, setModules] = useState<ModuleFormData[]>([
    {
      title: '',
      description: '',
      duration: '',
      order: 1,
    },
  ]);

  useEffect(() => {
    if (pembekalan) {
      setFormData({
        title: pembekalan.title,
        description: pembekalan.description,
        status: pembekalan.status,
      });
      setModules(
        pembekalan.modules.map((m) => ({
          title: m.title,
          description: m.description,
          duration: m.duration,
          order: m.order,
        }))
      );
    }
  }, [pembekalan]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleModuleChange = (
    index: number,
    field: keyof ModuleFormData,
    value: string
  ) => {
    setModules((prev) =>
      prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    );
  };

  const handleAddModule = () => {
    setModules((prev) => [
      ...prev,
      {
        title: '',
        description: '',
        duration: '',
        order: prev.length + 1,
      },
    ]);
  };

  const handleRemoveModule = (index: number) => {
    setModules((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      // Reorder
      return updated.map((m, i) => ({ ...m, order: i + 1 }));
    });
  };

  const handleMoveModule = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === modules.length - 1)
    ) {
      return;
    }

    setModules((prev) => {
      const newModules = [...prev];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      [newModules[index], newModules[targetIndex]] = [
        newModules[targetIndex],
        newModules[index],
      ];
      // Reorder
      return newModules.map((m, i) => ({ ...m, order: i + 1 }));
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      modules,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4 z-10">
          <h2 className="text-xl font-bold text-gray-900">
            {pembekalan ? 'Edit Pembekalan' : 'Tambah Pembekalan Baru'}
          </h2>
          <button
            onClick={onCancel}
            className="rounded-lg p-1 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Judul Pembekalan
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deskripsi
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                Modul Pembekalan ({modules.length})
              </h3>
              <button
                type="button"
                onClick={handleAddModule}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Tambah Modul
              </button>
            </div>

            <div className="space-y-4">
              {modules.map((module, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveModule(index, 'up')}
                          disabled={index === 0}
                          className="text-gray-400 hover:text-gray-600 disabled:opacity-30"
                          title="Pindah ke atas"
                        >
                          <GripVertical className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-gray-700">
                        Modul {index + 1}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveModule(index)}
                      disabled={modules.length === 1}
                      className="text-red-600 hover:text-red-700 disabled:opacity-30"
                      title="Hapus modul"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Judul Modul
                      </label>
                      <input
                        type="text"
                        value={module.title}
                        onChange={(e) =>
                          handleModuleChange(index, 'title', e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Deskripsi Modul
                      </label>
                      <textarea
                        value={module.description}
                        onChange={(e) =>
                          handleModuleChange(
                            index,
                            'description',
                            e.target.value
                          )
                        }
                        required
                        rows={2}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Durasi
                      </label>
                      <input
                        type="text"
                        value={module.duration}
                        onChange={(e) =>
                          handleModuleChange(index, 'duration', e.target.value)
                        }
                        required
                        placeholder="Contoh: 2 jam"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isLoading ? 'Menyimpan...' : pembekalan ? 'Update' : 'Simpan'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
