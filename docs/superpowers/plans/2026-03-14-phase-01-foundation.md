# Phase 1: Foundation & Migration — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate from KampusGratis (`kg`) to Kerjadiluar (`kd`), cleanup irrelevant modules, setup branding, auth flow, shared types, and admin CRUD pattern foundation.

**Architecture:** Nx monorepo rename + cleanup. Preserve shared libs. Setup new admin sidebar structure. Establish reusable patterns for all subsequent phases.

**Tech Stack:** Next.js 14, TypeScript 5.1, Recoil, TanStack React Query 4, NextAuth.js, Tailwind CSS 3 + NextUI 2, Lucide React, React Hook Form + Zod

**Spec:** `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md` (Sections 1-3, 4.3, 6.1, 7.0, 11.4)

---

## File Structure Overview

```
apps/kd/                          (renamed from apps/kg/)
├── app/
│   ├── layout.tsx                (update metadata + branding)
│   ├── page.tsx                  (redirect to /landing or /dashboard)
│   ├── auth/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── verify-email/page.tsx
│   └── api/auth/[...nextauth]/
│       └── options.ts            (update callbacks, add email verify)
├── context/provider.tsx          (keep, update imports)
├── components/layouts/           (update branding)
└── modules/                      (cleaned up)

apps/kd-admin/                    (renamed from apps/kg-admin/)
├── app/
│   ├── layout.tsx                (update metadata)
│   ├── page.tsx                  (redirect to /dashboard)
│   └── dashboard/page.tsx        (placeholder)
├── modules/base/
│   └── BaseLayout.tsx            (new sidebar with all menu groups)
├── components/sidebar/
│   └── Sidebar.tsx               (update branding)
└── types/
    └── rbac.ts                   (role permissions)

libs/
├── types/
│   └── src/
│       ├── pipeline.ts           (pipeline types + constants)
│       ├── roles.ts              (role types)
│       └── common.ts             (shared interfaces)
└── components/
    └── molecules/
        └── admin-table/          (reusable admin table pattern)
```

---

## Chunk 1: Rename & Cleanup

### Task 1: Rename apps/kg → apps/kd

**Files:**
- Modify: `apps/kg/` → `apps/kd/` (directory rename)
- Modify: `apps/kg-admin/` → `apps/kd-admin/` (directory rename)
- Modify: `nx.json`
- Modify: `workspace.json` or `project.json` (both apps)
- Modify: `tsconfig.base.json`
- Modify: `package.json` (scripts)

- [ ] **Step 1: Rename app directories**

```bash
mv apps/kg apps/kd
mv apps/kg-admin apps/kd-admin
```

- [ ] **Step 2: Update Nx project config for kd**

Update `apps/kd/project.json`:
- Change `"name": "kg"` → `"name": "kd"`
- Change all `dist/apps/kg` → `dist/apps/kd`
- Change all references from `kg` to `kd`

- [ ] **Step 3: Update Nx project config for kd-admin**

Update `apps/kd-admin/project.json`:
- Change `"name": "kg-admin"` → `"name": "kd-admin"`
- Change all `dist/apps/kg-admin` → `dist/apps/kd-admin`

- [ ] **Step 4: Update tsconfig.base.json path aliases**

```json
{
  "paths": {
    "@kampus-gratis/apps/kd/*": ["apps/kd/*"],
    "@kampus-gratis/components/atoms": ["libs/components/atoms/src/index.ts"],
    "@kampus-gratis/components/molecules": ["libs/components/molecules/src/index.ts"],
    "@kampus-gratis/components/organisms": ["libs/components/organisms/src/index.ts"],
    "@kampus-gratis/modules": ["libs/modules/src/index.ts"],
    "@kampus-gratis/utils": ["libs/utils/src/index.ts"]
  }
}
```

Note: Keep `@kampus-gratis` prefix for now (renaming all imports is a separate large task). Only update the `apps/kg/*` → `apps/kd/*` path.

- [ ] **Step 5: Update package.json scripts**

```json
{
  "scripts": {
    "kd:serve": "nx serve kd",
    "kd:build": "nx build kd",
    "kd:lint": "nx lint kd",
    "kd-admin:serve": "nx serve kd-admin",
    "kd-admin:build": "nx build kd-admin",
    "kd-admin:lint": "nx lint kd-admin"
  }
}
```

Keep old `kg:*` scripts as aliases temporarily for backward compatibility.

- [ ] **Step 6: Verify build succeeds**

```bash
yarn kd:build
yarn kd-admin:build
```

