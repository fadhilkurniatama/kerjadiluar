# Admin Panel Phase 1: Setup & Fondasi

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor kg-admin menjadi admin panel kerjadiluar.id dengan layout, sidebar, auth, dan dashboard pipeline.

**Architecture:** Refactor existing kg-admin app. Hapus modul KampusGratis (user mahasiswa/dosen, pengajuan KRS, rencana studi, nilai, artikel). Ganti dengan shell admin kerjadiluar: sidebar baru, branding baru, dashboard dengan pipeline funnel peserta. Auth tetap pakai NextAuth dengan role ADMIN/SUPERADMIN.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, NextUI, Recoil, TanStack React Query, NextAuth.js, Axios, Recharts (untuk chart dashboard)

**Spec:** `docs/superpowers/specs/2026-03-13-kerjadiluar-prd.md`

---

## File Structure

### Files to KEEP as-is:
- `apps/kg-admin/config/apiConfig.ts` — API axios instance
- `apps/kg-admin/app/api/auth/[...nextauth]/` — Auth setup (minor edit)
- `apps/kg-admin/middleware.ts` — Route protection (update matchers)
- `apps/kg-admin/next.config.js` — Next config
- `apps/kg-admin/tsconfig.json` — TS config
- `apps/kg-admin/project.json` — Nx config

### Files to REFACTOR:
- `apps/kg-admin/app/layout.tsx` — Update metadata/branding
- `apps/kg-admin/app/utils/Provider.tsx` — Add Suspense
- `apps/kg-admin/components/sidebar/Sidebar.tsx` — New menu items, kerjadiluar branding
- `apps/kg-admin/components/navbar/Navbar.tsx` — Decouple width, add admin name
- `apps/kg-admin/modules/base/BaseLayout.tsx` — New sidebar menu data
- `apps/kg-admin/tailwind.config.js` — Update colors if needed

### Files to DELETE:
- `apps/kg-admin/modules/user/` — KampusGratis user management
- `apps/kg-admin/modules/article/` — KampusGratis articles
- `apps/kg-admin/modules/pengajuan/` — KampusGratis submissions
- `apps/kg-admin/modules/rencana-studi/` — KampusGratis study plan
- `apps/kg-admin/modules/nilai-sertifikat/` — KampusGratis grades
- `apps/kg-admin/modules/dashboard/` — KampusGratis dashboard
- `apps/kg-admin/hooks/user/` — KampusGratis user hooks
- `apps/kg-admin/hooks/article/` — KampusGratis article hooks
- `apps/kg-admin/hooks/pengajuan/` — KampusGratis submission hooks
- `apps/kg-admin/hooks/rencana-studi/` — KampusGratis study hooks
- `apps/kg-admin/hooks/nilai-sertifikat/` — KampusGratis grade hooks
- `apps/kg-admin/hooks/dashboard/` — KampusGratis dashboard hooks
- `apps/kg-admin/app/user/` — KampusGratis user pages
- `apps/kg-admin/app/sekilas-ilmu/` — KampusGratis article pages
- `apps/kg-admin/app/pengajuan/` — KampusGratis submission pages
- `apps/kg-admin/app/rencana-studi/` — KampusGratis study pages
- `apps/kg-admin/app/nilai/` — KampusGratis grade pages
- `apps/kg-admin/app/penyaluran-kerja/` — KampusGratis job placement pages
- `apps/kg-admin/app/acara-kampus/` — KampusGratis event pages
- `apps/kg-admin/app/konsultasi-layanan/` — KampusGratis consultation pages
- `apps/kg-admin/app/ruang-diskusi/` — KampusGratis discussion pages
- `apps/kg-admin/app/kalender/` — KampusGratis calendar pages

### Files to CREATE:
- `apps/kg-admin/app/dashboard/page.tsx` — New dashboard page
- `apps/kg-admin/modules/dashboard/module.tsx` — Dashboard module
- `apps/kg-admin/modules/dashboard/components/stat-card.tsx` — Stat card component
- `apps/kg-admin/modules/dashboard/components/pipeline-funnel.tsx` — Pipeline funnel chart
- `apps/kg-admin/modules/dashboard/components/recent-participants.tsx` — Recent participants table
- `apps/kg-admin/modules/dashboard/components/alert-panel.tsx` — Notifications/alerts
- `apps/kg-admin/hooks/dashboard/constant.ts` — Dashboard constants & mock data
- `apps/kg-admin/hooks/dashboard/hook.ts` — Dashboard hooks
- `apps/kg-admin/hooks/dashboard/request.ts` — Dashboard API requests
- `apps/kg-admin/hooks/dashboard/type.d.ts` — Dashboard types
- `apps/kg-admin/components/icons/` — New icons for kerjadiluar menu items

