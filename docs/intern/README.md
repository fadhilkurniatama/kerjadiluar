# Panduan Intern KerjaDiluar

## Branch Kamu

| Intern | Branch | Modul |
|---|---|---|
| **Intern 1** | `intern/1-lowongan-rekrutmen` | Rekrutmen card grid + Admin Lamaran |
| **Intern 2** | `intern/2-matching-komunitas` | Halaman Komunitas + Admin Matching/Komunitas/Bantuan Darurat |
| **Intern 3** | `intern/3-pelatihan-pembekalan` | Perbaiki Pelatihan + Refactor Studi-ku jadi Pembekalan |
| **Intern 4** | `intern/4-tes-wawancara` | Tes card grid + Halaman Hasil Tes |
| **Intern 5** | `intern/5-visa-perjalanan` | Lengkapi Visa, Akomodasi, Perjalanan |
| **Intern 6** | `intern/6-kontrak-pembiayaan` | Buat Halaman Kontrak + Lengkapi Pembiayaan & Paket |

---

## Setup (Lakukan Sekali)

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/[nomor-nama-branch-kamu]
yarn install
```

Buat file `.env.local` di root (minta ke lead via WhatsApp):
```env
NEXTAUTH_SECRET=dev-secret-kerjadiluar
NEXTAUTH_URL=http://localhost:4200
```

```bash
yarn dev
# Buka http://localhost:4200
```

**Login untuk test:**
- User: `user@kerjadiluar.id` / `user123`
- Admin: `admin@kerjadiluar.id` / `admin123`

---

## Aturan Wajib (Semua Intern)

### Jangan Sentuh File Ini:
```
prisma/schema.prisma     ← hanya lead
app/api/                 ← hanya lead
middleware.ts            ← hanya lead
next.config.js           ← hanya lead
tailwind.config.js       ← hanya lead
components/layouts/      ← hanya lead
components/molecules/navbar/  ← hanya lead
store/                   ← hanya lead
context/                 ← hanya lead
lib/                     ← hanya lead
```

### Jangan Ubah Baris `// Uncomment when API ready`:
```ts
// Jika kamu lihat ini di api.ts:
// const { data } = await api.get('/endpoint');
// → BIARKAN, jangan uncomment dulu
// → Pakai dummy data yang sudah ada
```

### Jangan Edit File Milik Intern Lain:
```
Intern 1: app/lowongan-diluar/, hooks/rekrutmen-kerjasama/
Intern 2: app/komunitas/, modules/bantuan-darurat/
Intern 3: app/pelatihan/, app/studi-ku/
Intern 4: app/tes-sertifikasi/, modules/wawancara-persetujuan/
Intern 5: app/visa-izin-tinggal/, app/pendampingan-tempat-tinggal/
Intern 6: app/kontrak/, app/pembiayaan/
```

---

## Pattern Halaman User (Wajib Ikuti)

Semua halaman user menggunakan `BaseLayout` + `LayoutFooter`:

```tsx
// app/[feature]/page.tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { FeatureModule } from '@/modules/[feature]';

export const metadata: Metadata = {
  title: 'Judul | KerjaDiluar',
  description: 'Deskripsi halaman.',
};

const FeaturePage: NextPage = () => (
  <BaseLayout title="Judul">
    <FeatureModule />
    <LayoutFooter />
  </BaseLayout>
);

export default FeaturePage;
```

> `BaseLayout` sudah include **Navbar** otomatis.
> `LayoutFooter` adalah footer. Selalu taruh di akhir.
> **Jangan tambah Navbar secara manual.**

---

## Pattern Mock Data (Wajib Ikuti)

```ts
// hooks/[feature]/api.ts
export async function getData(): Promise<TData[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DATA), 500); // ← wajib 500ms
  });
}
```

---

## Wajib Ada di Setiap Halaman

**Loading skeleton:**
```tsx
// Jangan pakai teks "Memuat data..." — pakai skeleton
const Skeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
    {[1,2,3].map(i => <div key={i} className="h-40 bg-gray-200 rounded-2xl" />)}
  </div>
);

// Di module:
if (isLoading) return <Skeleton />;
```

**Empty state:**
```tsx
// Jika data kosong atau hasil filter kosong
{data.length === 0 && (
  <div className="text-center py-20">
    <p className="text-gray-500 text-lg">Tidak ada data ditemukan.</p>
  </div>
)}
```

---

## Alur Kerja Harian

```bash
# Setiap pagi sebelum mulai:
git checkout development
git pull origin development
git checkout intern/[branch-kamu]
git merge development    ← sync dengan update terbaru

# Kerja di file milik kamu saja...

# Selesai satu task:
git add [file yang kamu ubah]
git commit -m "feat(modul): deskripsi singkat apa yang dikerjakan"
git push origin intern/[branch-kamu]
```

---

## Cara Submit PR

1. Pastikan `yarn build` **tidak ada error**
2. Push branch ke remote
3. Buka GitHub → **New Pull Request**
4. From: `intern/[branch-kamu]` → To: `development`
5. Judul: `feat(modul): apa yang dikerjakan`
6. Tag lead untuk review

---

## Sebelum PR — Checklist Wajib

```
[ ] yarn build tidak error
[ ] Semua halaman ada loading skeleton (bukan teks "Memuat...")
[ ] Semua halaman ada empty state jika data kosong
[ ] Responsive: 1 kolom mobile, 2 tablet, 3 desktop
[ ] Tidak ada console.error di browser
[ ] Tidak ada TypeScript error (type 'any' jangan dipakai)
[ ] Hanya file milik sendiri yang diedit
[ ] Semua import pakai @/ bukan ../../
```

---

## Referensi

| Butuh apa | Lihat di |
|---|---|
| Contoh halaman lengkap (user) | `modules/pelatihan/module.tsx` |
| Contoh admin module lengkap | `modules/admin/lowongan/module.tsx` |
| Contoh admin hook lengkap | `hooks/admin/lowongan/` |
| Contoh card component | `modules/lowongan-diluar/components/` |
| Type pipeline | `types/pipeline.ts` |
| Design spec lengkap | `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md` |
