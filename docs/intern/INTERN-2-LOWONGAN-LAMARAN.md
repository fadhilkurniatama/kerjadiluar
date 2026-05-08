# Intern 2 — Admin Lowongan & Lamaran

**Branch:** `intern/2-lowongan-lamaran`
**Focus:** Halaman admin untuk kelola lowongan kerja dan lamaran masuk

---

## Tabel Supabase yang Perlu Dibuat

### `lowongan`
```sql
CREATE TABLE lowongan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  location TEXT,
  type TEXT DEFAULT 'full_time',
  salary_min BIGINT,
  salary_max BIGINT,
  salary_currency TEXT DEFAULT 'JPY',
  description TEXT,
  requirements TEXT[],
  benefits TEXT[],
  quota INTEGER DEFAULT 1,
  status TEXT DEFAULT 'draft',
  deadline DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `lamaran`
```sql
CREATE TABLE lamaran (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID REFERENCES lowongan(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending',
  cover_letter TEXT,
  cv_url TEXT,
  notes TEXT,
  reviewed_by TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## File yang Sudah Ada (Tinggal Test & Fix)

### Backend
- `app/api/admin/lowongan/route.ts` — GET list, POST create
- `app/api/admin/lowongan/[id]/route.ts` — GET detail, PUT update, DELETE
- `app/api/admin/lamaran/route.ts` — GET list
- `app/api/admin/lamaran/[id]/route.ts` — GET detail, PUT update status

### Frontend
- `hooks/admin/lowongan/` — type, request, hook, index
- `hooks/admin/lamaran/` — type, request, hook, index
- `modules/admin/lowongan/` — module, components (table, form, filters)
- `modules/admin/lamaran/` — module, components (table, filters)
- `app/admin/lowongan/page.tsx` + `[id]/page.tsx`
- `app/admin/lamaran/page.tsx` + `[id]/page.tsx`

---

## Checklist Task

### Setup
- [ ] Buat tabel `lowongan` dan `lamaran` di Supabase
- [ ] Insert beberapa data dummy

### Test & Fix API — Lowongan
- [ ] `GET /api/admin/lowongan` — list tampil dengan pagination
- [ ] `GET /api/admin/lowongan?search=title` — filter search berfungsi
- [ ] `GET /api/admin/lowongan?country=jp` — filter negara berfungsi
- [ ] `POST /api/admin/lowongan` — buat lowongan baru berhasil
- [ ] `PUT /api/admin/lowongan/[id]` — update lowongan berhasil
- [ ] `DELETE /api/admin/lowongan/[id]` — hapus lowongan berhasil

### Test & Fix API — Lamaran
- [ ] `GET /api/admin/lamaran` — list lamaran tampil
- [ ] `GET /api/admin/lamaran/[id]` — detail lamaran tampil
- [ ] `PUT /api/admin/lamaran/[id]` — update status lamaran berhasil

### Test & Fix UI
- [ ] `/admin/lowongan` — tabel tampil, filter & search berfungsi
- [ ] Form create lowongan bisa submit
- [ ] Form edit lowongan bisa update
- [ ] Delete lowongan dengan konfirmasi berfungsi
- [ ] `/admin/lamaran` — tabel tampil, bisa update status

### Selesai
- [ ] `yarn build` tidak ada error
- [ ] Buat PR ke `development`

---

## Catatan

Modul lamaran bersifat **read + update status** — admin tidak bisa create lamaran, hanya bisa review dan update statusnya (pending → reviewed → accepted/rejected).
