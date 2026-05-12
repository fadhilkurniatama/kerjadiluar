# Intern 05 — REPATRIASI

## Scope
Proses pemulangan peserta dari luar negeri ke Indonesia.

## Deliverables
- [ ] Tabel `repatriasi`
- [ ] API CRUD + workflow approval
- [ ] Koordinasi dengan modul `perjalanan` (tiket pulang)
- [ ] Tracking biaya pemulangan
- [ ] UI multi-step approval
- [ ] Dashboard stats repatriasi per alasan

## Database
```sql
CREATE TABLE IF NOT EXISTS repatriasi (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  alasan TEXT NOT NULL,  -- kontrak_selesai, sakit, darurat_keluarga, pemutusan_kontrak, dll
  negara_asal TEXT DEFAULT 'Indonesia',
  negara_tujuan TEXT,
  tanggal_rencana TIMESTAMPTZ,
  tanggal_aktual TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'pending',
  bantuan TEXT[],  -- ['Tiket Pesawat', 'Biaya Transport', 'Bantuan Hukum', 'Shipping Barang']
  biaya BIGINT DEFAULT 0,
  catatan_admin TEXT,
  perjalanan_id TEXT REFERENCES perjalanan(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

Seed 10 repatriasi dengan alasan & status bervariasi.

## Workflow Status
```
pending → reviewing → approved → scheduled → completed
                   ↓
                 rejected / cancelled
```

## API Endpoints
```
app/api/admin/repatriasi/route.ts           (GET list, POST create)
app/api/admin/repatriasi/[id]/route.ts      (GET, PUT, DELETE)
app/api/admin/repatriasi/[id]/approve/route.ts (POST)
app/api/admin/repatriasi/[id]/reject/route.ts  (POST dengan alasan)
app/api/admin/repatriasi/stats/route.ts     (GET summary)
```

## UI Requirements
- Table: peserta, alasan, negara asal, tanggal rencana, biaya, status
- Badge alasan dengan icon
- Multi-select bantuan (checkbox array)
- Detail dengan timeline (pending → approved → completed)
- Approve/reject button dengan dialog konfirmasi
- Koneksi ke tiket pesawat: pilih dari list perjalanan tipe "kepulangan"

## Acceptance Criteria
1. CRUD lengkap
2. Approval workflow 5 status
3. Stats per alasan di dashboard
4. Koneksi ke perjalanan tiket pulang
5. Build passes

## Resources
- Referensi pattern: `modules/admin/kontrak/` (punya workflow approval)
