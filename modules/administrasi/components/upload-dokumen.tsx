'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, FileText, CheckCircle, AlertCircle } from 'lucide-react';

type DocType = { id: string; label: string; accept: string; desc: string };

const DOCS: DocType[] = [
  {
    id: 'paspor',
    label: 'Paspor',
    accept: 'application/pdf,image/jpeg,image/png',
    desc: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'ijazah',
    label: 'Ijazah',
    accept: 'application/pdf,image/jpeg,image/png',
    desc: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'sertifikat-bahasa',
    label: 'Sertifikat Bahasa',
    accept: 'application/pdf,image/jpeg,image/png',
    desc: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'skck',
    label: 'SKCK',
    accept: 'application/pdf,image/jpeg,image/png',
    desc: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'surat-sehat',
    label: 'Surat Keterangan Sehat',
    accept: 'application/pdf,image/jpeg,image/png',
    desc: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'cv',
    label: 'CV / Resume',
    accept: 'application/pdf,image/jpeg,image/png',
    desc: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'foto',
    label: 'Foto Formal',
    accept: 'image/jpeg,image/png',
    desc: 'JPG, PNG • Maks 5MB',
  },
];

type UploadedFile = { file: File; preview?: string; error?: string };
type UploadState = Record<string, UploadedFile | null>;

const MAX = 5 * 1024 * 1024;
const ALLOWED = ['application/pdf', 'image/jpeg', 'image/png'];

function validate(file: File): string | null {
  if (!ALLOWED.includes(file.type))
    return 'Tipe file tidak didukung. Gunakan PDF, JPG, atau PNG.';
  if (file.size > MAX) return 'Ukuran file melebihi 5MB.';
  return null;
}

function DropZone({
  doc,
  uploaded,
  onUpload,
  onRemove,
}: {
  doc: DocType;
  uploaded: UploadedFile | null;
  onUpload: (id: string, f: File) => void;
  onRemove: (id: string) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) onUpload(doc.id, f);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-gray-700">{doc.label}</label>
      {!uploaded ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => ref.current?.click()}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 cursor-pointer transition-all min-h-[120px]
            ${
              dragging
                ? 'border-red-500 bg-red-50'
                : 'border-gray-300 bg-gray-50 hover:border-red-400 hover:bg-red-50/40'
            }`}
        >
          <Upload
            className={`h-7 w-7 ${dragging ? 'text-red-500' : 'text-gray-400'}`}
          />
          <p className="text-sm text-center text-gray-500">
            <span className="text-red-600 font-medium">Seret file</span> atau
            klik
          </p>
          <p className="text-xs text-gray-400">{doc.desc}</p>
          <input
            ref={ref}
            type="file"
            accept={doc.accept}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onUpload(doc.id, f);
              e.target.value = '';
            }}
            className="hidden"
          />
        </div>
      ) : (
        <div
          className={`rounded-xl border-2 p-4 ${
            uploaded.error
              ? 'border-red-300 bg-red-50'
              : 'border-green-300 bg-green-50'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              {uploaded.file.type.startsWith('image/') && uploaded.preview ? (
                <img
                  src={uploaded.preview}
                  alt="preview"
                  className="h-14 w-14 rounded-lg object-cover border border-gray-200"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white border border-gray-200">
                  <FileText className="h-7 w-7 text-red-500" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {uploaded.file.name}
              </p>
              <p className="text-xs text-gray-500">
                {(uploaded.file.size / 1024).toFixed(1)} KB
              </p>
              {uploaded.error ? (
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                  <p className="text-xs text-red-600">{uploaded.error}</p>
                </div>
              ) : (
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle className="h-3.5 w-3.5 text-green-500" />
                  <p className="text-xs text-green-600">Siap diupload</p>
                </div>
              )}
            </div>
            <button
              onClick={() => onRemove(doc.id)}
              className="rounded-full p-1 text-gray-400 hover:bg-red-100 hover:text-red-500 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export const UploadDokumen = () => {
  const [uploads, setUploads] = useState<UploadState>({});
  const [saved, setSaved] = useState(false);

  const handleUpload = useCallback((id: string, file: File) => {
    const error = validate(file) || undefined;
    const preview = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined;
    setUploads((p) => ({ ...p, [id]: { file, preview, error } }));
    setSaved(false);
  }, []);

  const handleRemove = useCallback((id: string) => {
    setUploads((p) => {
      const c = p[id];
      if (c?.preview) URL.revokeObjectURL(c.preview);
      return { ...p, [id]: null };
    });
    setSaved(false);
  }, []);

  const count = Object.values(uploads).filter((u) => u && !u.error).length;
  const hasError = Object.values(uploads).some((u) => u?.error);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Dokumen & Berkas</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Format: PDF, JPG, PNG. Maks 5MB per file.
          </p>
        </div>
        <span className="text-sm font-medium text-gray-500">
          {count}/{DOCS.length} dokumen
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-red-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(count / DOCS.length) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOCS.map((doc) => (
          <DropZone
            key={doc.id}
            doc={doc}
            uploaded={uploads[doc.id] || null}
            onUpload={handleUpload}
            onRemove={handleRemove}
          />
        ))}
      </div>

      <div className="flex justify-end items-center gap-4 pt-2 border-t border-gray-100">
        {saved && (
          <span className="flex items-center gap-1 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" /> Dokumen berhasil disimpan
          </span>
        )}
        <button
          onClick={() => setSaved(true)}
          disabled={count === 0 || hasError}
          className="rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Simpan Dokumen
        </button>
      </div>
    </div>
  );
};
