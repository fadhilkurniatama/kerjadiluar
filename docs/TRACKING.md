# Kerjadiluar — Project Tracking

## Status: 🟢 Active Development

---

## Completed ✅

### Migration (Session 2 — 2026-03-16)
- [x] Migrate Nx monorepo → standalone Next.js app
- [x] Flatten `apps/kd/` → root, `apps/kd-admin/` → `app/admin/`
- [x] Merge `libs/` → `components/`, `utils/`
- [x] Replace `@kampus-gratis/*` → `@/*` imports
- [x] Remove Nx config, deps, scripts
- [x] Rename `recoil/` → `store/` (avoid npm shadow)
- [x] Restore `public/` directory
- [x] Update `package.json` scripts → `yarn dev`, `yarn build`
- [x] Update `tsconfig.json` → `@/*` alias
- [x] Update `next.config.js` → plain Next.js (no withNx)
- [x] Update `tailwind.config.js` → new content paths
- [x] Update `middleware.ts` → merged user + admin matchers
- [x] Update `CLAUDE.md` → new project structure

### Cleanup KampusGratis Remnants
- [x] Delete KG-specific store atoms (panduan, mystudy, quiz, etc — 14 files)
- [x] Delete KG-specific store selectors (6 files)
- [x] Delete KG-specific types (bootcamp, study-plan, asesmen, etc — 30 files)
- [x] Delete unused components (acarakampus, calenderku, assigment, card-list)
- [x] Delete unused hooks (panduan) and utils (constantSekilasIlmu, studyPlanFunc)
- [x] Fix "Kampus Gratis" text in profile pages
- [x] Clean barrel exports (store/atoms/index.ts, types/index.ts)
- [x] Zero KG text remnants in codebase

### Auth System
- [x] Unified login page (`/auth/login`) for both user and admin
- [x] Mock-only auth (no backend dependency)
- [x] Role-based redirect: admin → `/admin/dashboard`, user → `/beranda`
- [x] Mock accounts: admin@kerjadiluar.id, staff@kerjadiluar.id, user@kerjadiluar.id

### Admin Panel
- [x] RBAC sidebar — filtered by role (superadmin: 25 items, admin: 20 items)
- [x] All sidebar paths use `/admin/` prefix
- [x] Admin layout with Montserrat font
- [x] Dashboard module (mock data)
- [x] Peserta module (list, detail, filters, document review, timeline, status updater)

### Navbar (Session 1 — 2026-03-15)
- [x] Restructure: Logo | Lowongan | Pelatihan | Layanan ▼ | Paket | Cara Kerja | Masuk | Daftar
- [x] Layanan dropdown with 6 items
- [x] Mobile menu with Disclosure
- [x] Semua Fitur grid (9 items)
- [x] All routes linked to existing pages

### Intern Branches (6 branches, all synced)
- [x] `intern/1-lowongan-rekrutmen` — ASSIGNMENT.md ready
- [x] `intern/2-matching-komunitas-darurat` — ASSIGNMENT.md ready
- [x] `intern/3-pelatihan-program-pembekalan` — ASSIGNMENT.md ready
- [x] `intern/4-tes-wawancara` — ASSIGNMENT.md ready
- [x] `intern/5-visa-akomodasi-perjalanan` — ASSIGNMENT.md ready
- [x] `intern/6-kontrak-pembiayaan-paket` — ASSIGNMENT.md ready

---

## In Progress 🔄

### Intern Phase 3 — Admin CRUD Modules (6 interns)
| # | Branch | Modules | Status |
|---|--------|---------|--------|
| 1 | `intern/1-lowongan-rekrutmen` | Lowongan + Rekrutmen Mitra | ⏳ Waiting |
| 2 | `intern/2-matching-komunitas-darurat` | Matching & CV + Komunitas + Bantuan Darurat | ⏳ Waiting |
| 3 | `intern/3-pelatihan-program-pembekalan` | Pelatihan + Program Persiapan + Pembekalan | ⏳ Waiting |
| 4 | `intern/4-tes-wawancara` | Tes & Sertifikasi + Wawancara | ⏳ Waiting |
| 5 | `intern/5-visa-akomodasi-perjalanan` | Visa + Akomodasi + Perjalanan & Asuransi | ⏳ Waiting |
| 6 | `intern/6-kontrak-pembiayaan-paket` | Kontrak + Pembiayaan + Paket & Pembayaran | ⏳ Waiting |

---

## TODO 📋

### High Priority
- [ ] Update Docker configs (`Dockerfile`, `docker-compose.*.yml`) — still reference Nx
- [ ] Fix ESLint config (`.eslintrc.json`) — build warning about Next.js plugin
- [ ] Cleanup remaining unused hooks/utils from KG era
- [ ] Update `constantAdministrations.ts` — old bottom nav items (Studi-Ku, Bootcamp, etc)

### Medium Priority
- [ ] Admin sidebar: add section headers (Utama, Kelola Data, Pelatihan & Tes, etc)
- [ ] Admin logout — currently calls `logoutRequest` API, should be mock
- [ ] Admin navbar — show user name/role from session
- [ ] Add 404 page for admin routes that don't exist yet

### Low Priority
- [ ] Remove unused dependencies from `package.json` (formik, draft-js, froala, etc)
- [ ] Clean up old KG images in `public/` (mystudy, panduan, acara-kampus, etc)
- [ ] Update `Dockerfile.production` for standalone Next.js
- [ ] Setup proper ESLint + Prettier config

### Phase 4-12 (Future — after intern Phase 3)
- [ ] Phase 4: Konten & Landing Pages
- [ ] Phase 5: Dashboard Analytics
- [ ] Phase 6: Notifikasi & Real-time
- [ ] Phase 7: Laporan & Export
- [ ] Phase 8: Pengaturan & RBAC UI
- [ ] Phase 9: Integrasi API (backend ready)
- [ ] Phase 10: Testing
- [ ] Phase 11: Performance & SEO
- [ ] Phase 12: Deploy & CI/CD

---

## Mock Accounts
| Email | Password | Role |
|-------|----------|------|
| admin@kerjadiluar.id | admin123 | superadmin |
| staff@kerjadiluar.id | staff123 | admin |
| user@kerjadiluar.id | user123 | user |

## Scripts
```bash
yarn dev          # Dev server (port 4200)
yarn build        # Production build
yarn start        # Start production
yarn lint         # Lint
```

## Branch Strategy
- `development` — main branch, PR target
- `refactor/optimization` — current working branch
- `intern/*` — 6 intern branches for Phase 3
