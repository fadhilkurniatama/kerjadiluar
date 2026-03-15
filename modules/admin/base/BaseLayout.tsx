import { TBaseLayout } from '@/types/admin';
import Sidebar from '@/components/admin/sidebar/Sidebar';
import React from 'react';
import Navbar from '@/components/admin/navbar/Navbar';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  GitCompare,
  Handshake,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  BookMarked,
  Video,
  FileSignature,
  FileText,
  Plane,
  Home,
  Users2,
  ShieldAlert,
  Headphones,
  RotateCcw,
  ListOrdered,
  Lightbulb,
  Package,
  Wallet,
  BarChart3,
  Settings,
  UserCog,
  Bell,
  ScrollText,
} from 'lucide-react';

const iconSize = 18;

const DataSidebar = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: <LayoutDashboard size={iconSize} />,
  },
  // KELOLA DATA
  {
    title: 'Peserta',
    path: '/peserta',
    icon: <Users size={iconSize} />,
  },
  {
    title: 'Lowongan',
    path: '/lowongan',
    icon: <Briefcase size={iconSize} />,
  },
  {
    title: 'Matching & CV',
    path: '/matching',
    icon: <GitCompare size={iconSize} />,
  },
  {
    title: 'Rekrutmen Mitra',
    path: '/rekrutmen',
    icon: <Handshake size={iconSize} />,
  },
  // PELATIHAN & TES
  {
    title: 'Pelatihan',
    path: '/pelatihan',
    icon: <GraduationCap size={iconSize} />,
  },
  {
    title: 'Program Persiapan',
    path: '/program-persiapan',
    icon: <BookOpen size={iconSize} />,
  },
  {
    title: 'Tes & Sertifikasi',
    path: '/tes-sertifikasi',
    icon: <ClipboardCheck size={iconSize} />,
  },
  {
    title: 'Pembekalan',
    path: '/pembekalan',
    icon: <BookMarked size={iconSize} />,
  },
  // PROSES & KONTRAK
  {
    title: 'Wawancara',
    path: '/wawancara',
    icon: <Video size={iconSize} />,
  },
  {
    title: 'Kontrak',
    path: '/kontrak',
    icon: <FileSignature size={iconSize} />,
  },
  {
    title: 'Visa & Perizinan',
    path: '/visa',
    icon: <FileText size={iconSize} />,
  },
  {
    title: 'Perjalanan & Asuransi',
    path: '/perjalanan',
    icon: <Plane size={iconSize} />,
  },
  {
    title: 'Akomodasi',
    path: '/akomodasi',
    icon: <Home size={iconSize} />,
  },
  // SUPPORT
  {
    title: 'Komunitas',
    path: '/komunitas',
    icon: <Users2 size={iconSize} />,
  },
  {
    title: 'Bantuan Darurat',
    path: '/bantuan-darurat',
    icon: <ShieldAlert size={iconSize} />,
  },
  {
    title: 'Customer Care',
    path: '/customer-care',
    icon: <Headphones size={iconSize} />,
  },
  {
    title: 'Repatriasi',
    path: '/repatriasi',
    icon: <RotateCcw size={iconSize} />,
  },
  // KONTEN
  {
    title: 'Cara Kerja',
    path: '/cara-kerja',
    icon: <ListOrdered size={iconSize} />,
  },
  {
    title: 'Solusi Lengkap',
    path: '/solusi-lengkap',
    icon: <Lightbulb size={iconSize} />,
  },
  // KEUANGAN
  {
    title: 'Paket & Pembayaran',
    path: '/paket',
    icon: <Package size={iconSize} />,
  },
  {
    title: 'Pembiayaan',
    path: '/pembiayaan',
    icon: <Wallet size={iconSize} />,
  },
  // SISTEM (Superadmin)
  {
    title: 'Laporan & Export',
    path: '/laporan',
    icon: <BarChart3 size={iconSize} />,
  },
  {
    title: 'Pengaturan',
    path: '/pengaturan',
    icon: <Settings size={iconSize} />,
  },
  {
    title: 'Kelola Admin',
    path: '/pengaturan/admin',
    icon: <UserCog size={iconSize} />,
  },
  {
    title: 'Notifikasi Broadcast',
    path: '/notifikasi',
    icon: <Bell size={iconSize} />,
  },
  {
    title: 'Audit Log',
    path: '/audit-log',
    icon: <ScrollText size={iconSize} />,
  },
];

const BaseLayout = ({ children }: TBaseLayout) => {
  return (
    <Sidebar dataSidebar={DataSidebar}>
      <div className="flex justify-end bg-neutral-100">
        <Navbar />
      </div>
      <section className="bg-neutral-100">
        <div className="absolute right-0 w-[calc(100%-250px)] pl-10 pt-[7%] bg-neutral-100">
          <div className="max-w-full min-h-screen mt-5 mb-16 pr-10 pl-5 bg-neutral-100">
            {children}
          </div>
        </div>
      </section>
    </Sidebar>
  );
};

export default BaseLayout;