---

## Chunk 1: Cleanup & Branding

### Task 1: Delete KampusGratis modules

**Files:**
- Delete: `apps/kg-admin/modules/user/`
- Delete: `apps/kg-admin/modules/article/`
- Delete: `apps/kg-admin/modules/pengajuan/`
- Delete: `apps/kg-admin/modules/rencana-studi/`
- Delete: `apps/kg-admin/modules/nilai-sertifikat/`
- Delete: `apps/kg-admin/modules/dashboard/`

- [ ] **Step 1: Delete KampusGratis modules**

```bash
rm -rf apps/kg-admin/modules/user
rm -rf apps/kg-admin/modules/article
rm -rf apps/kg-admin/modules/pengajuan
rm -rf apps/kg-admin/modules/rencana-studi
rm -rf apps/kg-admin/modules/nilai-sertifikat
rm -rf apps/kg-admin/modules/dashboard
```

- [ ] **Step 2: Delete KampusGratis hooks**

```bash
rm -rf apps/kg-admin/hooks/user
rm -rf apps/kg-admin/hooks/article
rm -rf apps/kg-admin/hooks/pengajuan
rm -rf apps/kg-admin/hooks/rencana-studi
rm -rf apps/kg-admin/hooks/nilai-sertifikat
rm -rf apps/kg-admin/hooks/dashboard
```

- [ ] **Step 3: Delete KampusGratis pages**

```bash
rm -rf apps/kg-admin/app/user
rm -rf apps/kg-admin/app/sekilas-ilmu
rm -rf apps/kg-admin/app/pengajuan
rm -rf apps/kg-admin/app/rencana-studi
rm -rf apps/kg-admin/app/nilai
rm -rf apps/kg-admin/app/penyaluran-kerja
rm -rf apps/kg-admin/app/acara-kampus
rm -rf apps/kg-admin/app/konsultasi-layanan
rm -rf apps/kg-admin/app/ruang-diskusi
rm -rf apps/kg-admin/app/kalender
```

- [ ] **Step 4: Commit cleanup**

```bash
git add -A apps/kg-admin/
git commit -m "refactor(admin): remove KampusGratis modules, hooks, and pages"
```

---

### Task 2: Update branding & metadata

**Files:**
- Modify: `apps/kg-admin/app/layout.tsx`
- Modify: `apps/kg-admin/modules/base/BaseLayout.tsx`

- [ ] **Step 1: Update layout.tsx metadata**

In `apps/kg-admin/app/layout.tsx`, update the metadata:

```tsx
export const metadata: Metadata = {
  title: 'Kerjadiluar Admin',
  description: 'Admin Panel Kerjadiluar.id — Platform Penempatan Kerja Luar Negeri',
};
```

- [ ] **Step 2: Update BaseLayout sidebar data**

Replace the entire `DataSidebar` array in `apps/kg-admin/modules/base/BaseLayout.tsx` with kerjadiluar admin menu:

```tsx
const DataSidebar = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: <IconDashboard />,
  },
];
```

Remove all commented-out menu items. We will add new menu items in later phases as each module is built.

- [ ] **Step 3: Update sidebar logo/title**

In `apps/kg-admin/components/sidebar/Sidebar.tsx`, update the logo section to show "Kerjadiluar Admin" instead of "KampusGratis Admin". Find the logo/title element and replace:

```tsx
<div className="flex items-center gap-3 px-4 py-6">
  <span className="text-xl font-bold text-white">Kerjadiluar</span>
  <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded">Admin</span>
</div>
```

- [ ] **Step 4: Verify build**

```bash
npx nx build kg-admin 2>&1 | tail -20
```

Expected: Build may fail due to deleted imports. Fix any remaining imports in the next step.

- [ ] **Step 5: Fix broken imports**

