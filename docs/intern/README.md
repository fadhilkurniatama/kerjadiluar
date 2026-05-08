# Panduan Intern — Kerjadiluar Admin Panel

## Tentang Project
Platform penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan.
Stack: Next.js 14, TypeScript, Supabase, TanStack Query, Tailwind CSS.

---

## Cara Menggunakan Kiro (AI Agent)

Kiro adalah AI coding assistant yang sudah terpasang di project ini. Gunakan Kiro untuk:
- Generate SQL schema tabel
- Fix bug di API route atau hook
- Explain pattern yang digunakan
- Review kode sebelum PR

**Cara pakai di terminal:**
```bash
kiro "buat SQL schema untuk tabel pelatihan"
kiro "fix bug di hooks/admin/pelatihan/request.ts"
kiro "jelaskan pattern hooks/admin/peserta/"
```

**Atau gunakan Claude Code CLI:**
```bash
claude "cek apakah API /api/admin/pelatihan sudah return data dengan benar"
```

---

## Branch Kamu

| Intern | Branch | Domain Admin |
|--------|--------|--------------|
| Intern 1 | `intern/1-peserta-profile` | Peserta |
| Intern 2 | `intern/2-lowongan-lamaran` | Lowongan & Lamaran |
| Intern 3 | `intern/3-matching-rekrutmen` | Matching & Rekrutmen |
| Intern 4 | `intern/4-pelatihan-learning` | Pelatihan, Program Persiapan, Tes Sertifikasi, Pembekalan |
| Intern 5 | `intern/5-proses-keberangkatan` | Wawancara, Kontrak, Visa, Akomodasi, Perjalanan |
| Intern 6 | `intern/6-support-keuangan` | Paket, Pembiayaan, Komunitas, Bantuan Darurat, Customer Care, Repatriasi |

---

## Golden Example — Modul Peserta

Semua modul admin mengikuti pattern yang sama. Pelajari modul `peserta` sebagai referensi utama:

```
hooks/admin/peserta/
├── type.d.ts      → TypeScript interfaces
├── request.ts     → fungsi API (axios)
├── hook.ts        → useQuery + useMutation
└── index.ts       → barrel export

modules/admin/peserta/
├── module.tsx                    → assembly utama
└── components/
    ├── participant-table.tsx     → tabel + filter + pagination
    └── participant-filters.tsx   → komponen filter

app/admin/peserta/
├── page.tsx                      → halaman list
└── [id]/page.tsx                 → halaman detail
```

---

## Pattern CRUD Admin

### 1. API Route (sudah ada, tinggal test/fix)
```
GET    /api/admin/[feature]       → list dengan filter + pagination
GET    /api/admin/[feature]/[id]  → detail
POST   /api/admin/[feature]       → create
PUT    /api/admin/[feature]/[id]  → update
DELETE /api/admin/[feature]/[id]  → delete
```

### 2. Hook Pattern
```typescript
// hook.ts
export function useFeatures(filters?) { ... }      // list
export function useFeatureDetail(id) { ... }       // detail
export function useCreateFeature() { ... }         // create mutation
export function useUpdateFeature() { ... }         // update mutation
export function useDeleteFeature() { ... }         // delete mutation
```

### 3. Response Format
```json
{ "code": 200, "status": "success", "data": [...], "meta": { "total": 0, "page": 1, "limit": 20, "totalPages": 0 } }
```

---

## Alur Kerja

1. **Clone & setup** — `git checkout intern/[nomor]-[nama]` → `yarn install` → `yarn dev`
2. **Buat SQL** — Buat tabel di Supabase sesuai assignment kamu
3. **Test API** — Buka browser/Postman, test semua endpoint
4. **Fix bug** — Kalau ada error, fix di API route atau hook
5. **Test UI** — Login ke `/admin/dashboard`, cek semua halaman domain kamu
6. **PR** — Buat pull request ke branch `development`

---

## Definition of Done

Setiap modul dianggap selesai jika:
- [ ] Tabel Supabase sudah dibuat
- [ ] List halaman tampil data dari DB (bukan mock)
- [ ] Create form bisa tambah data baru
- [ ] Edit form bisa update data
- [ ] Delete bisa hapus data dengan konfirmasi
- [ ] Filter & search berfungsi
- [ ] Pagination berfungsi
- [ ] `yarn build` tidak ada error

---

## Baca Assignment Kamu

Lihat file assignment spesifik kamu di folder ini:
- `INTERN-1-PESERTA-PROFILE.md`
- `INTERN-2-LOWONGAN-LAMARAN.md`
- `INTERN-3-MATCHING-REKRUTMEN.md`
- `INTERN-4-PELATIHAN-LEARNING.md`
- `INTERN-5-PROSES-KEBERANGKATAN.md`
- `INTERN-6-SUPPORT-KEUANGAN.md`
