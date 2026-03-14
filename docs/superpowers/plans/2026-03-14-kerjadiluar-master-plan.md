# Kerjadiluar — Master Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the full Kerjadiluar platform (61 features) across two apps: `apps/kd` (user) and `apps/kd-admin` (admin panel), migrated from the existing KampusGratis codebase.

**Architecture:** Nx monorepo with Next.js 14 App Router. Two apps share libs (components, utils). Admin follows CRUD pattern (hooks → modules → pages). User app has public pages + authenticated features with 14-step pipeline tracker. Real-time via Socket.io for chat & notifications.

**Tech Stack:** Next.js 14, TypeScript 5.1, Recoil, TanStack React Query 4, NextAuth.js, Tailwind CSS 3 + NextUI 2, Socket.io, Axios, Lucide React, React Hook Form + Zod

**Spec:** `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md`

---

## Decomposition Strategy

This project is too large for a single plan. It is decomposed into **12 phases** (aligned with sprints from the spec). Each phase produces working, testable software and has its own detailed sub-plan.

**Dependency order:** Phase 1 must complete first (foundation). Phases 2-4 can partially overlap. Phases 5+ depend on earlier phases for shared components.

---

## Phase Overview

### Phase 1: Foundation & Migration (Sprint 1)
**Sub-plan:** `2026-03-14-phase-01-foundation.md`
**Scope:**
- [ ] Rename `apps/kg` → `apps/kd`, `apps/kg-admin` → `apps/kd-admin`
- [ ] Update Nx config, tsconfig paths, build scripts
- [ ] Cleanup semua modul KampusGratis yang tidak relevan dari kedua apps
- [ ] Update branding (layout.tsx, Sidebar.tsx, BaseLayout.tsx)
- [ ] Setup shared types (`libs/types/`) — pipeline, roles, common interfaces
- [ ] Setup shared admin CRUD pattern (reusable table, form, filter components)
- [ ] Auth: email verification flow, role-based redirect
- [ ] Admin: Dashboard placeholder + Sidebar skeleton dengan semua menu groups

**Output:** Kedua apps bisa build & run, branding Kerjadiluar, sidebar admin lengkap, auth flow berfungsi.

**Estimasi:** 8-10 tasks, ~5 hari

---

### Phase 2: Admin Dashboard + Kelola Peserta (Sprint 2)
**Sub-plan:** `2026-03-14-phase-02-dashboard-peserta.md`
**Scope:**
- [ ] Admin Dashboard: stat cards, pipeline funnel, recent participants, alert panel, trend chart
- [ ] Kelola Peserta: types, mock data, hooks, list page (search/filter/pagination), detail page (profil + pipeline tracker + dokumen), approve pendaftaran, update status pipeline, verifikasi dokumen
- [ ] Sidebar menu: Dashboard + Peserta active states

**Output:** Admin dashboard fungsional + CRUD peserta lengkap dengan pipeline management.

**Estimasi:** 15 tasks, ~8 hari

---

### Phase 3: Kelola Lowongan + Matching + Rekrutmen (Sprint 3)
**Sub-plan:** `2026-03-14-phase-03-lowongan-matching-rekrutmen.md`
**Scope:**
- [ ] Kelola Lowongan: CRUD + list pelamar per lowongan
- [ ] Kelola Matching & CV: hasil matching, review CV, override, approve match
- [ ] Kelola Rekrutmen Mitra: CRUD perusahaan mitra
- [ ] Matching algorithm (scoring 6 criteria, threshold 60%)
- [ ] Sidebar menu updates

**Output:** Admin bisa kelola lowongan, review CV, matching peserta-lowongan, kelola mitra rekrutmen.

**Estimasi:** 18 tasks, ~10 hari

---

### Phase 4: Kelola Pelatihan + Tes & Sertifikasi (Sprint 4)
**Sub-plan:** `2026-03-14-phase-04-pelatihan-tes.md`
**Scope:**
- [ ] Kelola Pelatihan: CRUD + progress peserta
- [ ] Kelola Program Persiapan: CRUD
- [ ] Kelola Tes & Sertifikasi: CRUD + hasil peserta + export CSV + generate sertifikat
- [ ] Sidebar menu updates

