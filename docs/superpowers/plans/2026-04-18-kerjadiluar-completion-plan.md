# Kerjadiluar — Project Completion Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menyelesaikan platform Kerjadiluar 100% sesuai spec — mengisi semua modul yang masih stub/missing, membangun full database schema + API layer, lalu menghubungkan semua mock data ke API nyata.

**Architecture:** Next.js 14 App Router standalone. Frontend mengikuti pola hooks/modules/pages. Backend via Next.js API routes + Prisma + Supabase PostgreSQL. Real-time via Socket.io custom server. RBAC via NextAuth session + middleware.

**Tech Stack:** Next.js 14, TypeScript 5.1, Prisma 5.22, Supabase PostgreSQL, TanStack React Query 4, NextAuth.js, Tailwind CSS 3 + NextUI 2, Socket.io, Axios, Lucide React, React Hook Form + Zod

**Spec:** `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md`

---

## Audit Hasil — Current State

### Admin Panel

| Modul | Status | Catatan |
|---|---|---|
| dashboard | ✅ Complete | stat cards, pipeline funnel, recent participants |
| peserta + detail | ✅ Complete | CRUD + pipeline tracker + dokumen |
| lowongan + detail | ✅ Complete | CRUD + daftar pelamar |
| rekrutmen + detail | ✅ Complete | CRUD perusahaan mitra |
| lamaran + detail | ✅ Complete | review lamaran kerja |
| wawancara + detail | ✅ Complete | jadwalkan + hasil + cancel |
| tes-sertifikasi + detail | ✅ Complete | CRUD + hasil peserta |
| pelatihan + detail | ✅ Complete | CRUD + progress peserta |
| pembekalan + detail | ✅ Complete | CRUD + modul dinamis |
| kontrak + detail | ✅ Complete | program + kerja LN + timeline |
| visa + detail | ✅ Complete | CRUD tipe + pengajuan peserta |
| perjalanan | ✅ Complete | tab perjalanan + asuransi |
| akomodasi | ✅ Complete | CRUD + ketersediaan |
| paket | ✅ Complete | CRUD + riwayat pembayaran |
| program-persiapan | ✅ Complete | CRUD |
| pembiayaan | ✅ Complete | skema + pengajuan |
| bantuan-darurat | ✅ Complete | kontak + laporan darurat |
| kelola-admin | ✅ Complete | CRUD admin users |
| pengaturan | ✅ Complete | system settings |
| notifikasi | ✅ Complete | broadcast |
| **matching** | ❌ STUB | 29 baris — perlu: hasil matching, review CV, approve/reject |
| **komunitas** | ❌ STUB | 29 baris — perlu: CRUD grup + moderasi post |
| **customer-care** | ❌ STUB | 29 baris — perlu: chat + tiket + well-being monitor |
| **repatriasi** | ❌ STUB | 29 baris — perlu: kepulangan + exit interview + alumni |
| **audit-log** | ❌ STUB | 29 baris — perlu: log table + filter + read-only |
| **laporan** | ❌ STUB | 29 baris — perlu: generate report + export CSV/PDF |
| **konten** | ❌ MISSING | belum ada sama sekali — perlu: Cara Kerja + Solusi Lengkap CMS |

### User App

| Modul | Path | Status | Catatan |
|---|---|---|---|
| landing page | `/landing-page` | ✅ Complete | hero, workflow, timeline, dll |
| auth | `/auth/*` | ✅ Complete | login, register, forgot, verify |
| beranda | `/beranda` | ✅ Complete | dashboard user |
| administrasi | `/administrasi` | ✅ Complete | 4 tab + upload dokumen |
| pelatihan | `/pelatihan` | ✅ Complete | list + detail + daftar |
| lowongan-diluar | `/lowongan-diluar` | ✅ Complete | list + apply + detail + riwayat |
| program-persiapan | `/program-persiapan` | ✅ Complete | list + detail + daftar |
| wawancara-persetujuan | `/wawancara-persetujuan` | ✅ Complete | list + detail + konfirmasi |
| visa-izin-tinggal | `/visa-izin-tinggal` | ✅ Complete | list + proses + sukses |
| perjalanan-asuransi | `/perjalanan-asuransi` | ✅ Complete | list + detail + booking |
| pembiayaan | `/pembiayaan` | ✅ Complete | list + ajukan |
| pendampingan-tempat-tinggal | `/pendampingan-tempat-tinggal` | ✅ Complete | list + detail |
| bantuan-darurat | `/bantuan-darurat` | ✅ Complete | SOS + kontak |
| pilihan-paket | `/pilihan-paket` | ✅ Complete | pricing cards |
| profile | `/profile` | ✅ Complete | view + edit + password |
| rekrutmen-kerjasama | `/rekrutmen-kerjasama` | ✅ Complete | info mitra |
| cara-daftar | `/cara-daftar` | ✅ Complete | panduan daftar |
| solusi-lengkap | `/solusi-lengkap` | ✅ Complete | panduan per masalah |
| **interview-awal** | `/interview-awal` | ⚠️ Partial | 94 baris — perlu: hasil, retake flow |
| **tes-sertifikasi** | `/tes-sertifikasi` | ❌ STUB | 30 baris — perlu: jadwal + hasil + sertifikat |
| **matching** | `/matching` | ❌ STUB | 43 baris — perlu: hasil matching + status + tips CV |
| **kontrak** | `/kontrak` | ❌ MISSING | kontrak program user view |
| **kontrak-kerja** | `/kontrak-kerja` | ❌ MISSING | kontrak kerja LN user view |
| **pembekalan** | `/pembekalan` | ❌ MISSING | modul + progress + checklist |
| **komunitas** | `/komunitas` | ❌ MISSING | forum + post + grup |
| **customer-care** | `/customer-care` | ❌ MISSING | chat + tiket + well-being check-in |
| **repatriasi** | `/repatriasi` | ❌ MISSING | countdown + checklist + exit interview |
| **sertifikat** | `/sertifikat` | ❌ MISSING | galeri + download + share |
| **cv** | `/cv` | ❌ MISSING | upload CV + hasil matching |
| **notifikasi** | `/notifikasi` | ❌ MISSING | full page semua notifikasi |

### Database & API

| Layer | Status | Catatan |
|---|---|---|
| Prisma schema | ❌ 5% | hanya model `User` |
| API routes | ❌ 10% | hanya `auth` + `users` CRUD |
| Mock → Real API | ❌ 0% | semua modul masih pakai mock data |
| Socket.io | ❌ 0% | belum ada |
| RBAC middleware | ❌ 30% | basic session check, belum granular per role |

---

## Decomposition Strategy

Terlalu besar untuk satu plan. Dibagi **8 fase** berurutan:

- **Fase 1–2** (UI First): Selesaikan semua modul yang masih stub/missing menggunakan mock data. Ini unblocks testing flow lengkap tanpa API.
- **Fase 3–5** (Database + API): Bangun Prisma schema → API routes → replace semua mock.
- **Fase 6** (Real-time): Socket.io setelah API layer stabil.
- **Fase 7** (Security): RBAC enforcement menyeluruh.
- **Fase 8** (Polish): Mobile, export, dan QA akhir.

---

## Phase 1: Complete Admin Stubs

**Sub-plan:** `2026-04-18-phase-01-admin-stubs.md`

**Goal:** Selesaikan 6 admin modul yang masih 29 baris (stub) + 1 modul yang belum ada sama sekali (konten).

**Scope:**

### 1.1 Kelola Matching & CV (`/admin/matching`)

**Files:**
- Create: `hooks/admin/matching/type.d.ts`
- Create: `hooks/admin/matching/constant.ts`
- Create: `hooks/admin/matching/request.ts`
- Create: `hooks/admin/matching/hook.ts`
- Create: `hooks/admin/matching/index.ts`
- Create: `modules/admin/matching/components/matching-table.tsx`
- Create: `modules/admin/matching/components/matching-filters.tsx`
- Create: `modules/admin/matching/components/cv-review-modal.tsx`
- Modify: `modules/admin/matching/module.tsx`

**Fitur:**
- Tabel hasil matching otomatis (peserta + lowongan + skor + status)
- Filter: status (suggested/approved/rejected), negara, skor minimum
- Modal review CV: lihat CV peserta, beri catatan/skor, approve/reject
- Manual assign: pilih peserta → assign ke lowongan lain

