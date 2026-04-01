'use client';

import { Edit, Trash2, Phone, MessageCircle, Clock } from 'lucide-react';
import {
  TEmergencyContact,
  PaginatedResponse,
} from '../../../../hooks/admin/bantuan-darurat';

interface Props {
  data: PaginatedResponse<TEmergencyContact>;
  onEdit: (contact: TEmergencyContact) => void;
  onDelete: (id: string) => void;
}

function getTypeBadge(type: string) {
  const styles = {
    medis: 'bg-red-100 text-red-800',
    hukum: 'bg-blue-100 text-blue-800',
    kecelakaan: 'bg-orange-100 text-orange-800',
    'kehilangan-dokumen': 'bg-purple-100 text-purple-800',
    kekerasan: 'bg-pink-100 text-pink-800',
  };

  const labels = {
    medis: 'Medis',
    hukum: 'Hukum',
    kecelakaan: 'Kecelakaan',
    'kehilangan-dokumen': 'Kehilangan Dokumen',
    kekerasan: 'Kekerasan',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[type as keyof typeof styles]
      }`}
    >
      {labels[type as keyof typeof labels]}
    </span>
  );
}

function getCountryBadge(country: string) {
  const styles = {
    jp: 'bg-red-100 text-red-800',
    kr: 'bg-blue-100 text-blue-800',
    all: 'bg-green-100 text-green-800',
  };

  const labels = {
    jp: 'Jepang',
    kr: 'Korea',
    all: 'Semua',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[country as keyof typeof styles]
      }`}
    >
      {labels[country as keyof typeof labels]}
    </span>
  );
}

export function ContactTable({ data, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-lg border overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Jenis
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Nama
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Kontak
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              24/7
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Negara
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.data.map((contact) => (
            <tr key={contact.id} className="hover:bg-gray-50">
              <td className="px-4 py-4">{getTypeBadge(contact.type)}</td>
              <td className="px-4 py-4">
                <div className="font-medium text-gray-900">{contact.name}</div>
                <div className="text-sm text-gray-500 line-clamp-2">
                  {contact.description}
                </div>
              </td>
              <td className="px-4 py-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-1 text-sm">
                    <Phone className="w-3 h-3 text-gray-400" />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm">
                    <MessageCircle className="w-3 h-3 text-green-500" />
                    <span>{contact.whatsapp}</span>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4">
                {contact.is24h ? (
                  <span className="flex items-center space-x-1 text-green-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-medium">24/7</span>
                  </span>
                ) : (
                  <span className="text-xs text-gray-500">Jam Kerja</span>
                )}
              </td>
              <td className="px-4 py-4">{getCountryBadge(contact.country)}</td>
              <td className="px-4 py-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onEdit(contact)}
                    className="p-1 text-gray-600 hover:text-gray-800"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(contact.id)}
                    className="p-1 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