**Output:** Admin bisa kelola semua pelatihan, program, dan tes.

**Estimasi:** 16 tasks, ~8 hari

---

### Phase 5: Kelola Wawancara + Visa (Sprint 5)
**Sub-plan:** `2026-03-14-phase-05-wawancara-visa.md`
**Scope:**
- [ ] Kelola Wawancara: jadwalkan, list, update hasil, batalkan
- [ ] Kelola Visa & Perizinan: CRUD tipe visa, pengajuan peserta, review dokumen, statistik
- [ ] Sidebar menu updates

**Output:** Admin bisa jadwalkan wawancara dan kelola proses visa.

**Estimasi:** 14 tasks, ~7 hari

---

### Phase 6: Kelola Akomodasi + Paket (Sprint 6)
**Sub-plan:** `2026-03-14-phase-06-akomodasi-paket.md`
**Scope:**
- [ ] Kelola Akomodasi: CRUD + ketersediaan tracking
- [ ] Kelola Paket & Pembayaran: CRUD paket + riwayat pembayaran
- [ ] Sidebar menu updates

**Output:** Admin bisa kelola akomodasi dan paket harga.

**Estimasi:** 12 tasks, ~6 hari

---

### Phase 7: Kelola Perjalanan + Pembekalan (Sprint 7)
**Sub-plan:** `2026-03-14-phase-07-perjalanan-pembekalan.md`
**Scope:**
- [ ] Kelola Perjalanan & Asuransi: 2 tab (perjalanan + asuransi), update status, detail + timeline
- [ ] Kelola Pembekalan: CRUD + modul dinamis + progress peserta
- [ ] Sidebar menu updates

**Output:** Admin bisa track perjalanan/asuransi dan kelola pembekalan.

**Estimasi:** 14 tasks, ~7 hari

---

### Phase 8: Kelola Pembiayaan + Kontrak (Sprint 8)
**Sub-plan:** `2026-03-14-phase-08-pembiayaan-kontrak.md`
**Scope:**
- [ ] Kelola Pembiayaan: CRUD skema + review pengajuan
- [ ] Kelola Kontrak: kontrak program + kontrak kerja LN, upload PDF, timeline status
- [ ] Sidebar menu updates

**Output:** Admin bisa kelola pembiayaan dan semua jenis kontrak.

**Estimasi:** 14 tasks, ~7 hari

---

### Phase 9: Kelola Komunitas + Bantuan Darurat (Sprint 9)
**Sub-plan:** `2026-03-14-phase-09-komunitas-darurat.md`
**Scope:**
- [ ] Kelola Komunitas: CRUD grup + moderasi post
- [ ] Kelola Bantuan Darurat: CRUD kontak + laporan darurat
- [ ] Sidebar menu updates

**Output:** Admin bisa moderasi komunitas dan handle laporan darurat.

**Estimasi:** 12 tasks, ~6 hari

---

### Phase 10: User App — Public Pages + Landing (Sprint 10)
**Sub-plan:** `2026-03-14-phase-10-user-public.md`
**Scope:**
- [ ] Landing page: hero, fitur unggulan, cara kerja, paket, testimoni, mitra, CTA
- [ ] 10 halaman publik: lowongan, pelatihan, rekrutmen, program-persiapan, solusi-lengkap, visa-izin-tinggal, akomodasi, pembiayaan, paket, cara-kerja
- [ ] Navbar guest + navbar user (mega menu)
- [ ] Auth pages: login, register, forgot-password, verify-email

**Output:** Semua halaman publik user app berfungsi + auth flow.

**Estimasi:** 20 tasks, ~10 hari

---