After build, fix any files that still import deleted modules. Common locations:
- `apps/kg-admin/app/dashboard/page.tsx` — may reference old dashboard module
- `apps/kg-admin/app/page.tsx` — root page redirect

Root page (`apps/kg-admin/app/page.tsx`) should redirect to dashboard:

```tsx
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/dashboard');
}
```

Create a minimal dashboard page at `apps/kg-admin/app/dashboard/page.tsx`:

```tsx
export default function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-gray-500 mt-2">Selamat datang di Admin Panel Kerjadiluar.id</p>
    </div>
  );
}
```

- [ ] **Step 6: Verify build passes**

```bash
npx nx build kg-admin 2>&1 | tail -20
```

Expected: `Successfully ran target build for project kg-admin`

- [ ] **Step 7: Commit branding update**

```bash
git add -A apps/kg-admin/
git commit -m "refactor(admin): update branding to Kerjadiluar, add minimal dashboard"
```

---

## Chunk 2: Dashboard with Pipeline

### Task 3: Create dashboard types and mock data

**Files:**
- Create: `apps/kg-admin/hooks/dashboard/type.d.ts`
- Create: `apps/kg-admin/hooks/dashboard/constant.ts`

- [ ] **Step 1: Create dashboard types**

Create `apps/kg-admin/hooks/dashboard/type.d.ts`:

```typescript
export type TPipelineStage = {
  id: string;
  label: string;
  count: number;
  color: string;
};

export type TStatCard = {
  id: string;
  label: string;
  value: number;
  change: number; // percentage change from previous period
  icon: string;
};

export type TRecentParticipant = {
  id: string;
  name: string;
  email: string;
  stage: string;
  country: string;
  registeredAt: string;
  paket: string;
};

export type TAlert = {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
};

export type TDashboardData = {
  stats: TStatCard[];
  pipeline: TPipelineStage[];
  recentParticipants: TRecentParticipant[];
  alerts: TAlert[];
};
```

- [ ] **Step 2: Create mock data constants**

Create `apps/kg-admin/hooks/dashboard/constant.ts`:

```typescript
import { TDashboardData } from './type';

export const MOCK_DASHBOARD: TDashboardData = {
  stats: [
    { id: '1', label: 'Total Peserta', value: 150, change: 12.5, icon: 'users' },
    { id: '2', label: 'Lowongan Aktif', value: 24, change: 8.3, icon: 'briefcase' },
    { id: '3', label: 'Visa Dalam Proses', value: 18, change: -5.2, icon: 'file-text' },
    { id: '4', label: 'Sudah Berangkat', value: 20, change: 15.0, icon: 'plane' },
  ],
  pipeline: [
    { id: 'registered', label: 'Terdaftar', count: 150, color: '#6366f1' },
    { id: 'verified', label: 'Terverifikasi', count: 120, color: '#8b5cf6' },
    { id: 'trained', label: 'Lulus Pelatihan', count: 90, color: '#a855f7' },
    { id: 'certified', label: 'Tersertifikasi', count: 80, color: '#d946ef' },
    { id: 'selected', label: 'Lolos Seleksi', count: 55, color: '#ec4899' },
    { id: 'interviewed', label: 'Lulus Wawancara', count: 45, color: '#f43f5e' },
    { id: 'visa_approved', label: 'Visa Approved', count: 40, color: '#ef4444' },
    { id: 'financed', label: 'Pembiayaan OK', count: 35, color: '#f97316' },
    { id: 'ready', label: 'Siap Berangkat', count: 28, color: '#eab308' },
    { id: 'contracted', label: 'Kontrak Aktif', count: 25, color: '#84cc16' },
    { id: 'departed', label: 'Sudah Berangkat', count: 20, color: '#22c55e' },
  ],
  recentParticipants: [
    {
      id: '1',
      name: 'Ahmad Rizky',
      email: 'ahmad@email.com',
      stage: 'Terverifikasi',
      country: 'Jepang',
      registeredAt: '2026-03-12',
      paket: 'Skilled Worker',
    },
    {
      id: '2',
      name: 'Siti Nurhaliza',
      email: 'siti@email.com',
      stage: 'Lulus Pelatihan',
      country: 'Korea Selatan',
      registeredAt: '2026-03-11',
      paket: 'Mahasiswa',
    },
    {
      id: '3',
      name: 'Budi Santoso',
      email: 'budi@email.com',
      stage: 'Terdaftar',
      country: 'Jepang',
      registeredAt: '2026-03-13',
      paket: 'Gratis',
    },
    {
      id: '4',
      name: 'Dewi Lestari',
      email: 'dewi@email.com',
      stage: 'Visa Approved',
      country: 'Korea Selatan',
      registeredAt: '2026-03-08',
      paket: 'Skilled Worker',
    },
    {
      id: '5',
      name: 'Eko Prasetyo',
      email: 'eko@email.com',
      stage: 'Lulus Wawancara',
      country: 'Jepang',
      registeredAt: '2026-03-10',
      paket: 'Mahasiswa',
    },
  ],
  alerts: [
    {
      id: '1',
      type: 'warning',
      title: '5 Dokumen Menunggu Verifikasi',
      message: 'Ada 5 peserta baru yang sudah upload dokumen dan menunggu review.',
      timestamp: '2026-03-13T08:30:00',
    },
    {
      id: '2',
      type: 'info',
      title: '3 Wawancara Dijadwalkan Hari Ini',
      message: 'Ahmad, Siti, dan Dewi memiliki jadwal wawancara hari ini.',
      timestamp: '2026-03-13T07:00:00',
    },
    {
      id: '3',
      type: 'success',
      title: '2 Visa Baru Approved',
      message: 'Visa untuk Eko dan Rina telah disetujui oleh kedutaan.',
      timestamp: '2026-03-12T16:00:00',
    },
  ],
};
```

