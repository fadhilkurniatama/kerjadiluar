'use client';

import { useState } from 'react';
import { usePerjalananDetail, useUpdatePerjalananStatus } from '@/hooks/admin/perjalanan';
import { X } from 'lucide-react';

interface StatusUpdateModalProps {
  perjalananId: string;
  onClose: () => void;
}

export default function StatusUpdateModal({ perjalananId, onClose }: StatusUpdateModalProps) {
  const { data: perjalanan } = usePerjalananDetail(perjalananId);
  const updateStatus = useUpdatePerjalananStatus();

  const [status, setStatus] = useState<'planned' | 'booked' | 'departed' | 'arrived'>(
    perjalanan?.status || 'planned'
  );
  const [ticketNumber, setTicketNumber] = useState(perjalanan?.ticketNumber || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateStatus.mutateAsync({ id: perjalananId, status, ticketNumber });
      onClose();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Update Status Perjalanan</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Peserta</label>
            <p className="text-sm text-gray-900">{perjalanan?.participantName}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rute</label>
            <p className="text-sm text-gray-900">{perjalanan?.route}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="planned">Direncanakan</option>
              <option value="booked">Dipesan</option>
              <option value="departed">Berangkat</option>
              <option value="arrived">Tiba</option>
            </select>
          </div>
          {(status === 'booked' || status === 'departed' || status === 'arrived') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Tiket</label>
              <input
                type="text"
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value)}
                placeholder="Masukkan nomor tiket"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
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
              disabled={updateStatus.isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {updateStatus.isLoading ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
