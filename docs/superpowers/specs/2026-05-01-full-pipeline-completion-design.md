# Full Pipeline Completion — Design Spec

## Goal

Wire semua 14 pipeline steps ke Supabase. Setiap stub/mock API route diganti dengan real Supabase queries. Seed data dari existing MOCK_* constants. UI pattern tetap sama — BaseLayout + header + footer untuk user pages, admin sidebar untuk admin pages.

## Current State

- **Real**: auth (register, login, profile, password), users table, pipeline_history table
- **Stub/Mock**: 30+ admin API routes, 10+ user API routes, 60+ mock constants
- **UI**: semua pages & modules sudah ada, tinggal wire ke real data

## Approach

**Seed-first**: buat semua tabel → seed dari mock constants → update API routes satu per satu → verify build.

Tidak ada perubahan UI. Hanya backend: schema SQL, API routes, hooks (ganti mock import dengan API call).

---

## Phase 1: Reference Tables (no user dependency)

Tabel master yang tidak tergantung pada user.

### lowongan
```sql
CREATE TABLE lowongan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT,
  type TEXT NOT NULL CHECK (type IN ('full-time','part-time','contract','internship')),
  industry TEXT,
  salary TEXT,
  currency TEXT DEFAULT 'JPY',
  description TEXT,
  requirements JSONB DEFAULT '[]',
  benefits JSONB DEFAULT '[]',
  deadline TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','closed','draft')),
  applicant_count INTEGER DEFAULT 0,
  posted_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### pelatihan
```sql
CREATE TABLE pelatihan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  instructor TEXT,
  duration TEXT,
  schedule TEXT,
  capacity INTEGER DEFAULT 30,
  enrolled INTEGER DEFAULT 0,
  price NUMERIC DEFAULT 0,
  is_free BOOLEAN DEFAULT true,
  description TEXT,
  thumbnail TEXT,
  total_modules INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','draft','archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### program_persiapan
