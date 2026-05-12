# Assignment Anak Magang — Admin Panel (E2E per Fitur)

Setiap anak magang pegang 1 paket fitur end-to-end: **DB schema → API → Hooks → UI Admin → Testing**.

## Ruang Lingkup
**Hanya halaman admin.** Halaman user (beranda, auth, komunitas user, pelatihan user, dll) akan di-assign terpisah di batch selanjutnya.

## Branch & Assignment (6 Intern)

| Intern | Branch | Paket | File Tugas |
|--------|--------|-------|------------|
| 1 | `intern/1-visa-perjalanan` | Paket 01 + 02 (Visa + Perjalanan/Asuransi) | [INTERN-01](./INTERN-01-VISA.md) + [INTERN-02](./INTERN-02-PERJALANAN-ASURANSI.md) |
| 2 | `intern/2-pembiayaan` | Paket 03 (Pembiayaan cicilan) | [INTERN-03](./INTERN-03-PEMBIAYAAN.md) |
| 3 | `intern/3-customer-care-repatriasi` | Paket 04 + 05 (Customer Care + Repatriasi) | [INTERN-04](./INTERN-04-BANTUAN-CUSTOMER-CARE.md) + [INTERN-05](./INTERN-05-REPATRIASI.md) |
| 4 | `intern/4-komunitas-konten` | Paket 06 + 09 (Komunitas + Konten/Notifikasi) | [INTERN-06](./INTERN-06-KOMUNITAS.md) + [INTERN-09](./INTERN-09-KONTEN-NOTIFIKASI.md) |
| 5 | `intern/5-paket-admin` | Paket 07 + 08 (Paket Payment + Kelola Admin) | [INTERN-07](./INTERN-07-PAKET-PAYMENT.md) + [INTERN-08](./INTERN-08-KELOLA-ADMIN-PENGATURAN.md) |
| 6 | `intern/6-laporan-audit` | Paket 10 (Laporan + Audit Log) | [INTERN-10](./INTERN-10-LAPORAN-AUDIT.md) |

## Daftar Lengkap 10 Paket Fitur

| No | Fitur | Scope Ringkas | File |
|----|-------|---------------|------|
| 01 | VISA Management | CRUD visa + upload dokumen + stats | [INTERN-01](./INTERN-01-VISA.md) |
| 02 | Perjalanan & Asuransi | Tiket + polis asuransi | [INTERN-02](./INTERN-02-PERJALANAN-ASURANSI.md) |
| 03 | Pembiayaan | Cicilan + approval + export | [INTERN-03](./INTERN-03-PEMBIAYAAN.md) |
| 04 | Bantuan Darurat + Customer Care | Helpdesk + emergency | [INTERN-04](./INTERN-04-BANTUAN-CUSTOMER-CARE.md) |
| 05 | Repatriasi | Pemulangan workflow | [INTERN-05](./INTERN-05-REPATRIASI.md) |
| 06 | Komunitas | Post + anggota + moderasi | [INTERN-06](./INTERN-06-KOMUNITAS.md) |
| 07 | Paket & Payment | Billing + invoice PDF | [INTERN-07](./INTERN-07-PAKET-PAYMENT.md) |
| 08 | Kelola Admin & Pengaturan | System management | [INTERN-08](./INTERN-08-KELOLA-ADMIN-PENGATURAN.md) |
| 09 | Konten & Notifikasi | CMS + broadcast | [INTERN-09](./INTERN-09-KONTEN-NOTIFIKASI.md) |
| 10 | Laporan & Audit Log | Reporting + tracking | [INTERN-10](./INTERN-10-LAPORAN-AUDIT.md) |

## Pattern yang Wajib Diikuti

Setiap modul admin pakai struktur sama:

```
hooks/admin/<nama>/
├── type.d.ts      → TypeScript interfaces
├── request.ts     → axios calls ke /api/admin/*
├── hook.ts        → TanStack Query wrapper
└── index.ts       → re-export

app/api/admin/<nama>/
├── route.ts           → GET list + POST create
└── [id]/route.ts      → GET detail + PUT update + DELETE

modules/admin/<nama>/
├── module.tsx         → main page
├── components/
│   ├── <nama>-table.tsx
│   └── <nama>-form.tsx
└── detail/
    └── module.tsx     → detail page

app/admin/<nama>/
├── page.tsx
└── [id]/page.tsx
```

## Golden Example
Pelajari `modules/admin/peserta/` sebagai referensi lengkap. Copy pattern-nya.

## Response Format API
Semua endpoint harus return format konsisten:
```json
{
  "code": 200,
  "status": "success",
  "data": { ... },
  "meta": { "total": 100, "page": 1, "limit": 20, "totalPages": 5 }
}
```

## Git Workflow
```bash
# Branch baru dari development
git checkout development
git pull
git checkout -b intern/NN-fitur-nama

# Commit berkala
git add .
git commit -m "feat(fitur): deskripsi"

# Push dan PR ke development
git push -u origin intern/NN-fitur-nama
```

## Checklist Selesai
Sebelum PR, pastikan:
- [ ] Migration SQL sudah dijalankan di Supabase Dashboard
- [ ] Seed data minimal 5-10 rows
- [ ] API bisa di-hit dari Postman/curl
- [ ] UI admin menampilkan data dari API (bukan hardcoded)
- [ ] Form create + edit berfungsi
- [ ] Build lulus: `npx next build`
- [ ] Tidak ada `console.log` di production code
- [ ] Screenshot UI di PR description

## Support
- Tanya di group chat dulu sebelum buka issue
- Baca pattern existing sebelum bikin dari scratch
- Gunakan Kiro/Claude untuk generate boilerplate, tapi **review dan pahami** sebelum commit
