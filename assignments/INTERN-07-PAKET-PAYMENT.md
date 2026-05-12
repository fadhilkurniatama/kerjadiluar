# Intern 07 — PAKET & PAYMENT HISTORY

## Scope
Billing, subscription paket, dan riwayat pembayaran.

## Deliverables
- [ ] Tabel `payment_history`
- [ ] API payment CRUD + manual mark paid
- [ ] Invoice generator (PDF)
- [ ] Export payment ke Excel
- [ ] UI: tabel payment, detail invoice, filter periode
- [ ] Stats: revenue per bulan, top paket

## Database
Tabel `paket` sudah ada (6 rows). Buat:

```sql
CREATE TABLE IF NOT EXISTS payment_history (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  paket_id TEXT REFERENCES paket(id),
  amount BIGINT NOT NULL DEFAULT 0,
  currency TEXT DEFAULT 'IDR',
  method TEXT DEFAULT 'transfer',  -- transfer_bank, virtual_account, kartu_kredit, e_wallet, free
  reference_number TEXT,
  status TEXT NOT NULL DEFAULT 'pending',  -- pending, success, failed, refunded
  paid_at TIMESTAMPTZ,
  invoice_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

Seed 20 payment records mix status.

## API Endpoints
```
app/api/admin/paket/route.ts                       (sudah ada)
app/api/admin/paket/[id]/route.ts                  (sudah ada)
app/api/admin/paket/payments/route.ts              (sudah ada — enhance)
app/api/admin/paket/payments/[id]/route.ts         (GET, PUT)
app/api/admin/paket/payments/[id]/mark-paid/route.ts (POST)
app/api/admin/paket/payments/[id]/refund/route.ts  (POST)
app/api/admin/paket/payments/[id]/invoice/route.ts (GET → stream PDF)
app/api/admin/paket/payments/export/route.ts       (sudah ada — enhance)
app/api/admin/paket/stats/route.ts                 (GET revenue stats)
```

## Invoice PDF
Library: `@react-pdf/renderer` atau `pdfkit`
Include: logo, nomor invoice, peserta, paket, amount, tanggal bayar, tanda tangan

## UI Requirements
- Tab: Paket, Payment History, Stats
- Payment table: peserta, paket, amount, method, status, tanggal bayar
- Filter: status, periode (date range), method
- Detail payment: info lengkap + link invoice
- Action: mark as paid (manual), refund, download invoice
- Stats chart: revenue bulanan (line chart), top paket (bar chart)

## Acceptance Criteria
1. CRUD payment
2. Manual mark paid berfungsi + update `paid_at`
3. Generate invoice PDF bisa di-download
4. Export payment ke Excel (filter sesuai UI)
5. Revenue stats akurat
6. Build passes

## Resources
- Referensi pattern: `modules/admin/lamaran/`
- PDF library: cek `package.json`, install kalau belum ada
- Chart library: sudah ada `recharts`
