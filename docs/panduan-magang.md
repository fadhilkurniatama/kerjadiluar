# Kerjadiluar — Panduan Magang

## Apa itu Kerjadiluar?
Platform persiapan dan penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan. Model freemium (gratis + paket berbayar).

Ada 2 aplikasi:
- **User App** (`apps/kd`) — Dipakai peserta untuk daftar, ikut pelatihan, melamar lowongan, sampai berangkat kerja di luar negeri
- **Admin Panel** (`apps/kd-admin`) — Dipakai admin untuk mengelola semua data operasional

## Pipeline 14 Tahap
Setiap peserta melewati 14 tahap:
1. Daftar
2. Pelatihan Gratis
3. Lihat Lowongan
4. Upload CV
5. Matching (sistem suggest + admin approve)
6. Test & Interview Awal
7. Kontrak Program
8. Pembekalan & Sertifikasi
9. Interview Perusahaan LN
10. Kontrak Kerja LN
11. Administrasi & Perizinan
12. Bekerja di LN
13. Kontrak Habis
14. Pulang ke Indonesia

## Setup Local

### Prerequisites
- Node.js 18+
- Yarn 1.22+

### Install & Run
```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout refactor/optimization
yarn install

# Run admin panel
yarn kd-admin:serve

# Run user app
yarn kd:serve
```

### Verify Build
```bash
yarn kd-admin:build   # Harus "Compiled successfully"
yarn kd:build          # Harus "Compiled successfully"
```

## Cara Kerja

### 1. Baca Spec
Baca design spec di `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md`. Fokus ke section modul yang kamu kerjakan.

### 2. Lihat Golden Example
Modul `peserta` adalah contoh lengkap. Pelajari:
- `apps/kd-admin/hooks/peserta/` — cara buat types, mock data, hooks
- `apps/kd-admin/modules/peserta/` — cara buat UI components
- `apps/kd-admin/app/peserta/` — cara buat pages

### 3. Copy Pattern
Untuk modul baru, copy struktur dari peserta dan sesuaikan:
```bash
# Contoh buat modul lowongan
mkdir -p apps/kd-admin/hooks/lowongan
mkdir -p apps/kd-admin/modules/lowongan/components
mkdir -p apps/kd-admin/modules/lowongan/detail/components
mkdir -p apps/kd-admin/app/lowongan
```

### 4. Urutan Pengerjaan (per modul)
1. **Types** — Buat `type.d.ts` dengan semua interface
2. **Mock Data** — Buat `constant.ts` dengan data realistis
3. **Request** — Buat `request.ts` dengan fungsi API (mock dulu)
4. **Hook** — Buat `hook.ts` dengan useQuery/useMutation
5. **Index** — Buat `index.ts` barrel export
6. **Filters** — Buat komponen filter (search, dropdown)
7. **Table** — Buat komponen tabel + pagination
8. **List Page** — Gabungkan filters + table di module.tsx + page.tsx
9. **Detail Components** — Header, detail view, action buttons
10. **Detail Page** — Gabungkan di detail/module.tsx + [id]/page.tsx
11. **Form** — Create/edit form (jika ada CRUD)
12. **Build & Verify** — `yarn kd-admin:build`

### 5. Commit
Setiap selesai 1 langkah, commit:
```bash
git add -A
git commit -m "feat(nama-modul): deskripsi singkat"
```

## Branching
```
refactor/optimization          ← branch utama
  └── feat/lowongan            ← branch fitur kamu
  └── feat/pelatihan           ← branch fitur intern lain
```

Buat branch dari `refactor/optimization`:
```bash
git checkout refactor/optimization
git pull
git checkout -b feat/nama-modul
```

Setelah selesai, push dan buat PR ke `refactor/optimization`.

## Ekspektasi Output

### Setiap modul admin harus punya:
- [ ] Types lengkap (`type.d.ts`)
- [ ] Mock data realistis (`constant.ts`)
- [ ] Request functions (`request.ts`)
- [ ] Hooks dengan useQuery/useMutation (`hook.ts`)
- [ ] Barrel export (`index.ts`)
- [ ] List page dengan search + filter + pagination
- [ ] Detail page dengan info lengkap
- [ ] Form create/edit (jika ada CRUD)
- [ ] Loading skeleton (animate-pulse)
- [ ] Error state
- [ ] Responsive (mobile/tablet/desktop)
- [ ] Build sukses tanpa error

### Kualitas Code:
- TypeScript strict — tidak boleh ada `any` kecuali terpaksa
- Tailwind CSS — tidak boleh inline styles
- Lucide React — untuk semua icons
- Komponen kecil dan focused — 1 file 1 tanggung jawab
- Nama file kebab-case, nama type PascalCase prefix T

## Referensi
| File | Isi |
|---|---|
| `CLAUDE.md` | Project guide untuk AI tools |
| `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md` | Design spec lengkap |
| `docs/superpowers/plans/2026-03-14-kerjadiluar-master-plan.md` | Master plan 12 phase |
| `docs/superpowers/plans/2026-03-14-phase-*.md` | Detail plan per phase |
| `docs/intern-assignment.md` | Pembagian tugas per intern |

## Kontak
Jika ada pertanyaan atau blocker, tanya langsung ke lead/mentor.