Expected: Both builds succeed without errors.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: rename apps/kg to apps/kd and apps/kg-admin to apps/kd-admin"
```

---

### Task 2: Cleanup KampusGratis modules from kd-admin

**Files:**
- Delete: `apps/kd-admin/modules/article/`
- Delete: `apps/kd-admin/modules/nilai-sertifikat/`
- Delete: `apps/kd-admin/modules/pengajuan/`
- Delete: `apps/kd-admin/modules/rencana-studi/`
- Delete: `apps/kd-admin/modules/user/`
- Delete: `apps/kd-admin/hooks/article/`
- Delete: `apps/kd-admin/hooks/nilai-sertifikat/`
- Delete: `apps/kd-admin/hooks/pengajuan/`
- Delete: `apps/kd-admin/hooks/rencana-studi/`
- Delete: `apps/kd-admin/hooks/user/`
- Delete: `apps/kd-admin/app/acara-kampus/`
- Delete: `apps/kd-admin/app/kalender/`
- Delete: `apps/kd-admin/app/konsultasi-layanan/`
- Delete: `apps/kd-admin/app/nilai/`
- Delete: `apps/kd-admin/app/pengajuan/`
- Delete: `apps/kd-admin/app/penyaluran-kerja/`
- Delete: `apps/kd-admin/app/rencana-studi/`
- Delete: `apps/kd-admin/app/ruang-diskusi/`
- Delete: `apps/kd-admin/app/sekilas-ilmu/`
- Delete: `apps/kd-admin/app/user/`
- Modify: `apps/kd-admin/modules/base/BaseLayout.tsx` (remove old menu items)

- [ ] **Step 1: Delete irrelevant admin modules**

```bash
rm -rf apps/kd-admin/modules/{article,nilai-sertifikat,pengajuan,rencana-studi,user}
```

- [ ] **Step 2: Delete irrelevant admin hooks**

```bash
rm -rf apps/kd-admin/hooks/{article,nilai-sertifikat,pengajuan,rencana-studi,user}
```

- [ ] **Step 3: Delete irrelevant admin app pages**

```bash
rm -rf apps/kd-admin/app/{acara-kampus,kalender,konsultasi-layanan,nilai,pengajuan,penyaluran-kerja,rencana-studi,ruang-diskusi,sekilas-ilmu,user}
```

- [ ] **Step 4: Clean BaseLayout.tsx — remove old DataSidebar items**

Open `apps/kd-admin/modules/base/BaseLayout.tsx` and remove all menu items referencing deleted modules. Leave only Dashboard for now.

- [ ] **Step 5: Fix any broken imports**

```bash
yarn kd-admin:build 2>&1 | grep "Module not found"
```

Fix each broken import by removing the import line or updating the reference.

- [ ] **Step 6: Verify build**

```bash
yarn kd-admin:build
```

Expected: Build succeeds.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: cleanup KampusGratis modules from kd-admin"
```

---

### Task 3: Cleanup KampusGratis modules from kd (user app)

**Files:**
- Delete irrelevant modules from `apps/kd/modules/` (acara-kampus, article, bootcamp, donasi, inbox, kepustakaan, konsultasi-dan-layanan, konversi, menjadi-pengajar, mitra, nilai-dan-sertifikat, panduan, penyalurankerja, ruang-diskusi, sekilas-ilmu, dll)
- Delete corresponding hooks from `apps/kd/hooks/`
- Delete corresponding app pages from `apps/kd/app/`
- Keep: auth, landing-page, lowongan-diluar, pelatihan, rekrutmen-kerjasama, program-persiapan, tes-sertifikasi, wawancara-persetujuan, solusi-lengkap, visa-izin-tinggal, pendampingan-tempat-tinggal, pilihan-paket, cara-daftar, administrasi, perjalanan-asuransi, pembekalan-kerja, pembiayaan, penutupan-kontrak, manajemen-komunitas, bantuan-darurat

- [ ] **Step 1: Identify modules to keep vs delete**

Keep list (modules relevant to Kerjadiluar):
```
auth, landing-page, lowongan-diluar, rekrutmen-kerjasama, program-persiapan,
pelatihan, tes-sertifikasi, wawancara-persetujuan, solusi-lengkap,
visa-izin-tinggal, pendampingan-tempat-tinggal, pilihan-paket, cara-daftar,
administrasi, perjalanan-asuransi, pembekalan-kerja, pembiayaan,
penutupan-kontrak, manajemen-komunitas, bantuan-darurat
```

