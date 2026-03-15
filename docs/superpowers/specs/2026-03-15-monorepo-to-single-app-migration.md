# Migration: Nx Monorepo → Standalone Next.js App

## Tujuan
Menggabungkan `apps/kd`, `apps/kd-admin`, dan `libs/` menjadi 1 standalone Next.js app. Menghapus Nx, menghapus semua remnant KampusGratis, dan menyederhanakan project structure.

## Struktur Akhir

```
fe-kerjadiluar/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (dari kd)
│   ├── global.css
│   ├── admin/                    # Admin routes (dari kd-admin)
│   │   ├── layout.tsx            # Admin layout (Montserrat font, sidebar)
│   │   ├── dashboard/
│   │   ├── peserta/
│   │   ├── auth/
│   │   └── api/
│   ├── lowongan-diluar/          # User routes (dari kd)
│   ├── pelatihan/
│   ├── pembiayaan/
│   ├── pendampingan-tempat-tinggal/
│   ├── perjalanan-asuransi/
│   ├── pilihan-paket/
│   ├── program-persiapan/
│   ├── rekrutmen-kerjasama/
│   ├── solusi-lengkap/
│   ├── tes-sertifikasi/
│   ├── visa-izin-tinggal/
│   ├── wawancara-persetujuan/
│   ├── bantuan-darurat/
│   ├── cara-daftar/
│   ├── semua-fitur/
│   ├── administrasi/
│   ├── profile/
│   ├── landing-page/
│   ├── auth/
│   ├── api/
│   └── utils/
├── components/                   # Gabungan libs/components + kd/components
│   ├── atoms/                    # dari libs/components/atoms/src/
│   ├── molecules/                # dari libs/components/molecules/src/
│   ├── organisms/                # dari libs/components/organisms/src/
│   ├── layouts/                  # dari kd/components/layouts/
│   └── admin/                    # dari kd-admin/components/ (jika ada)
├── modules/                      # Gabungan kd/modules + kd-admin/modules
│   ├── admin/                    # dari kd-admin/modules/
│   │   ├── dashboard/
│   │   └── peserta/
│   ├── landing/                  # dari kd/modules/landing/
│   ├── auth/                     # dari kd/modules/auth/
│   ├── profile/                  # dari kd/modules/profile/
│   └── ...                       # semua kd/modules lainnya
├── hooks/                        # Gabungan kd/hooks + kd-admin/hooks
│   ├── admin/                    # dari kd-admin/hooks/
│   │   ├── dashboard/
│   │   ├── peserta/
│   │   ├── auth/
│   │   └── profile/
│   └── ...                       # semua kd/hooks
├── types/                        # Gabungan kd/types + kd-admin/types
├── config/                       # dari kd/config
├── context/                      # dari kd/context
├── recoil/                       # dari kd/recoil (cleanup unused atoms)
├── services/                     # dari kd/services
├── utils/                        # dari libs/utils/src/
├── assets/                       # dari kd/assets
├── public/                       # dari kd/public
├── middleware.ts                  # Gabungan middleware (user + admin matchers)
├── next.config.js                # Plain Next.js (tanpa withNx)
├── tailwind.config.js            # dari kd/tailwind.config.js
├── tsconfig.json                 # Standalone, @/* alias
├── postcss.config.js
├── package.json                  # Hapus nx deps, script jadi next dev/build
├── jest.config.ts
└── docs/                         # Tetap
```

## Langkah Migrasi

