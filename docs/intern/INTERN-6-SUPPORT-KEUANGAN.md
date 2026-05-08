# Intern 6 — Admin Paket, Pembiayaan, Komunitas, Bantuan Darurat, Customer Care, Repatriasi

**Branch:** `intern/6-support-keuangan`
**Focus:** Halaman admin untuk kelola keuangan, komunitas, dan support peserta

---

## Tabel Supabase yang Perlu Dibuat

### `paket`
```sql
CREATE TABLE paket (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price BIGINT NOT NULL,
  currency TEXT DEFAULT 'IDR',
  features TEXT[],
  duration_months INTEGER,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `pembayaran`
```sql
CREATE TABLE pembayaran (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  paket_id UUID REFERENCES paket(id) ON DELETE SET NULL,
  amount BIGINT NOT NULL,
  currency TEXT DEFAULT 'IDR',
  method TEXT,
  status TEXT DEFAULT 'pending',
  paid_at TIMESTAMPTZ,
  invoice_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `pembiayaan`
```sql
CREATE TABLE pembiayaan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  amount BIGINT NOT NULL,
  currency TEXT DEFAULT 'IDR',
  type TEXT DEFAULT 'loan',
  status TEXT DEFAULT 'pending',
  approved_by TEXT,
  approved_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `komunitas`
```sql
CREATE TABLE komunitas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  country TEXT,
  category TEXT,
  member_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `komunitas_posts`
```sql
CREATE TABLE komunitas_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  komunitas_id UUID REFERENCES komunitas(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `tiket_support`
```sql
CREATE TABLE tiket_support (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  category TEXT,
  priority TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'open',
  resolved_by TEXT,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `customer_care`
```sql
CREATE TABLE customer_care (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  agent_id TEXT,
  subject TEXT,
  status TEXT DEFAULT 'open',
  channel TEXT DEFAULT 'chat',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `repatriasi`
```sql
CREATE TABLE repatriasi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  return_date DATE,
  origin TEXT,
  destination TEXT DEFAULT 'Indonesia',
  reason TEXT,
  status TEXT DEFAULT 'planned',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## File yang Sudah Ada (Tinggal Test & Fix)

### Backend
- `app/api/admin/paket/route.ts` + `[id]/route.ts` + `payments/route.ts` + `payments/export/route.ts`
- `app/api/admin/pembiayaan/route.ts` + `[id]/route.ts` + `skema/route.ts`
- `app/api/admin/komunitas/route.ts` + `[id]/route.ts` + `posts/route.ts` + `posts/[id]/route.ts`
- `app/api/admin/bantuan-darurat/route.ts` + `[id]/route.ts`
- `app/api/admin/customer-care/route.ts` + `[id]/route.ts`
- `app/api/admin/repatriasi/route.ts` + `[id]/route.ts`

### Frontend
- `hooks/admin/paket/`, `hooks/admin/pembiayaan/`, `hooks/admin/komunitas/`, `hooks/admin/bantuan-darurat/`, `hooks/admin/customer-care/`, `hooks/admin/repatriasi/`
- `modules/admin/paket/`, `modules/admin/pembiayaan/`, `modules/admin/komunitas/`, `modules/admin/bantuan-darurat/`, `modules/admin/customer-care/`, `modules/admin/repatriasi/`
- `app/admin/paket/`, `app/admin/pembiayaan/`, `app/admin/komunitas/`, `app/admin/bantuan-darurat/`, `app/admin/customer-care/`, `app/admin/repatriasi/`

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
- [ ] `DELETE /api/admin/[modul]/[id]` — hapus berhasil

### Test & Fix UI
- [ ] `/admin/paket` — tabel paket tampil, CRUD berfungsi, tab payments tampil riwayat pembayaran
- [ ] `/admin/pembiayaan` — tabel tampil, approval pembiayaan berfungsi
- [ ] `/admin/komunitas` — tabel komunitas tampil, posts bisa dimoderasi
- [ ] `/admin/bantuan-darurat` — tabel tiket tampil, resolve tiket berfungsi
- [ ] `/admin/customer-care` — tabel tiket support tampil
- [ ] `/admin/repatriasi` — tabel kepulangan tampil, status bisa diupdate

### Selesai
- [ ] `yarn build` tidak ada error
- [ ] Buat PR ke `development`

---

## Catatan

- Bantuan darurat menggunakan tabel `tiket_support` — kolom: `subject`, `message`, `category`, `priority`, `status`
- Paket adalah master data yang bisa di-CRUD penuh; pembayaran hanya bisa dilihat dan diupdate statusnya
- Komunitas posts bisa dimoderasi (publish/unpublish/delete) oleh admin
