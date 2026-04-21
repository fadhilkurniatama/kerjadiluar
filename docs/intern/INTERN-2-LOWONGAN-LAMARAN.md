# Intern 2 — Lowongan & Lamaran

**Branch:** `intern/2-lowongan-lamaran`
**PR target:** `development`

---

## Setup

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/2-lowongan-lamaran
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

Buka Supabase Dashboard → SQL Editor → New Query:

```sql
CREATE TABLE IF NOT EXISTS lowongan (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title            TEXT        NOT NULL,
  company          TEXT        NOT NULL,
  country          TEXT        NOT NULL CHECK (country IN ('jp','kr')),
  type             TEXT        NOT NULL CHECK (type IN ('full-time','contract')),
  status           TEXT        NOT NULL DEFAULT 'open' CHECK (status IN ('open','closed')),
  salary           TEXT        NOT NULL,
  description      TEXT        NOT NULL,
  requirements     TEXT[]      NOT NULL DEFAULT '{}',
  deadline         DATE        NOT NULL,
  applicant_count  INTEGER     NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS lamaran (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  lowongan_id      UUID        NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
  user_id          UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status           TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','reviewed','accepted','rejected')),
  match_score      INTEGER,
  notes            TEXT,
  applied_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(lowongan_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_lowongan_country ON lowongan(country);
CREATE INDEX IF NOT EXISTS idx_lowongan_status  ON lowongan(status);
CREATE INDEX IF NOT EXISTS idx_lamaran_user     ON lamaran(user_id);
CREATE INDEX IF NOT EXISTS idx_lamaran_lowongan ON lamaran(lowongan_id);

ALTER TABLE lowongan DISABLE ROW LEVEL SECURITY;
ALTER TABLE lamaran  DISABLE ROW LEVEL SECURITY;
```

### 2. Implementasi API Routes

Lihat contoh pattern di `app/api/auth/profile/route.ts`.

**`app/api/admin/lowongan/route.ts`** — GET list + POST
- GET: query `lowongan`, support filter `search`, `country`, `type`, `status`, `page`, `limit`
- POST: insert lowongan baru

**`app/api/admin/lowongan/[id]/route.ts`** — GET + PUT + DELETE
- GET: lowongan by id + join lamaran (applicants)
- PUT: update lowongan
- DELETE: delete lowongan

**`app/api/admin/lamaran/route.ts`** — GET list
- GET: query `lamaran` join `lowongan` join `users`, support filter `search`, `status`, `lowongan_id`, `page`, `limit`

**`app/api/admin/lamaran/[id]/route.ts`** — GET + PUT
- GET: detail lamaran + profil peserta + detail lowongan
- PUT: update status lamaran (`status`, `notes`, `match_score`)

**`app/api/lowongan/route.ts`** — GET list (user-facing)
- GET: query lowongan where `status = 'open'`, support filter `search`, `country`, `type`

**`app/api/lowongan/[id]/route.ts`** — GET detail (user-facing)

**`app/api/lamaran/route.ts`** — GET riwayat + POST apply (user-facing)
- GET: lamaran milik user yang login (dari session)
- POST: buat lamaran baru

**`app/api/lamaran/[id]/route.ts`** — GET detail lamaran user

### 3. Halaman yang harus berfungsi

- `/admin/lowongan` — list lowongan + filter + CRUD
- `/admin/lamaran` — list lamaran + update status
- `/lowongan-diluar` — list lowongan untuk user
- `/lowongan-diluar/riwayat` — riwayat lamaran user

### 4. Cara ambil session user di API

```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

const session = await getServerSession(authOptions);
const userId = (session?.user as any)?.id;
```

---

## Selesai

Jalankan `yarn build` — harus zero errors. Buat PR ke `development`.
