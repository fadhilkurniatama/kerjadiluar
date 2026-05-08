# Intern 1 — Admin Peserta

**Branch:** `intern/1-peserta-profile`
**Focus:** Halaman admin untuk kelola data peserta

---

## Konteks

Modul peserta adalah **golden example** — strukturnya sudah lengkap dan bisa dijadikan referensi untuk semua modul lain. Tugasmu adalah memastikan semua fitur berjalan dengan data real dari Supabase.

---

## Tabel Supabase yang Perlu Dibuat

### `users`
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  password TEXT,
  role TEXT DEFAULT 'user',
  phone TEXT,
  address TEXT,
  date_of_birth DATE,
  gender TEXT,
  nationality TEXT,
  stage TEXT DEFAULT 'registrasi',
  status TEXT DEFAULT 'active',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `pipeline_history`
```sql
CREATE TABLE pipeline_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stage TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  notes TEXT,
  changed_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `dokumen_peserta`
```sql
CREATE TABLE dokumen_peserta (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  file_url TEXT,
  status TEXT DEFAULT 'pending',
  notes TEXT,
  verified_by TEXT,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## File yang Sudah Ada (Tinggal Test & Fix)

### Backend
- `app/api/admin/peserta/route.ts` — GET list, POST create
- `app/api/admin/peserta/[id]/route.ts` — GET detail, PUT update
- `app/api/admin/peserta/dokumen/[id]/route.ts` — PUT verify dokumen

### Frontend
- `hooks/admin/peserta/` — type, request, hook, index
- `modules/admin/peserta/` — module, components
- `app/admin/peserta/page.tsx` — halaman list
- `app/admin/peserta/[id]/page.tsx` — halaman detail

---

## Checklist Task

### Setup
- [ ] Buat 3 tabel di atas di Supabase dashboard
- [ ] Insert beberapa data dummy untuk testing

### Test & Fix API
- [ ] `GET /api/admin/peserta` — list peserta tampil dengan pagination
- [ ] `GET /api/admin/peserta?search=nama` — filter search berfungsi
- [ ] `GET /api/admin/peserta/[id]` — detail peserta tampil
- [ ] `PUT /api/admin/peserta/[id]` — update stage/status berhasil
- [ ] `PUT /api/admin/peserta/dokumen/[id]` — verifikasi dokumen berhasil

### Test & Fix UI
- [ ] `/admin/peserta` — tabel tampil data dari DB
- [ ] Filter by stage, status, search berfungsi
- [ ] Pagination berfungsi
- [ ] Klik peserta → halaman detail tampil data lengkap
- [ ] Update stage peserta dari detail page berhasil

### Selesai
- [ ] `yarn build` tidak ada error
- [ ] Buat PR ke `development`

---

## Tips Debugging

Kalau API error, cek di browser console atau terminal `yarn dev`. Error paling umum:
- Kolom tidak ada → cek nama kolom di Supabase vs kode
- RLS (Row Level Security) → disable dulu di Supabase untuk testing
- Foreign key error → pastikan data referensi sudah ada

Gunakan Kiro untuk bantu debug:
```
kiro "API /api/admin/peserta return error 500, ini kodenya: [paste kode]"
```