- [ ] Buat `hooks/admin/matching/type.d.ts` dengan interface `TMatching`, `TMatchingFilter`, `TCvReview`
- [ ] Buat `hooks/admin/matching/constant.ts` dengan 10 mock matching entries (skor 60-95%)
- [ ] Buat `hooks/admin/matching/request.ts` dengan fungsi `getMatchings`, `reviewCv`, `approveMatch`, `rejectMatch`
- [ ] Buat `hooks/admin/matching/hook.ts` dengan `useMatchings`, `useCvReview`, `useApproveMatch`
- [ ] Buat `hooks/admin/matching/index.ts` barrel export
- [ ] Buat `modules/admin/matching/components/matching-table.tsx` — tabel dengan kolom: Peserta, Lowongan, Skor, Kriteria breakdown, Status badge, Actions (Review CV, Approve, Reject)
- [ ] Buat `modules/admin/matching/components/matching-filters.tsx` — filter status + negara + skor min slider
- [ ] Buat `modules/admin/matching/components/cv-review-modal.tsx` — modal dengan: CV preview iframe, form catatan admin, tombol Approve/Reject
- [ ] Replace `modules/admin/matching/module.tsx` dengan assembly lengkap menggunakan komponen di atas
- [ ] Commit: `feat(admin/matching): complete matching & CV review module`

### 1.2 Kelola Komunitas (`/admin/komunitas`)

**Files:**
- Create: `hooks/admin/komunitas/type.d.ts`
- Create: `hooks/admin/komunitas/constant.ts`
- Create: `hooks/admin/komunitas/request.ts`
- Create: `hooks/admin/komunitas/hook.ts`
- Create: `hooks/admin/komunitas/index.ts`
- Create: `modules/admin/komunitas/components/komunitas-table.tsx`
- Create: `modules/admin/komunitas/components/komunitas-form.tsx`
- Create: `modules/admin/komunitas/components/post-moderation-table.tsx`
- Modify: `modules/admin/komunitas/module.tsx`

**Fitur:**
- Tab 1 — Kelola Komunitas: CRUD grup (Komunitas Jepang, Korea, Alumni)
- Tab 2 — Moderasi Post: tabel semua post + hide/flag/delete

- [ ] Buat `hooks/admin/komunitas/type.d.ts` dengan `TKomunitas`, `TPost`, `TKomunitasFilter`
- [ ] Buat `hooks/admin/komunitas/constant.ts` dengan 3 komunitas mock + 15 post mock
- [ ] Buat `hooks/admin/komunitas/request.ts` dengan `getKomunitas`, `createKomunitas`, `updateKomunitas`, `deleteKomunitas`, `getPosts`, `hidePost`, `flagPost`, `deletePost`
- [ ] Buat `hooks/admin/komunitas/hook.ts` dengan `useKomunitas`, `usePosts`, `usePostModeration`
- [ ] Buat `hooks/admin/komunitas/index.ts` barrel export
- [ ] Buat `modules/admin/komunitas/components/komunitas-table.tsx` — tabel dengan kolom: Nama, Negara, Anggota, Status, Actions (Edit, Delete)
- [ ] Buat `modules/admin/komunitas/components/komunitas-form.tsx` — modal form: Nama, Negara, Deskripsi, Status
- [ ] Buat `modules/admin/komunitas/components/post-moderation-table.tsx` — tabel post dengan kolom: Penulis, Komunitas, Konten (truncated), Likes, Status badge, Actions (Hide, Flag, Delete)
- [ ] Replace `modules/admin/komunitas/module.tsx` dengan 2-tab layout menggunakan komponen di atas
- [ ] Commit: `feat(admin/komunitas): complete komunitas management & post moderation`

### 1.3 Customer Care Admin (`/admin/customer-care`)

**Files:**
- Create: `hooks/admin/customer-care/type.d.ts`
- Create: `hooks/admin/customer-care/constant.ts`
- Create: `hooks/admin/customer-care/request.ts`
- Create: `hooks/admin/customer-care/hook.ts`
- Create: `hooks/admin/customer-care/index.ts`
- Create: `modules/admin/customer-care/components/tiket-table.tsx`
- Create: `modules/admin/customer-care/components/tiket-detail-modal.tsx`
- Create: `modules/admin/customer-care/components/wellbeing-monitor.tsx`
- Create: `modules/admin/customer-care/components/chat-placeholder.tsx`
- Modify: `modules/admin/customer-care/module.tsx`

**Fitur:**
- Tab 1 — Chat (placeholder UI, Socket.io di Phase 6)
- Tab 2 — Tiket Support: list + filter status + resolve
- Tab 3 — Well-Being Monitor: tabel check-in rating + alert rating ≤ 2

- [ ] Buat `hooks/admin/customer-care/type.d.ts` dengan `TTiket`, `TWellbeing`, `TChatSession`
- [ ] Buat `hooks/admin/customer-care/constant.ts` dengan 10 tiket mock + 20 wellbeing check-in mock
- [ ] Buat `hooks/admin/customer-care/request.ts` dengan `getTikets`, `resolveTiket`, `assignTiket`, `getWellbeing`
- [ ] Buat `hooks/admin/customer-care/hook.ts` dengan `useTikets`, `useWellbeing`
- [ ] Buat `hooks/admin/customer-care/index.ts` barrel export
- [ ] Buat `modules/admin/customer-care/components/tiket-table.tsx` — tabel: Peserta, Subjek, Status badge, Assigned To, Tanggal, Actions (View, Resolve, Assign)
- [ ] Buat `modules/admin/customer-care/components/tiket-detail-modal.tsx` — modal: info peserta, pesan tiket, form balasan, tombol Resolve
- [ ] Buat `modules/admin/customer-care/components/wellbeing-monitor.tsx` — tabel: Peserta, Rating (1-5 bintang), Catatan, Tanggal. Row dengan rating ≤ 2 di-highlight merah. Badge "Perlu Follow-up"
- [ ] Buat `modules/admin/customer-care/components/chat-placeholder.tsx` — placeholder dengan pesan "Real-time chat akan aktif setelah Socket.io diintegrasikan (Phase 6)"
- [ ] Replace `modules/admin/customer-care/module.tsx` dengan 3-tab layout
- [ ] Commit: `feat(admin/customer-care): complete tiket & well-being monitor (chat placeholder)`

### 1.4 Kelola Repatriasi (`/admin/repatriasi`)

**Files:**
- Create: `hooks/admin/repatriasi/type.d.ts`
- Create: `hooks/admin/repatriasi/constant.ts`
- Create: `hooks/admin/repatriasi/request.ts`
- Create: `hooks/admin/repatriasi/hook.ts`
- Create: `hooks/admin/repatriasi/index.ts`
- Create: `modules/admin/repatriasi/components/repatriasi-table.tsx`
- Create: `modules/admin/repatriasi/components/exit-interview-modal.tsx`
- Create: `modules/admin/repatriasi/components/alumni-table.tsx`
- Modify: `modules/admin/repatriasi/module.tsx`

**Fitur:**
- Tab 1 — Kelola Kepulangan: peserta kontrak habis, atur tiket pulang, update status
- Tab 2 — Exit Interview: list peserta yang sudah isi form + lihat jawaban
- Tab 3 — Alumni: track alumni yang sudah kembali ke Indonesia

- [ ] Buat `hooks/admin/repatriasi/type.d.ts` dengan `TRepatriasi`, `TExitInterview`, `TAlumni`
- [ ] Buat `hooks/admin/repatriasi/constant.ts` dengan 8 peserta mock di tahap 13-14
- [ ] Buat `hooks/admin/repatriasi/request.ts` dengan `getRepatriasi`, `updateStatus`, `getExitInterviews`, `getAlumni`
- [ ] Buat `hooks/admin/repatriasi/hook.ts` dengan `useRepatriasi`, `useExitInterviews`, `useAlumni`
- [ ] Buat `hooks/admin/repatriasi/index.ts` barrel export
- [ ] Buat `modules/admin/repatriasi/components/repatriasi-table.tsx` — tabel: Peserta, Perusahaan, Tanggal Kontrak Berakhir, Status Tiket Pulang, Actions (Update Status, Lihat Detail)
- [ ] Buat `modules/admin/repatriasi/components/exit-interview-modal.tsx` — modal: form jawaban exit interview (rating pengalaman, saran, rencana setelah pulang)
- [ ] Buat `modules/admin/repatriasi/components/alumni-table.tsx` — tabel: Nama, Negara Kerja, Perusahaan, Tanggal Pulang, Status (Tiba/Dalam Perjalanan)
- [ ] Replace `modules/admin/repatriasi/module.tsx` dengan 3-tab layout
- [ ] Commit: `feat(admin/repatriasi): complete repatriasi & alumni tracking`

