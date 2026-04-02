# Assignment: Intern 6 — Interview Awal (User-Side)

## Overview
Kamu bertanggung jawab membangun fitur **Interview Awal** di sisi user (`/interview-awal`). Fitur ini menampilkan jadwal interview, konfirmasi kehadiran, dan hasil interview setelah user di-match dengan lowongan.

## Flow
```
User matched dengan lowongan → Dapat jadwal interview → Konfirmasi kehadiran → Interview → Lihat hasil
```

## Referensi (Golden Example)
Pelajari modul **Wawancara Persetujuan** (user-side):
- Data layer: `hooks/wawancara-persetujuan/`
- UI layer: `modules/wawancara-persetujuan/`
- Page layer: `app/wawancara-persetujuan/`

## Cara Kerja & Rules
- `yarn dev` → dev, `yarn build` → verify sebelum push
- **JANGAN ubah file di luar folder yang di-assign**
- Mock data + `setTimeout(resolve, 500)`, loading skeleton, error state
- `lucide-react` icons, Tailwind CSS, responsive mobile-first
- TanStack Query v4: gunakan `isLoading` (BUKAN `isPending`)
- Commit: `feat(interview-awal): deskripsi`
- Push: `git push origin intern/6-interview-awal`

---

## File Yang Harus Dibuat

### Data Layer: `hooks/interview-awal/`

**1. `type.d.ts`**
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

**2. `constant.ts`** — Minimal 10 mock data interview dengan variasi:
- Mix status: scheduled, confirmed, completed, cancelled
- Mix result: passed, failed, pending
- Mix type: online (dengan meetingLink), offline (dengan location)
- Tanggal bervariasi (ada yang upcoming, ada yang sudah lewat)
- Interviewer names yang realistis

**3. `request.ts`**
```typescript
export async function getInterviews(filters?: TInterviewFilters): Promise<TInterview[]>
export async function getInterviewById(id: string): Promise<TInterview | null>
export async function confirmInterview(id: string): Promise<TInterview>
```

**4. `hook.ts`** — useInterviews, useInterviewDetail, useConfirmInterview (useQuery + useMutation)

**5. `index.ts`** — Barrel export

### API Routes: `app/api/interview/`

**6. `route.ts`** — GET handler, return mock data dengan filter support
**7. `[id]/route.ts`** — GET handler, return single interview by id
**8. `[id]/confirm/route.ts`** — POST handler, update status ke 'confirmed'

### UI Layer: `modules/interview-awal/`

**9. `components/interview-hero.tsx`**
- Stats: Total Interview, Upcoming (scheduled/confirmed), Completed, Lulus
- Background gradient, icon dari lucide-react (Calendar, CheckCircle, Clock, Award)

**10. `components/interview-filters.tsx`**
- Search input (by lowongan/perusahaan)
- Filter status: Semua / Scheduled / Confirmed / Completed / Cancelled
- Filter tipe: Semua / Online / Offline
- Filter hasil: Semua / Lulus / Tidak Lulus / Menunggu

**11. `components/interview-card.tsx`**
- Nama lowongan + perusahaan + negara
- Tanggal & waktu interview
- Tipe badge (Online: biru, Offline: hijau)
- Status badge (Scheduled: kuning, Confirmed: biru, Completed: hijau, Cancelled: merah)
- Hasil badge (hanya muncul jika completed): Lulus (hijau), Tidak Lulus (merah), Menunggu (kuning)
- Interviewer name
- CTA: "Lihat Detail" → `/interview-awal/[id]`
- CTA: "Konfirmasi Kehadiran" (hanya jika status = scheduled)

**12. `components/interview-card-skeleton.tsx`** — Loading skeleton (animate-pulse)

**13. `components/empty-state.tsx`** — Tampilan ketika belum ada interview

**14. `components/confirm-modal.tsx`**
- Modal konfirmasi: "Apakah kamu yakin akan hadir di interview ini?"
- Info ringkas: tanggal, waktu, tipe, lokasi/link
- Tombol: "Ya, Saya Hadir" + "Batal"

**15. `module.tsx`** — Assembly: hero + filters + card list + empty state + loading

### Detail: `modules/interview-awal/detail/`

**16. `components/interview-info.tsx`**
- Info lengkap: lowongan, perusahaan, negara
- Jadwal: tanggal, waktu, tipe
- Lokasi (offline) atau Meeting Link (online, bisa diklik)
- Interviewer
- Status + Hasil (jika sudah completed)
- Catatan interviewer (jika ada)
- Tombol "Konfirmasi Kehadiran" (jika status = scheduled)

**17. `module.tsx`** — Detail assembly + confirm modal

### Pages: `app/interview-awal/`

**18. `page.tsx`** — Import InterviewAwalModule
**19. `[id]/page.tsx`** — Import InterviewAwalDetailModule

---

## Checklist Progress

- [ ] hooks/interview-awal/ (type, constant, request, hook, index)
- [ ] app/api/interview/ (route.ts, [id]/route.ts, [id]/confirm/route.ts)
- [ ] modules/interview-awal/ (hero, filters, card, skeleton, empty-state, confirm-modal, module)
- [ ] modules/interview-awal/detail/ (interview-info, module)
- [ ] app/interview-awal/page.tsx + [id]/page.tsx
- [ ] `yarn build` PASS
- [ ] Push ke `intern/6-interview-awal`

---

## Commit Sequence
```
feat(interview-awal): add type definitions and mock data
feat(interview-awal): add API routes for interview
feat(interview-awal): add hooks and request layer
feat(interview-awal): add interview dashboard with filters and cards
feat(interview-awal): add interview detail page with confirmation
```

## PENTING
- Kamu HANYA mengerjakan folder: `hooks/interview-awal/`, `modules/interview-awal/`, `app/interview-awal/`, `app/api/interview/`
- JANGAN sentuh folder `hooks/matching/`, `modules/matching/`, `app/matching/`, `app/api/matching/` — itu dikerjakan intern lain
- Pastikan `yarn build` PASS sebelum push
