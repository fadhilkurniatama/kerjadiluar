# Intern 02 — PERJALANAN & ASURANSI

## Scope
Manajemen tiket perjalanan (keberangkatan, kepulangan) + asuransi perjalanan.

## Deliverables
- [ ] Tabel `perjalanan` + `asuransi` di Supabase
- [ ] API CRUD untuk keduanya
- [ ] Relasi asuransi → perjalanan
- [ ] Upload dokumen polis asuransi ke Storage
- [ ] UI admin: tabel + detail + form
- [ ] Filter perjalanan by tipe, negara, status

## Database
```sql
CREATE TABLE IF NOT EXISTS perjalanan (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  tipe TEXT NOT NULL DEFAULT 'keberangkatan',  -- keberangkatan | kepulangan
  asal TEXT,
  tujuan TEXT,
  tanggal_berangkat TIMESTAMPTZ,
  tanggal_tiba TIMESTAMPTZ,
  maskapai TEXT,
  nomor_penerbangan TEXT,
  nomor_tiket TEXT,
  kelas TEXT DEFAULT 'economy',
  harga BIGINT DEFAULT 0,
  mata_uang TEXT DEFAULT 'IDR',
  status TEXT NOT NULL DEFAULT 'scheduled',
  catatan TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS asuransi (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  perjalanan_id TEXT REFERENCES perjalanan(id),
  provider TEXT NOT NULL,
  nomor_polis TEXT,
  tipe TEXT DEFAULT 'travel',
  cakupan TEXT[],
  nilai_pertanggungan BIGINT DEFAULT 0,
  mata_uang TEXT DEFAULT 'IDR',
  tanggal_mulai TIMESTAMPTZ,
  tanggal_selesai TIMESTAMPTZ,
  premi BIGINT DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  dokumen_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

Seed 8 perjalanan + 6 asuransi yang saling berelasi.

## API Endpoints
```
app/api/admin/perjalanan/route.ts              (GET list, POST create)
app/api/admin/perjalanan/[id]/route.ts         (GET, PUT, DELETE)
app/api/admin/perjalanan/asuransi/route.ts     (GET list, POST create — sudah ada)
app/api/admin/perjalanan/asuransi/[id]/route.ts  (GET, PUT, DELETE)
```

## UI Requirements
- Dua sub-modul: Perjalanan dan Asuransi (tab atau halaman terpisah)
- Perjalanan table: tipe, asal → tujuan, maskapai, tgl berangkat, status
- Asuransi table: provider, polis, peserta, cakupan, status
- Form perjalanan: dropdown peserta, input flight info, calendar picker
- Form asuransi: dropdown perjalanan, multi-select cakupan

## Acceptance Criteria
1. CRUD lengkap perjalanan + asuransi
2. Asuransi bisa dihubungkan ke perjalanan tertentu
3. Upload polis PDF
4. Filter by negara tujuan, status
5. Build passes

## Resources
- Referensi pattern: `modules/admin/akomodasi/`
- Migration sudah ada contoh di `supabase/migrations/create_missing_tables.sql`