### 1.5 Audit Log (`/admin/audit-log`)

**Files:**
- Create: `hooks/admin/audit-log/type.d.ts`
- Create: `hooks/admin/audit-log/constant.ts`
- Create: `hooks/admin/audit-log/request.ts`
- Create: `hooks/admin/audit-log/hook.ts`
- Create: `hooks/admin/audit-log/index.ts`
- Create: `modules/admin/audit-log/components/audit-table.tsx`
- Create: `modules/admin/audit-log/components/audit-filters.tsx`
- Modify: `modules/admin/audit-log/module.tsx`

**Fitur:**
- Tabel semua aktivitas admin (siapa, aksi apa, ke objek apa, kapan)
- Filter: admin user, tipe aksi, date range
- Read-only (tidak ada tombol delete/edit)

- [ ] Buat `hooks/admin/audit-log/type.d.ts` dengan `TAuditLog`, `TAuditFilter`
- [ ] Buat `hooks/admin/audit-log/constant.ts` dengan 30 mock audit entries (berbagai tipe aksi: CREATE, UPDATE, DELETE, APPROVE, REJECT)
- [ ] Buat `hooks/admin/audit-log/request.ts` dengan `getAuditLogs(filter)`
- [ ] Buat `hooks/admin/audit-log/hook.ts` dengan `useAuditLogs`
- [ ] Buat `hooks/admin/audit-log/index.ts` barrel export
- [ ] Buat `modules/admin/audit-log/components/audit-table.tsx` — tabel read-only: Admin, Aksi (badge warna per tipe), Target, Detail, Timestamp. Tidak ada column Actions
- [ ] Buat `modules/admin/audit-log/components/audit-filters.tsx` — filter: dropdown Admin (semua admin), dropdown Tipe Aksi, date range picker
- [ ] Replace `modules/admin/audit-log/module.tsx` dengan assembly: header + filter + tabel
- [ ] Commit: `feat(admin/audit-log): complete read-only audit log`

### 1.6 Laporan & Export (`/admin/laporan`)

**Files:**
- Create: `hooks/admin/laporan/type.d.ts`
- Create: `hooks/admin/laporan/constant.ts`
- Create: `hooks/admin/laporan/request.ts`
- Create: `hooks/admin/laporan/hook.ts`
- Create: `hooks/admin/laporan/index.ts`
- Create: `modules/admin/laporan/components/laporan-form.tsx`
- Create: `modules/admin/laporan/components/laporan-preview.tsx`
- Modify: `modules/admin/laporan/module.tsx`

**Fitur:**
- Form generate laporan: pilih tipe (Peserta/Lowongan/Visa/Kontrak/Keuangan), date range, format (CSV/PDF)
- Preview data sebelum download
- Tombol Download — untuk sekarang: generate CSV mock data (PDF di Phase 8)

- [ ] Buat `hooks/admin/laporan/type.d.ts` dengan `TLaporanType`, `TLaporanFilter`, `TLaporanRow`
- [ ] Buat `hooks/admin/laporan/constant.ts` dengan mock data per tipe laporan
- [ ] Buat `hooks/admin/laporan/request.ts` dengan `generateLaporan(type, filter)` — return CSV string
- [ ] Buat `hooks/admin/laporan/hook.ts` dengan `useLaporan` + fungsi `downloadCsv(data, filename)`
- [ ] Buat `hooks/admin/laporan/index.ts` barrel export
- [ ] Buat `modules/admin/laporan/components/laporan-form.tsx` — form: radio tipe laporan, date range, radio format (CSV/PDF dengan badge "PDF — Coming Soon"), tombol Generate
- [ ] Buat `modules/admin/laporan/components/laporan-preview.tsx` — preview tabel dengan data hasil generate + tombol Download CSV
- [ ] Replace `modules/admin/laporan/module.tsx` dengan assembly: form di kiri, preview di kanan (desktop), stack di mobile
- [ ] Commit: `feat(admin/laporan): complete report generator with CSV export`

### 1.7 Kelola Konten (`/admin/konten`) — MISSING

**Files:**
- Create: `app/admin/konten/page.tsx`
- Create: `hooks/admin/konten/type.d.ts`
- Create: `hooks/admin/konten/constant.ts`
- Create: `hooks/admin/konten/request.ts`
- Create: `hooks/admin/konten/hook.ts`
- Create: `hooks/admin/konten/index.ts`
- Create: `modules/admin/konten/module.tsx`
- Create: `modules/admin/konten/components/cara-kerja-list.tsx`
- Create: `modules/admin/konten/components/cara-kerja-form.tsx`
- Create: `modules/admin/konten/components/solusi-list.tsx`
- Create: `modules/admin/konten/components/solusi-form.tsx`
- Modify: `components/admin/Sidebar.tsx` (tambah link Konten)

**Fitur:**
- Tab 1 — Cara Kerja: CRUD steps pendaftaran. Drag-and-drop reorder. Badge Wajib/Opsional.
- Tab 2 — Solusi Lengkap: CRUD panduan per masalah + dynamic steps (accordion)

- [ ] Buat `hooks/admin/konten/type.d.ts` dengan `TCaraKerja`, `TSolusi`, `TSolusiStep`
- [ ] Buat `hooks/admin/konten/constant.ts` dengan 6 cara kerja steps + 5 solusi entries
- [ ] Buat `hooks/admin/konten/request.ts` dengan CRUD functions untuk cara kerja + solusi
- [ ] Buat `hooks/admin/konten/hook.ts` dengan `useCaraKerja`, `useSolusi` + mutations
- [ ] Buat `hooks/admin/konten/index.ts` barrel export
- [ ] Buat `modules/admin/konten/components/cara-kerja-list.tsx` — draggable list dengan: nomor urut, judul, badge Wajib/Opsional, deskripsi (truncated), Actions (Edit, Delete). Drag handle di kiri.
- [ ] Buat `modules/admin/konten/components/cara-kerja-form.tsx` — modal form: Judul, Deskripsi, toggle Wajib/Opsional, urutan otomatis
- [ ] Buat `modules/admin/konten/components/solusi-list.tsx` — tabel: Judul Masalah, Jumlah Steps, Status, Actions (Edit, Delete)
- [ ] Buat `modules/admin/konten/components/solusi-form.tsx` — modal form: Judul Masalah, dynamic steps list (tambah/hapus step dengan judul + deskripsi)
- [ ] Buat `modules/admin/konten/module.tsx` dengan 2-tab layout
- [ ] Buat `app/admin/konten/page.tsx` mengimpor KontenModule + BaseLayout
- [ ] Tambah link Konten ke sidebar admin dengan icon `FileText` dari lucide-react
- [ ] Commit: `feat(admin/konten): add content management for cara kerja & solusi lengkap`

**Estimasi Phase 1:** 14-16 hari, 7 modul

---

## Phase 2: Complete User Modules (Mock Data)

**Sub-plan:** `2026-04-18-phase-02-user-modules.md`

**Goal:** Build semua modul user yang masih missing/stub menggunakan mock data. Setelah phase ini, user journey lengkap bisa di-test end-to-end di UI.

### 2.1 Fix User Stubs

**2.1a Tes & Sertifikasi User (`/tes-sertifikasi`)**

