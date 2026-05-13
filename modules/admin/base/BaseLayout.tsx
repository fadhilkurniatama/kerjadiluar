'use client';

import Sidebar from '@/components/admin/sidebar/Sidebar';
import React from 'react';
import Navbar from '@/components/admin/navbar/Navbar';
import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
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
  LayoutList,
} from 'lucide-react';
import { RBAC_MAP } from '@/types/rbac';
import type { AdminRole } from '@/types/roles';

const iconSize = 18;

type SidebarItemConfig = {
  title: string;
  path: string;
  module: string;
  icon: React.ReactNode;
  category: string;
};

export const ALL_SIDEBAR_ITEMS: SidebarItemConfig[] = [
  // UTAMA
  {
    title: 'Dashboard',
    path: '/admin/dashboard',
    module: 'dashboard',
    icon: <LayoutDashboard size={iconSize} />,
    category: 'UTAMA',
  },
  {
    title: 'Peserta',
    path: '/admin/peserta',
    module: 'peserta',
    icon: <Users size={iconSize} />,
    category: 'UTAMA',
  },

  // KELOLA DATA
  {
    title: 'Lowongan',
    path: '/admin/lowongan',
    module: 'lowongan',
    icon: <Briefcase size={iconSize} />,
    category: 'KELOLA DATA',
  },
  {
    title: 'Lamaran',
    path: '/admin/lamaran',
    module: 'lamaran',
    icon: <FileText size={iconSize} />,
    category: 'KELOLA DATA',
  },
  {
    title: 'Matching & CV',
    path: '/admin/matching',
    module: 'matching',
    icon: <GitCompare size={iconSize} />,
    category: 'KELOLA DATA',
  },
  {
    title: 'Rekrutmen Mitra',
    path: '/admin/rekrutmen',
    module: 'rekrutmen',
    icon: <Handshake size={iconSize} />,
    category: 'KELOLA DATA',
  },

  // PELATIHAN & TES
  {
    title: 'Pelatihan',
    path: '/admin/pelatihan',
    module: 'pelatihan',
    icon: <GraduationCap size={iconSize} />,
    category: 'PELATIHAN & TES',
  },
  {
    title: 'Program Persiapan',
    path: '/admin/program-persiapan',
    module: 'program-persiapan',
    icon: <BookOpen size={iconSize} />,
    category: 'PELATIHAN & TES',
  },
  {
    title: 'Tes & Sertifikasi',
    path: '/admin/tes-sertifikasi',
    module: 'tes-sertifikasi',
    icon: <ClipboardCheck size={iconSize} />,
    category: 'PELATIHAN & TES',
  },
  {
    title: 'Pembekalan',
    path: '/admin/pembekalan',
    module: 'pembekalan',
    icon: <BookMarked size={iconSize} />,
    category: 'PELATIHAN & TES',
  },

  // PROSES
  {
    title: 'Wawancara',
    path: '/admin/wawancara',
    module: 'wawancara',
    icon: <Video size={iconSize} />,
    category: 'PROSES',
  },
  {
    title: 'Kontrak',
    path: '/admin/kontrak',
    module: 'kontrak',
    icon: <FileSignature size={iconSize} />,
    category: 'PROSES',
  },
  {
    title: 'Visa & Perizinan',
    path: '/admin/visa',
    module: 'visa',
    icon: <FileText size={iconSize} />,
    category: 'PROSES',
  },
  {
    title: 'Akomodasi',
    path: '/admin/akomodasi',
    module: 'akomodasi',
    icon: <Home size={iconSize} />,
    category: 'PROSES',
  },
  {
    title: 'Perjalanan',
    path: '/admin/perjalanan',
    module: 'perjalanan',
    icon: <Plane size={iconSize} />,
    category: 'PROSES',
  },

  // KEUANGAN
  {
    title: 'Paket & Pembayaran',
    path: '/admin/paket',
    module: 'paket',
    icon: <Package size={iconSize} />,
    category: 'KEUANGAN',
  },
  {
    title: 'Pembiayaan',
    path: '/admin/pembiayaan',
    module: 'pembiayaan',
    icon: <Wallet size={iconSize} />,
    category: 'KEUANGAN',
  },

  // SUPPORT
  {
    title: 'Komunitas',
    path: '/admin/komunitas',
    module: 'komunitas',
    icon: <Users2 size={iconSize} />,
    category: 'SUPPORT',
  },
  {
    title: 'Konten',
    path: '/admin/konten',
    module: 'konten',
    icon: <LayoutList size={iconSize} />,
    category: 'SUPPORT',
  },
  {
    title: 'Bantuan Darurat',
    path: '/admin/bantuan-darurat',
    module: 'bantuan-darurat',
    icon: <ShieldAlert size={iconSize} />,
    category: 'SUPPORT',
  },
  {
    title: 'Customer Care',
    path: '/admin/customer-care',
    module: 'customer-care',
    icon: <Headphones size={iconSize} />,
    category: 'SUPPORT',
  },
  {
    title: 'Repatriasi',
    path: '/admin/repatriasi',
    module: 'repatriasi',
    icon: <RotateCcw size={iconSize} />,
    category: 'SUPPORT',
  },

  // SISTEM (Superadmin only)
  {
    title: 'Laporan & Export',
    path: '/admin/laporan',
    module: 'laporan',
    icon: <BarChart3 size={iconSize} />,
    category: 'SISTEM',
  },
  {
    title: 'Pengaturan',
    path: '/admin/pengaturan',
    module: 'pengaturan',
    icon: <Settings size={iconSize} />,
    category: 'SISTEM',
  },
  {
    title: 'Kelola Admin',
    path: '/admin/kelola-admin',
    module: 'kelola-admin',
    icon: <UserCog size={iconSize} />,
    category: 'SISTEM',
  },
  {
    title: 'Notifikasi Broadcast',
    path: '/admin/notifikasi',
    module: 'notifikasi',
    icon: <Bell size={iconSize} />,
    category: 'SISTEM',
  },
  {
    title: 'Audit Log',
    path: '/admin/audit-log',
    module: 'audit-log',
    icon: <ScrollText size={iconSize} />,
    category: 'SISTEM',
  },
];

function getSidebarForRole(role: AdminRole) {
  const filtered = ALL_SIDEBAR_ITEMS.filter((item) => {
    const perms = RBAC_MAP[item.module];
    if (!perms) return false;
    return perms[role] !== 'none';
  });

  // Group by category
  const categories: { title: string; items: any[] }[] = [];
  filtered.forEach((item) => {
    let cat = categories.find((c) => c.title === item.category);
    if (!cat) {
      cat = { title: item.category, items: [] };
      categories.push(cat);
    }
    cat.items.push({ title: item.title, path: item.path, icon: item.icon });
  });

  return categories;
}

const BaseLayout = ({ children }: { children: React.ReactNode }) => {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  // Don't show sidebar/navbar on login page if it's under /admin/auth
  if (pathname.startsWith('/admin/auth')) {
    return <>{children}</>;
  }

  const role = ((session?.user as any)?.role as AdminRole) || 'admin';
  const categories = getSidebarForRole(role);

  return (
    <Sidebar dataSidebar={categories}>
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
          <div className="max-w-7xl mx-auto min-h-full">{children}</div>
        </main>
      </div>
    </Sidebar>
  );
};

export default BaseLayout;
