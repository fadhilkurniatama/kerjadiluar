# Assignment: Intern 6 — Kontrak + Pembiayaan + Paket & Pembayaran

## Overview
Kamu bertanggung jawab membangun 3 modul admin di `apps/kd-admin`:
1. **Kelola Kontrak** — Kontrak program + kontrak kerja LN, upload PDF, timeline status
2. **Kelola Pembiayaan** — CRUD skema + review pengajuan
3. **Kelola Paket & Pembayaran** — CRUD paket harga + riwayat pembayaran

Semua modul ini berhubungan dengan **keuangan & kontrak**.

## Referensi (Golden Example)
Pelajari modul **Peserta**:
- Data layer: `apps/kd-admin/hooks/peserta/`
- UI layer: `apps/kd-admin/modules/peserta/`
- Page layer: `apps/kd-admin/app/peserta/`

## Cara Kerja & Rules
- `yarn kd-admin:serve` → dev, `yarn kd-admin:build` → verify
- **JANGAN ubah file di luar folder yang di-assign**
- Mock data + `setTimeout(resolve, 500)`, loading skeleton, error state
- `lucide-react` icons, Tailwind CSS, responsive mobile-first
- Commit: `feat(kontrak): deskripsi`
- Push: `git push origin intern/6-kontrak-pembiayaan-paket`

---

## Modul 1: Kelola Kontrak

### Spec (design doc section 6.11)
- **Kontrak Program:** CRUD kontrak peserta dengan platform
- **Kontrak Kerja LN:** CRUD kontrak peserta dengan perusahaan LN
- **List:** Filter status (draft/in-review/pending-signature/active/completed/terminated) + pagination
- **Upload Dokumen:** Upload PDF kontrak
- **Timeline Status:** Visual track draft → review → signature → active → completed
- **Form:** Peserta, Perusahaan, Posisi, Durasi, Tanggal Mulai/Selesai, Gaji, Benefits (dynamic), Dokumen PDF, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/kontrak/`

**1. `type.d.ts`**
```typescript
export type TKontrakType = 'program' | 'kerja-ln';
export type TKontrakStatus = 'draft' | 'in-review' | 'pending-signature' | 'active' | 'completed' | 'terminated';

export type TKontrak = {
  id: string;
  type: TKontrakType;
  typeLabel: string;
  participantId: string;
  participantName: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  salary: string;
  benefits: string[];
  documentUrl?: string;
  status: TKontrakStatus;
  reviewedBy?: string;
  createdAt: string;
};

export type TKontrakFilters = {
  search?: string;
  type?: TKontrakType;
  status?: TKontrakStatus;
  page?: number;
  limit?: number;
};

export type TKontrakForm = {
  type: TKontrakType;
  participantId: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  salary: string;
  benefits: string[];
  documentUrl?: string;
  status: TKontrakStatus;
};
```

**2. `constant.ts`** — 10 kontrak (mix program/kerja-ln, berbagai status)
**3. `request.ts`** — CRUD + uploadDocument
```typescript
export async function getKontrak(filters?: TKontrakFilters): Promise<PaginatedResponse<TKontrak>>
export async function getKontrakById(id: string): Promise<TKontrak>
export async function createKontrak(data: TKontrakForm): Promise<TKontrak>
export async function updateKontrak(id: string, data: TKontrakForm): Promise<TKontrak>
export async function deleteKontrak(id: string): Promise<void>
export async function updateKontrakStatus(id: string, status: TKontrakStatus): Promise<void>
```
**4. `hook.ts`** — useKontrak, useKontrakDetail, useCreateKontrak, useUpdateKontrak, useDeleteKontrak, useUpdateKontrakStatus
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/kontrak/`

**6. `components/kontrak-filters.tsx`** — Search, Tipe (Program/Kerja LN), Status (6 pilihan)
**7. `components/kontrak-table.tsx`** — Peserta, Tipe (badge), Perusahaan, Posisi, Durasi, Status (badge berwarna per status), Aksi
**8. `components/kontrak-form.tsx`** — Form create/edit + dynamic benefits list + file upload (mock)
**9. `module.tsx`** — List page

#### Detail: `apps/kd-admin/modules/kontrak/detail/`
**10. `components/kontrak-info.tsx`** — Info lengkap + link download PDF
**11. `components/kontrak-timeline.tsx`** — Timeline visual: draft → in-review → pending-signature → active → completed. Step yang sudah dilalui: hijau. Aktif: biru pulse. Belum: gray dashed
**12. `module.tsx`** — Detail assembly + tombol update status

#### Pages: `apps/kd-admin/app/kontrak/`
**13. `page.tsx`** + **14. `[id]/page.tsx`**

### Commit Sequence
```
feat(kontrak): add type definitions and mock data
feat(kontrak): add hooks and request layer
feat(kontrak): add list page with filters
feat(kontrak): add detail page with status timeline
feat(kontrak): add create/edit form
```

---

## Modul 2: Kelola Pembiayaan

### Spec (design doc section 6.16)
- **Tab Skema:** Card grid skema (Cicilan/Beasiswa/Sponsor) + CRUD
- **Tab Pengajuan:** Tabel pengajuan peserta + filter status (pending/approved/rejected/disbursed) + pagination
- **Review Pengajuan:** Detail + approve/reject + catatan
- **Form Skema:** Nama, Tipe, Deskripsi, Syarat (dynamic), Min/Max Amount, Bunga, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/pembiayaan/`

**1. `type.d.ts`**
```typescript
export type TPembiayaanType = 'cicilan' | 'beasiswa' | 'sponsor';

export type TPembiayaanSkema = {
  id: string;
  name: string;
  type: TPembiayaanType;
  typeLabel: string;
  description: string;
  terms: string[];
  minAmount: number;
  maxAmount: number;
  interestRate: number; // percentage, 0 for beasiswa
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TPembiayaanPengajuan = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  skemaId: string;
  skemaName: string;
  skemaType: TPembiayaanType;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'disbursed';
  reviewedBy?: string;
  notes?: string;
  createdAt: string;
};

export type TPembiayaanSkemaForm = {
  name: string;
  type: TPembiayaanType;
  description: string;
  terms: string[];
  minAmount: number;
  maxAmount: number;
  interestRate: number;
  status: 'active' | 'inactive';
};
```

**2. `constant.ts`** — 5 skema (mix cicilan/beasiswa/sponsor) + 12 pengajuan
**3. `request.ts`** — CRUD skema + list pengajuan + approvePengajuan + rejectPengajuan
**4. `hook.ts`** — usePembiayaanSkema, usePembiayaanPengajuan, useCreateSkema, useUpdateSkema, useDeleteSkema, useApprovePengajuan, useRejectPengajuan
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/pembiayaan/`

**6. `components/skema-cards.tsx`** — Card grid skema: nama, tipe (badge), range amount, bunga, status. Tombol Edit/Hapus per card
**7. `components/skema-form.tsx`** — Form create/edit skema + dynamic terms list
**8. `components/pengajuan-table.tsx`** — Peserta, Skema, Tipe, Jumlah (format Rp), Status (badge), Tanggal, Aksi (Review)
**9. `components/pengajuan-review-modal.tsx`** — Modal: info pengajuan + tombol Approve/Reject + textarea catatan
**10. `module.tsx`** — 2 tab: "Skema Pembiayaan" + "Pengajuan"

#### Pages: `apps/kd-admin/app/pembiayaan/`
**11. `page.tsx`**

### Commit Sequence
```
feat(pembiayaan): add type definitions and mock data
feat(pembiayaan): add hooks and request layer
feat(pembiayaan): add skema cards and form
feat(pembiayaan): add pengajuan table with review modal
```

---

## Modul 3: Kelola Paket & Pembayaran

### Spec (design doc section 6.17)
- **CRUD Paket:** Create/edit/delete paket harga (Starter/Basic/Premium/Enterprise)
- **Card Grid:** Highlight paket popular
- **Riwayat Pembayaran:** Tabel transaksi peserta + filter + export
- **Form:** Nama, Harga, Durasi, Deskripsi, Features (dynamic, reorder), Popular toggle, Enterprise toggle, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/paket/`

**1. `type.d.ts`**
```typescript
export type TPaket = {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  isPopular: boolean;
  isEnterprise: boolean;
  status: 'active' | 'inactive';
  subscriberCount: number;
  createdAt: string;
};

export type TPaymentHistory = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  paketName: string;
  amount: number;
  paymentMethod: string;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  paidAt: string;
};

export type TPaketForm = {
  name: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  isPopular: boolean;
  isEnterprise: boolean;
  status: 'active' | 'inactive';
};

export type TPaymentFilters = {
  search?: string;
  status?: 'paid' | 'pending' | 'failed' | 'refunded';
  page?: number;
  limit?: number;
};
```

**2. `constant.ts`** — 4 paket (Starter Rp0, Basic Rp299k, Premium Rp599k, Enterprise custom) + 15 payment history
**3. `request.ts`** — CRUD paket + getPaymentHistory + exportPayments
**4. `hook.ts`** — usePaket, usePaymentHistory, useCreatePaket, useUpdatePaket, useDeletePaket, useExportPayments
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/paket/`

**6. `components/paket-cards.tsx`** — Card grid paket: nama, harga (format Rp), durasi, features list, popular ribbon, enterprise badge, subscriber count, tombol Edit/Hapus
**7. `components/paket-form.tsx`** — Form + dynamic features list (tambah/hapus/reorder) + Popular toggle + Enterprise toggle
**8. `components/payment-table.tsx`** — Peserta, Paket, Jumlah (Rp), Metode, Status (badge), Tanggal, Aksi. Tombol Export di atas tabel
**9. `module.tsx`** — 2 tab: "Kelola Paket" + "Riwayat Pembayaran"

#### Pages: `apps/kd-admin/app/paket/`
**10. `page.tsx`**

### Commit Sequence
```
feat(paket): add type definitions and mock data
feat(paket): add hooks and request layer
feat(paket): add paket cards with form
feat(paket): add payment history table with export
```

---

## Checklist Progress

### Kontrak
- [ ] hooks/kontrak/ (type, constant, request, hook, index)
- [ ] modules/kontrak/ (filters, table, form, module)
- [ ] modules/kontrak/detail/ (info, timeline, module)
- [ ] app/kontrak/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Pembiayaan
- [ ] hooks/pembiayaan/ (type, constant, request, hook, index)
- [ ] modules/pembiayaan/ (skema-cards, skema-form, pengajuan-table, review-modal, module)
- [ ] app/pembiayaan/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Paket & Pembayaran
- [ ] hooks/paket/ (type, constant, request, hook, index)
- [ ] modules/paket/ (paket-cards, paket-form, payment-table, module)
- [ ] app/paket/page.tsx
- [ ] `yarn kd-admin:build` PASS