- [ ] **Step 3: Commit types and mock data**

```bash
git add apps/kg-admin/hooks/dashboard/
git commit -m "feat(admin): add dashboard types and mock data"
```

---

### Task 4: Create dashboard hook and request

**Files:**
- Create: `apps/kg-admin/hooks/dashboard/request.ts`
- Create: `apps/kg-admin/hooks/dashboard/hook.ts`
- Create: `apps/kg-admin/hooks/dashboard/index.ts`

- [ ] **Step 1: Create dashboard request**

Create `apps/kg-admin/hooks/dashboard/request.ts`:

```typescript
import { TDashboardData } from './type';
import { MOCK_DASHBOARD } from './constant';

// TODO: Replace with real API calls when backend is ready
// import { api } from '../../config/apiConfig';

export const getDashboardData = async (): Promise<TDashboardData> => {
  // Uncomment when API is ready:
  // const { data } = await api.get('/admin/dashboard');
  // return data.data;

  // Mock data for now:
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DASHBOARD), 500);
  });
};
```

- [ ] **Step 2: Create dashboard hook**

Create `apps/kg-admin/hooks/dashboard/hook.ts`:

```typescript
import { useQuery } from '@tanstack/react-query';
import { getDashboardData } from './request';

export const useDashboard = () =>
  useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: getDashboardData,
  });
```

- [ ] **Step 3: Create index barrel export**

Create `apps/kg-admin/hooks/dashboard/index.ts`:

```typescript
export { useDashboard } from './hook';
export type {
  TDashboardData,
  TPipelineStage,
  TStatCard,
  TRecentParticipant,
  TAlert,
} from './type';
```

- [ ] **Step 4: Commit**

```bash
git add apps/kg-admin/hooks/dashboard/
git commit -m "feat(admin): add dashboard hook and request with mock data"
```

---

### Task 5: Create dashboard components

**Files:**
- Create: `apps/kg-admin/modules/dashboard/components/stat-card.tsx`
- Create: `apps/kg-admin/modules/dashboard/components/pipeline-funnel.tsx`
- Create: `apps/kg-admin/modules/dashboard/components/recent-participants.tsx`
- Create: `apps/kg-admin/modules/dashboard/components/alert-panel.tsx`

- [ ] **Step 1: Create StatCard component**

Create `apps/kg-admin/modules/dashboard/components/stat-card.tsx`:

