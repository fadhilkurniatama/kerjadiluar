# Assignment: Intern 5 — Visa & Perizinan + Akomodasi + Perjalanan & Asuransi

## Overview
Kamu bertanggung jawab membangun 3 modul admin di `apps/kd-admin`:
1. **Kelola Visa & Perizinan** — CRUD tipe visa + pengajuan peserta + statistik
2. **Kelola Akomodasi** — CRUD tempat tinggal + ketersediaan
3. **Kelola Perjalanan & Asuransi** — 2 tab (perjalanan + asuransi) + update status

Semua modul ini berhubungan dengan **logistik & keberangkatan**.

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
- Commit: `feat(visa): deskripsi`
- Push: `git push origin intern/5-visa-akomodasi-perjalanan`

---

## Modul 1: Kelola Visa & Perizinan

### Spec (design doc section 6.12)
- **CRUD Tipe Visa:** Kelola tipe visa Jepang/Korea + persyaratan dokumen (dynamic list)
- **Pengajuan Peserta:** List pengajuan + review dokumen + update status (pending → in-process → approved/rejected)
- **Statistik:** Cards total pending/in-process/approved/rejected
- **Detail:** Info peserta + info visa + dokumen review + timeline progress

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/visa/`

**1. `type.d.ts`**
```typescript
export type TVisaType = {
  id: string;
  name: string;
  country: 'jp' | 'kr';
  description: string;
  requirements: string[];
  processTime: string;
  cost: string;
  status: 'active' | 'inactive';
};

export type TVisaApplication = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  visaTypeId: string;
  visaTypeName: string;
  country: 'jp' | 'kr';
  status: 'pending' | 'in-process' | 'approved' | 'rejected';
  documents: TVisaDocument[];
  submittedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  notes?: string;
};

export type TVisaDocument = {
  id: string;
  name: string;
  fileUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
};

export type TVisaStats = {
  pending: number;
  inProcess: number;
  approved: number;
  rejected: number;
};

export type TVisaFilters = {
  search?: string;
  country?: 'jp' | 'kr';
  status?: 'pending' | 'in-process' | 'approved' | 'rejected';
  page?: number;
  limit?: number;
};

export type TVisaTypeForm = {
  name: string;
  country: 'jp' | 'kr';
  description: string;
  requirements: string[];
  processTime: string;
  cost: string;
  status: 'active' | 'inactive';
};
```

**2. `constant.ts`** — 5 tipe visa + 12 pengajuan (mix status) + stats

**3. `request.ts`** — CRUD tipe visa + list pengajuan + updateApplicationStatus + getStats
**4. `hook.ts`** — useVisaTypes, useVisaApplications, useVisaStats, useVisaApplicationDetail, useCreateVisaType, useUpdateVisaType, useUpdateApplicationStatus
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/visa/`

**6. `components/visa-stats.tsx`** — 4 stat cards (pending kuning, in-process biru, approved hijau, rejected merah)
**7. `components/visa-type-table.tsx`** — Nama, Negara, Process Time, Cost, Requirements count, Status, Aksi
**8. `components/visa-type-form.tsx`** — Form CRUD tipe visa + dynamic requirements list
**9. `components/visa-application-table.tsx`** — Peserta, Tipe Visa, Negara, Status (badge), Tanggal Submit, Aksi
**10. `module.tsx`** — 2 tab: "Tipe Visa" + "Pengajuan Peserta". Stats cards di atas

#### Detail: `apps/kd-admin/modules/visa/detail/`
**11. `components/visa-application-info.tsx`** — Info peserta + info visa + dokumen review (approve/reject per dokumen)
**12. `components/visa-timeline.tsx`** — Timeline progress: submitted → in-process → approved/rejected
**13. `module.tsx`** — Detail assembly + tombol update status

#### Pages: `apps/kd-admin/app/visa/`
**14. `page.tsx`** + **15. `[id]/page.tsx`**

### Commit Sequence
```
feat(visa): add type definitions and mock data
feat(visa): add hooks and request layer
feat(visa): add stats cards and visa type management
feat(visa): add application table and detail page
```

---

## Modul 2: Kelola Akomodasi

### Spec (design doc section 6.13)
- **CRUD:** Create/edit/delete (asrama/share house/apartemen)
- **List:** Filter negara, tipe, status + pagination
- **Ketersediaan:** Track unit tersedia, badge warna (hijau >10 / oranye 1-10 / merah 0)
- **Form:** Nama, Tipe, Negara, Kota, Biaya, Gratis toggle, Deskripsi, Fasilitas (dynamic), Kapasitas, Unit Tersedia, Images, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/akomodasi/`

**1. `type.d.ts`**
```typescript
export type TAkomodasiType = 'asrama' | 'share-house' | 'apartemen';

