# Intern 5 — Admin Wawancara, Kontrak, Visa, Akomodasi, Perjalanan

**Branch:** `intern/5-proses-keberangkatan`
**Focus:** Halaman admin untuk kelola proses keberangkatan peserta

---

## Tabel Supabase yang Perlu Dibuat

### `wawancara`
```sql
CREATE TABLE wawancara (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID REFERENCES lowongan(id) ON DELETE SET NULL,
  type TEXT DEFAULT 'online',
  scheduled_at TIMESTAMPTZ,
  location TEXT,
  interviewer TEXT,
  status TEXT DEFAULT 'scheduled',
  result TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `kontrak`
```sql
CREATE TABLE kontrak (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID REFERENCES lowongan(id) ON DELETE SET NULL,
  contract_number TEXT UNIQUE,
  start_date DATE,
  end_date DATE,
  salary BIGINT,
  salary_currency TEXT DEFAULT 'JPY',
  status TEXT DEFAULT 'draft',
  file_url TEXT,
  signed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `visa`
```sql
CREATE TABLE visa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT DEFAULT 'work',
  country TEXT NOT NULL,
  application_date DATE,
  approval_date DATE,
  expiry_date DATE,
  status TEXT DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `akomodasi`
```sql
CREATE TABLE akomodasi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  address TEXT,
  type TEXT DEFAULT 'dormitory',
  capacity INTEGER DEFAULT 1,
  occupied INTEGER DEFAULT 0,
  price_per_month BIGINT,
  currency TEXT DEFAULT 'JPY',
  facilities TEXT[],
  status TEXT DEFAULT 'available',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `perjalanan`
```sql
CREATE TABLE perjalanan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  departure_date DATE,
  arrival_date DATE,
  origin TEXT,
  destination TEXT,
  flight_number TEXT,
  airline TEXT,
  status TEXT DEFAULT 'scheduled',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `asuransi`
```sql
CREATE TABLE asuransi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  policy_number TEXT UNIQUE,
  type TEXT DEFAULT 'health',
  start_date DATE,
  end_date DATE,
  coverage_amount BIGINT,
  currency TEXT DEFAULT 'JPY',
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## File yang Sudah Ada (Tinggal Test & Fix)

### Backend
- `app/api/admin/wawancara/route.ts` + `[id]/route.ts`
- `app/api/admin/kontrak/route.ts` + `[id]/route.ts`
- `app/api/admin/visa/route.ts` + `[id]/route.ts` + `[id]/dokumen/[docId]/route.ts` + `stats/route.ts`
- `app/api/admin/akomodasi/route.ts` + `[id]/route.ts`
- `app/api/admin/perjalanan/route.ts` + `[id]/route.ts` + `asuransi/route.ts`

### Frontend
- `hooks/admin/wawancara/`, `hooks/admin/kontrak/`, `hooks/admin/visa/`, `hooks/admin/akomodasi/`, `hooks/admin/perjalanan/`
- `modules/admin/wawancara/`, `modules/admin/kontrak/`, `modules/admin/visa/`, `modules/admin/akomodasi/`, `modules/admin/perjalanan/`
- `app/admin/wawancara/`, `app/admin/kontrak/`, `app/admin/visa/`, `app/admin/akomodasi/`, `app/admin/perjalanan/`

---

## Checklist Task

### Setup
- [ ] Buat semua tabel di atas di Supabase
- [ ] Insert beberapa data dummy

### Test & Fix API (lakukan untuk setiap modul)
- [ ] `GET /api/admin/[modul]` — list tampil dengan pagination
- [ ] `GET /api/admin/[modul]/[id]` — detail tampil
- [ ] `POST /api/admin/[modul]` — create berhasil
- [ ] `PUT /api/admin/[modul]/[id]` — update berhasil
- [ ] `DELETE /api/admin/[modul]/[id]` — hapus berhasil (kecuali wawancara & kontrak — hanya update status)

### Test & Fix UI
- [ ] `/admin/wawancara` — tabel tampil, jadwal wawancara bisa dikelola
- [ ] `/admin/kontrak` — tabel tampil, status kontrak bisa diupdate
- [ ] `/admin/visa` — tabel tampil, status visa bisa diupdate
- [ ] `/admin/akomodasi` — tabel tampil, form create/edit berfungsi
- [ ] `/admin/perjalanan` — tabel tampil, data perjalanan & asuransi bisa dikelola

### Selesai
- [ ] `yarn build` tidak ada error
- [ ] Buat PR ke `development`

---

## Catatan

- Wawancara dan kontrak bersifat **update status** — admin tidak create dari nol, tapi mengelola yang sudah ada dari proses sebelumnya
- Akomodasi adalah master data yang bisa di-CRUD penuh oleh admin
- Visa dan perjalanan dikelola admin berdasarkan data peserta yang sudah ada
