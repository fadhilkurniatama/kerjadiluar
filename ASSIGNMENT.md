# Assignment: Intern 2 — Matching & CV + Komunitas + Bantuan Darurat

## Overview
Kamu bertanggung jawab membangun 3 modul admin di `apps/kd-admin`:
1. **Kelola Matching & CV** — Hasil matching peserta-lowongan, review CV, approve/reject
2. **Kelola Komunitas** — CRUD grup komunitas + moderasi post
3. **Kelola Bantuan Darurat** — CRUD kontak darurat + laporan darurat

## Referensi (Golden Example)
Pelajari modul **Peserta** sebagai contoh pattern:
- Data layer: `apps/kd-admin/hooks/peserta/`
- UI layer: `apps/kd-admin/modules/peserta/`
- Page layer: `apps/kd-admin/app/peserta/`

## Cara Kerja
1. `yarn kd-admin:serve` — jalankan dev server
2. Buat file sesuai daftar di bawah
3. `yarn kd-admin:build` — WAJIB jalankan setiap selesai 1 modul untuk verify
4. Commit: `feat(matching): deskripsi singkat`
5. Push ke branch ini: `git push origin intern/2-matching-komunitas-darurat`

## Rules
- **JANGAN ubah file di luar folder yang di-assign**
- Mock data dulu, real API nanti
- Setiap mock request pakai `setTimeout(resolve, 500)`
- Selalu ada loading skeleton (`animate-pulse`) dan error state
- Gunakan `lucide-react` untuk icons, Tailwind CSS untuk styling
- Responsive: mobile-first
- JANGAN commit `.next/` atau `dist/`

## Naming Convention
- Folder: kebab-case (`matching`, `komunitas`, `bantuan-darurat`)
- Component: kebab-case (`matching-table.tsx`)
- Types: PascalCase prefix T (`TMatching`, `TKomunitas`)
- Hooks: camelCase prefix use (`useMatching`)
- Constants: UPPER_SNAKE_CASE (`MOCK_MATCHING`)

---

## Modul 1: Kelola Matching & CV

### Spec (design doc section 6.5)
- **Hasil Matching:** Tabel hasil matching otomatis peserta-lowongan
- **Review CV:** Review CV peserta, beri catatan/skor
- **Override:** Manual assign/reassign peserta ke lowongan
- **Approve Match:** Approve/reject hasil matching sebelum lanjut ke interview

### Matching Criteria (Semi-otomatis)
Sistem mencocokkan peserta ke lowongan berdasarkan:
1. Negara tujuan (Jepang/Korea) — wajib cocok
2. Bahasa (sertifikat bahasa level) — bobot 30%
3. Skill/keahlian dari CV vs requirements — bobot 30%
4. Pengalaman kerja relevan — bobot 20%
5. Preferensi tipe kontrak — bobot 10%
6. Range gaji — bobot 10%

Hasil: skor 0-100%. Threshold minimum 60% untuk di-suggest ke admin.

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/matching/`

**1. `type.d.ts`**
```typescript
export type TMatching = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  lowonganId: string;
  lowonganTitle: string;
  company: string;
  score: number; // 0-100
  criteria: {
    bahasa: number;
    skill: number;
    experience: number;
    contractType: number;
    salary: number;
  };
  status: 'suggested' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: string;
};

export type TCVReview = {
  id: string;
  participantId: string;
  participantName: string;
  cvUrl: string;
  cvFileName: string;
  uploadedAt: string;
  score?: number;
  notes?: string;
  status: 'pending' | 'reviewed';
  reviewedBy?: string;
};