```tsx
'use client';

import { FC } from 'react';
import { TStatCard } from '../../../hooks/dashboard';
import { Users, Briefcase, FileText, Plane } from 'lucide-react';

const iconMap: Record<string, FC<{ className?: string }>> = {
  users: Users,
  briefcase: Briefcase,
  'file-text': FileText,
  plane: Plane,
};

type Props = {
  stat: TStatCard;
};

export const StatCard: FC<Props> = ({ stat }) => {
  const Icon = iconMap[stat.icon] || Users;
  const isPositive = stat.change >= 0;

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
          <Icon className="w-6 h-6 text-red-600" />
        </div>
        <span
          className={`text-sm font-medium px-2 py-1 rounded-full ${
            isPositive
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {isPositive ? '+' : ''}
          {stat.change}%
        </span>
      </div>
      <p className="text-3xl font-bold text-neutral-900">{stat.value}</p>
      <p className="text-sm text-neutral-500 mt-1">{stat.label}</p>
    </div>
  );
};
```

- [ ] **Step 2: Create PipelineFunnel component**

Create `apps/kg-admin/modules/dashboard/components/pipeline-funnel.tsx`:

```tsx
'use client';

import { FC } from 'react';
import { TPipelineStage } from '../../../hooks/dashboard';

type Props = {
  pipeline: TPipelineStage[];
};

