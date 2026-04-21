# Intern 6 — Support & Keuangan

**Branch:** `intern/6-support-keuangan`
**PR target:** `development`

---

## Setup

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/6-support-keuangan
yarn install
```

Buat file `.env.local` (minta ke lead/Deska).

```bash
yarn dev
```

Login test: `admin@kerjadiluar.id` / `admin123`

---

## Tugasmu

### 1. Buat tabel di Supabase

```sql
CREATE TABLE IF NOT EXISTS paket (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name             TEXT        NOT NULL,
  price            INTEGER     NOT NULL DEFAULT 0,
  duration         TEXT        NOT NULL,
  description      TEXT,
  features         TEXT[]      NOT NULL DEFAULT '{}',
  is_popular       BOOLEAN     NOT NULL DEFAULT false,
  is_enterprise    BOOLEAN     NOT NULL DEFAULT false,
  status           TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  subscriber_count INTEGER     NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pembayaran (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paket_id        UUID        REFERENCES paket(id),
  paket_name      TEXT        NOT NULL,
  amount          INTEGER     NOT NULL,
  payment_method  TEXT        NOT NULL,
  status          TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('paid','pending','failed','refunded')),
  paid_at         TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pembiayaan_skema (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT        NOT NULL,
  type          TEXT        NOT NULL CHECK (type IN ('cicilan','beasiswa','sponsor')),
  description   TEXT,
  terms         TEXT[]      NOT NULL DEFAULT '{}',
  min_amount    INTEGER     NOT NULL DEFAULT 0,
  max_amount    INTEGER     NOT NULL DEFAULT 0,
  interest_rate NUMERIC(5,2) NOT NULL DEFAULT 0,
  status        TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pembiayaan_pengajuan (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skema_id     UUID        NOT NULL REFERENCES pembiayaan_skema(id),
  amount       INTEGER     NOT NULL,
  status       TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','disbursed')),
  reviewed_by  TEXT,
  notes        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS komunitas (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name         TEXT        NOT NULL,
  country      TEXT        NOT NULL,
  description  TEXT,
  member_count INTEGER     NOT NULL DEFAULT 0,
  post_count   INTEGER     NOT NULL DEFAULT 0,
  status       TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS posts (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  komunitas_id    UUID        NOT NULL REFERENCES komunitas(id) ON DELETE CASCADE,
  author_id       UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content         TEXT        NOT NULL,
  likes_count     INTEGER     NOT NULL DEFAULT 0,
  comments_count  INTEGER     NOT NULL DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'published' CHECK (status IN ('published','hidden','flagged')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tiket (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id          UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject          TEXT        NOT NULL,
  message          TEXT        NOT NULL,
  status           TEXT        NOT NULL DEFAULT 'open' CHECK (status IN ('open','in-progress','resolved')),
  assigned_to      TEXT,
  resolved_at      TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS repatriasi (
  id                  UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id             UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  country             TEXT        NOT NULL CHECK (country IN ('jp','kr')),
  company             TEXT        NOT NULL,
  contract_end_date   DATE        NOT NULL,
  status              TEXT        NOT NULL DEFAULT 'kontrak-habis' CHECK (status IN ('kontrak-habis','tiket-diproses','dalam-perjalanan','sudah-tiba')),
  ticket_info         TEXT,
  notes               TEXT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE paket                DISABLE ROW LEVEL SECURITY;
ALTER TABLE pembayaran           DISABLE ROW LEVEL SECURITY;
ALTER TABLE pembiayaan_skema     DISABLE ROW LEVEL SECURITY;
ALTER TABLE pembiayaan_pengajuan DISABLE ROW LEVEL SECURITY;
ALTER TABLE komunitas            DISABLE ROW LEVEL SECURITY;
ALTER TABLE posts                DISABLE ROW LEVEL SECURITY;
ALTER TABLE tiket                DISABLE ROW LEVEL SECURITY;
ALTER TABLE repatriasi           DISABLE ROW LEVEL SECURITY;
```

### 2. Implementasi API Routes

**Admin routes:**
- `app/api/admin/paket/route.ts` + `[id]/route.ts` — CRUD paket + list pembayaran
- `app/api/admin/pembiayaan/route.ts` + `[id]/route.ts` — CRUD skema + list pengajuan
- `app/api/admin/komunitas/route.ts` + `[id]/route.ts` — CRUD komunitas + moderasi post
- `app/api/admin/customer-care/route.ts` + `[id]/route.ts` — list tiket + update status
- `app/api/admin/repatriasi/route.ts` + `[id]/route.ts` — list + update status repatriasi
- `app/api/admin/bantuan-darurat/route.ts` + `[id]/route.ts` — list tiket darurat
- `app/api/admin/notifikasi/route.ts` — broadcast notifikasi
- `app/api/admin/laporan/route.ts` — generate laporan (bisa return mock data dulu)

**User routes:**
- `app/api/paket/route.ts` — list paket aktif
- `app/api/pembiayaan/route.ts` + `ajukan/route.ts` — list skema + ajukan pembiayaan
- `app/api/komunitas/route.ts` + `bergabung/route.ts` — list komunitas + bergabung
- `app/api/tiket/route.ts` + `[id]/route.ts` — CRUD tiket user
- `app/api/bantuan-darurat/route.ts` — kirim laporan darurat
- `app/api/repatriasi/route.ts` — status repatriasi user
- `app/api/notifikasi/route.ts` + `[id]/route.ts` + `mark-all/route.ts`

### 3. Halaman yang harus berfungsi

Admin: `/admin/paket`, `/admin/pembiayaan`, `/admin/komunitas`, `/admin/customer-care`, `/admin/bantuan-darurat`, `/admin/repatriasi`, `/admin/notifikasi`, `/admin/laporan`

User: `/pilihan-paket`, `/pembiayaan`, `/komunitas`, `/customer-care`, `/bantuan-darurat`, `/repatriasi`, `/notifikasi`

---

## Selesai

Jalankan `yarn build` — harus zero errors. Buat PR ke `development`.
