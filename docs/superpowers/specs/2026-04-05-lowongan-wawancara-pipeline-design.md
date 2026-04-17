# Lowongan + Lamaran + Wawancara Pipeline — Design Spec

**Date**: 2026-04-05
**Status**: Approved
**Scope**: Real DB integration for job listings, applications, and interview scheduling

## Context

Platform kerjadiluar saat ini sudah punya UI lengkap untuk lowongan dan wawancara, tapi semua masih mock data. Arsitektur sudah monolith Next.js + Prisma + PostgreSQL (Supabase). Auth (register, login, reset password) sudah real DB.

Goal: Membuat flow end-to-end dari user browse lowongan → apply → admin approve → jadwal wawancara → user confirm.

## User Flow

```
User browse lowongan (dari DB)
  → Lihat detail lowongan
  → Apply (upload CV, berkas)
  → Lamaran masuk DB (status: pending)

Admin panel:
  → Lihat daftar lamaran masuk
  → Review berkas (CV, surat lamaran, portfolio)
  → Approve / Reject lamaran
  → Jika approve → buat jadwal wawancara (tanggal, waktu, link Zoom)

User halaman wawancara-persetujuan:
  → Lihat jadwal wawancara yang masuk
  → Approve atau Decline
  → Jika approve → link Zoom muncul
  → Wawancara berlangsung via Zoom
```

## Prisma Schema

### Lowongan

```prisma
model Lowongan {
  id               String   @id @default(cuid())
  judul            String
  perusahaan       String
  negara           String   // "Jepang" | "Korea"
  kota             String
  gajiMin          Int      @map("gaji_min")
  gajiMax          Int      @map("gaji_max")
  matauang         String   @default("JPY") @map("mata_uang")
  tipeKontrak      String   @map("tipe_kontrak") // Full-time, Part-time, Contract, Internship
  status           String   @default("open") // open, closed
  logoPerusahaan   String?  @map("logo_perusahaan")
  deskripsi        String
  deskripsiLengkap String?  @map("deskripsi_lengkap") @db.Text
  tanggungjawab    String[] @map("tanggung_jawab")
  kualifikasi      String[]
  benefit          String[]
  deadline         DateTime
  kategori         String
  createdAt        DateTime @default(now()) @map("created_at")
  updatedAt        DateTime @updatedAt @map("updated_at")

  lamaran Lamaran[]

  @@map("lowongan")
}
```

### Lamaran

```prisma
model Lamaran {
  id                    String   @id @default(cuid())
  userId                String   @map("user_id")
  lowonganId            String   @map("lowongan_id")
  namaLengkap           String   @map("nama_lengkap")
  email                 String
  nomorTelepon          String   @map("nomor_telepon")
  cvFileName            String   @map("cv_file_name")
  portfolioLink         String?  @map("portfolio_link")
  suratLamaranFileName  String?  @map("surat_lamaran_file_name")
  suratLamaranLink      String?  @map("surat_lamaran_link")
  status                String   @default("pending") // pending, review, approved, rejected
  catatanAdmin          String?  @map("catatan_admin") @db.Text
  createdAt             DateTime @default(now()) @map("created_at")
  updatedAt             DateTime @updatedAt @map("updated_at")

  user      User      @relation(fields: [userId], references: [id])
  lowongan  Lowongan  @relation(fields: [lowonganId], references: [id])
  wawancara Wawancara?

  @@map("lamaran")
}
```

### Wawancara

```prisma
model Wawancara {
  id           String   @id @default(cuid())
  lamaranId    String   @unique @map("lamaran_id")
  tanggal      DateTime
  waktu        String   // "09:00", "14:30" etc
  linkZoom     String   @map("link_zoom")
  statusUser   String   @default("waiting") @map("status_user") // waiting, approved, declined
  catatanAdmin String?  @map("catatan_admin") @db.Text
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")

  lamaran Lamaran @relation(fields: [lamaranId], references: [id])

  @@map("wawancara")
}
```

### User model update

Add relation to existing User model:

```prisma
model User {
  // ... existing fields ...
  lamaran Lamaran[]
}
```

## API Routes