export const PipelineFunnel: FC<Props> = ({ pipeline }) => {
  const maxCount = pipeline[0]?.count || 1;

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-6">
        Pipeline Peserta
      </h2>
      <div className="space-y-3">
        {pipeline.map((stage) => {
          const percentage = (stage.count / maxCount) * 100;
          return (
            <div key={stage.id} className="flex items-center gap-4">
              <div className="w-36 text-sm text-neutral-600 text-right shrink-0">
                {stage.label}
              </div>
              <div className="flex-1 h-8 bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full flex items-center justify-end pr-3 transition-all duration-500"
                  style={{
                    width: `${Math.max(percentage, 8)}%`,
                    backgroundColor: stage.color,
                  }}
                >
                  <span className="text-xs font-bold text-white">
                    {stage.count}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
```

- [ ] **Step 3: Create RecentParticipants component**

Create `apps/kg-admin/modules/dashboard/components/recent-participants.tsx`:

```tsx
'use client';

import { FC } from 'react';
import { TRecentParticipant } from '../../../hooks/dashboard';

type Props = {
  participants: TRecentParticipant[];
};

const stageBadgeColor: Record<string, string> = {
  Terdaftar: 'bg-indigo-100 text-indigo-700',
  Terverifikasi: 'bg-purple-100 text-purple-700',
  'Lulus Pelatihan': 'bg-fuchsia-100 text-fuchsia-700',
  Tersertifikasi: 'bg-pink-100 text-pink-700',
  'Lolos Seleksi': 'bg-rose-100 text-rose-700',
  'Lulus Wawancara': 'bg-red-100 text-red-700',
  'Visa Approved': 'bg-orange-100 text-orange-700',
  'Siap Berangkat': 'bg-yellow-100 text-yellow-700',
  'Sudah Berangkat': 'bg-green-100 text-green-700',
};

export const RecentParticipants: FC<Props> = ({ participants }) => {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-neutral-900">
          Peserta Terbaru
        </h2>
        <button className="text-sm text-red-600 hover:text-red-700 font-medium">
          Lihat Semua →
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-200">
              <th className="text-left py-3 px-2 text-neutral-500 font-medium">Nama</th>
              <th className="text-left py-3 px-2 text-neutral-500 font-medium">Tahap</th>
              <th className="text-left py-3 px-2 text-neutral-500 font-medium">Negara</th>
              <th className="text-left py-3 px-2 text-neutral-500 font-medium">Paket</th>
              <th className="text-left py-3 px-2 text-neutral-500 font-medium">Terdaftar</th>
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => (
              <tr
                key={p.id}
                className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors"
              >
                <td className="py-3 px-2">
                  <div>
                    <p className="font-medium text-neutral-900">{p.name}</p>
                    <p className="text-xs text-neutral-400">{p.email}</p>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      stageBadgeColor[p.stage] || 'bg-neutral-100 text-neutral-700'
                    }`}
                  >
                    {p.stage}
                  </span>
                </td>
                <td className="py-3 px-2 text-neutral-600">
                  {p.country === 'Jepang' ? '🇯🇵' : '🇰🇷'} {p.country}
                </td>
                <td className="py-3 px-2 text-neutral-600">{p.paket}</td>
                <td className="py-3 px-2 text-neutral-400">{p.registeredAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
```

- [ ] **Step 4: Create AlertPanel component**

Create `apps/kg-admin/modules/dashboard/components/alert-panel.tsx`:

```tsx
'use client';

import { FC } from 'react';
import { TAlert } from '../../../hooks/dashboard';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

type Props = {
  alerts: TAlert[];
};

const alertConfig = {
  info: { icon: Info, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700' },
  warning: { icon: AlertTriangle, bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700' },
  success: { icon: CheckCircle, bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700' },
  error: { icon: XCircle, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700' },
};

export const AlertPanel: FC<Props> = ({ alerts }) => {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-4">
        Notifikasi
      </h2>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const config = alertConfig[alert.type];
          const Icon = config.icon;
          return (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-4 rounded-lg border ${config.bg} ${config.border}`}
            >
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${config.text}`} />
              <div>
                <p className={`font-medium text-sm ${config.text}`}>
                  {alert.title}
                </p>
                <p className="text-xs text-neutral-600 mt-1">
                  {alert.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
```

- [ ] **Step 5: Commit dashboard components**

```bash
git add apps/kg-admin/modules/dashboard/
git commit -m "feat(admin): add dashboard components (stat cards, pipeline, participants, alerts)"
```

---

### Task 6: Create dashboard module and page

**Files:**
- Create: `apps/kg-admin/modules/dashboard/module.tsx`
- Modify: `apps/kg-admin/app/dashboard/page.tsx`

- [ ] **Step 1: Create dashboard module**

Create `apps/kg-admin/modules/dashboard/module.tsx`:

```tsx
'use client';

import { useDashboard } from '../../hooks/dashboard';
import { StatCard } from './components/stat-card';
import { PipelineFunnel } from './components/pipeline-funnel';
import { RecentParticipants } from './components/recent-participants';
import { AlertPanel } from './components/alert-panel';

export const DashboardModule = () => {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-neutral-200 h-32 rounded-xl" />
          ))}
        </div>
        <div className="bg-neutral-200 h-96 rounded-xl" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500 mt-1">
          Overview platform Kerjadiluar.id
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Pipeline + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PipelineFunnel pipeline={data.pipeline} />
        </div>
        <div>
          <AlertPanel alerts={data.alerts} />
        </div>
      </div>

      {/* Recent Participants */}
      <RecentParticipants participants={data.recentParticipants} />
    </div>
  );
};
```

- [ ] **Step 2: Update dashboard page**

Update `apps/kg-admin/app/dashboard/page.tsx`:

```tsx
import BaseLayout from '../../modules/base/BaseLayout';
import { DashboardModule } from '../../modules/dashboard/module';

export default function DashboardPage() {
  return (
    <BaseLayout>
      <DashboardModule />
    </BaseLayout>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
npx nx build kg-admin 2>&1 | tail -20
```

Expected: `Successfully ran target build for project kg-admin`

- [ ] **Step 4: Commit**

```bash
git add apps/kg-admin/modules/dashboard/ apps/kg-admin/app/dashboard/
git commit -m "feat(admin): add dashboard module with pipeline funnel, stats, and recent participants"
```

---

## Chunk 3: Verify & Polish

### Task 7: Install lucide-react if not present

**Files:**
- Modify: `package.json` (if needed)

- [ ] **Step 1: Check if lucide-react is installed**

```bash
grep "lucide-react" package.json
```

If not present:

```bash
yarn add lucide-react
```

- [ ] **Step 2: Commit if dependency added**

```bash
git add package.json yarn.lock
git commit -m "chore: add lucide-react dependency"
```

---

### Task 8: Final build and verification

- [ ] **Step 1: Full build kg-admin**

```bash
npx nx build kg-admin 2>&1 | tail -30
```

Expected: Build succeeds with no errors.

- [ ] **Step 2: Run dev server to visually verify**

```bash
npx nx serve kg-admin
```

Open `http://localhost:4201` (or whatever port). Verify:
- Redirects to `/dashboard`
- Sidebar shows "Kerjadiluar" branding with "Dashboard" menu item
- Dashboard shows 4 stat cards
- Pipeline funnel chart shows 11 stages
- Recent participants table shows 5 rows
- Alert panel shows 3 notifications

- [ ] **Step 3: Final commit if any fixes needed**

```bash
git add -A apps/kg-admin/
git commit -m "fix(admin): polish dashboard layout and fix build issues"
```