### Phase 1: Move Files
1. Copy `apps/kd/app/` → `app/`
2. Copy `apps/kd-admin/app/` → `app/admin/` (kecuali layout.tsx, global.css, utils/Provider)
3. Copy `apps/kd/components/` → `components/layouts/` (dan file lain)
4. Copy `libs/components/atoms/src/*` → `components/atoms/`
5. Copy `libs/components/molecules/src/*` → `components/molecules/`
6. Copy `libs/components/organisms/src/*` → `components/organisms/`
7. Copy `libs/utils/src/*` → `utils/`
8. Copy `libs/modules/src/*` → `modules/shared/` (jika ada yang dipakai)
9. Copy `apps/kd/modules/` → `modules/`
10. Copy `apps/kd-admin/modules/` → `modules/admin/`
11. Copy `apps/kd/hooks/` → `hooks/`
12. Copy `apps/kd-admin/hooks/` → `hooks/admin/`
13. Copy `apps/kd/types/` → `types/`
14. Merge `apps/kd-admin/types/` → `types/admin/`
15. Copy `apps/kd/config/` → `config/`
16. Copy `apps/kd/context/` → `context/`
17. Copy `apps/kd/recoil/` → `recoil/`
18. Copy `apps/kd/services/` → `services/`
19. Copy `apps/kd/assets/` → `assets/`
20. Copy `apps/kd/public/` → `public/`
21. Copy `apps/kd/middleware.ts` → `middleware.ts`

### Phase 2: Fix Imports
Semua `@kampus-gratis/*` imports diganti:
- `@kampus-gratis/components/atoms` → `@/components/atoms`
- `@kampus-gratis/components/molecules` → `@/components/molecules`
- `@kampus-gratis/components/organisms` → `@/components/organisms`
- `@kampus-gratis/utils` → `@/utils`
- `@kampus-gratis/modules` → `@/modules/shared`
- `@kampus-gratis/apps/kd/*` → `@/*`

Relative imports dari `apps/kd/` juga perlu diupdate karena folder depth berubah.

### Phase 3: Config Rewrite
1. `tsconfig.json` — standalone, `@/*` path alias ke root
2. `next.config.js` — hapus `withNx`, plain Next.js config
3. `tailwind.config.js` — update content paths
4. `package.json` — hapus nx deps, update scripts
5. `middleware.ts` — gabung matchers user + admin (admin pakai `/admin/*` prefix)

### Phase 4: Cleanup
1. Hapus `apps/`, `libs/`, `tools/`
2. Hapus `nx.json`, `jest.preset.js`
3. Hapus Nx-related deps dari package.json
4. Hapus semua "Kampus Gratis" text remnants
5. Hapus unused recoil atoms (kamus-kampus-gratis, panduan, video-panduan, dll)
6. Hapus unused KG hooks/modules

### Phase 5: Admin Layout
`app/admin/layout.tsx` perlu:
- Montserrat font (dari kd-admin layout)
- Admin Provider (session, query client)
- Admin sidebar
- Auth check (redirect ke /admin/auth jika belum login)

### Phase 6: Middleware Merge
Gabung matchers dari kedua middleware:
```typescript
export const config = {
  matcher: [
    // User routes
    '/profile/:path*',
    '/administrasi/:path*',
    '/dashboard/:path*',
    '/tes-sertifikasi/:path*',
    '/wawancara-persetujuan/:path*',
    '/perjalanan-asuransi/:path*',
    '/bantuan-darurat/:path*',
    // Admin routes
    '/admin/:path*',
  ],
};
```

## Yang Dihapus
- `nx.json`
- `apps/kd/project.json`, `apps/kd-admin/project.json`
- `apps/kd-e2e/`, `apps/kd-admin-e2e/`
- `libs/atoms-molecules/` (jika ada, unused)
- `tools/`
- Nx deps: `@nx/next`, `@nx/react`, `@nx/jest`, `@nx/eslint-plugin`, `@nx/workspace`, `nx`, `nx-cloud`
- Semua `@kampus-gratis/*` path aliases
- Recoil atoms: `kamus-kampus-gratis`, `panduan`, `detail-video-panduan`, `video-panduan`
- Text "Kampus Gratis" di ~30 files

## Risiko & Mitigasi
- **Import breakage**: Migration script pakai find-and-replace yang comprehensive
- **Admin auth conflict**: Admin layout punya Provider sendiri, tidak conflict dengan user Provider
- **CSS conflict**: Admin pakai Montserrat, user pakai Raleway — admin layout override font di `app/admin/layout.tsx`
- **Build failure**: Verify dengan `next build` setelah migrasi
