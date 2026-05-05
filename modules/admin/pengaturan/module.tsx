'use client';

import { useState } from 'react';
import {
  Save,
  Globe,
  Mail,
  Bell,
  Shield,
  CheckCircle,
  Upload,
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface TPlatformInfo {
  nama: string;
  deskripsi: string;
  website: string;
  logo: string;
}

interface TEmailConfig {
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  fromName: string;
  fromEmail: string;
}

interface TNotifDefault {
  emailPendaftaran: boolean;
  emailStatusUpdate: boolean;
  emailPengumuman: boolean;
  pushNotifikasi: boolean;
}

interface TKeamanan {
  sessionTimeout: string;
  twoFactorAuth: boolean;
  maxLoginAttempts: string;
}

function SectionCard({
  title,
  icon: Icon,
  children,
  onSave,
  isSaving,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  onSave: () => void;
  isSaving: boolean;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-gray-50">
        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
          <Icon className="w-4 h-4 text-red-600" />
        </div>
        <h2 className="font-semibold text-gray-900">{title}</h2>
      </div>
      <div className="p-6">
        {children}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 text-sm"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-red-500' : 'bg-gray-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export default function PengaturanModule() {
  const [savingSection, setSavingSection] = useState<string | null>(null);

  const [platform, setPlatform] = useState<TPlatformInfo>({
    nama: 'Kerjadiluar',
    deskripsi: 'Platform persiapan dan penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan.',
    website: 'https://kerjadiluar.id',
    logo: '/logo.png',
  });

  const [email, setEmail] = useState<TEmailConfig>({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: 'noreply@kerjadiluar.id',
    fromName: 'Kerjadiluar',
    fromEmail: 'noreply@kerjadiluar.id',
  });

  const [notif, setNotif] = useState<TNotifDefault>({
    emailPendaftaran: true,
    emailStatusUpdate: true,
    emailPengumuman: false,
    pushNotifikasi: true,
  });

  const [keamanan, setKeamanan] = useState<TKeamanan>({
    sessionTimeout: '60',
    twoFactorAuth: false,
    maxLoginAttempts: '5',
  });

  const handleSave = async (section: string) => {
    setSavingSection(section);
    await new Promise((r) => setTimeout(r, 500));
    setSavingSection(null);
    toast.success(`Pengaturan ${section} berhasil disimpan!`, {
      duration: 3000,
      position: 'top-right',
      style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
      icon: <CheckCircle className="w-5 h-5" />,
    });
  };

  return (
    <>
      <Toaster />
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan Sistem</h1>
        <p className="text-gray-600 mt-1">Konfigurasi platform, email, notifikasi, dan keamanan</p>
      </div>

      <div className="space-y-6">
        {/* Informasi Platform */}
        <SectionCard
          title="Informasi Platform"
          icon={Globe}
          onSave={() => handleSave('platform')}
          isSaving={savingSection === 'platform'}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Platform</label>
              <input
                type="text"
                value={platform.nama}
                onChange={(e) => setPlatform({ ...platform, nama: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
              <input
                type="url"
                value={platform.website}
                onChange={(e) => setPlatform({ ...platform, website: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
              <textarea
                rows={3}
                value={platform.deskripsi}
                onChange={(e) => setPlatform({ ...platform, deskripsi: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                  <Globe className="w-6 h-6 text-gray-400" />
                </div>
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Upload Logo
                </button>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Konfigurasi Email */}
        <SectionCard
          title="Konfigurasi Email (SMTP)"
          icon={Mail}
          onSave={() => handleSave('email')}
          isSaving={savingSection === 'email'}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SMTP Host</label>
              <input
                type="text"
                value={email.smtpHost}
                onChange={(e) => setEmail({ ...email, smtpHost: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SMTP Port</label>
              <input
                type="text"
                value={email.smtpPort}
                onChange={(e) => setEmail({ ...email, smtpPort: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SMTP Username</label>
              <input
                type="text"
                value={email.smtpUser}
                onChange={(e) => setEmail({ ...email, smtpUser: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From Name</label>
              <input
                type="text"
                value={email.fromName}
                onChange={(e) => setEmail({ ...email, fromName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">From Email</label>
              <input
                type="email"
                value={email.fromEmail}
                onChange={(e) => setEmail({ ...email, fromEmail: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
        </SectionCard>

        {/* Notifikasi Default */}
        <SectionCard
          title="Notifikasi Default"
          icon={Bell}
          onSave={() => handleSave('notifikasi')}
          isSaving={savingSection === 'notifikasi'}
        >
          <div className="divide-y divide-gray-100">
            <ToggleSwitch
              checked={notif.emailPendaftaran}
              onChange={(v) => setNotif({ ...notif, emailPendaftaran: v })}
              label="Email Konfirmasi Pendaftaran"
              description="Kirim email otomatis saat peserta mendaftar"
            />
            <ToggleSwitch
              checked={notif.emailStatusUpdate}
              onChange={(v) => setNotif({ ...notif, emailStatusUpdate: v })}
              label="Email Update Status"
              description="Kirim email saat status peserta berubah"
            />
            <ToggleSwitch
              checked={notif.emailPengumuman}
              onChange={(v) => setNotif({ ...notif, emailPengumuman: v })}
              label="Email Pengumuman"
              description="Kirim email untuk pengumuman platform"
            />
            <ToggleSwitch
              checked={notif.pushNotifikasi}
              onChange={(v) => setNotif({ ...notif, pushNotifikasi: v })}
              label="Push Notifikasi"
              description="Aktifkan push notification di aplikasi"
            />
          </div>
        </SectionCard>

        {/* Keamanan */}
        <SectionCard
          title="Keamanan"
          icon={Shield}
          onSave={() => handleSave('keamanan')}
          isSaving={savingSection === 'keamanan'}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Session Timeout (menit)
                </label>
                <input
                  type="number"
                  min="15"
                  max="480"
                  value={keamanan.sessionTimeout}
                  onChange={(e) => setKeamanan({ ...keamanan, sessionTimeout: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <p className="text-xs text-gray-400 mt-1">Sesi akan berakhir setelah tidak aktif</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Maks. Percobaan Login
                </label>
                <input
                  type="number"
                  min="3"
                  max="10"
                  value={keamanan.maxLoginAttempts}
                  onChange={(e) =>
                    setKeamanan({ ...keamanan, maxLoginAttempts: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <p className="text-xs text-gray-400 mt-1">Akun dikunci setelah melebihi batas</p>
              </div>
            </div>
            <div className="pt-2">
              <ToggleSwitch
                checked={keamanan.twoFactorAuth}
                onChange={(v) => setKeamanan({ ...keamanan, twoFactorAuth: v })}
                label="Two-Factor Authentication (2FA)"
                description="Wajibkan 2FA untuk semua akun admin"
              />
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
    </>
  );
}