- [ ] Buat `hooks/tes-sertifikasi/type.d.ts` dengan `TTes`, `TTesJadwal`, `TTesHasil`, `TSertifikat`
- [ ] Buat `hooks/tes-sertifikasi/constant.ts` dengan 5 tes mock (Bahasa Jepang N3, Bahasa Korea TOPIK, dll)
- [ ] Buat `hooks/tes-sertifikasi/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/tes-sertifikasi/components/tes-list.tsx` — card grid: nama tes, tipe, level, badge Wajib/Opsional, skor lulus, jadwal berikutnya, tombol Daftar
- [ ] Buat `modules/tes-sertifikasi/components/tes-hasil.tsx` — tabel hasil: nama tes, skor, status Lulus/Tidak, tanggal, link sertifikat
- [ ] Buat `modules/tes-sertifikasi/components/sertifikat-card.tsx` — card sertifikat dengan tombol Download
- [ ] Update `modules/tes-sertifikasi/module.tsx` dengan 3-tab: Tersedia / Hasil Saya / Sertifikat Saya
- [ ] Commit: `feat(tes-sertifikasi): complete user tes & sertifikasi module`

**2.1b Matching User (`/matching`)**

- [ ] Buat `hooks/matching/type.d.ts` dengan `TMatchResult`, `TMatchStatus`
- [ ] Buat `hooks/matching/constant.ts` dengan 3 hasil matching mock (satu approved, satu pending, satu rejected)
- [ ] Buat `hooks/matching/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/matching/components/match-result-card.tsx` — card dengan: nama lowongan, perusahaan, negara flag, skor matching (progress ring), status badge, breakdown kriteria (Bahasa/Skill/Pengalaman), tombol Lihat Detail
- [ ] Buat `modules/matching/components/no-match-state.tsx` — state jika belum ada match: ilustrasi + tips perbaiki CV (bullet list) + tombol Update CV
- [ ] Update `modules/matching/module.tsx` dengan: header status pipeline step 5, daftar hasil matching, atau no-match-state
- [ ] Commit: `feat(matching): complete user matching results module`

### 2.2 Modul Baru — Kontrak Program (`/kontrak`)

**Files:**
- Create: `app/kontrak/page.tsx`
- Create: `hooks/kontrak/type.d.ts`
- Create: `hooks/kontrak/constant.ts`
- Create: `hooks/kontrak/request.ts`
- Create: `hooks/kontrak/hook.ts`
- Create: `hooks/kontrak/index.ts`
- Create: `modules/kontrak/module.tsx`
- Create: `modules/kontrak/index.ts`
- Create: `modules/kontrak/components/kontrak-status-timeline.tsx`
- Create: `modules/kontrak/components/kontrak-detail-card.tsx`

**Fitur:** Peserta lihat kontrak dengan platform. Status tracker (draft → review → pending-signature → active). Download PDF. Tidak bisa diedit user — hanya view.

- [ ] Buat `hooks/kontrak/type.d.ts` dengan `TKontrakProgram` (id, status, durasi, terms[], benefit[], documentUrl, dates)
- [ ] Buat `hooks/kontrak/constant.ts` dengan 1 mock kontrak program berstatus `pending-signature`
- [ ] Buat `hooks/kontrak/request.ts` dengan `getKontrakProgram()` — return kontrak milik user yang login
- [ ] Buat `hooks/kontrak/hook.ts` dengan `useKontrakProgram`
- [ ] Buat `hooks/kontrak/index.ts` barrel export
- [ ] Buat `modules/kontrak/components/kontrak-status-timeline.tsx` — horizontal stepper 4 step: Draft → Dalam Review → Menunggu Tanda Tangan → Aktif. Step aktif di-highlight
- [ ] Buat `modules/kontrak/components/kontrak-detail-card.tsx` — card dengan: Durasi Program, Tanggal Mulai, Terms (accordion list), Benefits (list), tombol Download PDF (disabled jika belum active)
- [ ] Buat `modules/kontrak/module.tsx` — assembly: banner pipeline step 7, status timeline, detail card, CTA "Hubungi Admin" jika ada pertanyaan
- [ ] Buat `modules/kontrak/index.ts` barrel export
- [ ] Buat `app/kontrak/page.tsx` dengan `KontrakModule` + layout
- [ ] Commit: `feat(kontrak): add kontrak program user view`

### 2.3 Modul Baru — Kontrak Kerja LN (`/kontrak-kerja`)

**Files:**
- Create: `app/kontrak-kerja/page.tsx`
- Create: `hooks/kontrak-kerja/type.d.ts`
- Create: `hooks/kontrak-kerja/constant.ts`
- Create: `hooks/kontrak-kerja/request.ts`
- Create: `hooks/kontrak-kerja/hook.ts`
- Create: `hooks/kontrak-kerja/index.ts`
- Create: `modules/kontrak-kerja/module.tsx`
- Create: `modules/kontrak-kerja/index.ts`
- Create: `modules/kontrak-kerja/components/kontrak-kerja-info.tsx`

**Fitur:** User lihat kontrak dengan perusahaan LN. Info: perusahaan, posisi, gaji, benefit, durasi, tanggal mulai-selesai. Download PDF.

- [ ] Buat `hooks/kontrak-kerja/type.d.ts` dengan `TKontrakKerja` (perusahaan, posisi, gaji, benefit[], durasi, startDate, endDate, status, documentUrl)
- [ ] Buat `hooks/kontrak-kerja/constant.ts` dengan 1 mock kontrak kerja berstatus `active`
- [ ] Buat `hooks/kontrak-kerja/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/kontrak-kerja/components/kontrak-kerja-info.tsx` — 2 kolom: kiri = info perusahaan (logo placeholder, nama, negara flag, industri), kanan = detail kontrak (posisi, gaji per bulan, durasi, tanggal). Benefits sebagai badge list. Tombol Download PDF kontrak.
- [ ] Buat `modules/kontrak-kerja/module.tsx` dengan: banner pipeline step 10, kontrak-kerja-info, warning "Simpan dokumen ini sebagai bukti resmi kontrak Anda"
- [ ] Buat `app/kontrak-kerja/page.tsx`
- [ ] Commit: `feat(kontrak-kerja): add kontrak kerja LN user view`

### 2.4 Modul Baru — Pembekalan (`/pembekalan`)

**Files:**
- Create: `app/pembekalan/page.tsx`
- Create: `hooks/pembekalan/type.d.ts`
- Create: `hooks/pembekalan/constant.ts`
- Create: `hooks/pembekalan/request.ts`
- Create: `hooks/pembekalan/hook.ts`
- Create: `hooks/pembekalan/index.ts`
- Create: `modules/pembekalan/module.tsx`
- Create: `modules/pembekalan/index.ts`
- Create: `modules/pembekalan/components/modul-progress-card.tsx`
- Create: `modules/pembekalan/components/checklist-keberangkatan.tsx`

**Fitur:** Modul pembekalan (Orientasi Perusahaan, Etika Kerja, K3 Safety, Hak & Kewajiban). Progress tracker. Checklist keberangkatan interaktif.

- [ ] Buat `hooks/pembekalan/type.d.ts` dengan `TModulPembekalan`, `TChecklistItem`, `TPembekalanProgress`
- [ ] Buat `hooks/pembekalan/constant.ts` dengan 4 modul mock (2 selesai, 1 in-progress, 1 locked) + 10 checklist items
- [ ] Buat `hooks/pembekalan/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/pembekalan/components/modul-progress-card.tsx` — card per modul: icon, judul, deskripsi, progress bar (%), status badge (Selesai/Dalam Progress/Terkunci), tombol Lanjutkan/Mulai/Terkunci
- [ ] Buat `modules/pembekalan/components/checklist-keberangkatan.tsx` — progress ring (X dari 10 selesai) + checklist interaktif dengan checkbox per item. Setiap checkbox bisa di-toggle.
- [ ] Buat `modules/pembekalan/module.tsx` — assembly: overall progress bar (keseluruhan modul), grid modul cards, section checklist keberangkatan
- [ ] Buat `app/pembekalan/page.tsx`
- [ ] Commit: `feat(pembekalan): add pembekalan & checklist keberangkatan user module`

### 2.5 Modul Baru — CV & Portofolio (`/cv`)

**Files:**
- Create: `app/cv/page.tsx`
- Create: `hooks/cv/type.d.ts`
- Create: `hooks/cv/constant.ts`
- Create: `hooks/cv/request.ts`
- Create: `hooks/cv/hook.ts`
- Create: `hooks/cv/index.ts`
- Create: `modules/cv/module.tsx`
- Create: `modules/cv/index.ts`
- Create: `modules/cv/components/cv-upload-zone.tsx`
- Create: `modules/cv/components/portofolio-list.tsx`