Delete everything else from modules/, hooks/, and app/ that is NOT in the keep list.

- [ ] **Step 2: Delete irrelevant modules**

```bash
# Delete modules NOT in keep list
cd apps/kd
rm -rf modules/{acara-kampus,article,bootcamp,donasi,inbox,kepustakaan,konsultasi-dan-layanan,konversi,menjadi-pengajar,mitra,nilai-dan-sertifikat,panduan,penyalurankerja,ruang-diskusi,sekilas-ilmu}
```

- [ ] **Step 3: Delete corresponding hooks**

```bash
rm -rf hooks/{acarakampus,article,asesmen,assigment,bootcamp,drill-simulasi,hubungi-kami,kalenderku,konversi,leaderboard,live-mentoring,mystudy,penyalurankerja}
```

- [ ] **Step 4: Delete corresponding app pages**

```bash
rm -rf app/{acara-kampus,assesmen-dan-uji-kompetensi,bootcamp,donasi,inbox,kepustakaan,konsultasi-dan-layanan,konversi,menjadi-pengajar,mitra,nilai-dan-sertifikat,panduan,penyalurankerja,ruang-diskusi,sekilas-ilmu}
```

- [ ] **Step 5: Fix broken imports**

```bash
yarn kd:build 2>&1 | grep "Module not found" | head -20
```

Fix each broken import iteratively until build succeeds.

- [ ] **Step 6: Verify build**

```bash
yarn kd:build
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: cleanup KampusGratis modules from kd user app"
```

---

## Chunk 2: Branding & Admin Sidebar

### Task 4: Update kd-admin branding

**Files:**
- Modify: `apps/kd-admin/app/layout.tsx`
- Modify: `apps/kd-admin/components/sidebar/Sidebar.tsx`
- Modify: `apps/kd-admin/app/page.tsx`
- Modify: `apps/kd-admin/app/dashboard/page.tsx`

- [ ] **Step 1: Update layout.tsx metadata**

In `apps/kd-admin/app/layout.tsx`, update:
```tsx
export const metadata = {
  title: 'Kerjadiluar Admin',
  description: 'Panel Admin Kerjadiluar - Platform Penempatan Tenaga Kerja ke Jepang & Korea Selatan',
};
```

- [ ] **Step 2: Update Sidebar.tsx branding**

In `apps/kd-admin/components/sidebar/Sidebar.tsx`:
- Replace KampusGratis logo with text "Kerjadiluar" (or placeholder logo)
- Add badge `Admin` next to the name
- Update color scheme to match Kerjadiluar branding (primary: red/blue from flowchart)

```tsx
<div className="flex items-center gap-2 px-4 py-3">
  <span className="text-xl font-bold text-red-600">Kerjadiluar</span>
  <span className="rounded-md bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600">
    Admin
  </span>
</div>
```

- [ ] **Step 3: Update root page.tsx to redirect to dashboard**

In `apps/kd-admin/app/page.tsx`:
```tsx
import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/dashboard');
}
```

- [ ] **Step 4: Create minimal dashboard page**

In `apps/kd-admin/app/dashboard/page.tsx`:
```tsx
export default function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-gray-500">Selamat datang di Kerjadiluar Admin</p>
    </div>
  );
}
```

- [ ] **Step 5: Verify admin app runs**

```bash
yarn kd-admin:build
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: update kd-admin branding to Kerjadiluar"
```

---

### Task 5: Setup admin sidebar with all menu groups

**Files:**
- Modify: `apps/kd-admin/modules/base/BaseLayout.tsx`

- [ ] **Step 1: Define sidebar menu data structure**

In `apps/kd-admin/modules/base/BaseLayout.tsx`, create the full sidebar config:

