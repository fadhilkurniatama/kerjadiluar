# Intern 03 — PEMBIAYAAN

## Scope
Sistem cicilan & pembiayaan keberangkatan peserta.

## Deliverables
- [ ] Tabel `pembiayaan_pengajuan`
- [ ] API CRUD + approval workflow
- [ ] Kalkulator cicilan (bunga, tenor, cicilan/bulan)
- [ ] Tracking sisa tagihan
- [ ] UI: table, form pengajuan, detail approval
- [ ] Export laporan pembiayaan ke Excel

## Database
```sql
CREATE TABLE IF NOT EXISTS pembiayaan_pengajuan (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  skema_id TEXT REFERENCES pembiayaan_skema(id),
  jumlah BIGINT NOT NULL DEFAULT 0,
  mata_uang TEXT DEFAULT 'IDR',
  tenor INTEGER DEFAULT 12,
  tujuan_penggunaan TEXT,
  cicilan_per_bulan BIGINT DEFAULT 0,
  sisa_tagihan BIGINT DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  catatan_admin TEXT,
  disetujui_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

Tabel `pembiayaan_skema` sudah ada (5 rows). Seed 10 pengajuan dengan status bervariasi.

## API Endpoints
```
app/api/admin/pembiayaan/route.ts         (GET list pengajuan, POST create)
app/api/admin/pembiayaan/[id]/route.ts    (GET, PUT, DELETE)
app/api/admin/pembiayaan/ajukan/route.ts  (POST pengajuan dari user)
app/api/admin/pembiayaan/skema/route.ts   (GET skema)
app/api/admin/pembiayaan/export/route.ts  (GET → stream Excel)
```

## Kalkulator Cicilan
Formula:
```
cicilan_per_bulan = (jumlah × (1 + bunga_persen/100)) / tenor
```

Input: jumlah, tenor (bulan), skema_id (ambil bunga dari `pembiayaan_skema.interest_rate`)
Output: cicilan/bulan, total bayar, total bunga

## UI Requirements
- Table pengajuan: peserta, skema, jumlah, tenor, cicilan/bulan, sisa, status
- Filter: status (pending/approved/active/completed/rejected)
- Form pengajuan: dropdown skema, input jumlah, slider tenor, kalkulator live
- Detail: timeline approval, history pembayaran cicilan
- Approval button: approve/reject dengan catatan

## Acceptance Criteria
1. Admin bisa approve/reject pengajuan
2. Kalkulator cicilan update real-time di form
3. Export ke Excel semua pengajuan
4. Filter by status berfungsi
5. Build passes

## Resources
- Referensi pattern: `modules/admin/paket/`
- Library export Excel: `xlsx` (sudah di package.json cek dulu)
