# Intern 5 — Proses Keberangkatan

**Branch:** `intern/5-proses-keberangkatan`
**PR target:** `development`

---

## Setup

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/5-proses-keberangkatan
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
CREATE TABLE IF NOT EXISTS wawancara (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company      TEXT        NOT NULL,
  position     TEXT        NOT NULL,
  date         DATE        NOT NULL,
  time         TEXT        NOT NULL,
  type         TEXT        NOT NULL CHECK (type IN ('online','offline')),
  location     TEXT        NOT NULL,
  interviewer  TEXT        NOT NULL,
  status       TEXT        NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','completed','cancelled')),
  result       TEXT        CHECK (result IN ('passed','failed','pending')),
  notes        TEXT,
  cancel_reason TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS kontrak (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type          TEXT        NOT NULL CHECK (type IN ('program','kerja-ln')),
  company       TEXT        NOT NULL,
  position      TEXT        NOT NULL,
  duration      TEXT        NOT NULL,
  start_date    DATE        NOT NULL,
  end_date      DATE        NOT NULL,
  salary        TEXT        NOT NULL,
  benefits      TEXT[]      NOT NULL DEFAULT '{}',
  document_url  TEXT,
  status        TEXT        NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in-review','pending-signature','active','completed','terminated')),
  reviewed_by   TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS visa (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  country       TEXT        NOT NULL CHECK (country IN ('jp','kr')),
  visa_type     TEXT        NOT NULL,
  status        TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','in-review','approved','rejected')),
  submitted_at  TIMESTAMPTZ,
  approved_at   TIMESTAMPTZ,
  notes         TEXT,
  document_url  TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS akomodasi (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name          TEXT        NOT NULL,
  address       TEXT        NOT NULL,
  country       TEXT        NOT NULL CHECK (country IN ('jp','kr')),
  check_in      DATE,
  check_out     DATE,
  status        TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled')),
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS perjalanan (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  flight_number   TEXT,
  departure_date  DATE,
  arrival_date    DATE,
  origin          TEXT,
  destination     TEXT,
  status          TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','departed','arrived')),
  insurance_url   TEXT,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE wawancara  DISABLE ROW LEVEL SECURITY;
ALTER TABLE kontrak    DISABLE ROW LEVEL SECURITY;
ALTER TABLE visa       DISABLE ROW LEVEL SECURITY;
ALTER TABLE akomodasi  DISABLE ROW LEVEL SECURITY;
ALTER TABLE perjalanan DISABLE ROW LEVEL SECURITY;
```

### 2. Implementasi API Routes

**Admin routes** (GET list + POST, GET/PUT/DELETE by id):
- `app/api/admin/wawancara/route.ts`
- `app/api/admin/kontrak/route.ts` + `[id]/route.ts`
- `app/api/admin/visa/route.ts` + `[id]/route.ts`
- `app/api/admin/akomodasi/route.ts` + `[id]/route.ts`
- `app/api/admin/perjalanan/route.ts` + `[id]/route.ts`

**User routes:**
- `app/api/interview-awal/route.ts` + `[id]/route.ts` — wawancara awal milik user
- `app/api/interview/route.ts` + `[id]/route.ts` + `[id]/confirm/route.ts`
- `app/api/wawancara/route.ts` + `[id]/route.ts`
- `app/api/kontrak/route.ts` + `[id]/route.ts`
- `app/api/visa/route.ts`
- `app/api/akomodasi/route.ts` + `booking/route.ts`
- `app/api/perjalanan/route.ts`

### 3. Halaman yang harus berfungsi

Admin: `/admin/wawancara`, `/admin/kontrak`, `/admin/visa`, `/admin/akomodasi`, `/admin/perjalanan`

User: `/interview-awal`, `/wawancara-persetujuan`, `/kontrak`, `/kontrak-kerja`, `/visa-izin-tinggal`, `/perjalanan-asuransi`, `/pendampingan-tempat-tinggal`

### 4. Contoh GET list milik user yang login

```typescript
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ code: 401, status: 'error' }, { status: 401 });

  const userId = (session.user as any).id;
  const { data, error } = await supabaseAdmin
    .from('wawancara')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  return NextResponse.json({ code: 200, status: 'success', data });
}
```

---

## Selesai

Jalankan `yarn build` — harus zero errors. Buat PR ke `development`.
