'use client';

import { Upload, FileText, RefreshCw } from 'lucide-react';
import { TCvFile } from '@/hooks/cv/type.d';

export default function CvUploadZone({ cv }: { cv: TCvFile | null }) {
  if (cv) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-green-200">
            <FileText className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">{cv.filename}</p>
            <p className="text-xs text-gray-500">{cv.sizeKb} KB · Diunggah {cv.uploadedAt}</p>
          </div>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50">
          <RefreshCw className="h-3.5 w-3.5" /> Ganti
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-10 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
      <Upload className="mx-auto h-10 w-10 text-gray-400" />
      <p className="mt-3 font-medium text-gray-700">Klik atau drag & drop CV Anda</p>
      <p className="mt-1 text-sm text-gray-400">Format PDF · Maks. 5 MB</p>
      <button className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700">
        Pilih File
      </button>
    </div>
  );
}
