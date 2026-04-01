'use client';

import Link from 'next/link';
import { BaseLayout } from '@/modules/admin/base/BaseLayout';

export default function AdminPage() {
  return (
    <BaseLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Pilih modul yang ingin dikelola</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Modul 1: Matching & CV */}
          <Link href="/admin/matching" className="block">
            <div className="bg-white p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-xl">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Kelola Matching & CV
                  </h3>
                  <p className="text-sm text-gray-600">
                    Hasil matching peserta-lowongan
                  </p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">
                Review CV peserta, approve/reject hasil matching, dan manual
                assignment
              </p>
            </div>
          </Link>

          {/* Modul 2: Komunitas */}
          <Link href="/admin/komunitas" className="block">
            <div className="bg-white p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 font-bold text-xl">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Kelola Komunitas
                  </h3>
                  <p className="text-sm text-gray-600">CRUD grup komunitas</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">
                Kelola komunitas Jepang/Korea dan moderasi post
              </p>
            </div>
          </Link>

          {/* Modul 3: Bantuan Darurat */}
          <Link href="/admin/bantuan-darurat" className="block">
            <div className="bg-white p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-red-600 font-bold text-xl">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Kelola Bantuan Darurat
                  </h3>
                  <p className="text-sm text-gray-600">
                    Kontak & laporan darurat
                  </p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">
                CRUD kontak darurat dan tracking laporan darurat
              </p>
            </div>
          </Link>
        </div>

        {/* Status */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-medium text-green-800 mb-2">
            Status Implementasi
          </h4>
          <div className="space-y-1 text-sm text-green-700">
            <div>✅ Modul 1: Kelola Matching & CV - SELESAI</div>
            <div>✅ Modul 2: Kelola Komunitas - SELESAI</div>
            <div>✅ Modul 3: Kelola Bantuan Darurat - SELESAI</div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
