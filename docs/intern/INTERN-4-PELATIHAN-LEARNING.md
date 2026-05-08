# Intern 4 — Admin Pelatihan, Program Persiapan, Tes Sertifikasi, Pembekalan

**Branch:** `intern/4-pelatihan-learning`
**Focus:** Halaman admin untuk kelola semua modul pembelajaran dan persiapan peserta

---

## Tabel Supabase yang Perlu Dibuat

### `pelatihan`
```sql
CREATE TABLE pelatihan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  instructor TEXT,
  category TEXT,
  duration INTEGER,
  thumbnail TEXT,
  is_free BOOLEAN DEFAULT true,
  total_modules INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `pelatihan_progress`
```sql
CREATE TABLE pelatihan_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  pelatihan_id UUID REFERENCES pelatihan(id) ON DELETE CASCADE,
  progress INTEGER DEFAULT 0,
  status TEXT DEFAULT 'enrolled',
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `program_persiapan`
```sql
CREATE TABLE program_persiapan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration INTEGER,
  category TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `tes_sertifikasi`
```sql
CREATE TABLE tes_sertifikasi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  passing_score INTEGER DEFAULT 70,
  duration INTEGER,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `tes_results`
```sql
CREATE TABLE tes_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  tes_id UUID REFERENCES tes_sertifikasi(id) ON DELETE CASCADE,
  score INTEGER,
  status TEXT DEFAULT 'pending',
  taken_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `pembekalan`
```sql
CREATE TABLE pembekalan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  instructor TEXT,
  schedule TIMESTAMPTZ,
  location TEXT,
  type TEXT DEFAULT 'online',
  status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `sertifikat`
```sql
CREATE TABLE sertifikat (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  tes_id UUID REFERENCES tes_sertifikasi(id) ON DELETE SET NULL,
  certificate_number TEXT UNIQUE,
  issued_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## File yang Sudah Ada (Tinggal Test & Fix)

### Backend
- `app/api/admin/pelatihan/route.ts` + `[id]/route.ts`
- `app/api/admin/program-persiapan/route.ts` + `[id]/route.ts`
- `app/api/admin/tes-sertifikasi/route.ts` + `[id]/route.ts`
- `app/api/admin/pembekalan/route.ts` + `[id]/route.ts`

### Frontend
- `hooks/admin/pelatihan/`, `hooks/admin/program-persiapan/`, `hooks/admin/tes-sertifikasi/`, `hooks/admin/pembekalan/`
- `modules/admin/pelatihan/`, `modules/admin/program-persiapan/`, `modules/admin/tes-sertifikasi/`, `modules/admin/pembekalan/`
- `app/admin/pelatihan/`, `app/admin/program-persiapan/`, `app/admin/tes-sertifikasi/`, `app/admin/pembekalan/`

---

## Checklist Task

### Setup
- [ ] Buat semua tabel di atas di Supabase
- [ ] Insert beberapa data dummy di setiap tabel

### Test & Fix API (lakukan untuk setiap modul: pelatihan, program-persiapan, tes-sertifikasi, pembekalan)
- [ ] `GET /api/admin/[modul]` — list tampil dengan pagination
- [ ] `GET /api/admin/[modul]?search=nama` — filter search berfungsi
- [ ] `GET /api/admin/[modul]/[id]` — detail tampil
- [ ] `POST /api/admin/[modul]` — create berhasil (wajib ada validasi required fields)
- [ ] `PUT /api/admin/[modul]/[id]` — update berhasil (jangan update(body) langsung, destructure field dulu)
- [ ] `DELETE /api/admin/[modul]/[id]` — hapus berhasil

### Test & Fix UI
- [ ] Semua 4 halaman admin tampil data dari DB
- [ ] Form create & edit berfungsi di semua modul
- [ ] Delete dengan konfirmasi berfungsi
- [ ] Filter & pagination berfungsi

### Selesai
- [ ] `yarn build` tidak ada error
- [ ] Buat PR ke `development`

---

## Catatan Penting — Wajib Dibaca

**1. Jangan `update(body)` langsung di PUT endpoint.** Ini berbahaya karena bisa overwrite kolom sensitif. Selalu destructure field yang diizinkan:
```typescript
// ❌ Salah
await supabase.from('pelatihan').update(body).eq('id', id);

// ✅ Benar
const { name, instructor, category, duration, status } = body;
await supabase.from('pelatihan').update({ name, instructor, category, duration, status, updated_at: new Date().toISOString() }).eq('id', id);
```

**2. Validasi required fields di POST:**
```typescript
const { name, instructor } = body;
if (!name || !instructor) {
  return NextResponse.json({ code: 400, status: 'error', message: 'Field name dan instructor wajib diisi' }, { status: 400 });
}
```

**3. NaN guard di pagination:**
```typescript
const page = Math.max(1, parseInt(searchParams.get('page') ?? '1') || 1);
const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') ?? '20') || 20));
```
