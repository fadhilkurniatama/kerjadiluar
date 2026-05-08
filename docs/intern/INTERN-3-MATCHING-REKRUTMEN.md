# Intern 3 — Admin Matching & Rekrutmen Mitra

**Branch:** `intern/3-matching-rekrutmen`
**Focus:** Halaman admin untuk kelola matching CV peserta dan rekrutmen mitra perusahaan

---

## Tabel Supabase yang Perlu Dibuat

### `rekrutmen`
```sql
CREATE TABLE rekrutmen (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  industry TEXT,
  status TEXT DEFAULT 'active',
  contact_person TEXT,
  contact_email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `rekrutmen_positions`
```sql
CREATE TABLE rekrutmen_positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rekrutmen_id UUID REFERENCES rekrutmen(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  salary TEXT,
  contract_duration TEXT,
  requirements TEXT[],
  benefits TEXT[],
  available_slots INTEGER DEFAULT 1,
  filled_slots INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `matching`
```sql
CREATE TABLE matching (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID REFERENCES lowongan(id) ON DELETE SET NULL,
  cv_url TEXT,
  score INTEGER DEFAULT 0,
  criteria JSONB DEFAULT '{}',
  status TEXT DEFAULT 'suggested',
  reviewed_by TEXT,
  reviewed_at TIMESTAMPTZ,
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## File yang Sudah Ada (Tinggal Test & Fix)

### Backend
- `app/api/admin/matching/route.ts` — GET list, POST create
- `app/api/admin/matching/[id]/route.ts` — GET detail, PUT review CV
- `app/api/admin/rekrutmen/route.ts` — GET list, POST create
- `app/api/admin/rekrutmen/[id]/route.ts` — GET detail, PUT update, DELETE

### Frontend
- `hooks/admin/matching/` — type, request, hook, index
- `hooks/admin/rekrutmen/` — type, request, hook, index
- `modules/admin/matching/` — module, components (table, filters, cv-review-modal)
- `modules/admin/rekrutmen/` — module, components (table, form, filters)
- `app/admin/matching/page.tsx`
- `app/admin/rekrutmen/page.tsx` + `[id]/page.tsx`

---

## Checklist Task

### Setup
- [ ] Buat tabel `rekrutmen`, `rekrutmen_positions`, `matching` di Supabase
- [ ] Insert beberapa data dummy

### Test & Fix API — Rekrutmen
- [ ] `GET /api/admin/rekrutmen` — list tampil dengan pagination
- [ ] `GET /api/admin/rekrutmen?search=nama` — filter search berfungsi
- [ ] `GET /api/admin/rekrutmen/[id]` — detail + positions tampil
- [ ] `POST /api/admin/rekrutmen` — buat rekrutmen + positions berhasil
- [ ] `PUT /api/admin/rekrutmen/[id]` — update rekrutmen berhasil
- [ ] `DELETE /api/admin/rekrutmen/[id]` — hapus rekrutmen berhasil

### Test & Fix API — Matching
- [ ] `GET /api/admin/matching` — list tampil dengan pagination
- [ ] `GET /api/admin/matching/[id]` — detail matching tampil (termasuk nama peserta)
- [ ] `PUT /api/admin/matching/[id]` — review CV (update status + admin notes) berhasil
- [ ] `POST /api/admin/matching` — create matching baru berhasil

### Test & Fix UI
- [ ] `/admin/rekrutmen` — tabel tampil, form create/edit berfungsi
- [ ] `/admin/matching` — tabel tampil, modal review CV berfungsi
- [ ] Filter status matching berfungsi

### Selesai
- [ ] `yarn build` tidak ada error
- [ ] Buat PR ke `development`

---

## Catatan Penting

- Kolom nama di tabel `users` adalah `full_name`, bukan `name` — pastikan query join menggunakan nama kolom yang benar
- Matching `status` values: `suggested`, `approved`, `rejected`
- Rekrutmen `status` values: `active`, `inactive`, `closed`
