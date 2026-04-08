# Panduan Intern KerjaDiluar

## Pembagian Modul

| Intern | Branch | Modul |
|---|---|---|
| 1 | `intern/1-lowongan-rekrutmen` | Lowongan Kerja + Rekrutmen Mitra + Admin Lamaran |
| 2 | `intern/2-matching-komunitas` | Matching & CV + Komunitas + Bantuan Darurat |
| 3 | `intern/3-pelatihan-pembekalan` | Pelatihan + Program Persiapan + Pembekalan |
| 4 | `intern/4-tes-wawancara` | Tes & Sertifikasi + Wawancara |
| 5 | `intern/5-visa-perjalanan` | Visa & Izin Tinggal + Akomodasi + Perjalanan & Asuransi |
| 6 | `intern/6-kontrak-pembiayaan` | Kontrak + Pembiayaan + Paket & Pembayaran |

## Setup Umum (Semua Intern)

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/[nomor-nama-branch-kamu]
yarn install
# Buat .env.local dari file yang diberikan lead
yarn dev
# Buka http://localhost:4200
```

## Aturan Umum yang WAJIB Diikuti

### File yang TIDAK BOLEH disentuh oleh siapapun:
```
prisma/schema.prisma        ← hanya lead
app/api/                    ← hanya lead
middleware.ts               ← hanya lead
next.config.js              ← hanya lead
tailwind.config.js          ← hanya lead
components/layouts/         ← hanya lead
components/molecules/navbar/ ← hanya lead
store/                      ← hanya lead
context/                    ← hanya lead
lib/                        ← hanya lead
```

### File milik intern tertentu — jangan disentuh intern lain:
```
Intern 1: app/lowongan-diluar/, hooks/lowongan/, hooks/rekrutmen/
Intern 2: app/komunitas/, app/bantuan-darurat/, hooks/komunitas/
Intern 3: app/pelatihan/, app/program-persiapan/, app/studi-ku/
Intern 4: app/tes-sertifikasi/, app/wawancara-persetujuan/
Intern 5: app/visa-izin-tinggal/, app/pendampingan-tempat-tinggal/, app/perjalanan-asuransi/
Intern 6: app/kontrak/, app/pembiayaan/, app/pilihan-paket/
```

## Pattern Wajib

### User Page
```tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { XxxModule } from '@/modules/xxx';

export const metadata: Metadata = {
  title: 'Judul Halaman | KerjaDiluar',
  description: 'Deskripsi halaman.',
};

const XxxPage: NextPage = () => {
  return (
    <BaseLayout title="Judul">
      <XxxModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default XxxPage;
```

> `BaseLayout` sudah include Navbar. `LayoutFooter` selalu di akhir. JANGAN tambah Navbar manual.

### Mock Data (request.ts)
```ts
export async function getData(): Promise<TData[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DATA), 500); // ← wajib 500ms
  });
}
```

### Loading Skeleton (wajib setiap halaman)
```tsx
const Skeleton = () => (
  <div className="animate-pulse space-y-4">
    {[1,2,3].map(i => <div key={i} className="h-32 bg-gray-200 rounded-xl" />)}
  </div>
);
```

### Empty State (wajib jika data bisa kosong)
```tsx
{data.length === 0 && (
  <div className="text-center py-20">
    <p className="text-gray-500">Tidak ada data ditemukan.</p>
  </div>
)}
```

## Alur Kerja Harian

```bash
# Setiap pagi sebelum mulai kerja:
git checkout development
git pull origin development
git checkout intern/[branch-kamu]
git merge development

# Kerja...

# Selesai satu fitur:
git add [file-yang-kamu-edit-saja]
git commit -m "feat(modul): deskripsi singkat"
git push origin intern/[branch-kamu]
```

## Cara Submit PR

1. Push branch kamu ke remote
2. Buka GitHub → New Pull Request
3. From: `intern/[branch-kamu]` → To: `development`
4. Judul PR: `feat(modul): deskripsi apa yang dikerjakan`
5. Checklist di PR description: semua item dari ASSIGNMENT sudah dicentang
6. Tag lead untuk review

## Checklist Universal (semua intern)

Sebelum submit PR, pastikan:
- [ ] `yarn build` tidak error (jalankan sebelum PR!)
- [ ] Semua halaman ada **loading skeleton** (animate-pulse)
- [ ] Semua halaman ada **empty state** jika data kosong
- [ ] **Responsive**: mobile 1 kolom, tablet 2 kolom, desktop 3-4 kolom
- [ ] Tidak ada `console.error` yang tidak ditangani
- [ ] Tidak ada `any` TypeScript type
- [ ] Tidak ada file di luar scope kamu yang diedit
- [ ] Semua import menggunakan path alias `@/` bukan relative `../../`

## Referensi

- Desain spec: `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md`
- Pipeline 14 tahap: `types/pipeline.ts`
- Contoh modul lengkap: `modules/admin/peserta/` (admin) dan `modules/pelatihan/` (user)
- Contoh hook lengkap: `hooks/admin/peserta/` dan `hooks/admin/lowongan/`