```sql
CREATE TABLE program_persiapan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('beginner','intermediate','advanced')),
  description TEXT,
  duration TEXT,
  total_modules INTEGER DEFAULT 0,
  thumbnail TEXT,
  price NUMERIC DEFAULT 0,
  is_free BOOLEAN DEFAULT true,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','draft','archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### paket
```sql
CREATE TABLE paket (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  duration TEXT,
  description TEXT,
  features JSONB DEFAULT '[]',
  is_popular BOOLEAN DEFAULT false,
  is_enterprise BOOLEAN DEFAULT false,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  subscriber_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### tes_sertifikasi
```sql
CREATE TABLE tes_sertifikasi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  level TEXT,
  duration INTEGER, -- minutes
  passing_score INTEGER DEFAULT 70,
  price NUMERIC DEFAULT 0,
  is_free BOOLEAN DEFAULT true,
  schedule TIMESTAMPTZ,
  is_required BOOLEAN DEFAULT false,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','draft','archived')),
  participant_count INTEGER DEFAULT 0,
  pass_rate NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### pembekalan
```sql
CREATE TABLE pembekalan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  modules JSONB DEFAULT '[]',
  total_modules INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','draft','archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### akomodasi
```sql
CREATE TABLE akomodasi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  monthly_fee NUMERIC DEFAULT 0,
  is_free BOOLEAN DEFAULT false,
  description TEXT,
  facilities JSONB DEFAULT '[]',
  capacity INTEGER DEFAULT 1,
  available_units INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available','full','maintenance')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### visa_type
```sql
CREATE TABLE visa_type (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  description TEXT,
  requirements JSONB DEFAULT '[]',
  process_time TEXT,
  cost NUMERIC DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### pembiayaan_skema
```sql
CREATE TABLE pembiayaan_skema (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('cicilan','beasiswa','sponsor')),
  description TEXT,
  terms TEXT,
  min_amount NUMERIC DEFAULT 0,
  max_amount NUMERIC DEFAULT 0,
  interest_rate NUMERIC DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### rekrutmen (partner companies)
```sql
CREATE TABLE rekrutmen (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  industry TEXT,
  positions JSONB DEFAULT '[]',
  contact_person TEXT,
  contact_email TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','pending')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### komunitas
```sql
CREATE TABLE komunitas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  description TEXT,
  member_count INTEGER DEFAULT 0,
  post_count INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### konten (FAQ, solusi, cara kerja)
```sql
CREATE TABLE konten (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('faq','solusi','cara-kerja')),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  icon TEXT,
  "order" INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Phase 2: User-Dependent Transactional Tables

### cv_document
```sql
CREATE TABLE cv_document (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  file_url TEXT,
  size_kb INTEGER,
  type TEXT NOT NULL CHECK (type IN ('cv','portofolio','sertifikat','dokumen')),
  judul TEXT,
  deskripsi TEXT,
  link TEXT,
  uploaded_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### lamaran
```sql
CREATE TABLE lamaran (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','reviewed','shortlisted','accepted','rejected','withdrawn')),
  match_score INTEGER,
  notes TEXT,
  applied_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### matching
```sql
CREATE TABLE matching (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
  score INTEGER DEFAULT 0,
  criteria JSONB DEFAULT '{}',
  reasons JSONB DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','matched','accepted','rejected','expired')),
  reviewed_by TEXT,
  admin_notes TEXT,
  matched_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### interview
```sql
CREATE TABLE interview (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_id UUID REFERENCES matching(id),
  lowongan_title TEXT,
  company TEXT,
  country TEXT,
  interview_date DATE,
  interview_time TEXT,
  type TEXT NOT NULL CHECK (type IN ('online','offline','phone')),
  meeting_link TEXT,
  interviewer TEXT,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','confirmed','completed','cancelled','no_show')),
  result TEXT CHECK (result IN ('passed','failed','pending',NULL)),
  confirmed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### wawancara (interview perusahaan LN — step 9)
```sql
CREATE TABLE wawancara (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company TEXT NOT NULL,
  position TEXT,
  date DATE,
  time TEXT,
  type TEXT NOT NULL CHECK (type IN ('online','offline','phone')),
  location TEXT,
  interviewer TEXT,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','confirmed','completed','cancelled','no_show')),
  result TEXT CHECK (result IN ('passed','failed','pending',NULL)),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### kontrak
```sql
CREATE TABLE kontrak (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('program','kerja-ln')),
  company TEXT,
  position TEXT,
  duration TEXT,
  start_date DATE,
  end_date DATE,
  salary TEXT,
  benefits JSONB DEFAULT '[]',
  terms TEXT,
  document_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','pending','active','completed','terminated')),
  reviewed_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### tes_result
```sql
CREATE TABLE tes_result (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tes_id UUID NOT NULL REFERENCES tes_sertifikasi(id) ON DELETE CASCADE,
  score INTEGER,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','passed','failed')),
  sertifikat_url TEXT,
  taken_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### pelatihan_progress
```sql
CREATE TABLE pelatihan_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pelatihan_id UUID NOT NULL REFERENCES pelatihan(id) ON DELETE CASCADE,
  progress INTEGER DEFAULT 0,
  completed_modules INTEGER DEFAULT 0,
  total_modules INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'enrolled' CHECK (status IN ('enrolled','in_progress','completed','dropped')),
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### pembekalan_progress
```sql
CREATE TABLE pembekalan_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pembekalan_id UUID NOT NULL REFERENCES pembekalan(id) ON DELETE CASCADE,
  progress INTEGER DEFAULT 0,
  completed_modules INTEGER DEFAULT 0,
  total_modules INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'enrolled' CHECK (status IN ('enrolled','in_progress','completed','dropped')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### visa_application
```sql
CREATE TABLE visa_application (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  visa_type_id UUID NOT NULL REFERENCES visa_type(id),
  documents JSONB DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','submitted','in_review','approved','rejected')),
  submitted_at TIMESTAMPTZ,
  reviewed_by TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### pembiayaan_pengajuan
```sql
CREATE TABLE pembiayaan_pengajuan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skema_id UUID NOT NULL REFERENCES pembiayaan_skema(id),
  amount NUMERIC NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','disbursed')),
  reviewed_by TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### perjalanan
```sql
CREATE TABLE perjalanan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  route TEXT NOT NULL,
  airline TEXT,
  departure_date TIMESTAMPTZ,
  arrival_date TIMESTAMPTZ,
  ticket_number TEXT,
  estimated_cost NUMERIC DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','booked','departed','arrived','cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### asuransi
```sql
CREATE TABLE asuransi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  package_name TEXT NOT NULL,
  provider TEXT,
  coverage JSONB DEFAULT '[]',
  premium_monthly NUMERIC DEFAULT 0,
  valid_until TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','expired','cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### payment_history
```sql
CREATE TABLE payment_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paket_id UUID REFERENCES paket(id),
  amount NUMERIC NOT NULL,
  payment_method TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','failed','refunded')),
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### repatriasi
```sql
CREATE TABLE repatriasi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  country TEXT NOT NULL,
  company TEXT,
  contract_end_date DATE,
  flight_date DATE,
  status TEXT NOT NULL DEFAULT 'preparing' CHECK (status IN ('preparing','ready','departed','arrived','completed')),
  checklist JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### exit_interview
```sql
CREATE TABLE exit_interview (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  repatriasi_id UUID REFERENCES repatriasi(id),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  pengalaman TEXT,
  saran TEXT,
  answers JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Phase 3: Support Tables

### notifikasi
```sql
CREATE TABLE notifikasi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('info','warning','success','error','system')),
  title TEXT NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT false,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### tiket_support
```sql
CREATE TABLE tiket_support (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  category TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','resolved','closed')),
  assigned_to TEXT,
  rating INTEGER,
  catatan TEXT,
  needs_follow_up BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### komunitas_post
```sql
CREATE TABLE komunitas_post (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  komunitas_id UUID NOT NULL REFERENCES komunitas(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### komunitas_member
```sql
CREATE TABLE komunitas_member (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  komunitas_id UUID NOT NULL REFERENCES komunitas(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(komunitas_id, user_id)
);
```

### audit_log
```sql
CREATE TABLE audit_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id UUID REFERENCES users(id),
  admin_name TEXT,
  action TEXT NOT NULL,
  target TEXT,
  detail TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### sertifikat
```sql
CREATE TABLE sertifikat (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nama TEXT NOT NULL,
  tipe TEXT NOT NULL,
  issuer TEXT,
  tanggal DATE,
  download_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Phase 4: API Route Wiring

Pattern untuk setiap API route:

```typescript
// Before (stub)
export async function GET() {
  return NextResponse.json({ code: 200, status: 'success', data: [], meta: { total: 0 } });
}

// After (real)
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const search = searchParams.get('search') ?? '';
  const status = searchParams.get('status') ?? '';
  const page = parseInt(searchParams.get('page') ?? '1');
  const limit = parseInt(searchParams.get('limit') ?? '20');
  const offset = (page - 1) * limit;

  let query = supabase.from('lowongan').select('*', { count: 'exact' });
  if (search) query = query.or(`title.ilike.%${search}%,company.ilike.%${search}%`);
  if (status) query = query.eq('status', status);
  query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

  const { data, count, error } = await query;
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
  return NextResponse.json({ code: 200, status: 'success', data, meta: { total: count, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
}
```

### Hooks update pattern:

```typescript
// Before (mock)
import { MOCK_LOWONGAN } from './constant';
export async function getLowongan() {
  await new Promise(r => setTimeout(r, 500));
  return MOCK_LOWONGAN;
}

// After (real)
import { api } from '@/config/api/apiConfig';
export async function getLowongan(filters?: TLowonganFilters) {
  const res = await api.get('/lowongan', { params: filters });
  return res.data.data;
}
```

---

## Phase 5: Seed Data

Satu file `supabase/seed.sql` yang INSERT semua mock data ke tabel. Data diambil dari existing MOCK_* constants, di-convert ke SQL INSERT statements.

Urutan seed:
1. Reference tables (lowongan, pelatihan, paket, dll)
2. Test users (3 dummy users dengan pipeline progress berbeda)
3. Transactional data (lamaran, matching, interview, dll) linked ke test users
4. Support data (notifikasi, tiket, komunitas posts)

---

## Phase 6: Admin Dashboard

Wire `MOCK_DASHBOARD_DATA` ke real aggregation queries:
- Total peserta: `SELECT COUNT(*) FROM users WHERE role = 'user'`
- Per pipeline step: `SELECT step, COUNT(*) FROM pipeline_history GROUP BY step`
- Recent participants: `SELECT * FROM users ORDER BY created_at DESC LIMIT 5`

---

## Implementation Order

1. Schema SQL (semua tabel sekaligus)
2. Seed SQL
3. API routes Phase 1: reference tables (lowongan, pelatihan, paket, program-persiapan, tes-sertifikasi)
4. API routes Phase 2: user transactional (lamaran, matching, interview, kontrak, cv)
5. API routes Phase 3: pembekalan, wawancara, visa, perjalanan, akomodasi
6. API routes Phase 4: support (notifikasi, tiket, komunitas, pembiayaan)
7. API routes Phase 5: admin (dashboard, laporan, audit-log, repatriasi)
8. Hooks update: ganti semua mock imports dengan real API calls
9. Build verification + test

---

## Out of Scope

- UI changes (semua pages sudah ada)
- Auth changes (sudah real)
- Supabase Storage (file upload — pakai URL placeholder)
- Real-time/WebSocket (server.ts socket sudah ada, tidak diubah)
- Payment gateway integration (pakai mock payment flow)
