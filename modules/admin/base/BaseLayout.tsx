'use client';

import Sidebar from '@/components/admin/sidebar/Sidebar';
import React from 'react';
import Navbar from '@/components/admin/navbar/Navbar';
import { useSession } from 'next-auth/react';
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
  Package,
  Wallet,
  BarChart3,
  Settings,
  UserCog,
  Bell,
  ScrollText,
} from 'lucide-react';
import { RBAC_MAP } from '@/types/rbac';
import type { AdminRole } from '@/types/roles';

const iconSize = 18;

type SidebarItemConfig = {
  title: string;
  path: string;
  module: string;
  icon: React.ReactNode;
};

const ALL_SIDEBAR_ITEMS: SidebarItemConfig[] = [
  // UTAMA
  { title: 'Dashboard', path: '/admin/dashboard', module: 'dashboard', icon: <LayoutDashboard size={iconSize} /> },
  { title: 'Peserta', path: '/admin/peserta', module: 'peserta', icon: <Users size={iconSize} /> },
  // KELOLA DATA
  { title: 'Lowongan', path: '/admin/lowongan', module: 'lowongan', icon: <Briefcase size={iconSize} /> },
  { title: 'Matching & CV', path: '/admin/matching', module: 'matching', icon: <GitCompare size={iconSize} /> },
  { title: 'Rekrutmen Mitra', path: '/admin/rekrutmen', module: 'rekrutmen', icon: <Handshake size={iconSize} /> },
  // PELATIHAN & TES
  { title: 'Pelatihan', path: '/admin/pelatihan', module: 'pelatihan', icon: <GraduationCap size={iconSize} /> },
  { title: 'Program Persiapan', path: '/admin/program-persiapan', module: 'program-persiapan', icon: <BookOpen size={iconSize} /> },
  { title: 'Tes & Sertifikasi', path: '/admin/tes-sertifikasi', module: 'tes-sertifikasi', icon: <ClipboardCheck size={iconSize} /> },
  { title: 'Pembekalan', path: '/admin/pembekalan', module: 'pembekalan', icon: <BookMarked size={iconSize} /> },
  // PROSES
  { title: 'Wawancara', path: '/admin/wawancara', module: 'wawancara', icon: <Video size={iconSize} /> },
  { title: 'Kontrak', path: '/admin/kontrak', module: 'kontrak', icon: <FileSignature size={iconSize} /> },
  { title: 'Visa & Perizinan', path: '/admin/visa', module: 'visa', icon: <FileText size={iconSize} /> },
  { title: 'Akomodasi', path: '/admin/akomodasi', module: 'akomodasi', icon: <Home size={iconSize} /> },
  { title: 'Perjalanan', path: '/admin/perjalanan', module: 'perjalanan', icon: <Plane size={iconSize} /> },
  // KEUANGAN
  { title: 'Paket & Pembayaran', path: '/admin/paket', module: 'paket', icon: <Package size={iconSize} /> },
  { title: 'Pembiayaan', path: '/admin/pembiayaan', module: 'pembiayaan', icon: <Wallet size={iconSize} /> },
  // SUPPORT
  { title: 'Komunitas', path: '/admin/komunitas', module: 'komunitas', icon: <Users2 size={iconSize} /> },
  { title: 'Bantuan Darurat', path: '/admin/bantuan-darurat', module: 'bantuan-darurat', icon: <ShieldAlert size={iconSize} /> },
  { title: 'Customer Care', path: '/admin/customer-care', module: 'customer-care', icon: <Headphones size={iconSize} /> },
  { title: 'Repatriasi', path: '/admin/repatriasi', module: 'repatriasi', icon: <RotateCcw size={iconSize} /> },
  // SISTEM (Superadmin only)
  { title: 'Laporan & Export', path: '/admin/laporan', module: 'laporan', icon: <BarChart3 size={iconSize} /> },
  { title: 'Pengaturan', path: '/admin/pengaturan', module: 'pengaturan', icon: <Settings size={iconSize} /> },
  { title: 'Kelola Admin', path: '/admin/kelola-admin', module: 'kelola-admin', icon: <UserCog size={iconSize} /> },
  { title: 'Notifikasi Broadcast', path: '/admin/notifikasi', module: 'notifikasi', icon: <Bell size={iconSize} /> },
  { title: 'Audit Log', path: '/admin/audit-log', module: 'audit-log', icon: <ScrollText size={iconSize} /> },
];

function getSidebarForRole(role: AdminRole) {
  return ALL_SIDEBAR_ITEMS.filter((item) => {
    const perms = RBAC_MAP[item.module];
    if (!perms) return false;
    return perms[role] !== 'none';
  }).map(({ title, path, icon }) => ({ title, path, icon }));
}

const BaseLayout = ({ children }: { children: React.ReactNode }) => {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role as AdminRole || 'admin';
  const dataSidebar = getSidebarForRole(role);

  return (
    <Sidebar dataSidebar={dataSidebar}>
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