```tsx
import {
  LayoutDashboard, Users, Briefcase, GitCompare, Handshake,
  GraduationCap, BookOpen, ClipboardCheck, BookMarked,
  Video, FileSignature, FileText, Plane, Home,
  Users2, ShieldAlert, HeadphonesIcon, RotateCcw,
  ListOrdered, Lightbulb, Package, Wallet,
  BarChart3, Settings, UserCog, Bell, ScrollText,
} from 'lucide-react';

type SidebarGroup = {
  label: string;
  superadminOnly?: boolean;
  items: SidebarItem[];
};

type SidebarItem = {
  label: string;
  icon: React.ElementType;
  path: string;
};

const SIDEBAR_MENU: SidebarGroup[] = [
  {
    label: '',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    ],
  },
  {
    label: 'KELOLA DATA',
    items: [
      { label: 'Peserta', icon: Users, path: '/peserta' },
      { label: 'Lowongan', icon: Briefcase, path: '/lowongan' },
      { label: 'Matching & CV', icon: GitCompare, path: '/matching' },
      { label: 'Rekrutmen Mitra', icon: Handshake, path: '/rekrutmen' },
    ],
  },
  {
    label: 'PELATIHAN & TES',
    items: [
      { label: 'Pelatihan', icon: GraduationCap, path: '/pelatihan' },
      { label: 'Program Persiapan', icon: BookOpen, path: '/program-persiapan' },
      { label: 'Tes & Sertifikasi', icon: ClipboardCheck, path: '/tes-sertifikasi' },
      { label: 'Pembekalan', icon: BookMarked, path: '/pembekalan' },
    ],
  },
  {
    label: 'PROSES & KONTRAK',
    items: [
      { label: 'Wawancara', icon: Video, path: '/wawancara' },
      { label: 'Kontrak', icon: FileSignature, path: '/kontrak' },
      { label: 'Visa & Perizinan', icon: FileText, path: '/visa' },
      { label: 'Perjalanan & Asuransi', icon: Plane, path: '/perjalanan' },
      { label: 'Akomodasi', icon: Home, path: '/akomodasi' },
    ],
  },
  {
    label: 'SUPPORT',
    items: [
      { label: 'Komunitas', icon: Users2, path: '/komunitas' },
      { label: 'Bantuan Darurat', icon: ShieldAlert, path: '/bantuan-darurat' },
      { label: 'Customer Care', icon: HeadphonesIcon, path: '/customer-care' },
      { label: 'Repatriasi', icon: RotateCcw, path: '/repatriasi' },
    ],
  },
  {
    label: 'KONTEN',
    items: [
      { label: 'Cara Kerja', icon: ListOrdered, path: '/cara-kerja' },
      { label: 'Solusi Lengkap', icon: Lightbulb, path: '/solusi-lengkap' },
    ],
  },
  {
    label: 'KEUANGAN',
    items: [
      { label: 'Paket & Pembayaran', icon: Package, path: '/paket' },
      { label: 'Pembiayaan', icon: Wallet, path: '/pembiayaan' },
    ],
  },
  {
    label: 'SISTEM',
    superadminOnly: true,
    items: [
      { label: 'Laporan & Export', icon: BarChart3, path: '/laporan' },
      { label: 'Pengaturan', icon: Settings, path: '/pengaturan' },
      { label: 'Kelola Admin', icon: UserCog, path: '/pengaturan/admin' },
      { label: 'Notifikasi Broadcast', icon: Bell, path: '/notifikasi' },
      { label: 'Audit Log', icon: ScrollText, path: '/audit-log' },
    ],
  },
];
```

- [ ] **Step 2: Render sidebar groups with active state**

```tsx
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

function SidebarMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3 py-2">
      {SIDEBAR_MENU.map((group) => (
        <div key={group.label || 'main'} className="mb-2">
          {group.label && (
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              {group.label}
            </p>
          )}
          {group.items.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-red-50 font-medium text-red-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
```

- [ ] **Step 3: Integrate into BaseLayout.tsx**

Replace the existing DataSidebar content in BaseLayout.tsx with the new SidebarMenu component.

- [ ] **Step 4: Verify sidebar renders correctly**

```bash
yarn kd-admin:build
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: setup kd-admin sidebar with all menu groups"
```

---

### Task 6: Update kd (user app) branding

**Files:**
- Modify: `apps/kd/app/layout.tsx`
- Modify: `apps/kd/components/layouts/base/section.tsx` (navbar)

- [ ] **Step 1: Update layout.tsx metadata**

```tsx
export const metadata = {
  title: 'Kerjadiluar - Kerja di Luar Negeri',
  description: 'Platform persiapan dan penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan',
};
```

- [ ] **Step 2: Update navbar branding**

In the navbar component, replace KampusGratis logo/text with "Kerjadiluar".

- [ ] **Step 3: Verify build**

```bash
yarn kd:build
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: update kd user app branding to Kerjadiluar"
```

---

## Chunk 3: Shared Types, RBAC & Auth

### Task 7: Setup shared pipeline types

**Files:**
- Create: `apps/kd-admin/types/pipeline.ts`
- Create: `apps/kd-admin/types/roles.ts`
- Create: `apps/kd-admin/types/common.ts`

- [ ] **Step 1: Create pipeline types**

