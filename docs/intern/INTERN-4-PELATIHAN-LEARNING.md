# Intern 4 — Pelatihan & Learning

**Branch:** `intern/4-pelatihan-learning`
**PR target:** `development`

---

## Setup

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/4-pelatihan-learning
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
CREATE TABLE IF NOT EXISTS pelatihan (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name         TEXT        NOT NULL,
  category     TEXT        NOT NULL CHECK (category IN ('bahasa-jepang','bahasa-korea','budaya-kerja','cv-resume','interview','portofolio')),
  instructor   TEXT        NOT NULL,
  duration     TEXT        NOT NULL,
  schedule     TEXT        NOT NULL,
  capacity     INTEGER     NOT NULL DEFAULT 30,
  enrolled     INTEGER     NOT NULL DEFAULT 0,
  price        INTEGER     NOT NULL DEFAULT 0,
  is_free      BOOLEAN     NOT NULL DEFAULT false,
  thumbnail    TEXT,
  description  TEXT,
  status       TEXT        NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS program_persiapan (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT        NOT NULL,
  category      TEXT        NOT NULL CHECK (category IN ('bahasa','teknis','softskill')),
  level         TEXT        NOT NULL CHECK (level IN ('beginner','intermediate','advanced')),
  description   TEXT,
  duration      TEXT        NOT NULL,
  total_modules INTEGER     NOT NULL DEFAULT 0,
  thumbnail     TEXT,
  price         INTEGER     NOT NULL DEFAULT 0,
  is_free       BOOLEAN     NOT NULL DEFAULT false,
  status        TEXT        NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tes_sertifikasi (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name              TEXT        NOT NULL,
  type              TEXT        NOT NULL CHECK (type IN ('bahasa','teknis','keahlian')),
  level             TEXT        NOT NULL,
  duration          TEXT        NOT NULL,
  passing_score     INTEGER     NOT NULL DEFAULT 70,
  price             INTEGER     NOT NULL DEFAULT 0,
  is_free           BOOLEAN     NOT NULL DEFAULT false,
  schedule          TEXT,
  is_required       BOOLEAN     NOT NULL DEFAULT false,
  description       TEXT,
  status            TEXT        NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  participant_count INTEGER     NOT NULL DEFAULT 0,
  pass_rate         NUMERIC(5,2) NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tes_results (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  tes_id          UUID        NOT NULL REFERENCES tes_sertifikasi(id) ON DELETE CASCADE,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score           INTEGER     NOT NULL,
  passed          BOOLEAN     NOT NULL DEFAULT false,
  certificate_url TEXT,
  taken_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pembekalan (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT        NOT NULL,
  description TEXT,
  modules     JSONB       NOT NULL DEFAULT '[]',
  status      TEXT        NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sertifikat (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tes_id          UUID        REFERENCES tes_sertifikasi(id),
  name            TEXT        NOT NULL,
  issued_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  certificate_url TEXT        NOT NULL
);

ALTER TABLE pelatihan        DISABLE ROW LEVEL SECURITY;
ALTER TABLE program_persiapan DISABLE ROW LEVEL SECURITY;
ALTER TABLE tes_sertifikasi  DISABLE ROW LEVEL SECURITY;
ALTER TABLE tes_results      DISABLE ROW LEVEL SECURITY;
ALTER TABLE pembekalan       DISABLE ROW LEVEL SECURITY;
ALTER TABLE sertifikat       DISABLE ROW LEVEL SECURITY;
```

### 2. Implementasi API Routes

Untuk setiap modul, implementasi pola yang sama:

**Admin routes** (GET list + POST, GET/PUT/DELETE by id):
- `app/api/admin/pelatihan/route.ts` + `[id]/route.ts`
- `app/api/admin/program-persiapan/route.ts` + `[id]/route.ts`
- `app/api/admin/tes-sertifikasi/route.ts` + `[id]/route.ts`
- `app/api/admin/pembekalan/route.ts` + `[id]/route.ts`

**User routes** (GET list + GET detail):
- `app/api/pelatihan/route.ts` — list pelatihan published
- `app/api/program-persiapan/route.ts` + `[id]/route.ts`
- `app/api/tes-sertifikasi/route.ts` + `app/api/tes-sertifikasi/hasil/route.ts`
- `app/api/pembekalan/route.ts` + `app/api/pembekalan/progress/route.ts`
- `app/api/sertifikat/route.ts` — sertifikat milik user yang login
- `app/api/studi-ku/route.ts` — progress belajar user

### 3. Halaman yang harus berfungsi

Admin: `/admin/pelatihan`, `/admin/program-persiapan`, `/admin/tes-sertifikasi`, `/admin/pembekalan`

User: `/pelatihan`, `/program-persiapan`, `/tes-sertifikasi`, `/pembekalan`, `/sertifikat`, `/studi-ku`

### 4. Contoh GET list dengan filter + pagination

```typescript
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get('search') ?? '';
  const status = searchParams.get('status') ?? '';
  const page = Number(searchParams.get('page') ?? 1);
  const limit = Number(searchParams.get('limit') ?? 20);

  let query = supabaseAdmin.from('pelatihan').select('*', { count: 'exact' });

  if (search) query = query.ilike('name', `%${search}%`);
  if (status) query = query.eq('status', status);

  const { data, error, count } = await query.range((page - 1) * limit, page * limit - 1);

  return NextResponse.json({
    code: 200,
    status: 'success',
    data,
    meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) },
  });
}
```

---

## Selesai

Jalankan `yarn build` — harus zero errors. Buat PR ke `development`.