export type TAkomodasi = {
  id: string;
  name: string;
  type: TAkomodasiType;
  typeLabel: string;
  country: 'jp' | 'kr';
  city: string;
  monthlyFee: number;
  isFree: boolean;
  description: string;
  facilities: string[];
  capacity: number;
  availableUnits: number;
  images: string[];
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TAkomodasiFilters = {
  search?: string;
  type?: TAkomodasiType;
  country?: 'jp' | 'kr';
  status?: 'active' | 'inactive';
  page?: number;
  limit?: number;
};

export type TAkomodasiForm = {
  name: string;
  type: TAkomodasiType;
  country: 'jp' | 'kr';
  city: string;
  monthlyFee: number;
  isFree: boolean;
  description: string;
  facilities: string[];
  capacity: number;
  availableUnits: number;
  images: string[];
  status: 'active' | 'inactive';
};
```

**2. `constant.ts`** — 8 akomodasi (mix tipe, negara, ketersediaan bervariasi 0-20)
**3-5. `request.ts`, `hook.ts`, `index.ts`** — Standard CRUD

#### UI Layer: `apps/kd-admin/modules/akomodasi/`

**6. `components/akomodasi-filters.tsx`** — Search, Tipe, Negara, Status
**7. `components/akomodasi-table.tsx`** — Nama, Tipe, Negara+Kota, Biaya, Kapasitas, Tersedia (badge warna: hijau >10/oranye 1-10/merah 0), Status, Aksi
**8. `components/akomodasi-form.tsx`** — Form + dynamic facilities list + Gratis toggle
**9. `module.tsx`** — List page

#### Pages: `apps/kd-admin/app/akomodasi/`
**10. `page.tsx`**

### Commit Sequence
```
feat(akomodasi): add type definitions and mock data
feat(akomodasi): add hooks and request layer
feat(akomodasi): add list page with availability badges and form
```

---

## Modul 3: Kelola Perjalanan & Asuransi

### Spec (design doc section 6.14)
- **Tab Perjalanan:** Tabel peserta + rute + maskapai + tanggal + status (planned/booked/departed/arrived) + no tiket
- **Tab Asuransi:** Tabel peserta + paket + provider + premi + berlaku sampai + status (active/expired/pending)
- **Update Status:** Admin update status perjalanan per peserta
- **Detail:** Info lengkap + timeline progress perjalanan

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/perjalanan/`

**1. `type.d.ts`**
```typescript
export type TPerjalanan = {
  id: string;
  participantId: string;
  participantName: string;
  route: string;
  airline: string;
  departureDate: string;
  status: 'planned' | 'booked' | 'departed' | 'arrived';
  ticketNumber?: string;
  estimatedCost: string;
  notes?: string;
};

export type TAsuransi = {
  id: string;
  participantId: string;
  participantName: string;
  packageName: string;
  provider: string;
  coverage: string[];
  premiumMonthly: string;
  validUntil: string;
  status: 'active' | 'expired' | 'pending';
};

export type TPerjalananFilters = {
  search?: string;
  status?: 'planned' | 'booked' | 'departed' | 'arrived';
  page?: number;
  limit?: number;
};

export type TAsuransiFilters = {
  search?: string;
  status?: 'active' | 'expired' | 'pending';
  page?: number;
  limit?: number;
};
```

**2. `constant.ts`** — 10 perjalanan (mix status) + 10 asuransi (mix status)
**3. `request.ts`** — getPerjalanan, getAsuransi, updatePerjalananStatus, getPerjalananDetail
**4. `hook.ts`** — usePerjalanan, useAsuransi, useUpdatePerjalananStatus, usePerjalananDetail
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/perjalanan/`

**6. `components/perjalanan-table.tsx`** — Peserta, Rute, Maskapai, Tanggal, No Tiket, Status (badge berwarna per status), Aksi (Update Status)
**7. `components/asuransi-table.tsx`** — Peserta, Paket, Provider, Premi, Berlaku Sampai, Status (badge), Aksi
**8. `components/status-update-modal.tsx`** — Modal dropdown status + tombol simpan
**9. `module.tsx`** — 2 tab: "Perjalanan" + "Asuransi"

#### Detail: `apps/kd-admin/modules/perjalanan/detail/`
**10. `components/perjalanan-info.tsx`** — Info lengkap
**11. `components/perjalanan-timeline.tsx`** — Timeline: planned → booked → departed → arrived
**12. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/perjalanan/`
**13. `page.tsx`** + **14. `[id]/page.tsx`**

### Commit Sequence
```
feat(perjalanan): add type definitions and mock data
feat(perjalanan): add hooks and request layer
feat(perjalanan): add perjalanan and asuransi tables with tabs
feat(perjalanan): add detail page with timeline
```

---

## Checklist Progress

### Visa & Perizinan
- [ ] hooks/visa/ (type, constant, request, hook, index)
- [ ] modules/visa/ (stats, type-table, type-form, application-table, module)
- [ ] modules/visa/detail/ (info, timeline, module)
- [ ] app/visa/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Akomodasi
- [ ] hooks/akomodasi/ (type, constant, request, hook, index)
- [ ] modules/akomodasi/ (filters, table, form, module)
- [ ] app/akomodasi/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Perjalanan & Asuransi
- [ ] hooks/perjalanan/ (type, constant, request, hook, index)
- [ ] modules/perjalanan/ (perjalanan-table, asuransi-table, status-modal, module)
- [ ] modules/perjalanan/detail/ (info, timeline, module)
- [ ] app/perjalanan/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS
