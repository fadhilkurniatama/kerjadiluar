# Intern 08 — KELOLA ADMIN & PENGATURAN

## Scope
System management: kelola akun admin + konfigurasi aplikasi.

## Deliverables
- [ ] Tabel `admin_users` + `pengaturan`
- [ ] API CRUD admin (termasuk reset password)
- [ ] API pengaturan (key-value store)
- [ ] Role management (super_admin, admin, operator)
- [ ] UI: list admin, form, settings tab
- [ ] Audit: log setiap perubahan config

## Database
```sql
CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  nama TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',  -- super_admin, admin, operator
  permissions JSONB DEFAULT '[]',
  status TEXT DEFAULT 'active',  -- active, suspended
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pengaturan (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  kunci TEXT UNIQUE NOT NULL,
  nilai JSONB,
  kategori TEXT DEFAULT 'umum',
  deskripsi TEXT,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

Seed pengaturan default:
- `site_name` = 'Kerjadiluar'
- `maintenance_mode` = false
- `email_smtp_config` = {...}
- `notif_channels` = ['email', 'sms']
- `allowed_countries` = ['Jepang', 'Korea', 'Taiwan']
- `default_currency` = 'IDR'
- `contact_email` = 'info@kerjadiluar.com'
- `max_upload_size_mb` = 10

## API Endpoints
```
app/api/admin/kelola-admin/route.ts              (GET, POST)
app/api/admin/kelola-admin/[id]/route.ts         (GET, PUT, DELETE)
app/api/admin/kelola-admin/[id]/reset-password/route.ts (POST)
app/api/admin/kelola-admin/[id]/suspend/route.ts (POST)
app/api/admin/pengaturan/route.ts                (GET all by category, POST)
app/api/admin/pengaturan/[key]/route.ts          (GET, PUT)
```

## UI Requirements

**Kelola Admin:**
- Table: nama, email, role badge, last login, status
- Form create: pilih user existing atau buat user baru sekaligus
- Role dropdown: super_admin (full access), admin (no delete config), operator (read-only)
- Action: edit, suspend, reset password (send email), delete

**Pengaturan:**
- Tabs: Umum, Email, Notifikasi, Keamanan, Integrasi
- Form dinamis based on `kategori`
- Toggle switch untuk boolean
- JSON editor untuk nilai kompleks
- Save button per tab

## Acceptance Criteria
1. Super admin bisa CRUD admin lain
2. Admin lain tidak bisa delete super_admin
3. Reset password trigger email (stub dulu, log ke console)
4. Pengaturan bisa di-update dan perubahan tersimpan
5. Maintenance mode bisa di-toggle
6. Build passes

## Resources
- Password hashing: `bcrypt` (cek `package.json`)
- Role check pattern: cek `lib/rbac` atau middleware existing
- Referensi pattern: `modules/admin/peserta/`
