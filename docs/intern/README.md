# Panduan Intern — Kerjadiluar

Selamat datang! Dokumen ini adalah panduan umum untuk semua intern.

---

## Branch Kamu

| Intern | Branch | Domain |
|--------|--------|--------|
| **Intern 1** | `intern/1-peserta-profile` | Peserta & Profile |
| **Intern 2** | `intern/2-lowongan-lamaran` | Lowongan & Lamaran |
| **Intern 3** | `intern/3-matching-rekrutmen` | Matching & Rekrutmen Mitra |
| **Intern 4** | `intern/4-pelatihan-learning` | Pelatihan, Program Persiapan, Tes, Pembekalan |
| **Intern 5** | `intern/5-proses-keberangkatan` | Wawancara, Kontrak, Visa, Akomodasi, Perjalanan |
| **Intern 6** | `intern/6-support-keuangan` | Paket, Pembiayaan, Komunitas, Support, Repatriasi |

Detail tugas masing-masing ada di file `INTERN-<nomor>-*.md` di folder ini.

---

## Setup Awal

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/<nomormu-nama>
yarn install
```

Buat `.env.local` di root project — minta file ini ke lead (Deska).

```bash
yarn dev   # dev server di http://localhost:4200
```

---

## Akun Test

| Email | Password | Role |
|-------|----------|------|
| admin@kerjadiluar.id | admin123 | superadmin → `/admin/dashboard` |
| staff@kerjadiluar.id | staff123 | admin → `/admin/dashboard` |
| user@kerjadiluar.id | user123 | user → `/beranda` |

---

## Aturan Wajib

### Jangan sentuh file ini (milik lead):
```
lib/supabase.ts
middleware.ts
app/api/auth/
next.config.js
tailwind.config.js
components/layouts/
```

### Jangan edit file milik intern lain:
```
Intern 1: hooks/admin/peserta/, modules/admin/peserta/, app/admin/peserta/
Intern 2: hooks/admin/lowongan/, hooks/admin/lamaran/, app/api/lowongan/, app/api/lamaran/
Intern 3: hooks/admin/matching/, hooks/admin/rekrutmen/, app/api/matching/
Intern 4: hooks/admin/pelatihan/, hooks/admin/tes-sertifikasi/, app/pelatihan/, app/studi-ku/
Intern 5: app/api/wawancara/, app/api/kontrak/, app/api/visa/, app/kontrak/, app/visa-izin-tinggal/
Intern 6: app/api/paket/, app/api/komunitas/, app/api/tiket/, app/komunitas/, app/pilihan-paket/
```

---

## Pattern Supabase Client

```typescript
import { supabaseAdmin } from '@/lib/supabase';

// Selalu gunakan supabaseAdmin — bypass RLS, aman untuk server-side
```

### Format Response API (WAJIB)

```typescript
// Success list
return NextResponse.json({
  code: 200, status: 'success',
  data: [...],
  meta: { total: 100, page: 1, limit: 20, totalPages: 5 }
});

// Success single
return NextResponse.json({ code: 200, status: 'success', data: { ... } });

// Error
return NextResponse.json(
  { code: 404, status: 'error', message: 'Not found' },
  { status: 404 }
);
```

### Ambil Session User

```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

const session = await getServerSession(authOptions);
if (!session?.user) {
  return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
}
const userId = (session.user as any).id;
```

### GET List + Filter + Pagination

```typescript
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get('search') ?? '';
  const page   = Number(searchParams.get('page')  ?? 1);
  const limit  = Number(searchParams.get('limit') ?? 20);

  let query = supabaseAdmin.from('nama_tabel').select('*', { count: 'exact' });
  if (search) query = query.ilike('nama_kolom', `%${search}%`);

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1);

  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

  return NextResponse.json({
    code: 200, status: 'success', data,
    meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) },
  });
}
```

---

## Alur Kerja Harian

```bash
# Setiap pagi sebelum mulai:
git pull origin intern/<branch-kamu>

# Selesai satu task:
git add [file yang kamu ubah saja]
git commit -m "feat(modul): deskripsi singkat"
git push origin intern/<branch-kamu>
```

---

## Cara Submit PR

1. `yarn build` — harus zero errors
2. Buka GitHub → New Pull Request
3. From: `intern/<branch-kamu>` → To: `development`
4. Judul: `feat(modul): apa yang dikerjakan`
5. Tag Deska untuk review

---

## Checklist Sebelum PR

```
[ ] yarn build zero errors
[ ] Semua halaman bisa dibuka tanpa console error
[ ] API response format { code, status, data, meta? } sudah benar
[ ] Loading skeleton ada di setiap halaman
[ ] Empty state ada jika data kosong
[ ] Tidak ada console.log tertinggal
[ ] Tidak commit .env.local atau folder .next/
[ ] Semua import pakai @/ bukan ../../
```

---

## Referensi

| Butuh apa | Lihat di |
|-----------|----------|
| Contoh API real (Supabase) | `app/api/auth/profile/route.ts`, `app/api/users/route.ts` |
| Contoh admin hook lengkap | `hooks/admin/peserta/` |
| Tipe data per modul | `hooks/admin/<modul>/type.d.ts` |
| Schema DB | `supabase/schema.sql` |
| Contoh admin module | `modules/admin/peserta/module.tsx` |