**Fitur:** Upload/manage CV (drag-and-drop). Lihat hasil matching dari sistem. Status matching. Tips perbaiki CV jika belum match.

- [ ] Buat `hooks/cv/type.d.ts` dengan `TCvFile`, `TPortofolio`, `TMatchStatus`
- [ ] Buat `hooks/cv/constant.ts` dengan mock CV uploaded + 2 portofolio items
- [ ] Buat `hooks/cv/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/cv/components/cv-upload-zone.tsx` — drag-and-drop zone: jika sudah upload tampilkan nama file + tanggal upload + tombol Replace. Jika belum: area drop dengan instruksi (PDF, max 5MB)
- [ ] Buat `modules/cv/components/portofolio-list.tsx` — list portofolio dengan: judul, deskripsi, link (opsional), tombol hapus. Plus tombol "Tambah Portofolio"
- [ ] Buat `modules/cv/module.tsx` dengan: section CV Upload, section Portofolio, section Status Matching (card summary dari hasil matching)
- [ ] Buat `app/cv/page.tsx`
- [ ] Commit: `feat(cv): add CV & portofolio management module`

### 2.6 Modul Baru — Komunitas (`/komunitas`)

**Files:**
- Create: `app/komunitas/page.tsx`
- Create: `hooks/komunitas/type.d.ts`
- Create: `hooks/komunitas/constant.ts`
- Create: `hooks/komunitas/request.ts`
- Create: `hooks/komunitas/hook.ts`
- Create: `hooks/komunitas/index.ts`
- Create: `modules/komunitas/module.tsx`
- Create: `modules/komunitas/index.ts`
- Create: `modules/komunitas/components/grup-card.tsx`
- Create: `modules/komunitas/components/post-feed.tsx`
- Create: `modules/komunitas/components/create-post-modal.tsx`

**Fitur:** Browse grup (Komunitas Jepang, Korea, Alumni). Masuk grup. Feed post per grup. Like + comment (mock). Buat post baru.

- [ ] Buat `hooks/komunitas/type.d.ts` dengan `TKomunitas`, `TPost`, `TComment`
- [ ] Buat `hooks/komunitas/constant.ts` dengan 3 grup mock + 10 post mock per grup
- [ ] Buat `hooks/komunitas/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/komunitas/components/grup-card.tsx` — card: nama grup, negara flag, jumlah anggota, deskripsi singkat, tombol Bergabung/Sudah Bergabung
- [ ] Buat `modules/komunitas/components/post-feed.tsx` — daftar post: avatar + nama + waktu + konten + like count + comment count. Tombol Like (toggle). Expand comments.
- [ ] Buat `modules/komunitas/components/create-post-modal.tsx` — modal: textarea konten post, tombol Post
- [ ] Buat `modules/komunitas/module.tsx` — grid grup di atas, feed post grup aktif di bawah + tombol Buat Post (FAB)
- [ ] Buat `app/komunitas/page.tsx`
- [ ] Commit: `feat(komunitas): add komunitas forum module`

### 2.7 Modul Baru — Customer Care (`/customer-care`)

**Files:**
- Create: `app/customer-care/page.tsx`
- Create: `hooks/customer-care/type.d.ts`
- Create: `hooks/customer-care/constant.ts`
- Create: `hooks/customer-care/request.ts`
- Create: `hooks/customer-care/hook.ts`
- Create: `hooks/customer-care/index.ts`
- Create: `modules/customer-care/module.tsx`
- Create: `modules/customer-care/index.ts`
- Create: `modules/customer-care/components/chat-placeholder.tsx`
- Create: `modules/customer-care/components/tiket-form.tsx`
- Create: `modules/customer-care/components/tiket-list.tsx`
- Create: `modules/customer-care/components/wellbeing-checkin.tsx`
- Create: `modules/customer-care/components/faq-accordion.tsx`

**Fitur:** Chat (placeholder). Buat tiket. Lihat riwayat tiket + status. Well-being check-in (muncul jika di pipeline step 12). FAQ.

- [ ] Buat `hooks/customer-care/type.d.ts` dengan `TTiket`, `TWellbeingForm`, `TFaq`
- [ ] Buat `hooks/customer-care/constant.ts` dengan 3 tiket mock + 5 FAQ entries
- [ ] Buat `hooks/customer-care/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/customer-care/components/chat-placeholder.tsx` — UI placeholder chat dengan pesan "Chat sedang dipersiapkan. Gunakan tiket untuk pertanyaan urgent."
- [ ] Buat `modules/customer-care/components/tiket-form.tsx` — form: Subjek (input), Kategori (select), Pesan (textarea), tombol Kirim Tiket
- [ ] Buat `modules/customer-care/components/tiket-list.tsx` — list tiket user: subjek, status badge, tanggal buat, tanggal resolve (jika ada)
- [ ] Buat `modules/customer-care/components/wellbeing-checkin.tsx` — card dengan rating bintang 1-5 + textarea opsional + tombol Kirim. Hanya muncul jika user di step 12.
- [ ] Buat `modules/customer-care/components/faq-accordion.tsx` — accordion dari MOCK_FAQS
- [ ] Buat `modules/customer-care/module.tsx` — 3 tab: Chat / Tiket / FAQ. Wellbeing check-in sebagai sticky banner di atas jika step 12.
- [ ] Buat `app/customer-care/page.tsx`
- [ ] Commit: `feat(customer-care): add customer care user module (chat placeholder)`

### 2.8 Modul Baru — Repatriasi (`/repatriasi`)

**Files:**
- Create: `app/repatriasi/page.tsx`
- Create: `hooks/repatriasi/type.d.ts`
- Create: `hooks/repatriasi/constant.ts`
- Create: `hooks/repatriasi/request.ts`
- Create: `hooks/repatriasi/hook.ts`
- Create: `hooks/repatriasi/index.ts`
- Create: `modules/repatriasi/module.tsx`
- Create: `modules/repatriasi/index.ts`
- Create: `modules/repatriasi/components/kontrak-countdown.tsx`
- Create: `modules/repatriasi/components/kepulangan-checklist.tsx`
- Create: `modules/repatriasi/components/exit-interview-form.tsx`

**Fitur:** Countdown kontrak berakhir. Checklist kepulangan. Form exit interview. Akses alumni community.

- [ ] Buat `hooks/repatriasi/type.d.ts` dengan `TRepatriasi`, `TChecklistKepulangan`, `TExitInterviewForm`
- [ ] Buat `hooks/repatriasi/constant.ts` dengan mock: kontrak berakhir 30 hari lagi, 8 checklist items, 5 exit interview questions
- [ ] Buat `hooks/repatriasi/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/repatriasi/components/kontrak-countdown.tsx` — countdown card: jumlah hari tersisa (besar + menonjol), tanggal berakhir, nama perusahaan
- [ ] Buat `modules/repatriasi/components/kepulangan-checklist.tsx` — checklist interaktif: tiket pulang, packing, clearance dokumen, dll. Progress ring.
- [ ] Buat `modules/repatriasi/components/exit-interview-form.tsx` — form: rating pengalaman (bintang), pertanyaan open-ended (textarea per pertanyaan), tombol Submit
- [ ] Buat `modules/repatriasi/module.tsx` — section: Countdown (full width), Checklist + Exit Interview (2 kolom desktop), link ke komunitas alumni
- [ ] Buat `app/repatriasi/page.tsx`
- [ ] Commit: `feat(repatriasi): add repatriasi user module`

### 2.9 Modul Baru — Sertifikat Saya (`/sertifikat`)

**Files:**
- Create: `app/sertifikat/page.tsx`
- Create: `hooks/sertifikat/type.d.ts`
- Create: `hooks/sertifikat/constant.ts`
- Create: `hooks/sertifikat/request.ts`
- Create: `hooks/sertifikat/hook.ts`
- Create: `hooks/sertifikat/index.ts`
- Create: `modules/sertifikat/module.tsx`
- Create: `modules/sertifikat/index.ts`
- Create: `modules/sertifikat/components/sertifikat-card.tsx`
- Create: `modules/sertifikat/components/sertifikat-filters.tsx`

**Fitur:** Galeri semua sertifikat (pelatihan, tes, pembekalan, pengalaman kerja). Download per sertifikat. Filter per kategori.

