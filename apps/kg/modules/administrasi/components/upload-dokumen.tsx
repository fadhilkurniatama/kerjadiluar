'use client';

import { useState, useRef, useCallback } from 'react';
import {
  Upload,
  X,
  FileText,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

type DocType = {
  id: string;
  label: string;
  accept: string;
  description: string;
};

const DOC_TYPES: DocType[] = [
  {
    id: 'paspor',
    label: 'Paspor',
    accept: 'application/pdf,image/jpeg,image/png',
    description: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'ijazah',
    label: 'Ijazah',
    accept: 'application/pdf,image/jpeg,image/png',
    description: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'sertifikat-bahasa',
    label: 'Sertifikat Bahasa',
    accept: 'application/pdf,image/jpeg,image/png',
    description: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'skck',
    label: 'SKCK',
    accept: 'application/pdf,image/jpeg,image/png',
    description: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'surat-sehat',
    label: 'Surat Keterangan Sehat',
    accept: 'application/pdf,image/jpeg,image/png',
    description: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'cv',
    label: 'CV / Resume',
    accept: 'application/pdf,image/jpeg,image/png',
    description: 'PDF, JPG, PNG • Maks 5MB',
  },
  {
    id: 'foto',
    label: 'Foto Formal',
    accept: 'image/jpeg,image/png',
    description: 'JPG, PNG • Maks 5MB',
  },
];

type UploadedFile = {
  file: File;
  preview?: string;
  error?: string;
};

type UploadState = Record<string, UploadedFile | null>;

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

function validateFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type))
    return 'Tipe file tidak didukung. Gunakan PDF, JPG, atau PNG.';
  if (file.size > MAX_SIZE) return 'Ukuran file melebihi 5MB.';
  return null;
}

type DropZoneProps = {
  doc: DocType;
  uploaded: UploadedFile | null;
  onUpload: (id: string, file: File) => void;
  onRemove: (id: string) => void;
};

function DropZone({ doc, uploaded, onUpload, onRemove }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) onUpload(doc.id, file);
    },
    [doc.id, onUpload]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUpload(doc.id, file);
    e.target.value = '';
  };

  const isImage = uploaded?.file.type.startsWith('image/');
  const isPdf = uploaded?.file.type === 'application/pdf';

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-gray-700">{doc.label}</label>

      {!uploaded ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 cursor-pointer transition-all
            ${
              isDragging
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 bg-gray-50 hover:border-primary-400 hover:bg-primary-50/50'
            }
          `}
        >
          <Upload
            className={`h-8 w-8 ${
              isDragging ? 'text-primary-500' : 'text-gray-400'
            }`}
          />
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">
              <span className="text-primary-600">Seret file</span> atau klik
              untuk upload
            </p>
            <p className="text-xs text-gray-400 mt-1">{doc.description}</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={doc.accept}
            onChange={handleChange}
            className="hidden"
          />
        </div>
      ) : (
        <div
          className={`relative rounded-xl border-2 p-4 ${
            uploaded.error
              ? 'border-red-300 bg-red-50'
              : 'border-green-300 bg-green-50'
          }`}
        >
          <div className="flex items-start gap-3">
            {/* Preview */}
            <div className="flex-shrink-0">
              {isImage && uploaded.preview ? (
                <img
                  src={uploaded.preview}
                  alt="preview"
                  className="h-16 w-16 rounded-lg object-cover border border-gray-200"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white border border-gray-200">
                  {isPdf ? (
                    <FileText className="h-8 w-8 text-red-500" />
                  ) : (
                    <ImageIcon className="h-8 w-8 text-blue-500" />
                  )}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {uploaded.file.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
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
                  <p className="text-xs text-green-600">File siap diupload</p>
                </div>
              )}
            </div>

            {/* Remove */}
            <button
              onClick={() => onRemove(doc.id)}
              className="flex-shrink-0 rounded-full p-1 text-gray-400 hover:bg-red-100 hover:text-red-500 transition-colors"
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
    const error = validateFile(file) || undefined;
    const preview = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined;
    setUploads((prev) => ({ ...prev, [id]: { file, preview, error } }));
    setSaved(false);
  }, []);

  const handleRemove = useCallback((id: string) => {
    setUploads((prev) => {
      const current = prev[id];
      if (current?.preview) URL.revokeObjectURL(current.preview);
      return { ...prev, [id]: null };
    });
    setSaved(false);
  }, []);

  const uploadedCount = Object.values(uploads).filter(
    (u) => u && !u.error
  ).length;
  const hasError = Object.values(uploads).some((u) => u?.error);

  const handleSave = () => {
    // TODO: integrate with real API
    setSaved(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Dokumen & Berkas</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Upload dokumen yang diperlukan. Format: PDF, JPG, PNG. Maks 5MB per
            file.
          </p>
        </div>
        <span className="text-sm text-gray-500">
          {uploadedCount}/{DOC_TYPES.length} dokumen
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(uploadedCount / DOC_TYPES.length) * 100}%` }}
        />
      </div>

      {/* Grid upload zones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOC_TYPES.map((doc) => (
          <DropZone
            key={doc.id}
            doc={doc}
            uploaded={uploads[doc.id] || null}
            onUpload={handleUpload}
            onRemove={handleRemove}
          />
        ))}
      </div>

      {/* Save button */}
      <div className="flex justify-end pt-2">
        {saved && (
          <span className="flex items-center gap-1 text-sm text-green-600 mr-4">
            <CheckCircle className="h-4 w-4" /> Dokumen berhasil disimpan
          </span>
        )}
        <button
          onClick={handleSave}
          disabled={uploadedCount === 0 || hasError}
          className="rounded-lg bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Simpan Dokumen
        </button>
      </div>
    </div>
  );
};
