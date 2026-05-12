# Intern 10 — LAPORAN & AUDIT LOG

## Scope
Reporting system + activity tracking seluruh tindakan admin.

## Deliverables
- [ ] Tabel `audit_log` (kalau belum ada) + tabel `laporan`
- [ ] Middleware auto-log admin actions
- [ ] API generate laporan (monthly, quarterly, custom)
- [ ] Export laporan ke Excel + PDF
- [ ] UI: audit log timeline + laporan builder
- [ ] Scheduled report (cron, optional bonus)

## Database
```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT,
  user_name TEXT,
  aksi TEXT NOT NULL,  -- CREATE, UPDATE, DELETE, LOGIN, APPROVE, REJECT
  modul TEXT NOT NULL,  -- peserta, lamaran, kontrak, dll
  target_id TEXT,
  detail JSONB DEFAULT '{}',
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_log_modul ON audit_log(modul);
CREATE INDEX IF NOT EXISTS idx_audit_log_created_at ON audit_log(created_at DESC);

CREATE TABLE IF NOT EXISTS laporan (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  judul TEXT NOT NULL,
  tipe TEXT NOT NULL DEFAULT 'bulanan',  -- harian, mingguan, bulanan, kuartalan, tahunan, custom
  periode_mulai TIMESTAMPTZ,
  periode_selesai TIMESTAMPTZ,
  data JSONB DEFAULT '{}',
  file_url TEXT,
  status TEXT DEFAULT 'draft',  -- draft, generated, published
  dibuat_oleh TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

## API Endpoints
```
app/api/admin/audit-log/route.ts              (sudah ada, enhance)
app/api/admin/audit-log/[id]/route.ts         (GET detail)
app/api/admin/laporan/route.ts                (sudah ada, enhance)
app/api/admin/laporan/[id]/route.ts           (GET, PUT, DELETE)
app/api/admin/laporan/generate/route.ts       (POST generate from template)
app/api/admin/laporan/[id]/export/route.ts    (GET → stream Excel/PDF)
```

## Middleware Audit Log
Buat helper `lib/audit.ts`:
```ts
export async function logActivity(params: {
  userId: string,
  userName: string,
  aksi: string,
  modul: string,
  targetId?: string,
  detail?: any,
  req?: NextRequest
}) {
  // insert to audit_log
}
```

Panggil di setiap POST/PUT/DELETE route. Gunakan next middleware untuk otomatis.

## Report Templates
Jenis laporan yang wajib ada:
1. **Laporan Peserta Bulanan** — total registrasi, aktif, selesai
2. **Laporan Keuangan** — total revenue paket + pembiayaan
3. **Laporan Penempatan** — total peserta berangkat per negara
4. **Laporan Pelatihan** — enrollment + completion rate
5. **Laporan Customer Care** — jumlah tiket, resolve rate

## UI Requirements

**Audit Log:**
- Timeline view dengan filter: user, modul, aksi, tanggal
- Search by target_id / detail
- Detail modal: full JSON detail + IP + user agent
- Export audit log ke CSV

**Laporan:**
- Dashboard: daftar laporan tersimpan + tombol generate baru
- Form generate: pilih template, periode (date range), filter
- Preview data sebelum export
- Download Excel / PDF

## Acceptance Criteria
1. Setiap POST/PUT/DELETE admin tercatat di audit_log
2. Filter audit log berfungsi (user, modul, tanggal)
3. Generate 5 template laporan bisa export Excel + PDF
4. Laporan tersimpan di DB bisa di-download ulang
5. Build passes

## Resources
- Excel: library `xlsx` atau `exceljs`
- PDF: `@react-pdf/renderer` atau `pdfkit`
- Chart di laporan: `recharts` (sudah ada)
- Referensi pattern: `modules/admin/dashboard/`
