# Intern 1 — Peserta & Profile

**Branch:** `intern/1-peserta-profile`
**PR target:** `development`

---

## Setup

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/1-peserta-profile
yarn install
```

Buat file `.env.local` di root project:
```
NEXTAUTH_URL=http://localhost:4200
NEXTAUTH_SECRET=6gskn4AUQVgA3r29b6sNUMLNOouMBFGY/pvTm1myNmA=
NEXT_PUBLIC_SUPABASE_URL=https://hvvaihvccgptkgxatwle.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2dmFpaHZjY2dwdGtneGF0d2xlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMTc4MjksImV4cCI6MjA5MDc5MzgyOX0.PRigpmO50jg_9cQ8l5H_cMIKkAiPRf2rdce9yWfrkAY
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2dmFpaHZjY2dwdGtneGF0d2xlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTIxNzgyOSwiZXhwIjoyMDkwNzkzODI5fQ.xdFlfLzkLJCnfKRXEq0U01M6nKBRYfGwcjlMrnLp9zw
DATABASE_URL=postgresql://postgres:Godeltemon123.@db.hvvaihvccgptkgxatwle.supabase.co:5432/postgres
```

Jalankan dev server:
```bash
yarn dev
```

Login test: `admin@kerjadiluar.id` / `admin123`

---

## Tugasmu

### 1. Buat tabel di Supabase

Buka Supabase Dashboard → SQL Editor → New Query, jalankan SQL berikut:

```sql
CREATE TABLE IF NOT EXISTS documents (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type         TEXT        NOT NULL CHECK (type IN ('paspor','ijazah','sertifikat-bahasa','skck','surat-sehat','cv','foto')),
  file_name    TEXT        NOT NULL,
  file_url     TEXT        NOT NULL,
  status       TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  reviewed_by  TEXT,
  notes        TEXT,
  uploaded_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_documents_user ON documents(user_id);
ALTER TABLE documents DISABLE ROW LEVEL SECURITY;
```

### 2. Implementasi API Routes

Semua query pakai `supabaseAdmin` dari `@/lib/supabase`. Lihat contoh di `app/api/auth/profile/route.ts`.

Format response wajib: `{ code: 200, status: 'success', data: ..., meta?: ... }`

**`app/api/admin/peserta/route.ts`** — GET list + POST
- GET: query tabel `users` where `role = 'user'`, support filter `search`, `status`, `page`, `limit`
- POST: insert user baru ke tabel `users`

**`app/api/admin/peserta/[id]/route.ts`** — GET detail + PUT + DELETE
- GET: query user by id + join documents
- PUT: update user data
- DELETE: soft delete (update status = 'inactive')

**`app/api/admin/audit-log/route.ts`** — GET list
- Untuk sekarang: return mock data dari `hooks/admin/audit-log/constant.ts` (tabel audit belum perlu dibuat)

**`app/api/v1/user/profile/me/route.ts`** — sudah ada, pastikan berjalan benar

**`app/api/auth/change-password/route.ts`** — sudah ada, pastikan berjalan benar

### 3. Halaman yang harus berfungsi

- `/admin/peserta` — list peserta dengan filter + pagination
- `/admin/peserta/[id]` — detail peserta + dokumen
- `/profile` — profil user yang login
- `/profile/edit-profile` — form edit profil
- `/profile/ubah-password` — form ganti password

### 4. Cara kerja Supabase client

```typescript
import { supabaseAdmin } from '@/lib/supabase';

// GET list dengan filter
const { data, error, count } = await supabaseAdmin
  .from('users')
  .select('*', { count: 'exact' })
  .eq('role', 'user')
  .ilike('full_name', `%${search}%`)
  .range((page - 1) * limit, page * limit - 1);

// GET single
const { data: user, error } = await supabaseAdmin
  .from('users')
  .select('*')
  .eq('id', id)
  .single();

// UPDATE
const { data, error } = await supabaseAdmin
  .from('users')
  .update({ full_name: 'baru' })
  .eq('id', id)
  .select()
  .single();
```

---

## Selesai

Jalankan `yarn build` — harus zero errors. Buat PR ke `development`.