### Phase 11: User App — Authenticated Features (Sprint 11)
**Sub-plan:** `2026-03-14-phase-11-user-authenticated.md`
**Scope:**
- [ ] Dashboard pribadi + pipeline tracker (horizontal stepper)
- [ ] Profil & Administrasi (4 tab + upload dokumen)
- [ ] CV & Portofolio + matching results
- [ ] Pelatihan (enrolled view + progress)
- [ ] Tes & Sertifikasi (jadwal + hasil + sertifikat)
- [ ] Wawancara (jadwal + konfirmasi + hasil)
- [ ] Kontrak (program + kerja LN)
- [ ] Pembekalan (modul + progress + checklist)
- [ ] Visa, Perjalanan, Akomodasi (status tracking)
- [ ] Komunitas (forum + posting)
- [ ] Bantuan Darurat (SOS + contacts)
- [ ] Pembiayaan (ajukan + tracking)
- [ ] Repatriasi (countdown + checklist + exit interview)
- [ ] Sertifikat Saya (galeri + download)
- [ ] Notifikasi (bell + dropdown + halaman)
- [ ] Pengaturan akun

**Output:** Semua 24 fitur user authenticated berfungsi.

**Estimasi:** 30 tasks, ~15 hari

---

### Phase 12: Superadmin + Real-time + Polish (Sprint 12)
**Sub-plan:** `2026-03-14-phase-12-superadmin-realtime.md`
**Scope:**
- [ ] Customer Care admin: real-time chat (Socket.io) + tiket support + well-being monitor
- [ ] Customer Care user: chat + tiket + well-being check-in
- [ ] Repatriasi admin: kelola kepulangan + exit interview + alumni
- [ ] Kelola Konten: cara daftar (drag reorder) + solusi lengkap
- [ ] Superadmin: kelola admin users, pengaturan sistem, laporan & export, notifikasi broadcast, audit log
- [ ] RBAC enforcement across all admin routes
- [ ] Notification bell (admin + user)
- [ ] Mobile responsiveness polish
- [ ] Final integration testing

**Output:** Platform lengkap 100% sesuai spec.

**Estimasi:** 25 tasks, ~12 hari

---

## Summary

| Phase | Sprint | Scope | Tasks | Hari |
|---|---|---|---|---|
| 1 | Sprint 1 | Foundation & Migration | ~10 | ~5 |
| 2 | Sprint 2 | Dashboard + Peserta | ~15 | ~8 |
| 3 | Sprint 3 | Lowongan + Matching + Rekrutmen | ~18 | ~10 |
| 4 | Sprint 4 | Pelatihan + Tes | ~16 | ~8 |
| 5 | Sprint 5 | Wawancara + Visa | ~14 | ~7 |
| 6 | Sprint 6 | Akomodasi + Paket | ~12 | ~6 |
| 7 | Sprint 7 | Perjalanan + Pembekalan | ~14 | ~7 |
| 8 | Sprint 8 | Pembiayaan + Kontrak | ~14 | ~7 |
| 9 | Sprint 9 | Komunitas + Bantuan Darurat | ~12 | ~6 |
| 10 | Sprint 10 | User Public Pages | ~20 | ~10 |
| 11 | Sprint 11 | User Authenticated Features | ~30 | ~15 |
| 12 | Sprint 12 | Superadmin + Real-time + Polish | ~25 | ~12 |
| **Total** | | | **~200** | **~101 hari** |

---

## Execution Strategy

1. Start with Phase 1 (foundation) — this unblocks everything
2. Phases 2-9 (admin) can be executed sequentially, each building on shared patterns from Phase 1
3. Phase 10-11 (user app) can start after Phase 1, but benefits from admin mock data being ready
4. Phase 12 (superadmin + real-time) is the final integration phase

**Recommended approach:** Execute Phase 1 first, then alternate between admin phases (2-9) and user phases (10-11) to maintain momentum on both apps. Phase 12 last.

---

## How to Use This Plan

Each phase has its own detailed sub-plan file with:
- Exact file paths for every task
- Code snippets for implementation
- Test commands and expected output
- Commit messages

**To start:** Open the Phase 1 sub-plan and follow the tasks sequentially.

**Sub-plans will be created on-demand** — when you're ready to start a phase, request the detailed sub-plan for that phase.