### Public / User

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/lowongan` | No | List lowongan, filter by negara/kontrak/status/search, pagination |
| GET | `/api/lowongan/[id]` | No | Detail lowongan |
| POST | `/api/lamaran` | Yes (user) | Submit lamaran |
| GET | `/api/lamaran` | Yes (user) | List lamaran milik user |
| GET | `/api/lamaran/[id]` | Yes (user) | Detail lamaran (hanya milik sendiri) |
| GET | `/api/wawancara` | Yes (user) | List wawancara milik user |
| GET | `/api/wawancara/[id]` | Yes (user) | Detail wawancara |
| PATCH | `/api/wawancara/[id]` | Yes (user) | User approve/decline wawancara |

### Admin

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/admin/lamaran` | Yes (admin) | List semua lamaran, filter & pagination |
| GET | `/api/admin/lamaran/[id]` | Yes (admin) | Detail lamaran |
| PATCH | `/api/admin/lamaran/[id]` | Yes (admin) | Update status (approve/reject) + catatan |
| POST | `/api/admin/wawancara` | Yes (admin) | Buat jadwal wawancara (tanggal, waktu, linkZoom, lamaranId) |
| GET | `/api/admin/wawancara` | Yes (admin) | List semua wawancara |

### API Response Format

```typescript
// Success
{ code: 200, status: "success", message: "...", data: T }

// Error
{ code: 400|401|403|404|500, status: "error", message: "..." }

// Paginated
{ code: 200, status: "success", message: "...", data: T[], meta: { total, page, limit, totalPages } }
```

### Wawancara Visibility Rules

- `linkZoom`: hanya dikirim ke client jika `statusUser === "approved"`
- Response GET `/api/wawancara/[id]`:
  - Jika `statusUser === "waiting"` → linkZoom = null
  - Jika `statusUser === "approved"` → linkZoom = actual link
  - Jika `statusUser === "declined"` → linkZoom = null

## Seed Data

Migrasi 9 lowongan dari `DUMMY_LOWONGAN_DILUAR` di `hooks/lowongan-diluar/constant.ts` ke seed script `prisma/seed.ts`.

## Frontend Changes

### Lowongan

1. **`hooks/lowongan-diluar/api.ts`** — Ganti mock ke `GET /api/lowongan` dan `GET /api/lowongan/[id]`
2. **`hooks/lowongan-diluar/type.d.ts`** — Align types dengan Prisma schema (pakai `ILowonganDiluar` dari constant sebagai basis, field names tetap bahasa Indonesia)
3. **`modules/lowongan-diluar/module.tsx`** — Ganti import `DUMMY_LOWONGAN_DILUAR` ke data dari hook/API
4. **`modules/lowongan-diluar/detail/module.tsx`** — Fetch dari API bukan constant

### Lamaran (Apply)

1. **`hooks/lowongan-diluar/storage.ts`** — Hapus localStorage, ganti ke API calls (`POST /api/lamaran`, `GET /api/lamaran`)
2. **`modules/lowongan-diluar/apply/module.tsx`** — Submit ke API, bukan localStorage
3. **Riwayat lamaran** — Fetch dari `GET /api/lamaran` bukan localStorage

### Wawancara

1. **`hooks/wawancara-persetujuan/api.ts`** — Ganti mock ke `GET /api/wawancara`
2. **`hooks/wawancara-persetujuan/type.d.ts`** — Align dengan Prisma Wawancara model + Lamaran + Lowongan join
3. **`modules/wawancara-persetujuan/module.tsx`** — Connect ke real data
4. **Detail + Konfirmasi pages** — PATCH `/api/wawancara/[id]` untuk approve/decline, tampilkan link Zoom setelah approve

### Admin Panel (existing modules)

- Lamaran management: buat module baru atau extend existing admin panel
- Wawancara management: connect existing `modules/admin/wawancara/` ke real API

## Out of Scope (untuk iterasi ini)

- Program persiapan (independent flow, build later, redirect ke kampusgratis.id)
- File upload ke cloud storage (untuk CV/surat lamaran — file name saja dulu)
- Email notifications
- Real-time updates via Socket.io