- [ ] Buat `hooks/sertifikat/type.d.ts` dengan `TSertifikat` (id, nama, tipe, issuer, tanggal, thumbnailUrl, downloadUrl)
- [ ] Buat `hooks/sertifikat/constant.ts` dengan 6 sertifikat mock (2 pelatihan, 2 tes, 1 pembekalan, 1 pengalaman kerja)
- [ ] Buat `hooks/sertifikat/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/sertifikat/components/sertifikat-card.tsx` — card: thumbnail placeholder, nama sertifikat, issuer, tanggal, tipe badge. Tombol Download + tombol Share (icon LinkedIn)
- [ ] Buat `modules/sertifikat/components/sertifikat-filters.tsx` — filter tabs: Semua / Pelatihan / Tes / Pembekalan / Pengalaman Kerja
- [ ] Buat `modules/sertifikat/module.tsx` — filter tabs di atas, grid 2-3 kolom sertifikat cards
- [ ] Buat `app/sertifikat/page.tsx`
- [ ] Commit: `feat(sertifikat): add sertifikat saya gallery module`

### 2.10 Modul Baru — Notifikasi Full Page (`/notifikasi`)

**Files:**
- Create: `app/notifikasi/page.tsx`
- Create: `hooks/notifikasi/type.d.ts`
- Create: `hooks/notifikasi/constant.ts`
- Create: `hooks/notifikasi/request.ts`
- Create: `hooks/notifikasi/hook.ts`
- Create: `hooks/notifikasi/index.ts`
- Create: `modules/notifikasi/module.tsx`
- Create: `modules/notifikasi/index.ts`
- Create: `modules/notifikasi/components/notifikasi-list.tsx`
- Create: `modules/notifikasi/components/notifikasi-item.tsx`

**Fitur:** Daftar semua notifikasi user. Filter: Semua / Belum Dibaca / Per Kategori. Mark all as read. Klik notifikasi → navigate ke halaman terkait.

- [ ] Buat `hooks/notifikasi/type.d.ts` dengan `TNotifikasi` (id, type, title, message, isRead, link, createdAt)
- [ ] Buat `hooks/notifikasi/constant.ts` dengan 15 notifikasi mock (mix read/unread, berbagai tipe)
- [ ] Buat `hooks/notifikasi/request.ts` + `hook.ts` + `index.ts`
- [ ] Buat `modules/notifikasi/components/notifikasi-item.tsx` — row: dot unread indicator, icon per tipe, title + message (truncated), timestamp relative. Klik → mark as read + navigate ke link
- [ ] Buat `modules/notifikasi/components/notifikasi-list.tsx` — list semua notifikasi + empty state jika kosong
- [ ] Buat `modules/notifikasi/module.tsx` — header dengan "Tandai Semua Dibaca" button + filter tabs + notifikasi-list
- [ ] Buat `app/notifikasi/page.tsx`
- [ ] Commit: `feat(notifikasi): add full notifikasi page`

**Estimasi Phase 2:** 12-14 hari, 10 modul

---

## Phase 3: Prisma Schema Extension

**Sub-plan:** `2026-04-18-phase-03-prisma-schema.md`

**Goal:** Extend Prisma schema dari 1 model (`User`) menjadi 22 model yang mencakup seluruh domain data platform.

**Dependency:** Phase 1 & 2 harus selesai terlebih dahulu agar type interfaces dari hook `type.d.ts` sudah final sebagai referensi schema.

**Files:**
- Modify: `prisma/schema.prisma`
- Modify: `prisma/seed.ts` (tambah seed data untuk semua model)

### 3.1 Core User & Document Models

- [ ] Tambah model `PesertaProfile` — field: userId (FK), pipelineStep (1-14), status, paket, gender, birthDate, phone, address, foto
- [ ] Tambah model `PipelineHistory` — field: userId, step, enteredAt, exitedAt, exitReason
- [ ] Tambah model `Document` — field: userId, type, fileName, fileUrl, fileSize, status, reviewedBy, notes
- [ ] Run `npx prisma migrate dev --name add-peserta-document` dan verify sukses

### 3.2 Lowongan & Matching Models

- [ ] Tambah model `Lowongan` — field: title, company, country, type, salary, description, requirements (Json), deadline, status, postedAt
- [ ] Tambah model `Lamaran` — field: userId, lowonganId, status, coverLetter, appliedAt
- [ ] Tambah model `Matching` — field: userId, lowonganId, score, criteria (Json), status, reviewedBy
- [ ] Run `npx prisma migrate dev --name add-lowongan-matching`

### 3.3 Pelatihan, Program, Tes Models

- [ ] Tambah model `Pelatihan` — field: name, category, instructor, duration, schedule, capacity, enrolled, price, isFree, thumbnail, status
- [ ] Tambah model `PelatihanEnroll` — field: userId, pelatihanId, progress, completedAt
- [ ] Tambah model `ProgramPersiapan` — field: name, category, level, description, duration, totalModul, thumbnail, price, isFree, status
- [ ] Tambah model `Tes` — field: name, type, level, duration, passingScore, price, schedule, isRequired, status
- [ ] Tambah model `TesPeserta` — field: userId, tesId, score, passed, takenAt
- [ ] Run `npx prisma migrate dev --name add-pelatihan-tes`

### 3.4 Process Models

- [ ] Tambah model `Wawancara` — field: userId, company, position, date, time, type, location, status, result, interviewer, notes
- [ ] Tambah model `Kontrak` — field: userId, type, company, position, duration, startDate, endDate, salary, benefits (Json), documentUrl, status
- [ ] Tambah model `Pembekalan` — field: title, description, status + relasi ke `ModulPembekalan`
- [ ] Tambah model `ModulPembekalan` — field: pembekalanId, title, description, duration, order
- [ ] Tambah model `PembekalanProgress` — field: userId, pembekalanId, modulId, completedAt
- [ ] Run `npx prisma migrate dev --name add-wawancara-kontrak-pembekalan`

### 3.5 Operations Models

- [ ] Tambah model `Visa` — field: userId, visaType, country, status, documents (Json), processTime, cost
- [ ] Tambah model `Perjalanan` — field: userId, route, airline, departureDate, status, ticketNumber, estimatedCost
- [ ] Tambah model `Asuransi` — field: userId, packageName, provider, coverage (Json), premiumMonthly, validUntil, status
- [ ] Tambah model `Akomodasi` — field: name, type, country, city, monthlyFee, isFree, facilities (Json), capacity, availableUnits, status
- [ ] Run `npx prisma migrate dev --name add-visa-perjalanan-akomodasi`

### 3.6 Community & Support Models

- [ ] Tambah model `Komunitas` — field: name, country, description, memberCount, status
- [ ] Tambah model `Post` — field: komunitasId, authorId, content, likesCount, commentsCount, status
- [ ] Tambah model `Rekrutmen` — field: name, country, industry, positions (Json), salary, duration, requirements (Json), benefits (Json), status
- [ ] Tambah model `Tiket` — field: userId, subject, message, status, assignedTo, resolvedAt
- [ ] Tambah model `ChatMessage` — field: senderId, receiverId, content, type, fileUrl, isRead, readAt
- [ ] Tambah model `Notifikasi` — field: userId, type, title, message, isRead, link
- [ ] Run `npx prisma migrate dev --name add-community-support`

### 3.7 Financial & Admin Models

- [ ] Tambah model `PembiayaanSkema` — field: name, type, terms (Json), minAmount, maxAmount, interestRate, status
- [ ] Tambah model `PembiayaanPengajuan` — field: userId, skemaId, amount, status, notes, reviewedBy
- [ ] Tambah model `Paket` — field: name, price, duration, description, features (Json), isPopular, isEnterprise, status
- [ ] Tambah model `Pembayaran` — field: userId, paketId, amount, status, method, paidAt
- [ ] Tambah model `AuditLog` — field: adminId, action, target, detail, createdAt
- [ ] Tambah model `WellbeingCheckin` — field: userId, rating, catatan, createdAt
- [ ] Run `npx prisma migrate dev --name add-financial-audit`

### 3.8 Update Seed Data