`apps/kd-admin/types/pipeline.ts`:
```tsx
export const PIPELINE_STEPS = [
  { step: 1, label: 'Daftar', color: '#EF4444' },
  { step: 2, label: 'Pelatihan Gratis', color: '#3B82F6' },
  { step: 3, label: 'Lihat Lowongan', color: '#3B82F6' },
  { step: 4, label: 'Upload CV', color: '#3B82F6' },
  { step: 5, label: 'Matching', color: '#3B82F6' },
  { step: 6, label: 'Test & Interview Awal', color: '#3B82F6' },
  { step: 7, label: 'Kontrak Program', color: '#3B82F6' },
  { step: 8, label: 'Pembekalan & Sertifikasi', color: '#F97316' },
  { step: 9, label: 'Interview Perusahaan LN', color: '#F97316' },
  { step: 10, label: 'Kontrak Kerja LN', color: '#22C55E' },
  { step: 11, label: 'Administrasi & Perizinan', color: '#3B82F6' },
  { step: 12, label: 'Bekerja di LN', color: '#EF4444' },
  { step: 13, label: 'Kontrak Habis', color: '#3B82F6' },
  { step: 14, label: 'Pulang ke Indonesia', color: '#F97316' },
] as const;

export type PipelineStep = (typeof PIPELINE_STEPS)[number]['step'];

export type PipelineHistoryEntry = {
  step: PipelineStep;
  enteredAt: string;
  exitedAt?: string;
  exitReason?: string;
};
```

- [ ] **Step 2: Create role types**

`apps/kd-admin/types/roles.ts`:
```tsx
export type AdminRole = 'superadmin' | 'admin' | 'viewer';
export type UserRole = 'peserta';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: 'active' | 'inactive';
  lastLogin?: string;
};
```

- [ ] **Step 3: Create common types**

`apps/kd-admin/types/common.ts`:
```tsx
export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type FilterParams = {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export type DocumentStatus = 'pending' | 'approved' | 'rejected';

export type Country = 'jp' | 'kr';

export const COUNTRIES: Record<Country, { label: string; flag: string }> = {
  jp: { label: 'Jepang', flag: '🇯🇵' },
  kr: { label: 'Korea Selatan', flag: '🇰🇷' },
};
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add shared types for pipeline, roles, and common interfaces"
```

---

### Task 8: Setup RBAC utility

**Files:**
- Create: `apps/kd-admin/types/rbac.ts`
- Create: `apps/kd-admin/hooks/auth/useRBAC.ts`

- [ ] **Step 1: Create RBAC permission map**

`apps/kd-admin/types/rbac.ts`:
```tsx
import { AdminRole } from './roles';

export type Permission = 'read' | 'write' | 'crud' | 'review' | 'moderate' | 'none';

export type ModulePermissions = Record<AdminRole, Permission>;

export const RBAC_MAP: Record<string, ModulePermissions> = {
  dashboard:          { superadmin: 'read',     admin: 'read',     viewer: 'read' },
  peserta:            { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  lowongan:           { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  matching:           { superadmin: 'review',   admin: 'review',   viewer: 'read' },
  rekrutmen:          { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  pelatihan:          { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  'program-persiapan':{ superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  'tes-sertifikasi':  { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  pembekalan:         { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  wawancara:          { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  kontrak:            { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  visa:               { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  akomodasi:          { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  perjalanan:         { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  pembiayaan:         { superadmin: 'crud',     admin: 'review',   viewer: 'read' },
  paket:              { superadmin: 'crud',     admin: 'read',     viewer: 'read' },
  komunitas:          { superadmin: 'crud',     admin: 'moderate', viewer: 'read' },
  'bantuan-darurat':  { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  'customer-care':    { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  repatriasi:         { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  'cara-kerja':       { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  'solusi-lengkap':   { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  laporan:            { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  pengaturan:         { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  'kelola-admin':     { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  notifikasi:         { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  'audit-log':        { superadmin: 'read',     admin: 'none',     viewer: 'none' },
};

export function hasPermission(
  role: AdminRole,
  module: string,
  requiredPermission: Permission
): boolean {
  const modulePerms = RBAC_MAP[module];
  if (!modulePerms) return false;

  const userPerm = modulePerms[role];
  if (userPerm === 'none') return false;
  if (requiredPermission === 'read') return userPerm !== 'none';
  if (requiredPermission === 'write') return ['write', 'crud', 'review', 'moderate'].includes(userPerm);
  if (requiredPermission === 'crud') return userPerm === 'crud';
  return userPerm === requiredPermission;
}
```

