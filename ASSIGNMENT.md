# Assignment: Intern 5 — Matching Dashboard (User-Side)

## Overview
Kamu bertanggung jawab membangun fitur **Matching Dashboard** di sisi user (`/matching`). Fitur ini menampilkan daftar lowongan yang sudah di-match oleh sistem dengan profil user, lengkap dengan skor kecocokan.

## Flow
```
User apply lowongan → Sistem matching → User lihat hasil match di /matching → Lanjut ke Interview
```

## Referensi (Golden Example)
Pelajari modul **Lowongan Diluar** (user-side):
- Data layer: `hooks/lowongan-diluar/`
- UI layer: `modules/lowongan-diluar/`
- Page layer: `app/lowongan-diluar/`

## Cara Kerja & Rules
- `yarn dev` → dev, `yarn build` → verify sebelum push
- **JANGAN ubah file di luar folder yang di-assign**
- Mock data + `setTimeout(resolve, 500)`, loading skeleton, error state
- `lucide-react` icons, Tailwind CSS, responsive mobile-first
- TanStack Query v4: gunakan `isLoading` (BUKAN `isPending`)
- Commit: `feat(matching): deskripsi`
- Push: `git push origin intern/5-matching-dashboard`

---

## File Yang Harus Dibuat

### Data Layer: `hooks/matching/`

**1. `type.d.ts`**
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

**2. `constant.ts`** — Minimal 10 mock data match dengan variasi:
- Mix status: pending, matched, not-matched
- Mix country: Jepang, Korea Selatan
- Skor kecocokan bervariasi (30-95%)
- Alasan match yang realistis (skill cocok, bahasa sesuai, pengalaman relevan, dll)

**3. `request.ts`**
```typescript
export async function getMatches(filters?: TMatchFilters): Promise<TMatch[]>
export async function getMatchById(id: string): Promise<TMatch | null>
```

**4. `hook.ts`** — useMatches, useMatchDetail (pakai useQuery)

**5. `index.ts`** — Barrel export

### API Routes: `app/api/matching/`

**6. `route.ts`** — GET handler, return mock data dengan filter support
**7. `[id]/route.ts`** — GET handler, return single match by id

### UI Layer: `modules/matching/`

**8. `components/matching-hero.tsx`**
- Stats: Total Match, Rata-rata Skor, Matched Count
- Background gradient, icon dari lucide-react

**9. `components/matching-filters.tsx`**
- Search input (by lowongan/perusahaan)
- Filter status: Semua / Pending / Matched / Not Matched
- Filter negara: Semua / Jepang / Korea Selatan

**10. `components/matching-card.tsx`**
- Nama lowongan + perusahaan
- Negara (badge dengan flag emoji)
- Posisi + gaji
- Skor kecocokan (progress bar berwarna: hijau >70, kuning 40-70, merah <40)
- Status badge (berwarna per status)
- Alasan match (list singkat)
- CTA: "Lihat Detail" → `/matching/[id]`

**11. `components/matching-card-skeleton.tsx`** — Loading skeleton (animate-pulse)

**12. `components/empty-state.tsx`** — Tampilan ketika belum ada match

**13. `module.tsx`** — Assembly: hero + filters + card list + empty state + loading

### Detail: `modules/matching/detail/`

**14. `components/match-info.tsx`**
- Info lengkap lowongan (judul, perusahaan, negara, posisi, gaji)
- Skor kecocokan besar dengan progress ring/bar
- Daftar alasan match/tidak match
- Tanggal match

**15. `module.tsx`** — Detail assembly + tombol "Lanjut ke Interview" (link ke `/interview-awal`)

### Pages: `app/matching/`

**16. `page.tsx`** — Import MatchingModule
**17. `[id]/page.tsx`** — Import MatchingDetailModule

---

## Checklist Progress

- [ ] hooks/matching/ (type, constant, request, hook, index)
- [ ] app/api/matching/ (route.ts, [id]/route.ts)
- [ ] modules/matching/ (hero, filters, card, skeleton, empty-state, module)
- [ ] modules/matching/detail/ (match-info, module)
- [ ] app/matching/page.tsx + [id]/page.tsx
- [ ] `yarn build` PASS
- [ ] Push ke `intern/5-matching-dashboard`

---

## Commit Sequence
```
feat(matching): add type definitions and mock data
feat(matching): add API routes for matching
feat(matching): add hooks and request layer
feat(matching): add matching dashboard with filters and cards
feat(matching): add match detail page
```

## PENTING
- Kamu HANYA mengerjakan folder: `hooks/matching/`, `modules/matching/`, `app/matching/`, `app/api/matching/`
- JANGAN sentuh folder `hooks/interview-awal/`, `modules/interview-awal/`, `app/interview-awal/`, `app/api/interview/` — itu dikerjakan intern lain
- Pastikan `yarn build` PASS sebelum push
