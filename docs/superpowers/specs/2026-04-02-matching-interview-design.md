# Design: Matching Dashboard + Interview Awal (User-Side)

## Overview
Dua fitur user-facing baru untuk melengkapi flow step 5 (Matching) dan step 6 (Interview Awal) dari user journey Kerjadiluar.

## Scope
- **Matching Dashboard** (`/matching`) — User lihat lowongan yang sudah di-match + skor kecocokan
- **Interview Awal** (`/interview-awal`) — Jadwal interview, konfirmasi kehadiran, lihat hasil

## Tech Stack
- Next.js 14 App Router (frontend + API routes)
- Mock data first, API routes sebagai backend
- TanStack React Query v4 untuk data fetching
- Tailwind CSS + lucide-react icons

---

## Fitur 1: Matching Dashboard

### Route: `/matching`

### User Flow
1. User sudah apply lowongan & upload CV
2. Buka halaman `/matching`
3. Lihat daftar lowongan yang sudah di-match oleh sistem
4. Setiap match punya skor kecocokan (persentase)
5. Filter berdasarkan status, negara, posisi
6. Klik "Lanjut ke Interview" jika status matched

### Data Model

```typescript
export type TMatchStatus = 'pending' | 'matched' | 'not-matched';

export type TMatch = {
  id: string;
  userId: string;
  lowonganId: string;
  lowonganTitle: string;
  company: string;
  country: 'Jepang' | 'Korea Selatan';
  position: string;
  salary: string;
  matchScore: number; // 0-100
  status: TMatchStatus;
  matchedAt: string;
  reasons: string[]; // alasan match/tidak match
};

export type TMatchFilters = {
  search?: string;
  status?: TMatchStatus;
  country?: string;
  page?: number;
  limit?: number;
};
```

### API Routes
- `GET /api/matching` — List matches dengan filter
- `GET /api/matching/[id]` — Detail match

### UI Components
- `matching-hero.tsx` — Hero section dengan stats (total match, rata-rata skor)
- `matching-filters.tsx` — Search, filter status, filter negara
- `matching-card.tsx` — Card per match: lowongan, perusahaan, skor (progress bar), status badge, CTA
- `matching-card-skeleton.tsx` — Loading skeleton
- `empty-state.tsx` — Ketika belum ada match

### Pages
- `app/matching/page.tsx` — List page
- `app/matching/[id]/page.tsx` — Detail match (info lengkap + alasan match)

---

## Fitur 2: Interview Awal

### Route: `/interview-awal`

### User Flow
1. User yang sudah matched, dapat jadwal interview
2. Buka halaman `/interview-awal`
3. Lihat daftar jadwal interview
4. Konfirmasi kehadiran (Hadir/Tidak Hadir)
5. Setelah interview, lihat hasil (Lulus/Tidak Lulus/Menunggu)

### Data Model

```typescript
export type TInterviewStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
export type TInterviewResult = 'passed' | 'failed' | 'pending';
export type TInterviewType = 'online' | 'offline';

export type TInterview = {
  id: string;
  userId: string;
  matchId: string;
  lowonganTitle: string;
  company: string;
  country: string;
  interviewDate: string;
  interviewTime: string;
  type: TInterviewType;
  location?: string; // untuk offline
  meetingLink?: string; // untuk online
  interviewer: string;
  status: TInterviewStatus;
  result: TInterviewResult;
  notes?: string; // catatan dari interviewer
  confirmedAt?: string;
};

export type TInterviewFilters = {
  search?: string;
  status?: TInterviewStatus;
  result?: TInterviewResult;
  type?: TInterviewType;
  page?: number;
  limit?: number;
};
```

### API Routes
- `GET /api/interview` — List interviews dengan filter
- `GET /api/interview/[id]` — Detail interview
- `POST /api/interview/[id]/confirm` — Konfirmasi kehadiran

### UI Components
- `interview-hero.tsx` — Hero section dengan stats (total interview, upcoming, completed)
- `interview-filters.tsx` — Search, filter status, filter tipe, filter hasil
- `interview-card.tsx` — Card per interview: lowongan, tanggal/waktu, tipe badge, status badge, hasil badge, CTA konfirmasi
- `interview-card-skeleton.tsx` — Loading skeleton
- `interview-detail.tsx` — Detail lengkap + tombol konfirmasi + hasil
- `confirm-modal.tsx` — Modal konfirmasi kehadiran

### Pages
- `app/interview-awal/page.tsx` — List page
- `app/interview-awal/[id]/page.tsx` — Detail + konfirmasi + hasil

---

## Pembagian Kerja

### Intern 5 — Matching Dashboard
```
hooks/matching/          → type.d.ts, constant.ts, request.ts, hook.ts, index.ts
modules/matching/        → components/ + module.tsx
app/matching/            → page.tsx + [id]/page.tsx
app/api/matching/        → route.ts + [id]/route.ts
```

### Intern 6 — Interview Awal
```
hooks/interview-awal/    → type.d.ts, constant.ts, request.ts, hook.ts, index.ts
modules/interview-awal/  → components/ + module.tsx
app/interview-awal/      → page.tsx + [id]/page.tsx
app/api/interview/       → route.ts + [id]/route.ts + [id]/confirm/route.ts
```

### Tidak Ada File Bentrok
Kedua intern bekerja di folder yang 100% terpisah. Tidak ada shared file yang perlu diubah.

---

## Pattern & Rules
- Ikuti pattern user-side yang sudah ada (lihat `modules/lowongan-diluar/` sebagai referensi)
- Mock data + `setTimeout(resolve, 500)` untuk simulasi loading
- Loading skeleton (animate-pulse) dan empty state
- lucide-react icons, Tailwind CSS, responsive mobile-first
- TanStack Query v4: gunakan `isLoading` (bukan `isPending`)
- `yarn build` harus PASS sebelum push
