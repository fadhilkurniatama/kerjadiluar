# Panduan Intern — Kerjadiluar Admin Panel

## Tentang Project
Platform penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan.
Stack: Next.js 14, TypeScript, Supabase, TanStack Query, Tailwind CSS.

---

## Branch Kamu

Scheme baru: tiap intern pegang 1-2 fitur E2E (DB → API → Hooks → UI Admin).

| Intern | Branch | Fitur |
|--------|--------|-------|
| Intern 1 | `intern/1-visa-perjalanan` | Visa + Perjalanan & Asuransi |
| Intern 2 | `intern/2-pembiayaan` | Pembiayaan cicilan |
| Intern 3 | `intern/3-customer-care-repatriasi` | Customer Care + Bantuan Darurat + Repatriasi |
| Intern 4 | `intern/4-komunitas-konten` | Komunitas + Konten + Notifikasi |
| Intern 5 | `intern/5-paket-admin` | Paket & Payment + Kelola Admin + Pengaturan |
| Intern 6 | `intern/6-laporan-audit` | Laporan + Audit Log |

Detail tugas ada di file `INTERN-XX-*.md` pada folder ini. Index lengkap di [`ASSIGNMENTS.md`](./ASSIGNMENTS.md).

---

## Cara Menggunakan Kiro (AI Agent)

Kiro adalah AI coding assistant yang terpasang di project. Gunakan untuk:
- Generate SQL schema tabel
- Fix bug di API route atau hook
- Explain pattern yang digunakan
- Review kode sebelum PR

```bash
kiro "buat SQL schema untuk tabel visa_application"
kiro "fix bug di hooks/admin/visa/request.ts"
kiro "jelaskan pattern hooks/admin/peserta/"
```

---

## Golden Example — Modul Peserta

Semua modul admin mengikuti pattern yang sama. Pelajari `modules/admin/peserta/` sebagai referensi utama:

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

### 1. API Route
```
GET    /api/admin/[feature]       → list + filter + pagination
GET    /api/admin/[feature]/[id]  → detail
POST   /api/admin/[feature]       → create
PUT    /api/admin/[feature]/[id]  → update
DELETE /api/admin/[feature]/[id]  → delete
```

### 2. Hook Pattern
```typescript
export function useFeatures(filters?) { ... }      // list
export function useFeatureDetail(id) { ... }       // detail
export function useCreateFeature() { ... }         // create mutation
export function useUpdateFeature() { ... }         // update mutation
export function useDeleteFeature() { ... }         // delete mutation
```

### 3. Response Format API
```json
{
  "code": 200,
  "status": "success",
  "data": [...],
  "meta": { "total": 0, "page": 1, "limit": 20, "totalPages": 0 }
}
```

---

## Alur Kerja

1. **Clone & setup** — `git checkout intern/[nomor]-[nama]` → `yarn install` → `yarn dev`
2. **Baca tugas** — Buka file `INTERN-XX-*.md` yang sesuai branch kamu
3. **Buat SQL** — Run migration di Supabase sesuai schema di assignment
4. **Bangun API** — Buat/lengkapi API route sesuai endpoint list
5. **Sambung Hook + UI** — Connect ke page admin
6. **Test** — Browser: login admin, buka halaman domain kamu
7. **PR** — Buat pull request ke `development`

---

## Definition of Done

Setiap fitur dianggap selesai jika:
- [ ] Tabel Supabase sudah dibuat dan diisi seed minimal 5-10 rows
- [ ] List halaman tampil data dari DB (bukan mock/hardcoded)
- [ ] Create form bisa tambah data baru
- [ ] Edit form bisa update data
- [ ] Delete bisa hapus data dengan konfirmasi
- [ ] Filter & search berfungsi
- [ ] Pagination berfungsi
- [ ] `npx next build` tidak error
- [ ] Tidak ada `console.log` di production code
- [ ] Screenshot UI dilampirkan di PR description

---

## Git Workflow

```bash
# Pindah ke branch kamu
git checkout intern/1-visa-perjalanan
git pull

# Kerja, commit berkala
git add .
git commit -m "feat(visa): tambah endpoint stats"

# Push dan buat PR ke development
git push
gh pr create --base development --title "feat: visa management E2E"
```

---

## Support

- Tanya di group chat sebelum buka issue
- Baca pattern existing sebelum bikin dari scratch
- Pakai Kiro/Claude untuk generate boilerplate, tapi **pahami dulu** sebelum commit
