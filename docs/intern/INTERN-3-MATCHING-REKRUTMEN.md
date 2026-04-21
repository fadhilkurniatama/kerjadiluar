# Intern 3 — Matching & Rekrutmen Mitra

**Branch:** `intern/3-matching-rekrutmen`
**PR target:** `development`

---

## Setup

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/3-matching-rekrutmen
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
CREATE TABLE IF NOT EXISTS rekrutmen (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  country         TEXT        NOT NULL CHECK (country IN ('jp','kr')),
  industry        TEXT        NOT NULL,
  status          TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','closed')),
  contact_person  TEXT        NOT NULL,
  contact_email   TEXT        NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rekrutmen_positions (
  id                  UUID    DEFAULT gen_random_uuid() PRIMARY KEY,
  rekrutmen_id        UUID    NOT NULL REFERENCES rekrutmen(id) ON DELETE CASCADE,
  title               TEXT    NOT NULL,
  salary              TEXT    NOT NULL,
  contract_duration   TEXT    NOT NULL,
  requirements        TEXT[]  NOT NULL DEFAULT '{}',
  benefits            TEXT[]  NOT NULL DEFAULT '{}',
  available_slots     INTEGER NOT NULL DEFAULT 1,
  filled_slots        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS matching (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id     UUID        NOT NULL,
  cv_url          TEXT,
  score           INTEGER     NOT NULL DEFAULT 0,
  criteria        JSONB       NOT NULL DEFAULT '{}',
  status          TEXT        NOT NULL DEFAULT 'suggested' CHECK (status IN ('suggested','approved','rejected')),
  reviewed_by     TEXT,
  reviewed_at     TIMESTAMPTZ,
  admin_notes     TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rekrutmen_country ON rekrutmen(country);
CREATE INDEX IF NOT EXISTS idx_matching_user     ON matching(user_id);
CREATE INDEX IF NOT EXISTS idx_matching_status   ON matching(status);

ALTER TABLE rekrutmen           DISABLE ROW LEVEL SECURITY;
ALTER TABLE rekrutmen_positions DISABLE ROW LEVEL SECURITY;
ALTER TABLE matching            DISABLE ROW LEVEL SECURITY;
```

### 2. Implementasi API Routes

**`app/api/admin/matching/route.ts`** — GET list
- Query `matching` join `users` join `lowongan` (jika ada), support filter `search`, `status`, `country`, `page`, `limit`

**`app/api/admin/matching/[id]/route.ts`** — GET + PUT
- GET: detail matching
- PUT: review CV — update `status`, `admin_notes`, `reviewed_by`, `reviewed_at`

**`app/api/admin/rekrutmen/route.ts`** — GET list + POST
- GET: query `rekrutmen` join `rekrutmen_positions`
- POST: insert rekrutmen + positions (gunakan transaction atau insert bertahap)

**`app/api/admin/rekrutmen/[id]/route.ts`** — GET + PUT + DELETE

**`app/api/matching/route.ts`** — GET list matching milik user (user-facing)
- Query matching where `user_id = session.user.id`

**`app/api/matching/[id]/route.ts`** — GET detail matching (sudah ada, pastikan berjalan)

### 3. Halaman yang harus berfungsi

- `/admin/matching` — list matching + review CV
- `/admin/rekrutmen` — list rekrutmen mitra + CRUD
- `/matching` — halaman matching untuk user
- `/rekrutmen-kerjasama` — halaman rekrutmen untuk user (public)

### 4. Insert dengan relasi (contoh rekrutmen + positions)

```typescript
// Insert rekrutmen dulu
const { data: rekrutmen } = await supabaseAdmin
  .from('rekrutmen')
  .insert({ name, country, industry, contact_person, contact_email, status })
  .select()
  .single();

// Lalu insert positions
const positions = body.positions.map((p: any) => ({
  ...p,
  rekrutmen_id: rekrutmen.id,
}));
await supabaseAdmin.from('rekrutmen_positions').insert(positions);
```

---

## Selesai

Jalankan `yarn build` — harus zero errors. Buat PR ke `development`.