- [ ] **Step 2: Create useRBAC hook**

`apps/kd-admin/hooks/auth/useRBAC.ts`:
```tsx
import { useSession } from 'next-auth/react';
import { hasPermission, Permission } from '../../types/rbac';
import { AdminRole } from '../../types/roles';

export function useRBAC() {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role as AdminRole || 'viewer';

  return {
    role,
    can: (module: string, permission: Permission) => hasPermission(role, module, permission),
    isSuperadmin: role === 'superadmin',
    isAdmin: role === 'admin' || role === 'superadmin',
  };
}
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add RBAC permission system for admin panel"
```

---

### Task 9: Setup auth — email verification placeholder

**Files:**
- Create: `apps/kd/app/auth/verify-email/page.tsx`
- Modify: `apps/kd/app/api/auth/[...nextauth]/options.ts`

- [ ] **Step 1: Create verify-email page**

`apps/kd/app/auth/verify-email/page.tsx`:
```tsx
'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const status = searchParams.get('status');

  if (status === 'success') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="rounded-xl bg-white p-8 shadow-sm text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <span className="text-2xl">✓</span>
          </div>
          <h1 className="text-xl font-bold">Email Terverifikasi!</h1>
          <p className="mt-2 text-gray-500">Akun Anda sudah aktif. Silakan login.</p>
          <a href="/auth/login" className="mt-4 inline-block rounded-lg bg-red-600 px-6 py-2 text-white hover:bg-red-700">
            Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="rounded-xl bg-white p-8 shadow-sm text-center">
        <h1 className="text-xl font-bold">Verifikasi Email</h1>
        <p className="mt-2 text-gray-500">
          Kami telah mengirim link verifikasi ke email Anda.
          Silakan cek inbox dan klik link untuk mengaktifkan akun.
        </p>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
yarn kd:build
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add email verification page for user registration"
```

---

### Task 10: Setup admin middleware for protected routes

**Files:**
- Modify: `apps/kd-admin/middleware.ts`

- [ ] **Step 1: Update middleware with all admin routes**

`apps/kd-admin/middleware.ts`:
```tsx
import { withAuth } from 'next-auth/middleware';

export default withAuth({
  pages: {
    signIn: '/auth/login',
  },
});

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/peserta/:path*',
    '/lowongan/:path*',
    '/matching/:path*',
    '/rekrutmen/:path*',
    '/pelatihan/:path*',
    '/program-persiapan/:path*',
    '/tes-sertifikasi/:path*',
    '/pembekalan/:path*',
    '/wawancara/:path*',
    '/kontrak/:path*',
    '/visa/:path*',
    '/akomodasi/:path*',
    '/perjalanan/:path*',
    '/komunitas/:path*',
    '/bantuan-darurat/:path*',
    '/customer-care/:path*',
    '/repatriasi/:path*',
    '/cara-kerja/:path*',
    '/solusi-lengkap/:path*',
    '/paket/:path*',
    '/pembiayaan/:path*',
    '/laporan/:path*',
    '/pengaturan/:path*',
    '/notifikasi/:path*',
    '/audit-log/:path*',
  ],
};
```

- [ ] **Step 2: Verify build**

```bash
yarn kd-admin:build
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: setup admin middleware with all protected routes"
```

---

## Summary

| Task | Description | Files | Commit |
|---|---|---|---|
| 1 | Rename kg → kd | nx config, tsconfig, package.json | `chore: rename apps` |
| 2 | Cleanup kd-admin modules | delete 10+ dirs | `chore: cleanup kd-admin` |
| 3 | Cleanup kd user modules | delete 15+ dirs | `chore: cleanup kd` |
| 4 | Update kd-admin branding | layout, sidebar, dashboard | `feat: kd-admin branding` |
| 5 | Setup admin sidebar | BaseLayout.tsx | `feat: admin sidebar` |
| 6 | Update kd user branding | layout, navbar | `feat: kd branding` |
| 7 | Shared pipeline types | types/*.ts | `feat: shared types` |
| 8 | RBAC utility | rbac.ts, useRBAC.ts | `feat: RBAC system` |
| 9 | Email verification page | verify-email/page.tsx | `feat: email verify` |
| 10 | Admin middleware | middleware.ts | `feat: admin middleware` |

**Total: 10 tasks, ~5 hari**

After completing Phase 1, proceed to Phase 2 sub-plan: `2026-03-14-phase-02-dashboard-peserta.md`
