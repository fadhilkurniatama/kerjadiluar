# Kerjadiluar — Project Guide

## Overview
Platform persiapan dan penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan. Standalone Next.js app.

## Structure
```
fe-kerjadiluar/
├── app/                  # Next.js App Router
│   ├── admin/            # Admin panel routes (/admin/*)
│   └── ...               # User-facing routes
├── components/           # Shared + admin components
│   ├── atoms/            # Basic UI components
│   ├── molecules/        # Composite components (navbar, modal, etc)
│   ├── organisms/        # Complex components
│   ├── layouts/          # Layout components
│   └── admin/            # Admin-specific components
├── modules/              # Feature modules
│   ├── admin/            # Admin modules (dashboard, peserta, etc)
│   └── ...               # User modules
├── hooks/                # Data hooks
│   ├── admin/            # Admin hooks
│   └── ...               # User hooks
├── types/                # TypeScript types
├── config/               # API config, validation
├── context/              # React context providers
├── store/                # Recoil atoms & selectors
├── utils/                # Shared utilities
├── services/             # Service layer
└── public/               # Static assets
```

## Tech Stack
- Next.js 14 (App Router) + TypeScript 5.1
- State: Recoil + TanStack React Query 4
- Auth: NextAuth.js (Google OAuth + Credentials)
- Styling: Tailwind CSS 3 + NextUI 2
- Icons: Lucide React
- Forms: React Hook Form + Zod
- Real-time: Socket.io-client
- API: Axios with token interceptors

## Scripts
```bash
yarn dev          # Dev server (port 4200)
yarn build        # Build
yarn start        # Start production
yarn lint         # Lint
```

## Path Alias
- `@/*` → root directory (e.g., `@/components/atoms`, `@/hooks/admin/peserta/hook`)

## Branch Strategy
- `development` — main branch, PR target
- `refactor/optimization` — current working branch
- Feature branches: `feat/<nama-fitur>` dari `refactor/optimization`

## Admin CRUD Pattern (WAJIB DIIKUTI)

Setiap modul admin mengikuti pattern yang sama:

### Data Layer (`hooks/admin/[feature]/`)
```
hooks/admin/[feature]/
├── type.d.ts      # TypeScript interfaces
├── constant.ts    # Mock data untuk development
├── request.ts     # API functions (mock dulu, real API nanti)
├── hook.ts        # useQuery + useMutation hooks
└── index.ts       # Barrel export
```

### UI Layer (`modules/admin/[feature]/`)
```
modules/admin/[feature]/
├── module.tsx                    # Main module assembly
├── components/
│   ├── [feature]-table.tsx       # List + filter + pagination
│   ├── [feature]-form.tsx        # Create/edit form
│   └── [feature]-filters.tsx     # Filter components
└── detail/
    ├── module.tsx                # Detail page assembly
    └── components/
        └── [feature]-detail.tsx  # Detail view components
```

### Page Layer (`app/admin/[feature]/`)
```
app/admin/[feature]/
├── page.tsx                      # List page (import module + BaseLayout)
└── [id]/
    └── page.tsx                  # Detail page
```

## Contoh Referensi (Golden Example)
Lihat modul `peserta` sebagai contoh lengkap:
- `hooks/admin/peserta/` — data layer
- `modules/admin/peserta/` — UI layer
- `app/admin/peserta/` — page layer

## Shared Types
- `types/pipeline.ts` — 14 tahap pipeline + PipelineStep type
- `types/roles.ts` — AdminRole, UserRole, AdminUser
- `types/common.ts` — PaginatedResponse, FilterParams, Country
- `types/rbac.ts` — Permission map per modul per role

## Naming Conventions
- Folder: kebab-case (`kelola-peserta`, `tes-sertifikasi`)
- Component files: kebab-case (`stat-card.tsx`, `participant-table.tsx`)
- Types: PascalCase prefix T (`TParticipant`, `TLowongan`)
- Hooks: camelCase prefix use (`useParticipants`, `useDashboard`)
- Constants: UPPER_SNAKE_CASE (`MOCK_DASHBOARD_DATA`, `PIPELINE_STEPS`)

## Commit Convention
```
feat(module): deskripsi singkat
fix(module): deskripsi fix
chore: maintenance task
docs: dokumentasi
```

## Rules
- Selalu mock data dulu, real API integration nanti
- Setiap mock request pakai `setTimeout 500ms` untuk simulasi loading
- Selalu ada loading skeleton (animate-pulse) dan error state
- Gunakan lucide-react untuk icons
- Gunakan Tailwind CSS, JANGAN inline styles
- Responsive: mobile-first (1 col mobile, 2 tablet, 3-4 desktop)
- Setiap selesai 1 task, `yarn build` untuk verify
- JANGAN commit file dist/ atau .next/

## Design Spec
Baca `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md` untuk detail lengkap setiap fitur.

## Implementation Plans
- Master plan: `docs/superpowers/plans/2026-03-14-kerjadiluar-master-plan.md`
- Phase plans: `docs/superpowers/plans/2026-03-14-phase-*.md`
