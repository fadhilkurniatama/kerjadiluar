# Intern 01 — VISA Management

## Scope
Kelola seluruh siklus pengajuan visa peserta. End-to-end di admin panel.

## Deliverables
- [ ] Tabel `visa_application` di Supabase
- [ ] API CRUD lengkap untuk visa application
- [ ] Upload dokumen visa ke Supabase Storage
- [ ] UI admin: list, filter, detail, form create/edit, approval
- [ ] Dashboard stats visa per negara dan status
- [ ] Testing manual semua endpoint

## Database
Buat migration di `supabase/migrations/`:

```sql
CREATE TABLE IF NOT EXISTS visa_application (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  visa_type_id TEXT REFERENCES visa_type(id),
  nomor_visa TEXT,
  tanggal_pengajuan TIMESTAMPTZ DEFAULT now(),
  tanggal_terbit TIMESTAMPTZ,
  tanggal_expired TIMESTAMPTZ,
  negara TEXT NOT NULL DEFAULT 'Jepang',
  status TEXT NOT NULL DEFAULT 'pending',
  catatan TEXT,
  dokumen_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

Seed minimal 10 data dummy dengan status bervariasi (`pending`, `in_review`, `approved`, `rejected`, `expired`).

## API Endpoints
Semua di `app/api/admin/visa/`:
- `GET /api/admin/visa` — list + filter (search, status, negara, page, limit)
- `GET /api/admin/visa/[id]` — detail
- `POST /api/admin/visa` — create
- `PUT /api/admin/visa/[id]` — update (termasuk ubah status)
- `DELETE /api/admin/visa/[id]` — delete
- `GET /api/admin/visa/stats` — total per status + per negara
- `GET /api/admin/visa/types` — list visa_type (sudah ada)

## File yang Dibuat/Diubah
```
app/api/admin/visa/route.ts
app/api/admin/visa/[id]/route.ts
app/api/admin/visa/stats/route.ts
app/api/admin/visa/types/route.ts
hooks/admin/visa/request.ts
hooks/admin/visa/hook.ts
hooks/admin/visa/type.d.ts
modules/admin/visa/module.tsx
modules/admin/visa/components/visa-table.tsx
modules/admin/visa/components/visa-form.tsx
modules/admin/visa/detail/module.tsx
supabase/migrations/visa_application.sql
```

## UI Requirements
- Tabel dengan kolom: nama peserta, tipe visa, negara, nomor visa, status badge, tanggal expired
- Filter: status, negara, tipe visa, search nama
- Form: upload dokumen (paspor, foto, dll)
- Detail: timeline status + history
- Status badge color: pending (yellow), approved (green), rejected (red), expired (gray)

## Supabase Storage
Bucket: `visa-documents`
Path pattern: `visa-documents/{user_id}/{timestamp}-{filename}`

## Acceptance Criteria
1. Admin bisa lihat semua pengajuan visa dengan filter
2. Admin bisa upload dokumen visa (paspor, formulir) dan muncul di detail
3. Admin bisa approve/reject visa dan status update di DB
4. Export list visa ke CSV
5. Build `npx next build` lulus tanpa error
6. Tidak ada `console.log` di production code

## Resources
- Pattern referensi: `modules/admin/pelatihan/` (sudah lengkap)
- Supabase client: `lib/supabase.ts`
- Tipe response API: `{ code, status, data, meta }`