export type TMatchingFilters = {
  search?: string;
  status?: 'suggested' | 'approved' | 'rejected';
  minScore?: number;
  page?: number;
  limit?: number;
};
```

**2. `constant.ts`** — Mock data:
- 15 matching results (mix status, scores 45-95%)
- 10 CV reviews (mix pending/reviewed)

**3. `request.ts`** — Functions:
```typescript
export async function getMatchingResults(filters?: TMatchingFilters): Promise<PaginatedResponse<TMatching>>
export async function getCVReviews(): Promise<TCVReview[]>
export async function approveMatch(id: string): Promise<void>
export async function rejectMatch(id: string, reason: string): Promise<void>
export async function reviewCV(id: string, score: number, notes: string): Promise<void>
export async function overrideMatch(participantId: string, lowonganId: string): Promise<void>
```

**4. `hook.ts`** — `useMatchingResults`, `useCVReviews`, `useApproveMatch`, `useRejectMatch`, `useReviewCV`, `useOverrideMatch`

**5. `index.ts`** — Barrel export

#### UI Layer: `apps/kd-admin/modules/matching/`

**6. `components/matching-filters.tsx`** — Search, filter status, minimum score slider

**7. `components/matching-table.tsx`**
- Kolom: Peserta, Lowongan, Perusahaan, Skor (progress bar berwarna: hijau >80, kuning 60-80, merah <60), Status (badge), Aksi (Approve/Reject)
- Klik row → detail dengan breakdown criteria

**8. `components/cv-review-table.tsx`**
- Kolom: Peserta, File CV (link download), Tanggal Upload, Skor, Status, Aksi (Review)
- Modal review: preview CV link, input skor (1-100), textarea catatan

**9. `components/matching-override.tsx`**
- Modal untuk manual assign: searchable dropdown peserta + searchable dropdown lowongan
- Tombol Assign

**10. `module.tsx`** — 2 tab: "Hasil Matching" + "Review CV"

#### Pages: `apps/kd-admin/app/matching/`
**11. `page.tsx`**

### Commit Sequence
```
feat(matching): add type definitions and mock data
feat(matching): add hooks and request layer
feat(matching): add matching table with filters and scoring
feat(matching): add CV review table and override modal
```

---

## Modul 2: Kelola Komunitas

### Spec (design doc section 6.18)
- **CRUD Komunitas:** Create/edit/delete grup (Komunitas Jepang, Korea, Alumni)
- **Moderasi Post:** Hide/flag/delete post + filter status
- **Detail:** Info komunitas + feed posts + aksi moderasi

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/komunitas/`

**1. `type.d.ts`**
```typescript
export type TKomunitas = {
  id: string;
  name: string;
  country: 'jp' | 'kr' | 'all';
  description: string;
  memberCount: number;
  postCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TPost = {
  id: string;
  komunitasId: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  likesCount: number;
  commentsCount: number;
  status: 'published' | 'hidden' | 'flagged';
  createdAt: string;
};

export type TKomunitasDetail = TKomunitas & {
  posts: TPost[];
};

export type TKomunitasFilters = {
  search?: string;
  status?: 'active' | 'inactive';
  page?: number;
  limit?: number;
};

export type TKomunitasForm = {
  name: string;
  country: 'jp' | 'kr' | 'all';
  description: string;
  status: 'active' | 'inactive';
};
```

**2. `constant.ts`** — 5 komunitas + 20 posts (mix status)

**3-5. `request.ts`, `hook.ts`, `index.ts`** — CRUD komunitas + moderasi post (hidePost, flagPost, deletePost)

#### UI Layer: `apps/kd-admin/modules/komunitas/`

**6. `components/komunitas-table.tsx`** — Nama, Negara, Members, Posts, Status, Aksi
**7. `components/komunitas-form.tsx`** — Form create/edit
**8. `module.tsx`** — List page