- [ ] Update `prisma/seed.ts` — tambah seed data representatif untuk setiap model (minimal 3-5 rows per model) agar development & testing bisa dilakukan tanpa manual input
- [ ] Run `npx prisma db seed` dan verify data masuk dengan `npx prisma studio`
- [ ] Commit: `chore(prisma): extend schema to 22 models + comprehensive seed data`

**Estimasi Phase 3:** 5-7 hari

---

## Phase 4: API Routes

**Sub-plan:** `2026-04-18-phase-04-api-routes.md`

**Goal:** Build Next.js API routes untuk semua 22 model. Ikuti pattern `app/api/[resource]/route.ts` (collection) + `app/api/[resource]/[id]/route.ts` (single item).

**Catatan:** Semua routes wajib: (1) validasi session via `getServerSession`, (2) return proper HTTP status codes, (3) validasi input dengan Zod, (4) handle error dengan try/catch.

### 4.1 Peserta API

- [ ] Buat `app/api/peserta/route.ts` — `GET` (list dengan filter + pagination) + `POST` (create peserta profile)
- [ ] Buat `app/api/peserta/[id]/route.ts` — `GET` (detail) + `PUT` (update) + `DELETE`
- [ ] Buat `app/api/peserta/[id]/pipeline/route.ts` — `POST` (update pipeline step dengan history entry)
- [ ] Buat `app/api/peserta/[id]/dokumen/route.ts` — `GET` (list dokumen) + `POST` (upload)
- [ ] Buat `app/api/peserta/[id]/dokumen/[docId]/route.ts` — `PUT` (approve/reject) + `DELETE`

### 4.2 Lowongan & Lamaran API

- [ ] Buat `app/api/lowongan/route.ts` — `GET` + `POST`
- [ ] Buat `app/api/lowongan/[id]/route.ts` — `GET` + `PUT` + `DELETE`
- [ ] Buat `app/api/lowongan/[id]/lamaran/route.ts` — `GET` (list pelamar) + `POST` (apply)
- [ ] Buat `app/api/lamaran/route.ts` — `GET` (semua lamaran, admin view) + filters
- [ ] Buat `app/api/lamaran/[id]/route.ts` — `GET` + `PUT` (update status)

### 4.3 Matching API

- [ ] Buat `app/api/matching/route.ts` — `GET` + `POST` (manual assign)
- [ ] Buat `app/api/matching/[id]/route.ts` — `GET` + `PUT` (approve/reject + catatan)
- [ ] Buat `app/api/matching/run/route.ts` — `POST` (trigger matching algorithm untuk peserta tertentu)

### 4.4 Rekrutmen API

- [ ] Buat `app/api/rekrutmen/route.ts` — `GET` + `POST`
- [ ] Buat `app/api/rekrutmen/[id]/route.ts` — `GET` + `PUT` + `DELETE`

### 4.5 Pelatihan & Program API

- [ ] Buat `app/api/pelatihan/route.ts` + `app/api/pelatihan/[id]/route.ts`
- [ ] Buat `app/api/pelatihan/[id]/enroll/route.ts` — `POST` (daftar) + `GET` (status enroll user)
- [ ] Buat `app/api/pelatihan/[id]/progress/route.ts` — `PUT` (update progress peserta)
- [ ] Buat `app/api/program-persiapan/route.ts` + `[id]/route.ts`

### 4.6 Tes & Sertifikasi API

- [ ] Buat `app/api/tes/route.ts` + `app/api/tes/[id]/route.ts`
- [ ] Buat `app/api/tes/[id]/hasil/route.ts` — `GET` (hasil per tes) + `POST` (input hasil peserta)
- [ ] Buat `app/api/tes/[id]/peserta/route.ts` — `GET` (semua peserta + hasil, dengan export CSV)

### 4.7 Wawancara API

- [ ] Buat `app/api/wawancara/route.ts` — `GET` + `POST`
- [ ] Buat `app/api/wawancara/[id]/route.ts` — `GET` + `PUT` (update hasil) + `DELETE` (cancel)

### 4.8 Kontrak API

- [ ] Buat `app/api/kontrak/route.ts` — `GET` + `POST`
- [ ] Buat `app/api/kontrak/[id]/route.ts` — `GET` + `PUT` + `DELETE`
- [ ] Buat `app/api/kontrak/me/route.ts` — `GET` (kontrak milik user yang login, type = program)
- [ ] Buat `app/api/kontrak-kerja/me/route.ts` — `GET` (kontrak kerja LN milik user yang login)

### 4.9 Pembekalan API

- [ ] Buat `app/api/pembekalan/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/pembekalan/[id]/progress/route.ts` — `GET` (progress user) + `PUT` (update modul selesai)

### 4.10 Visa, Perjalanan, Akomodasi API

- [ ] Buat `app/api/visa/route.ts` + `[id]/route.ts` + `[id]/status/route.ts`
- [ ] Buat `app/api/visa-types/route.ts` + `[id]/route.ts` (CRUD tipe visa, admin only)
- [ ] Buat `app/api/perjalanan/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/asuransi/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/akomodasi/route.ts` + `[id]/route.ts`

### 4.11 Komunitas & Post API

- [ ] Buat `app/api/komunitas/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/komunitas/[id]/posts/route.ts` — `GET` + `POST`
- [ ] Buat `app/api/posts/[id]/route.ts` — `PUT` (hide/flag, admin) + `DELETE`
- [ ] Buat `app/api/posts/[id]/like/route.ts` — `POST` (toggle like)

### 4.12 Support & Notifikasi API

- [ ] Buat `app/api/tiket/route.ts` — `GET` + `POST`
- [ ] Buat `app/api/tiket/[id]/route.ts` — `GET` + `PUT` (resolve, assign)
- [ ] Buat `app/api/notifikasi/route.ts` — `GET` (semua notifikasi user) + `PUT` (mark all as read)
- [ ] Buat `app/api/notifikasi/[id]/read/route.ts` — `PUT` (mark single as read)
- [ ] Buat `app/api/wellbeing/route.ts` — `POST` (submit check-in) + `GET` (admin: semua data)

### 4.13 Financial API

- [ ] Buat `app/api/pembiayaan/skema/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/pembiayaan/pengajuan/route.ts` + `[id]/route.ts` + `[id]/review/route.ts`
- [ ] Buat `app/api/paket/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/pembayaran/route.ts` + `[id]/route.ts`

### 4.14 Admin-only API

- [ ] Buat `app/api/admin/users/route.ts` + `[id]/route.ts` (CRUD admin users, superadmin only)
- [ ] Buat `app/api/audit-log/route.ts` — `GET` dengan filter (admin only, read-only)
- [ ] Buat `app/api/laporan/route.ts` — `POST` (generate CSV), return CSV string sebagai download
- [ ] Buat `app/api/konten/cara-kerja/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/konten/solusi/route.ts` + `[id]/route.ts`
- [ ] Buat `app/api/repatriasi/route.ts` + `[id]/route.ts` + `[id]/exit-interview/route.ts`

**Estimasi Phase 4:** 10-12 hari

---

## Phase 5: Replace Mock Data with Real API

**Sub-plan:** `2026-04-18-phase-05-api-integration.md`

**Goal:** Ganti semua `setTimeout` mock di `request.ts` setiap modul dengan Axios calls ke API routes yang dibangun di Phase 4.

**Pattern yang diikuti:** Setiap `request.ts` menggunakan `axiosInstance` dari `config/axios.ts`. Error handling dengan try/catch → throw error untuk ditangani oleh React Query.

**Urutan prioritas (berdasarkan user journey):**
1. Auth + Peserta Profile (unblocks semua authenticated pages)
2. Pipeline step updates
3. Lowongan + Lamaran + Matching
4. Pelatihan + Tes
5. Wawancara + Kontrak
6. Visa + Perjalanan + Akomodasi
7. Komunitas + Support
8. Financial

Untuk setiap modul yang diintegrasikan:
- [ ] Update `request.ts` → replace `setTimeout` mock dengan `axiosInstance.get/post/put/delete`
- [ ] Update `hook.ts` jika perlu (tambah `onSuccess`, `invalidateQueries`)
- [ ] Verify di browser: loading skeleton muncul → data render dari DB
- [ ] Commit: `feat([modul]): integrate real API`

**Estimasi Phase 5:** 8-10 hari

---

## Phase 6: Real-time Features (Socket.io)

**Sub-plan:** `2026-04-18-phase-06-socket-realtime.md`

**Goal:** Implementasi fitur real-time: chat customer care + push notifikasi.

**Files:**
- Create: `server.ts` (custom Next.js server dengan Socket.io)
- Create: `lib/socket.ts` (Socket.io server instance singleton)
- Create: `context/socket-context.tsx` (React context untuk socket client)
- Modify: `modules/customer-care/components/chat-placeholder.tsx` → `chat-room.tsx` (full chat UI)
- Modify: `modules/admin/customer-care/components/chat-placeholder.tsx` → `admin-chat.tsx`

### 6.1 Socket.io Server Setup

- [ ] Install `socket.io` (server) + `socket.io-client`
- [ ] Buat `server.ts` — custom HTTP server yang attach Socket.io ke Next.js request handler
- [ ] Buat `lib/socket.ts` — singleton socket server instance
- [ ] Buat `context/socket-context.tsx` — React context yang initialize socket client + provide via `useSocket()` hook
- [ ] Update `package.json` `scripts.dev` dan `scripts.start` untuk menggunakan `server.ts`
- [ ] Test: buka 2 tab browser, verify koneksi socket terbentuk di console
- [ ] Commit: `feat(socket): add Socket.io custom server`

### 6.2 Customer Care Chat

**Events:**
- `chat:join` — user join room (roomId = `chat:${userId}`)
- `chat:message` — kirim pesan `{ senderId, content, type }`
- `chat:message:received` — broadcast ke room
- `chat:typing` — typing indicator
- `chat:read` — mark messages as read

- [ ] Tambah socket handlers di `lib/socket.ts` untuk semua events di atas
- [ ] Buat `modules/customer-care/components/chat-room.tsx` — UI chat: daftar pesan di atas, input + tombol kirim di bawah, typing indicator, auto-scroll ke bawah
- [ ] Update `modules/customer-care/module.tsx` — replace `chat-placeholder` dengan `chat-room`
- [ ] Buat `modules/admin/customer-care/components/admin-chat.tsx` — UI admin: list active chats di sidebar kiri, chat room di kanan
- [ ] Update `modules/admin/customer-care/module.tsx` — replace chat tab placeholder dengan `admin-chat`
- [ ] Commit: `feat(customer-care): add real-time chat via Socket.io`

### 6.3 Push Notifikasi Real-time

**Events:**
- `notification:new` — server emit ke user room saat ada notifikasi baru

- [ ] Dari API routes yang membuat notifikasi (approve pipeline, wawancara dijadwalkan, dll) — emit `notification:new` via socket setelah save ke DB
- [ ] Di navbar user: `useSocket()` + listen `notification:new` → update bell badge count
- [ ] Commit: `feat(notifikasi): add real-time push notification via Socket.io`

**Estimasi Phase 6:** 5-7 hari

---

## Phase 7: RBAC Enforcement

**Sub-plan:** `2026-04-18-phase-07-rbac.md`

**Goal:** Full enforcement role-based access — admin routes terlindungi per role, user routes terlindungi per pipeline step.

**Files:**
- Modify: `middleware.ts` (Next.js middleware)
- Create: `lib/rbac.ts` (permission checker helpers)

### 7.1 Admin Middleware

- [ ] Update `middleware.ts` — cek session di setiap `/admin/*` route. Redirect ke `/auth/login` jika tidak ada session. Redirect ke `/admin/dashboard` jika role bukan admin/superadmin.
- [ ] Buat `lib/rbac.ts` dengan `hasPermission(role, module, action)` — return boolean berdasarkan table RBAC di spec section 7.0
- [ ] Di setiap admin API route yang superadmin-only (`/admin/users`, `/audit-log`, `/laporan`): tambah check `if (session.user.role !== 'superadmin') return 403`
- [ ] Di admin UI: semua menu Superadmin-only di sidebar — wrap dengan check `session.user.role === 'superadmin'`. Tombol delete/approve yang hanya superadmin — hidden jika role admin biasa.
- [ ] Commit: `feat(rbac): enforce admin role-based access control`

### 7.2 User Pipeline Step Gating

- [ ] Buat `lib/pipeline-gate.ts` dengan `canAccessStep(currentStep, requiredStep)` — return boolean
- [ ] Di setiap user module yang tied ke pipeline step: tambah guard. Jika user belum di step yang diperlukan → tampilkan `PipelineGateCard` dengan info "Fitur ini tersedia setelah kamu menyelesaikan [step X]" + CTA ke step aktif
- [ ] Buat `components/atoms/PipelineGateCard.tsx` — shared component untuk state locked
- [ ] Commit: `feat(rbac): add user pipeline step access gating`

**Estimasi Phase 7:** 3-4 hari

---

## Phase 8: Polish & QA

**Sub-plan:** `2026-04-18-phase-08-polish.md`

**Goal:** Mobile responsiveness final, pipeline tracker user dashboard, PDF export, dan integration testing.

### 8.1 User Dashboard Pipeline Tracker

- [ ] Update `modules/beranda/module.tsx` — tambah horizontal stepper 14 tahap di atas dashboard (step selesai: hijau + checkmark, step aktif: biru + pulse, step belum: abu-abu + dashed). Data dari session user `pipelineStep`.
- [ ] Setiap step yang selesai bisa diklik → navigate ke halaman terkait

### 8.2 PDF Export Laporan

- [ ] Install `jspdf` + `jspdf-autotable`
- [ ] Update `app/api/laporan/route.ts` — jika format = PDF, generate PDF menggunakan jsPDF dan return sebagai buffer

### 8.3 Mobile Responsiveness Audit

- [ ] Test semua halaman user di viewport 375px (iPhone SE)
- [ ] Fix layout issues: stacking grid, hamburger menu, bottom navigation opsional
- [ ] Prioritas: Dashboard, Bantuan Darurat, Customer Care, Komunitas, Notifikasi

### 8.4 Error States & Loading Skeletons

- [ ] Audit semua modul — pastikan setiap `useQuery` punya: loading skeleton (animate-pulse), error state dengan tombol retry, empty state yang informatif
- [ ] Commit: `chore(polish): add consistent loading/error/empty states`

### 8.5 Build Verification

- [ ] Run `yarn build` — harus zero errors
- [ ] Fix semua TypeScript errors yang muncul saat build
- [ ] Commit: `chore: final build verification`

**Estimasi Phase 8:** 5-7 hari

---

## Summary

| Phase | Scope | Estimasi |
|---|---|---|
| 1 | Complete Admin Stubs (6 stub + 1 missing = 7 modul) | 14-16 hari |
| 2 | Complete User Modules (9 missing + 2 fix = 11 modul) | 12-14 hari |
| 3 | Prisma Schema Extension (1 → 22 model) | 5-7 hari |
| 4 | API Routes (14 endpoint groups) | 10-12 hari |
| 5 | Replace Mock → Real API (semua modul) | 8-10 hari |
| 6 | Socket.io Real-time (chat + notif) | 5-7 hari |
| 7 | RBAC Enforcement | 3-4 hari |
| 8 | Polish & QA | 5-7 hari |
| **Total** | | **~62-77 hari** |

## Execution Strategy

1. **Phase 1 dan 2 bisa diparalelkan** — admin stubs dan user modules independent satu sama lain. Assign ke developer berbeda.
2. **Phase 3 (Prisma) mulai setelah Phase 2** — agar type interfaces dari hooks sudah final sebagai referensi.
3. **Phase 4 (API) langsung setelah Phase 3** — sequential, satu bergantung ke yang lain.
4. **Phase 5 (Integration) mulai bersamaan dengan akhir Phase 4** — bisa dimulai modul demi modul saat API route-nya selesai.
5. **Phase 6 (Socket.io) setelah Phase 4 selesai** — butuh API yang stabil.
6. **Phase 7 & 8 terakhir** — enforcement dan polish setelah semua fitur ada.

## Cara Menggunakan Plan Ini

Setiap phase bisa diminta sub-plan detailnya yang berisi:
- Kode lengkap per step (tidak ada placeholder)
- Exact file paths
- Perintah test dan expected output
- Commit messages

**Untuk mulai:** Pilih Phase 1 atau 2, minta sub-plan detailnya, lalu execute dengan `superpowers:subagent-driven-development`.
