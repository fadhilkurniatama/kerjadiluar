'use client';

import { useForm } from 'react-hook-form';
import { X, Plus, Trash2 } from 'lucide-react';
import { TRekrutmen, TRekrutmenForm, TRekrutmenPosition } from '@/hooks/admin/rekrutmen';
import { useState } from 'react';

type RekrutmenFormProps = {
  mode: 'create' | 'edit';
  initialData?: TRekrutmen;
  onSubmit: (data: TRekrutmenForm) => void;
  onCancel: () => void;
  isLoading?: boolean;
};

const INDUSTRIES = [
  'Manufacturing',
  'IT',
  'Healthcare',
  'Hospitality',
  'Construction',
  'Agriculture',
];

export function RekrutmenForm({
  mode,
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}: RekrutmenFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<TRekrutmenForm>({
    defaultValues: initialData
      ? {
          name: initialData.name,
          country: initialData.country,
          industry: initialData.industry,
          contactPerson: initialData.contactPerson,
          contactEmail: initialData.contactEmail,
          positions: initialData.positions.map(p => ({
            title: p.title,
            salary: p.salary,
            contractDuration: p.contractDuration,
            requirements: p.requirements,
            benefits: p.benefits,
            availableSlots: p.availableSlots,
          })),
          status: initialData.status,
        }
      : {
          name: '',
          country: 'jp',
          industry: 'Manufacturing',
          contactPerson: '',
          contactEmail: '',
          positions: [{
            title: '',
            salary: '',
            contractDuration: '',
            requirements: [''],
            benefits: [''],
            availableSlots: 0,
          }],
          status: 'active',
        },
  });

  const positions = watch('positions') || [];

  const addPosition = () => {
    setValue('positions', [
      ...positions,
      {
        title: '',
        salary: '',
        contractDuration: '',
        requirements: [''],
        benefits: [''],
        availableSlots: 0,
      },
    ]);
  };

  const removePosition = (index: number) => {
    const updated = positions.filter((_, i) => i !== index);
    setValue('positions', updated.length > 0 ? updated : [{
      title: '',
      salary: '',
      contractDuration: '',
      requirements: [''],
      benefits: [''],
      availableSlots: 0,
    }]);
  };

  const updatePosition = (index: number, field: string, value: any) => {
    const updated = [...positions];
    (updated[index] as any)[field] = value;
    setValue('positions', updated);
  };

  const addRequirement = (posIndex: number) => {
    const updated = [...positions];
    updated[posIndex].requirements.push('');
    setValue('positions', updated);
  };

  const removeRequirement = (posIndex: number, reqIndex: number) => {
    const updated = [...positions];
    updated[posIndex].requirements = updated[posIndex].requirements.filter((_, i) => i !== reqIndex);
    if (updated[posIndex].requirements.length === 0) {
      updated[posIndex].requirements = [''];
    }
    setValue('positions', updated);
  };

  const updateRequirement = (posIndex: number, reqIndex: number, value: string) => {
    const updated = [...positions];
    updated[posIndex].requirements[reqIndex] = value;
    setValue('positions', updated);
  };

  const addBenefit = (posIndex: number) => {
    const updated = [...positions];
    updated[posIndex].benefits.push('');
    setValue('positions', updated);
  };

  const removeBenefit = (posIndex: number, benIndex: number) => {
    const updated = [...positions];
    updated[posIndex].benefits = updated[posIndex].benefits.filter((_, i) => i !== benIndex);
    if (updated[posIndex].benefits.length === 0) {
      updated[posIndex].benefits = [''];
    }
    setValue('positions', updated);
  };

  const updateBenefit = (posIndex: number, benIndex: number, value: string) => {
    const updated = [...positions];
    updated[posIndex].benefits[benIndex] = value;
    setValue('positions', updated);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {mode === 'create' ? 'Tambah Perusahaan Mitra' : 'Edit Perusahaan Mitra'}
          </h2>
          <button
            onClick={onCancel}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Nama Perusahaan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama Perusahaan <span className="text-red-500">*</span>
            </label>
            <input
              {...register('name', { required: 'Nama perusahaan wajib diisi' })}
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
              placeholder="Contoh: Toyota Motor Corporation"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Negara & Industri */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Negara <span className="text-red-500">*</span>
              </label>
              <select
                {...register('country', { required: 'Negara wajib dipilih' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
              >
                <option value="jp">Jepang</option>
                <option value="kr">Korea Selatan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industri <span className="text-red-500">*</span>
              </label>
              <select
                {...register('industry', { required: 'Industri wajib dipilih' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
              >
                {INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Contact Person & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Person <span className="text-red-500">*</span>
              </label>
              <input
                {...register('contactPerson', { required: 'Contact person wajib diisi' })}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                placeholder="Contoh: Tanaka Hiroshi"
              />
              {errors.contactPerson && (
                <p className="mt-1 text-sm text-red-600">{errors.contactPerson.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email <span className="text-red-500">*</span>
              </label>
              <input
                {...register('contactEmail', { 
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Format email tidak valid'
                  }
                })}
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                placeholder="Contoh: tanaka@company.jp"
              />
              {errors.contactEmail && (
                <p className="mt-1 text-sm text-red-600">{errors.contactEmail.message}</p>
              )}
            </div>
          </div>

          {/* Positions */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Posisi Tersedia <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={addPosition}
                className="flex items-center gap-2 px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Tambah Posisi
              </button>
            </div>

            <div className="space-y-6">
              {positions.map((position, posIndex) => (
                <div key={posIndex} className="border border-gray-200 rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900">Posisi {posIndex + 1}</h4>
                    {positions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePosition(posIndex)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Title & Available Slots */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Judul Posisi</label>
                      <input
                        type="text"
                        value={position.title}
                        onChange={(e) => updatePosition(posIndex, 'title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                        placeholder="Contoh: Software Engineer"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Available Slots</label>
                      <input
                        type="number"
                        value={position.availableSlots}
                        onChange={(e) => updatePosition(posIndex, 'availableSlots', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                        min="0"
                      />
                    </div>
                  </div>

                  {/* Salary & Contract Duration */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Gaji</label>
                      <input
                        type="text"
                        value={position.salary}
                        onChange={(e) => updatePosition(posIndex, 'salary', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                        placeholder="Contoh: ¥350,000/bulan"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Durasi Kontrak</label>
                      <input
                        type="text"
                        value={position.contractDuration}
                        onChange={(e) => updatePosition(posIndex, 'contractDuration', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                        placeholder="Contoh: 3 tahun"
                      />
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Requirements</label>
                    <div className="space-y-2">
                      {position.requirements.map((req, reqIndex) => (
                        <div key={reqIndex} className="flex gap-2">
                          <input
                            type="text"
                            value={req}
                            onChange={(e) => updateRequirement(posIndex, reqIndex, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                            placeholder={`Requirement ${reqIndex + 1}`}
                          />
                          {position.requirements.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRequirement(posIndex, reqIndex)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => addRequirement(posIndex)}
                      className="mt-2 text-sm text-red-600 hover:text-red-700"
                    >
                      + Tambah Requirement
                    </button>
                  </div>

                  {/* Benefits */}
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Benefits</label>
                    <div className="space-y-2">
                      {position.benefits.map((ben, benIndex) => (
                        <div key={benIndex} className="flex gap-2">
                          <input
                            type="text"
                            value={ben}
                            onChange={(e) => updateBenefit(posIndex, benIndex, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
                            placeholder={`Benefit ${benIndex + 1}`}
                          />
                          {position.benefits.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeBenefit(posIndex, benIndex)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => addBenefit(posIndex)}
                      className="mt-2 text-sm text-red-600 hover:text-red-700"
                    >
                      + Tambah Benefit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              {...register('status', { required: 'Status wajib dipilih' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
            >
              <option value="active">Active</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              disabled={isLoading}
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