#### Detail: `apps/kd-admin/modules/komunitas/detail/`
**9. `components/komunitas-info.tsx`** — Info komunitas
**10. `components/post-feed.tsx`** — Feed posts + tombol moderasi (Hide/Flag/Delete) per post
**11. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/komunitas/`
**12. `page.tsx`** + **13. `[id]/page.tsx`**

### Commit Sequence
```
feat(komunitas): add type definitions and mock data
feat(komunitas): add hooks and request layer
feat(komunitas): add list page with filters
feat(komunitas): add detail page with post moderation
feat(komunitas): add create/edit form
```

---

## Modul 3: Kelola Bantuan Darurat

### Spec (design doc section 6.19)
- **Tab Kontak Darurat:** CRUD kontak per jenis (Medis, Hukum, Kecelakaan, Kehilangan Dokumen, Kekerasan) + badge 24/7
- **Tab Laporan Darurat:** Tabel laporan + filter status (reported/in-progress/resolved)
- **Detail Laporan:** Info lengkap + update status + catatan penanganan

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/bantuan-darurat/`

**1. `type.d.ts`**
```typescript
export type TEmergencyContactType = 'medis' | 'hukum' | 'kecelakaan' | 'kehilangan-dokumen' | 'kekerasan';

export type TEmergencyContact = {
  id: string;
  type: TEmergencyContactType;
  name: string;
  phone: string;
  whatsapp: string;
  is24h: boolean;
  country: 'jp' | 'kr' | 'all';
  description: string;
  status: 'active' | 'inactive';
};

export type TEmergencyReport = {
  id: string;
  participantId: string;
  participantName: string;
  type: TEmergencyContactType;
  description: string;
  status: 'reported' | 'in-progress' | 'resolved';
  reportedAt: string;
  handledBy?: string;
  handlingNotes?: string;
  resolvedAt?: string;
};

export type TEmergencyContactForm = {
  type: TEmergencyContactType;
  name: string;
  phone: string;
  whatsapp: string;
  is24h: boolean;
  country: 'jp' | 'kr' | 'all';
  description: string;
  status: 'active' | 'inactive';
};
```

**2. `constant.ts`** — 10 kontak darurat + 8 laporan (mix status)

**3-5. `request.ts`, `hook.ts`, `index.ts`** — CRUD kontak + update laporan status

#### UI Layer: `apps/kd-admin/modules/bantuan-darurat/`

**6. `components/contact-table.tsx`** — Jenis (badge warna), Nama, Telepon, WhatsApp, 24/7 (badge), Negara, Aksi
**7. `components/contact-form.tsx`** — Form create/edit kontak
**8. `components/report-table.tsx`** — Peserta, Jenis, Deskripsi, Status (badge), Tanggal, Aksi
**9. `module.tsx`** — 2 tab: "Kontak Darurat" + "Laporan Darurat"

#### Detail Laporan: `apps/kd-admin/modules/bantuan-darurat/detail/`
**10. `components/report-detail.tsx`** — Info lengkap + form update status + textarea catatan
**11. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/bantuan-darurat/`
**12. `page.tsx`** + **13. `[id]/page.tsx`** (untuk detail laporan)

### Commit Sequence
```
feat(bantuan-darurat): add type definitions and mock data
feat(bantuan-darurat): add hooks and request layer
feat(bantuan-darurat): add contact management with form
feat(bantuan-darurat): add report table and detail page
```

---

## Checklist Progress

### Matching & CV
- [ ] type.d.ts
- [ ] constant.ts
- [ ] request.ts + hook.ts + index.ts
- [ ] matching-filters.tsx
- [ ] matching-table.tsx
- [ ] cv-review-table.tsx
- [ ] matching-override.tsx
- [ ] module.tsx (2 tab)
- [ ] app/matching/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Komunitas
- [ ] type.d.ts + constant.ts
- [ ] request.ts + hook.ts + index.ts
- [ ] komunitas-table.tsx + komunitas-form.tsx
- [ ] module.tsx
- [ ] detail/ (info, post-feed, module)
- [ ] app/komunitas/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Bantuan Darurat
- [ ] type.d.ts + constant.ts
- [ ] request.ts + hook.ts + index.ts
- [ ] contact-table.tsx + contact-form.tsx + report-table.tsx
- [ ] module.tsx (2 tab)
- [ ] detail/ (report-detail, module)
- [ ] app/bantuan-darurat/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS
