'use client';

import { TLamaranDetail } from '@/hooks/admin/lamaran';
import { User, Mail, Phone, Calendar, MapPin, Briefcase, GraduationCap, Award } from 'lucide-react';

interface LamaranInfoProps {
  data: TLamaranDetail;
}

export function LamaranInfo({ data }: LamaranInfoProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusBadge = (status: TLamaranDetail['status']) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      reviewed: 'bg-blue-100 text-blue-700',
      accepted: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };

    const labels = {
      pending: 'Pending',
      reviewed: 'Direview',
      accepted: 'Diterima',
      rejected: 'Ditolak',
    };

    return (
      <span className={`px-4 py-2 rounded-full text-sm font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Status & Match Score */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Status Lamaran</h2>
          {getStatusBadge(data.status)}
        </div>
        {data.matchScore && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Match Score</span>
              <span className="text-lg font-bold text-gray-900">{data.matchScore}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-red-500 to-pink-500 h-3 rounded-full transition-all"
                style={{ width: `${data.matchScore}%` }}
              />
            </div>
          </div>
        )}
        {data.notes && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-1">Catatan:</p>
            <p className="text-sm text-gray-600">{data.notes}</p>
          </div>
        )}
      </div>

      {/* Participant Info */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informasi Peserta</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Nama Lengkap</p>
              <p className="font-medium text-gray-900">{data.participantName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{data.participantEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Nomor Telepon</p>
              <p className="font-medium text-gray-900">{data.participantPhone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Tanggal Lahir</p>
              <p className="font-medium text-gray-900">
                {formatDate(data.participantProfile?.birthDate)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Alamat</p>
              <p className="font-medium text-gray-900">{data.participantProfile?.address ?? '-'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Education & Experience */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Pendidikan & Pengalaman</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-sm text-gray-500">Pendidikan</p>
              <p className="font-medium text-gray-900">{data.participantProfile?.education ?? '-'}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-sm text-gray-500">Pengalaman</p>
              <p className="font-medium text-gray-900">{data.participantProfile?.experience ?? '-'}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-sm text-gray-500 mb-2">Keahlian</p>
              <div className="flex flex-wrap gap-2">
                {(data.participantProfile?.skills ?? []).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Info */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informasi Lamaran</h2>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-500">Tanggal Melamar</p>
            <p className="font-medium text-gray-900">{formatDate(data.appliedAt)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Lowongan</p>
            <p className="font-medium text-gray-900">{data.lowonganTitle}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Perusahaan</p>
            <p className="font-medium text-gray-900">{data.companyName}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
