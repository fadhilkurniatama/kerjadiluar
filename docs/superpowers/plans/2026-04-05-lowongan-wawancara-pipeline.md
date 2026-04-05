# Lowongan + Lamaran + Wawancara Pipeline — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace mock data with real DB-backed flow: user browse lowongan → apply → admin approve → jadwal wawancara → user confirm → link Zoom muncul.

**Architecture:** Monolith Next.js 14 + Prisma + PostgreSQL (Supabase). All API via internal `/api` routes. Auth via NextAuth `getServerSession()`. Frontend hooks call internal API routes via axios (`/api`).

**Tech Stack:** Next.js 14, Prisma 5, PostgreSQL, NextAuth, TanStack React Query 4, Axios, TypeScript

---

## File Map

### New Files
- `prisma/schema.prisma` — Add Lowongan, Lamaran, Wawancara models (modify existing)
- `prisma/seed.ts` — Add lowongan seed data (modify existing)
- `app/api/lowongan/route.ts` — GET list lowongan
- `app/api/lowongan/[id]/route.ts` — GET detail lowongan
- `app/api/lamaran/route.ts` — POST create + GET list user's lamaran
- `app/api/lamaran/[id]/route.ts` — GET detail lamaran
- `app/api/admin/lamaran/route.ts` — GET list all lamaran (admin)
- `app/api/admin/lamaran/[id]/route.ts` — GET detail + PATCH update status (admin)
- `app/api/admin/wawancara/route.ts` — POST create + GET list wawancara (admin)
- `app/api/wawancara/route.ts` — GET list user's wawancara
- `app/api/wawancara/[id]/route.ts` — GET detail + PATCH approve/decline (user)

### Modified Files
- `hooks/lowongan-diluar/type.d.ts` — Align with Prisma Lowongan model
- `hooks/lowongan-diluar/api.ts` — Replace mock with real API calls
- `hooks/lowongan-diluar/hook.ts` — Add detail + lamaran hooks
- `modules/lowongan-diluar/module.tsx` — Fetch from API instead of constant
- `modules/lowongan-diluar/apply/module.tsx` — POST to API instead of localStorage
- `modules/lowongan-diluar/riwayat/index.tsx` — Fetch from API instead of localStorage
- `modules/lowongan-diluar/riwayat/detail.tsx` — Fetch from API instead of localStorage
- `hooks/wawancara-persetujuan/type.d.ts` — Align with Prisma Wawancara model
- `hooks/wawancara-persetujuan/api.ts` — Replace mock with real API calls
- `hooks/wawancara-persetujuan/hook.ts` — Add detail + confirm hooks
- `modules/wawancara-persetujuan/module.tsx` — Fetch from API instead of constant
- `modules/wawancara-persetujuan/detail/index.tsx` — Fetch from API
- `modules/wawancara-persetujuan/konfirmasi/index.tsx` — Replace with approve/decline flow

---

## Task 1: Prisma Schema — Add Lowongan, Lamaran, Wawancara Models

**Files:**
- Modify: `prisma/schema.prisma`

- [ ] **Step 1: Update schema with new models**

Replace the entire `prisma/schema.prisma` with:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  fullName      String    @map("full_name")
  password      String
  userName      String?   @map("user_name")
  gender        String?
  phoneNumber   String?   @map("phone_number")
  avatar        String?
  role          String    @default("user")
  status        String    @default("active")
  emailVerified    DateTime? @map("email_verified")
  resetToken       String?   @map("reset_token")
  resetTokenExpiry DateTime? @map("reset_token_expiry")
  createdAt        DateTime  @default(now()) @map("created_at")
  updatedAt        DateTime  @updatedAt @map("updated_at")

  lamaran Lamaran[]

  @@map("users")
}

model Lowongan {
  id               String   @id @default(cuid())
  judul            String
  perusahaan       String
  negara           String
  kota             String
  gajiMin          Int      @map("gaji_min")
  gajiMax          Int      @map("gaji_max")
  mataUang         String   @default("JPY") @map("mata_uang")
  tipeKontrak      String   @map("tipe_kontrak")
  status           String   @default("open")
  logoPerusahaan   String?  @map("logo_perusahaan")
  deskripsi        String
  deskripsiLengkap String?  @map("deskripsi_lengkap") @db.Text
  tanggungjawab    String[] @map("tanggung_jawab")
  kualifikasi      String[]
  benefit          String[]
  deadline         DateTime
  kategori         String
  createdAt        DateTime @default(now()) @map("created_at")
  updatedAt        DateTime @updatedAt @map("updated_at")

  lamaran Lamaran[]

  @@map("lowongan")
}

model Lamaran {
  id                    String   @id @default(cuid())
  userId                String   @map("user_id")
  lowonganId            String   @map("lowongan_id")
  namaLengkap           String   @map("nama_lengkap")
  email                 String
  nomorTelepon          String   @map("nomor_telepon")
  cvFileName            String   @map("cv_file_name")
  portfolioLink         String?  @map("portfolio_link")
  suratLamaranFileName  String?  @map("surat_lamaran_file_name")
  suratLamaranLink      String?  @map("surat_lamaran_link")
  status                String   @default("pending")
  catatanAdmin          String?  @map("catatan_admin") @db.Text
  createdAt             DateTime @default(now()) @map("created_at")
  updatedAt             DateTime @updatedAt @map("updated_at")

  user      User      @relation(fields: [userId], references: [id])
  lowongan  Lowongan  @relation(fields: [lowonganId], references: [id])
  wawancara Wawancara?

  @@map("lamaran")
}

model Wawancara {
  id           String   @id @default(cuid())
  lamaranId    String   @unique @map("lamaran_id")
  tanggal      DateTime
  waktu        String
  linkZoom     String   @map("link_zoom")
  statusUser   String   @default("waiting") @map("status_user")
  catatanAdmin String?  @map("catatan_admin") @db.Text
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")

  lamaran Lamaran @relation(fields: [lamaranId], references: [id])

  @@map("wawancara")
}
```

- [ ] **Step 2: Generate migration**

Run:
```bash
npx prisma migrate dev --name add-lowongan-lamaran-wawancara
```

Expected: Migration created, Prisma Client regenerated.

- [ ] **Step 3: Verify migration**

Run:
```bash
npx prisma studio
```

Expected: All 4 tables visible (users, lowongan, lamaran, wawancara).

- [ ] **Step 4: Commit**

```bash
git add prisma/schema.prisma prisma/migrations/
git commit -m "feat(db): add Lowongan, Lamaran, Wawancara models to Prisma schema"
```

---

## Task 2: Seed Lowongan Data

**Files:**
- Modify: `prisma/seed.ts`

- [ ] **Step 1: Add lowongan seed data to seed.ts**

Replace the entire `prisma/seed.ts` with:

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // === USERS ===
  const users = [
    {
      email: 'admin@kerjadiluar.id',
      fullName: 'Admin Kerjadiluar',
      password: 'admin123',
      role: 'superadmin',
      userName: 'admin',
    },
    {
      email: 'staff@kerjadiluar.id',
      fullName: 'Staff Admin',
      password: 'staff123',
      role: 'admin',
      userName: 'staff',
    },
    {
      email: 'user@kerjadiluar.id',
      fullName: 'Peserta Demo',
      password: 'user123',
      role: 'user',
      userName: 'peserta',
    },
  ];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        fullName: user.fullName,
        password: hashedPassword,
        role: user.role,
        userName: user.userName,
      },
    });
    console.log(`  ✅ User ${user.email} (${user.role})`);
  }

  // === LOWONGAN ===
  const lowonganData = [
    {
      judul: 'Software Engineer (React)',
      perusahaan: 'Rakuten Inc.',
      negara: 'Jepang',
      kota: 'Tokyo',
      gajiMin: 300000,
      gajiMax: 500000,
      mataUang: 'JPY',
      tipeKontrak: 'Full-time',
      status: 'open',
      deskripsi: 'Bergabunglah dengan tim engineering Rakuten untuk membangun produk e-commerce berskala global.',
      deskripsiLengkap: 'Kami mencari Software Engineer berpengalaman untuk bergabung dengan tim pengembangan produk e-commerce kami. Anda akan bekerja dengan teknologi terkini dan berkontribusi dalam membangun platform yang digunakan oleh jutaan pengguna di seluruh dunia.',
      tanggungjawab: [
        'Mengembangkan dan memelihara aplikasi web menggunakan React.js',
        'Berkolaborasi dengan tim desain dan backend untuk mengimplementasikan fitur baru',
        'Menulis kode yang bersih, terstruktur, dan mudah dipelihara',
        'Melakukan code review dan memberikan feedback konstruktif',
        'Mengoptimalkan performa aplikasi untuk pengalaman pengguna terbaik',
        'Berpartisipasi dalam sprint planning dan daily standup meetings',
      ],
      kualifikasi: [
        'Minimal 2 tahun pengalaman dengan React.js dan ekosistemnya',
        'Pemahaman kuat tentang JavaScript/TypeScript, HTML5, dan CSS3',
        'Pengalaman dengan state management (Redux, Context API)',
        'Familiar dengan RESTful API dan integrasi backend',
        'Kemampuan komunikasi dalam bahasa Inggris (minimal intermediate)',
        'Bersedia untuk relokasi ke Tokyo, Jepang',
      ],
      benefit: [
        'Gaji kompetitif dengan bonus tahunan',
        'Asuransi kesehatan lengkap',
        'Visa kerja dan bantuan relokasi',
        'Pelatihan bahasa Jepang gratis',
        'Work-life balance dengan flexible working hours',
        'Kesempatan untuk berkembang secara internasional',
      ],
      deadline: new Date('2025-04-30'),
      kategori: 'Teknologi',
    },
    {
      judul: 'UI/UX Designer',
      perusahaan: 'LINE Corporation',
      negara: 'Jepang',
      kota: 'Osaka',
      gajiMin: 280000,
      gajiMax: 420000,
      mataUang: 'JPY',
      tipeKontrak: 'Full-time',
      status: 'open',
      deskripsi: 'Desain pengalaman pengguna untuk aplikasi pesan LINE yang digunakan jutaan orang di Asia.',
      deskripsiLengkap: 'LINE Corporation mencari UI/UX Designer kreatif untuk merancang pengalaman pengguna yang intuitif dan menarik. Anda akan bekerja pada produk yang digunakan oleh lebih dari 200 juta pengguna aktif di seluruh Asia.',
      tanggungjawab: [
        'Merancang user interface yang menarik dan user-friendly',
        'Melakukan user research dan usability testing',
        'Membuat wireframe, prototype, dan mockup high-fidelity',
        'Berkolaborasi dengan product manager dan developer',
        'Mengembangkan dan memelihara design system',
        'Menganalisis user feedback dan data analytics untuk improvement',
      ],
      kualifikasi: [
        'Minimal 2 tahun pengalaman sebagai UI/UX Designer',
        'Portfolio yang menunjukkan kemampuan desain mobile dan web',
        'Mahir menggunakan Figma, Sketch, atau Adobe XD',
        'Pemahaman tentang design thinking dan user-centered design',
        'Kemampuan komunikasi visual yang baik',
        'Bahasa Inggris aktif (lisan dan tulisan)',
      ],
      benefit: [
        'Gaji menarik dengan annual bonus',
        'Comprehensive health insurance',
        'Visa sponsorship dan relokasi support',
        'Kursus bahasa Jepang',
        'Lingkungan kerja kreatif dan kolaboratif',
        'Career development program',
      ],
      deadline: new Date('2025-05-15'),
      kategori: 'Desain',
    },
    {
      judul: 'Backend Developer (Node.js)',
      perusahaan: 'Sony Group',
      negara: 'Jepang',
      kota: 'Tokyo',
      gajiMin: 350000,
      gajiMax: 600000,
      mataUang: 'JPY',
      tipeKontrak: 'Full-time',
      status: 'open',
      deskripsi: 'Kembangkan sistem backend untuk platform hiburan digital Sony di pasar global.',
      deskripsiLengkap: 'Sony Group sedang mencari Backend Developer yang berpengalaman untuk mengembangkan dan memelihara sistem backend untuk platform streaming musik dan video kami yang digunakan secara global.',
      tanggungjawab: [
        'Mengembangkan RESTful API dan microservices menggunakan Node.js',
        'Merancang dan mengoptimalkan database architecture',
        'Implementasi security best practices',
        'Monitoring dan troubleshooting production issues',
        'Menulis unit test dan integration test',
        'Dokumentasi teknis dan API documentation',
      ],
      kualifikasi: [
        'Minimal 3 tahun pengalaman dengan Node.js',
        'Pengalaman dengan Express.js, NestJS, atau framework sejenis',
        'Strong knowledge tentang database (PostgreSQL, MongoDB)',
        'Familiar dengan Docker, Kubernetes, dan CI/CD',
        'Pengalaman dengan cloud platform (AWS, GCP, atau Azure)',
        'Kemampuan problem-solving yang kuat',
      ],
      benefit: [
        'Salary package yang sangat kompetitif',
        'Full health and dental insurance',
        'Work visa sponsorship',
        'Relocation allowance',
        'Flexible working arrangement',
        'Latest tech equipment',
      ],
      deadline: new Date('2025-04-20'),
      kategori: 'Teknologi',
    },
    {
      judul: 'Data Analyst',
      perusahaan: 'Kakao Corp.',
      negara: 'Korea',
      kota: 'Seoul',
      gajiMin: 3500000,
      gajiMax: 5500000,
      mataUang: 'KRW',
      tipeKontrak: 'Full-time',
      status: 'open',
      deskripsi: 'Analisis data pengguna untuk platform Kakao Talk dan layanan digital lainnya.',
      deskripsiLengkap: 'Kakao Corp mencari Data Analyst untuk menganalisis perilaku pengguna dan memberikan insights yang actionable untuk meningkatkan produk dan layanan kami.',
      tanggungjawab: [
        'Menganalisis data pengguna dan user behavior',
        'Membuat dashboard dan visualisasi data',
        'Melakukan A/B testing dan experiment analysis',
        'Memberikan insights dan rekomendasi berbasis data',
        'Berkolaborasi dengan product team untuk data-driven decisions',
        'Membuat laporan analisis berkala',
      ],
      kualifikasi: [
        'Minimal 2 tahun pengalaman sebagai Data Analyst',
        'Mahir menggunakan SQL dan Python/R',
        'Pengalaman dengan tools visualisasi (Tableau, Power BI)',
        'Pemahaman tentang statistical analysis',
        'Strong analytical dan problem-solving skills',
        'Kemampuan komunikasi yang baik dalam bahasa Inggris',
      ],
      benefit: [
        'Competitive salary dengan performance bonus',
        'Health insurance coverage',
        'Visa sponsorship',
        'Korean language classes',
        'Modern office di pusat Seoul',
        'Professional development opportunities',
      ],
      deadline: new Date('2025-05-01'),
      kategori: 'Data',
    },
    {
      judul: 'Mobile Developer (Flutter)',
      perusahaan: 'Samsung Electronics',
      negara: 'Korea',
      kota: 'Suwon',
      gajiMin: 4000000,
      gajiMax: 6500000,
      mataUang: 'KRW',
      tipeKontrak: 'Full-time',
      status: 'open',
      deskripsi: 'Kembangkan aplikasi mobile cross-platform untuk perangkat Samsung terbaru.',
      deskripsiLengkap: 'Samsung Electronics mencari Mobile Developer untuk mengembangkan aplikasi mobile inovatif yang akan digunakan pada perangkat Samsung Galaxy di seluruh dunia.',
      tanggungjawab: [
        'Mengembangkan aplikasi mobile menggunakan Flutter',
        'Implementasi fitur baru sesuai requirement',
        'Optimasi performa aplikasi',
        'Bug fixing dan maintenance',
        'Integrasi dengan native modules jika diperlukan',
        'Code review dan mentoring junior developers',
      ],
      kualifikasi: [
        'Minimal 2 tahun pengalaman dengan Flutter',
        'Pemahaman kuat tentang Dart programming language',
        'Pengalaman dengan state management (Provider, Riverpod, Bloc)',
        'Familiar dengan native development (Android/iOS) adalah plus',
        'Pengalaman dengan Git dan agile methodology',
        'Portfolio aplikasi yang sudah dipublish',
      ],
      benefit: [
        'Excellent compensation package',
        'Comprehensive insurance',
        'Work visa dan relocation support',
        'Latest Samsung devices',
        'Training dan certification programs',
        'International work environment',
      ],
      deadline: new Date('2025-04-25'),
      kategori: 'Teknologi',
    },
    {
      judul: 'Marketing Specialist',
      perusahaan: 'Naver Corporation',
      negara: 'Korea',
      kota: 'Seongnam',
      gajiMin: 3000000,
      gajiMax: 4500000,
      mataUang: 'KRW',
      tipeKontrak: 'Contract',
      status: 'open',
      deskripsi: 'Kelola kampanye pemasaran digital untuk mesin pencari Naver di pasar Asia Tenggara.',
      deskripsiLengkap: 'Naver Corporation mencari Marketing Specialist untuk mengelola dan mengeksekusi strategi pemasaran digital di pasar Asia Tenggara, khususnya Indonesia.',
      tanggungjawab: [
        'Merencanakan dan mengeksekusi kampanye marketing digital',
        'Mengelola social media channels',
        'Analisis performa kampanye dan ROI',
        'Koordinasi dengan tim kreatif untuk konten marketing',
        'Market research dan competitor analysis',
        'Budget management dan reporting',
      ],
      kualifikasi: [
        'Minimal 2 tahun pengalaman di digital marketing',
        'Pemahaman tentang SEO, SEM, dan social media marketing',
        'Pengalaman dengan Google Analytics dan marketing tools',
        'Kreatif dan up-to-date dengan trend digital',
        'Excellent communication skills (Indonesia & English)',
        'Familiar dengan pasar Indonesia adalah nilai plus',
      ],
      benefit: [
        'Competitive contract salary',
        'Health insurance',
        'Visa support',
        'Flexible working hours',
        'Exposure to international market',
        'Potential for permanent position',
      ],
      deadline: new Date('2025-05-10'),
      kategori: 'Marketing',
    },
    {
      judul: 'DevOps Engineer',
      perusahaan: 'Fujitsu Limited',
      negara: 'Jepang',
      kota: 'Tokyo',
      gajiMin: 400000,
      gajiMax: 650000,
      mataUang: 'JPY',
      tipeKontrak: 'Full-time',
      status: 'closed',
      deskripsi: 'Kelola infrastruktur cloud dan CI/CD pipeline untuk layanan enterprise Fujitsu.',
      deskripsiLengkap: 'Fujitsu Limited mencari DevOps Engineer untuk mengelola infrastruktur cloud dan mengimplementasikan best practices dalam deployment automation.',
      tanggungjawab: [
        'Mengelola dan maintain cloud infrastructure (AWS/Azure)',
        'Implementasi dan optimasi CI/CD pipeline',
        'Monitoring system performance dan availability',
        'Automation menggunakan Infrastructure as Code',
        'Security implementation dan compliance',
        'Incident response dan troubleshooting',
      ],
      kualifikasi: [
        'Minimal 3 tahun pengalaman sebagai DevOps Engineer',
        'Expert dengan Docker, Kubernetes, dan container orchestration',
        'Pengalaman dengan Terraform, Ansible, atau tools IaC lainnya',
        'Strong knowledge tentang Linux/Unix systems',
        'Familiar dengan monitoring tools (Prometheus, Grafana)',
        'Scripting skills (Bash, Python)',
      ],
      benefit: [
        'High salary package',
        'Premium health insurance',
        'Visa dan relocation package',
        'Professional certifications support',
        'Work-life balance',
        'Career advancement opportunities',
      ],
      deadline: new Date('2025-03-15'),
      kategori: 'Teknologi',
    },
    {
      judul: 'Content Creator (Indonesian Market)',
      perusahaan: 'LG Electronics',
      negara: 'Korea',
      kota: 'Seoul',
      gajiMin: 2800000,
      gajiMax: 4000000,
      mataUang: 'KRW',
      tipeKontrak: 'Part-time',
      status: 'open',
      deskripsi: 'Buat konten kreatif untuk pasar Indonesia dan Asia Tenggara di platform LG Electronics.',
      deskripsiLengkap: 'LG Electronics mencari Content Creator yang memahami pasar Indonesia untuk membuat konten engaging di berbagai platform digital.',
      tanggungjawab: [
        'Membuat konten kreatif untuk social media (Instagram, TikTok, YouTube)',
        'Merencanakan content calendar',
        'Shooting dan editing video/foto produk',
        'Engage dengan audience dan community management',
        'Analisis performa konten',
        'Kolaborasi dengan marketing team',
      ],
      kualifikasi: [
        'Minimal 1 tahun pengalaman sebagai content creator',
        'Portfolio konten yang menarik',
        'Mahir video editing (Adobe Premiere, Final Cut, CapCut)',
        'Pemahaman tentang social media trends',
        'Native Indonesian speaker',
        'Kreatif dan passionate tentang content creation',
      ],
      benefit: [
        'Flexible part-time schedule',
        'Competitive hourly rate',
        'Latest LG products untuk konten',
        'Creative freedom',
        'Networking opportunities',
        'Potential untuk full-time position',
      ],
      deadline: new Date('2025-06-01'),
      kategori: 'Kreatif',
    },
    {
      judul: 'Quality Assurance Engineer',
      perusahaan: 'Toyota Motor Corp.',
      negara: 'Jepang',
      kota: 'Nagoya',
      gajiMin: 320000,
      gajiMax: 480000,
      mataUang: 'JPY',
      tipeKontrak: 'Full-time',
      status: 'closed',
      deskripsi: 'Pastikan kualitas software untuk sistem navigasi dan hiburan kendaraan Toyota.',
      deskripsiLengkap: 'Toyota Motor Corporation mencari QA Engineer untuk memastikan kualitas software automotive yang digunakan pada kendaraan Toyota di seluruh dunia.',
      tanggungjawab: [
        'Melakukan manual dan automated testing',
        'Membuat test plan dan test cases',
        'Bug tracking dan reporting',
        'Regression testing',
        'Kolaborasi dengan development team',
        'Quality assurance documentation',
      ],
      kualifikasi: [
        'Minimal 2 tahun pengalaman sebagai QA Engineer',
        'Pengalaman dengan automated testing tools (Selenium, Cypress)',
        'Pemahaman tentang software testing methodologies',
        'Detail-oriented dan analytical thinking',
        'Familiar dengan Agile/Scrum',
        'Bahasa Inggris business level',
      ],
      benefit: [
        'Competitive salary',
        'Full insurance coverage',
        'Visa sponsorship',
        'Company car benefit',
        'Training programs',
        'Stable career di perusahaan global',
      ],
      deadline: new Date('2025-03-10'),
      kategori: 'Teknologi',
    },
  ];

  for (const lowongan of lowonganData) {
    await prisma.lowongan.create({ data: lowongan });
    console.log(`  ✅ Lowongan: ${lowongan.judul} @ ${lowongan.perusahaan}`);
  }

  console.log('🎉 Seeding selesai!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

- [ ] **Step 2: Run seed**

Run:
```bash
npx prisma db seed
```

Expected: 3 users + 9 lowongan seeded.

- [ ] **Step 3: Commit**

```bash
git add prisma/seed.ts
git commit -m "feat(db): add lowongan seed data from existing dummy"
```

---

## Task 3: API Routes — Lowongan (Public)

**Files:**
- Create: `app/api/lowongan/route.ts`
- Create: `app/api/lowongan/[id]/route.ts`

- [ ] **Step 1: Create GET /api/lowongan**

Create `app/api/lowongan/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const negara = searchParams.get('negara') || '';
    const tipeKontrak = searchParams.get('tipe_kontrak') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const where: any = {};

    if (search) {
      where.OR = [
        { judul: { contains: search, mode: 'insensitive' } },
        { perusahaan: { contains: search, mode: 'insensitive' } },
        { kota: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (negara) where.negara = negara;
    if (tipeKontrak) where.tipeKontrak = tipeKontrak;
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      prisma.lowongan.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lowongan.count({ where }),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/lowongan error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 2: Create GET /api/lowongan/[id]**

Create `app/api/lowongan/[id]/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const lowongan = await prisma.lowongan.findUnique({
      where: { id: params.id },
    });

    if (!lowongan) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: lowongan,
    });
  } catch (error) {
    console.error('GET /api/lowongan/[id] error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 3: Verify with build**

Run: `yarn build`
Expected: Build succeeds with no errors.

- [ ] **Step 4: Commit**

```bash
git add app/api/lowongan/
git commit -m "feat(api): add lowongan public API routes (list + detail)"
```

---

## Task 4: API Routes — Lamaran (User)

**Files:**
- Create: `app/api/lamaran/route.ts`
- Create: `app/api/lamaran/[id]/route.ts`

- [ ] **Step 1: Create POST + GET /api/lamaran**

Create `app/api/lamaran/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

// POST /api/lamaran ��� User submit lamaran
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const { lowonganId, namaLengkap, email, nomorTelepon, cvFileName, portfolioLink, suratLamaranFileName, suratLamaranLink } = body;

    if (!lowonganId || !namaLengkap || !email || !nomorTelepon || !cvFileName) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lowongan, nama, email, telepon, dan CV wajib diisi' },
        { status: 400 }
      );
    }

    // Check lowongan exists and is open
    const lowongan = await prisma.lowongan.findUnique({ where: { id: lowonganId } });
    if (!lowongan) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }
    if (lowongan.status !== 'open') {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lowongan sudah ditutup' },
        { status: 400 }
      );
    }

    // Check user hasn't already applied
    const existing = await prisma.lamaran.findFirst({
      where: { userId, lowonganId },
    });
    if (existing) {
      return NextResponse.json(
        { code: 409, status: 'error', message: 'Anda sudah melamar posisi ini' },
        { status: 409 }
      );
    }

    const lamaran = await prisma.lamaran.create({
      data: {
        userId,
        lowonganId,
        namaLengkap,
        email,
        nomorTelepon,
        cvFileName,
        portfolioLink: portfolioLink || null,
        suratLamaranFileName: suratLamaranFileName || null,
        suratLamaranLink: suratLamaranLink || null,
      },
      include: { lowongan: true },
    });

    return NextResponse.json({
      code: 201,
      status: 'success',
      message: 'Lamaran berhasil dikirim',
      data: lamaran,
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/lamaran error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

// GET /api/lamaran — User's own lamaran list
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;

    const lamaran = await prisma.lamaran.findMany({
      where: { userId },
      include: {
        lowongan: {
          select: {
            id: true,
            judul: true,
            perusahaan: true,
            negara: true,
            kota: true,
            tipeKontrak: true,
          },
        },
        wawancara: {
          select: { id: true, statusUser: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: lamaran,
    });
  } catch (error) {
    console.error('GET /api/lamaran error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 2: Create GET /api/lamaran/[id]**

Create `app/api/lamaran/[id]/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;

    const lamaran = await prisma.lamaran.findUnique({
      where: { id: params.id },
      include: {
        lowongan: true,
        wawancara: true,
      },
    });

    if (!lamaran) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Lamaran tidak ditemukan' },
        { status: 404 }
      );
    }

    if (lamaran.userId !== userId) {
      return NextResponse.json(
        { code: 403, status: 'error', message: 'Forbidden' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: lamaran,
    });
  } catch (error) {
    console.error('GET /api/lamaran/[id] error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 3: Verify with build**

Run: `yarn build`
Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add app/api/lamaran/
git commit -m "feat(api): add lamaran API routes (submit + list + detail)"
```

---

## Task 5: API Routes — Admin Lamaran

**Files:**
- Create: `app/api/admin/lamaran/route.ts`
- Create: `app/api/admin/lamaran/[id]/route.ts`

- [ ] **Step 1: Create GET /api/admin/lamaran**

Create `app/api/admin/lamaran/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json(
        { code: 403, status: 'error', message: 'Forbidden' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const where: any = {};
    if (search) {
      where.OR = [
        { namaLengkap: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { lowongan: { judul: { contains: search, mode: 'insensitive' } } },
      ];
    }
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      prisma.lamaran.findMany({
        where,
        include: {
          user: { select: { id: true, fullName: true, email: true, avatar: true } },
          lowongan: { select: { id: true, judul: true, perusahaan: true, negara: true, kota: true } },
          wawancara: { select: { id: true, statusUser: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lamaran.count({ where }),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/admin/lamaran error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 2: Create GET + PATCH /api/admin/lamaran/[id]**

Create `app/api/admin/lamaran/[id]/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../../auth/[...nextauth]/options';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const lamaran = await prisma.lamaran.findUnique({
      where: { id: params.id },
      include: {
        user: { select: { id: true, fullName: true, email: true, phoneNumber: true, avatar: true } },
        lowongan: true,
        wawancara: true,
      },
    });

    if (!lamaran) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Lamaran tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data: lamaran });
  } catch (error) {
    console.error('GET /api/admin/lamaran/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH — Admin update lamaran status (approve/reject)
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { status, catatanAdmin } = body;

    if (!status || !['review', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Status harus review, approved, atau rejected' },
        { status: 400 }
      );
    }

    const lamaran = await prisma.lamaran.update({
      where: { id: params.id },
      data: {
        status,
        catatanAdmin: catatanAdmin || null,
      },
      include: { lowongan: true, user: true },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: `Lamaran berhasil di-${status}`,
      data: lamaran,
    });
  } catch (error) {
    console.error('PATCH /api/admin/lamaran/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
```

- [ ] **Step 3: Verify with build**

Run: `yarn build`
Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add app/api/admin/lamaran/
git commit -m "feat(api): add admin lamaran API routes (list + detail + update status)"
```

---

## Task 6: API Routes — Wawancara (Admin Create + User Read/Confirm)

**Files:**
- Create: `app/api/admin/wawancara/route.ts`
- Create: `app/api/wawancara/route.ts`
- Create: `app/api/wawancara/[id]/route.ts`

- [ ] **Step 1: Create POST + GET /api/admin/wawancara**

Create `app/api/admin/wawancara/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

// POST — Admin create wawancara for approved lamaran
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { lamaranId, tanggal, waktu, linkZoom, catatanAdmin } = body;

    if (!lamaranId || !tanggal || !waktu || !linkZoom) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lamaran, tanggal, waktu, dan link Zoom wajib diisi' },
        { status: 400 }
      );
    }

    // Check lamaran exists and is approved
    const lamaran = await prisma.lamaran.findUnique({ where: { id: lamaranId } });
    if (!lamaran) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Lamaran tidak ditemukan' }, { status: 404 });
    }
    if (lamaran.status !== 'approved') {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lamaran harus di-approve terlebih dahulu' },
        { status: 400 }
      );
    }

    // Check no existing wawancara for this lamaran
    const existing = await prisma.wawancara.findUnique({ where: { lamaranId } });
    if (existing) {
      return NextResponse.json(
        { code: 409, status: 'error', message: 'Wawancara sudah dijadwalkan untuk lamaran ini' },
        { status: 409 }
      );
    }

    const wawancara = await prisma.wawancara.create({
      data: {
        lamaranId,
        tanggal: new Date(tanggal),
        waktu,
        linkZoom,
        catatanAdmin: catatanAdmin || null,
      },
      include: {
        lamaran: {
          include: {
            user: { select: { id: true, fullName: true, email: true } },
            lowongan: { select: { id: true, judul: true, perusahaan: true } },
          },
        },
      },
    });

    return NextResponse.json({
      code: 201,
      status: 'success',
      message: 'Jadwal wawancara berhasil dibuat',
      data: wawancara,
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/wawancara error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// GET — Admin list all wawancara
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const [data, total] = await Promise.all([
      prisma.wawancara.findMany({
        include: {
          lamaran: {
            include: {
              user: { select: { id: true, fullName: true, email: true } },
              lowongan: { select: { id: true, judul: true, perusahaan: true, negara: true } },
            },
          },
        },
        orderBy: { tanggal: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.wawancara.count(),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/admin/wawancara error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
```

- [ ] **Step 2: Create GET /api/wawancara (user's own)**

Create `app/api/wawancara/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const wawancara = await prisma.wawancara.findMany({
      where: {
        lamaran: { userId },
      },
      include: {
        lamaran: {
          include: {
            lowongan: {
              select: { id: true, judul: true, perusahaan: true, negara: true, kota: true },
            },
          },
        },
      },
      orderBy: { tanggal: 'desc' },
    });

    // Hide linkZoom unless user has approved
    const sanitized = wawancara.map((w) => ({
      ...w,
      linkZoom: w.statusUser === 'approved' ? w.linkZoom : null,
    }));

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: sanitized,
    });
  } catch (error) {
    console.error('GET /api/wawancara error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
```

- [ ] **Step 3: Create GET + PATCH /api/wawancara/[id]**

Create `app/api/wawancara/[id]/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const wawancara = await prisma.wawancara.findUnique({
      where: { id: params.id },
      include: {
        lamaran: {
          include: {
            lowongan: true,
          },
        },
      },
    });

    if (!wawancara) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Wawancara tidak ditemukan' }, { status: 404 });
    }

    if (wawancara.lamaran.userId !== userId) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: {
        ...wawancara,
        linkZoom: wawancara.statusUser === 'approved' ? wawancara.linkZoom : null,
      },
    });
  } catch (error) {
    console.error('GET /api/wawancara/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH — User approve/decline wawancara
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const existing = await prisma.wawancara.findUnique({
      where: { id: params.id },
      include: { lamaran: true },
    });

    if (!existing) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Wawancara tidak ditemukan' }, { status: 404 });
    }
    if (existing.lamaran.userId !== userId) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }
    if (existing.statusUser !== 'waiting') {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Wawancara sudah dikonfirmasi sebelumnya' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { statusUser } = body;

    if (!statusUser || !['approved', 'declined'].includes(statusUser)) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Status harus approved atau declined' },
        { status: 400 }
      );
    }

    const wawancara = await prisma.wawancara.update({
      where: { id: params.id },
      data: { statusUser },
      include: {
        lamaran: {
          include: { lowongan: { select: { judul: true, perusahaan: true } } },
        },
      },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: statusUser === 'approved'
        ? 'Wawancara berhasil dikonfirmasi'
        : 'Wawancara berhasil ditolak',
      data: {
        ...wawancara,
        linkZoom: statusUser === 'approved' ? wawancara.linkZoom : null,
      },
    });
  } catch (error) {
    console.error('PATCH /api/wawancara/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
```

- [ ] **Step 4: Verify with build**

Run: `yarn build`
Expected: Build succeeds.

- [ ] **Step 5: Commit**

```bash
git add app/api/admin/wawancara/ app/api/wawancara/
git commit -m "feat(api): add wawancara API routes (admin create + user list/detail/confirm)"
```

---

## Task 7: Frontend — Connect Lowongan to Real API

**Files:**
- Modify: `hooks/lowongan-diluar/type.d.ts`
- Modify: `hooks/lowongan-diluar/api.ts`
- Modify: `hooks/lowongan-diluar/hook.ts`
- Modify: `modules/lowongan-diluar/module.tsx`

- [ ] **Step 1: Update lowongan types to match Prisma model**

Replace `hooks/lowongan-diluar/type.d.ts` with:

```typescript
export type TLowonganDiluar = {
  id: string;
  judul: string;
  perusahaan: string;
  negara: string;
  kota: string;
  gajiMin: number;
  gajiMax: number;
  mataUang: string;
  tipeKontrak: string;
  status: string;
  logoPerusahaan: string | null;
  deskripsi: string;
  deskripsiLengkap: string | null;
  tanggungjawab: string[];
  kualifikasi: string[];
  benefit: string[];
  deadline: string;
  kategori: string;
  createdAt: string;
  updatedAt: string;
};

export type TLowonganDiluarResponse = {
  code: number;
  status: string;
  message: string;
  data: TLowonganDiluar[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export type TLowonganDiluarDetailResponse = {
  code: number;
  status: string;
  message: string;
  data: TLowonganDiluar;
};
```

- [ ] **Step 2: Replace mock API with real calls**

Replace `hooks/lowongan-diluar/api.ts` with:

```typescript
import { api } from '@/config/api/apiConfig';
import { TLowonganDiluarResponse, TLowonganDiluarDetailResponse } from './type';

export const getLowonganDiluarList = async (params?: {
  search?: string;
  negara?: string;
  tipe_kontrak?: string;
  status?: string;
  page?: number;
  limit?: number;
}): Promise<TLowonganDiluarResponse> => {
  const { data } = await api.get('/lowongan', { params });
  return data;
};

export const getLowonganDiluarDetail = async (id: string): Promise<TLowonganDiluarDetailResponse> => {
  const { data } = await api.get(`/lowongan/${id}`);
  return data;
};
```

- [ ] **Step 3: Add detail hook**

Replace `hooks/lowongan-diluar/hook.ts` with:

```typescript
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TLowonganDiluarResponse, TLowonganDiluarDetailResponse } from './type';
import { getLowonganDiluarList, getLowonganDiluarDetail } from './api';

export const useLowonganDiluarList = (params?: {
  search?: string;
  negara?: string;
  tipe_kontrak?: string;
  status?: string;
  page?: number;
  limit?: number;
}): UseQueryResult<TLowonganDiluarResponse> =>
  useQuery({
    queryKey: ['get-lowongan-diluar', params],
    queryFn: async () => await getLowonganDiluarList(params),
  });

export const useLowonganDiluarDetail = (id: string): UseQueryResult<TLowonganDiluarDetailResponse> =>
  useQuery({
    queryKey: ['get-lowongan-diluar-detail', id],
    queryFn: async () => await getLowonganDiluarDetail(id),
    enabled: !!id,
  });
```

- [ ] **Step 4: Update lowongan list module to fetch from API**

In `modules/lowongan-diluar/module.tsx`, replace the import and data usage:

Replace:
```typescript
import {
  DUMMY_LOWONGAN_DILUAR,
  TNegara,
  TKontrak,
  TStatus,
} from '../../hooks/lowongan-diluar/constant';
```

With:
```typescript
import { useLowonganDiluarList } from '../../hooks/lowongan-diluar/hook';
```

Replace the `filteredData` useMemo (line ~33) and add query hook at the top of the component. The module currently does client-side filtering on `DUMMY_LOWONGAN_DILUAR`. Replace with server-side filtering via the hook, keeping the same filter UI. The exact changes depend on the full module but the core pattern is:

```typescript
const { data: response, isLoading } = useLowonganDiluarList({
  search,
  negara: filterNegara === 'Semua' ? undefined : filterNegara,
  tipe_kontrak: filterKontrak === 'Semua' ? undefined : filterKontrak,
  status: filterStatus === 'Semua' ? undefined : filterStatus,
  page: currentPage,
  limit: ITEMS_PER_PAGE,
});

const lowonganList = response?.data || [];
const totalPages = response?.meta?.totalPages || 1;
```

Keep the existing filter type constants (`TNegara`, `TKontrak`, etc.) in `constant.ts` for filter options — they are still useful for the filter UI dropdowns.

- [ ] **Step 5: Verify with build**

Run: `yarn build`
Expected: Build succeeds.

- [ ] **Step 6: Commit**

```bash
git add hooks/lowongan-diluar/ modules/lowongan-diluar/module.tsx
git commit -m "feat(lowongan): connect lowongan list to real API"
```

---

## Task 8: Frontend — Connect Lamaran (Apply + Riwayat) to Real API

**Files:**
- Modify: `hooks/lowongan-diluar/api.ts` — add lamaran API functions
- Modify: `hooks/lowongan-diluar/hook.ts` — add lamaran hooks
- Modify: `modules/lowongan-diluar/apply/module.tsx` — POST to API
- Modify: `modules/lowongan-diluar/riwayat/index.tsx` — fetch from API
- Modify: `modules/lowongan-diluar/riwayat/detail.tsx` — fetch from API

- [ ] **Step 1: Add lamaran API functions**

Append to `hooks/lowongan-diluar/api.ts`:

```typescript
// Lamaran API
export const submitLamaran = async (data: {
  lowonganId: string;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  cvFileName: string;
  portfolioLink?: string;
  suratLamaranFileName?: string;
  suratLamaranLink?: string;
}): Promise<any> => {
  const { data: response } = await api.post('/lamaran', data);
  return response;
};

export const getLamaranList = async (): Promise<any> => {
  const { data } = await api.get('/lamaran');
  return data;
};

export const getLamaranDetail = async (id: string): Promise<any> => {
  const { data } = await api.get(`/lamaran/${id}`);
  return data;
};
```

- [ ] **Step 2: Add lamaran hooks**

Append to `hooks/lowongan-diluar/hook.ts`:

```typescript
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { submitLamaran, getLamaranList, getLamaranDetail } from './api';

export const useSubmitLamaran = (): UseMutationResult<any, Error, Parameters<typeof submitLamaran>[0]> =>
  useMutation({
    mutationKey: ['submit-lamaran'],
    mutationFn: submitLamaran,
  });

export const useLamaranList = (): UseQueryResult<any> =>
  useQuery({
    queryKey: ['get-lamaran-list'],
    queryFn: getLamaranList,
  });

export const useLamaranDetail = (id: string): UseQueryResult<any> =>
  useQuery({
    queryKey: ['get-lamaran-detail', id],
    queryFn: () => getLamaranDetail(id),
    enabled: !!id,
  });
```

- [ ] **Step 3: Update apply module to POST to API**

In `modules/lowongan-diluar/apply/module.tsx`:

Replace the `saveLamaran` import with the hook:
```typescript
import { useSubmitLamaran } from '../../../hooks/lowongan-diluar/hook';
```

Replace the `handleSubmit` function body. Instead of calling `saveLamaran()` to localStorage, call the mutation:
```typescript
const submitMutation = useSubmitLamaran();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.coverLetterFile && !formData.coverLetterLink) {
    alert('Harap upload file surat lamaran atau masukkan link surat lamaran');
    return;
  }

  setIsSubmitting(true);

  try {
    await submitMutation.mutateAsync({
      lowonganId: data.id,
      namaLengkap: formData.fullName,
      email: formData.email,
      nomorTelepon: formData.phone,
      cvFileName: formData.resume?.name || 'CV.pdf',
      portfolioLink: formData.portfolio || undefined,
      suratLamaranFileName: formData.coverLetterFile?.name || undefined,
      suratLamaranLink: formData.coverLetterLink || undefined,
    });

    const params = new URLSearchParams({
      job: data.judul,
      company: data.perusahaan,
    });
    router.push(`/lowongan-diluar/apply/success?${params.toString()}`);
  } catch (error: any) {
    alert(error.response?.data?.message || 'Gagal mengirim lamaran');
  } finally {
    setIsSubmitting(false);
  }
};
```

Remove the `saveLamaran` import from `../../../hooks/lowongan-diluar/storage`.

- [ ] **Step 4: Update riwayat module to fetch from API**

In `modules/lowongan-diluar/riwayat/index.tsx`:

Replace the `getLamaranList` import from `storage` with the hook:
```typescript
import { useLamaranList } from '../../../hooks/lowongan-diluar/hook';
```

Replace the `useEffect` + `useState` for loading from localStorage with:
```typescript
const { data: response, isLoading } = useLamaranList();
const lamaranList = response?.data || [];
```

- [ ] **Step 5: Update riwayat detail module similarly**

In `modules/lowongan-diluar/riwayat/detail.tsx`, replace localStorage reads with `useLamaranDetail(id)` hook.

- [ ] **Step 6: Verify with build**

Run: `yarn build`
Expected: Build succeeds.

- [ ] **Step 7: Commit**

```bash
git add hooks/lowongan-diluar/ modules/lowongan-diluar/
git commit -m "feat(lamaran): connect apply + riwayat to real API, remove localStorage"
```

---

## Task 9: Frontend — Connect Wawancara Persetujuan to Real API

**Files:**
- Modify: `hooks/wawancara-persetujuan/type.d.ts`
- Modify: `hooks/wawancara-persetujuan/api.ts`
- Modify: `hooks/wawancara-persetujuan/hook.ts`
- Modify: `modules/wawancara-persetujuan/module.tsx`
- Modify: `modules/wawancara-persetujuan/detail/index.tsx`
- Modify: `modules/wawancara-persetujuan/konfirmasi/index.tsx`

- [ ] **Step 1: Update wawancara types**

Replace `hooks/wawancara-persetujuan/type.d.ts` with:

```typescript
export type TWawancaraPersetujuanItem = {
  id: string;
  lamaranId: string;
  tanggal: string;
  waktu: string;
  linkZoom: string | null;
  statusUser: 'waiting' | 'approved' | 'declined';
  catatanAdmin: string | null;
  createdAt: string;
  updatedAt: string;
  lamaran: {
    id: string;
    namaLengkap: string;
    lowongan: {
      id: string;
      judul: string;
      perusahaan: string;
      negara: string;
      kota: string;
    };
  };
};

export type TWawancaraPersetujuanResponse = {
  code: number;
  status: string;
  message: string;
  data: TWawancaraPersetujuanItem[];
};

export type TWawancaraPersetujuanDetailResponse = {
  code: number;
  status: string;
  message: string;
  data: TWawancaraPersetujuanItem;
};
```

- [ ] **Step 2: Replace mock API with real calls**

Replace `hooks/wawancara-persetujuan/api.ts` with:

```typescript
import { api } from '@/config/api/apiConfig';
import { TWawancaraPersetujuanResponse, TWawancaraPersetujuanDetailResponse } from './type';

export const getWawancaraPersetujuanList = async (): Promise<TWawancaraPersetujuanResponse> => {
  const { data } = await api.get('/wawancara');
  return data;
};

export const getWawancaraPersetujuanDetail = async (id: string): Promise<TWawancaraPersetujuanDetailResponse> => {
  const { data } = await api.get(`/wawancara/${id}`);
  return data;
};

export const confirmWawancara = async (id: string, statusUser: 'approved' | 'declined'): Promise<TWawancaraPersetujuanDetailResponse> => {
  const { data } = await api.patch(`/wawancara/${id}`, { statusUser });
  return data;
};
```

- [ ] **Step 3: Update wawancara hooks**

Replace `hooks/wawancara-persetujuan/hook.ts` with:

```typescript
import { useQuery, useMutation, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { TWawancaraPersetujuanResponse, TWawancaraPersetujuanDetailResponse } from './type';
import { getWawancaraPersetujuanList, getWawancaraPersetujuanDetail, confirmWawancara } from './api';

export const useWawancaraPersetujuanList = (): UseQueryResult<TWawancaraPersetujuanResponse> =>
  useQuery({
    queryKey: ['get-wawancara-persetujuan'],
    queryFn: getWawancaraPersetujuanList,
  });

export const useWawancaraPersetujuanDetail = (id: string): UseQueryResult<TWawancaraPersetujuanDetailResponse> =>
  useQuery({
    queryKey: ['get-wawancara-persetujuan-detail', id],
    queryFn: () => getWawancaraPersetujuanDetail(id),
    enabled: !!id,
  });

export const useConfirmWawancara = (): UseMutationResult<
  TWawancaraPersetujuanDetailResponse,
  Error,
  { id: string; statusUser: 'approved' | 'declined' }
> =>
  useMutation({
    mutationKey: ['confirm-wawancara'],
    mutationFn: ({ id, statusUser }) => confirmWawancara(id, statusUser),
  });
```

- [ ] **Step 4: Update wawancara list module**

In `modules/wawancara-persetujuan/module.tsx`, replace `WAWANCARA_DATA` constant import with the hook:

```typescript
import { useWawancaraPersetujuanList } from '../../hooks/wawancara-persetujuan/hook';
```

Replace the direct constant usage with:
```typescript
const { data: response, isLoading } = useWawancaraPersetujuanList();
const wawancaraData = response?.data || [];

const filteredData = wawancaraData.filter((item) => {
  const matchStatus = statusFilter === 'all' || item.statusUser === statusFilter;
  return matchStatus;
});
```

Update the card rendering to use new field names (`item.lamaran.lowongan.perusahaan` instead of `item.namaPerusahaan`, etc.).

- [ ] **Step 5: Update wawancara detail module**

In `modules/wawancara-persetujuan/detail/index.tsx`, replace `WAWANCARA_DATA.find()` with the hook:

```typescript
import { useWawancaraPersetujuanDetail } from '../../../hooks/wawancara-persetujuan/hook';
```

Replace:
```typescript
const wawancara = WAWANCARA_DATA.find((item) => item.id === id);
```
With:
```typescript
const { data: response, isLoading } = useWawancaraPersetujuanDetail(id);
const wawancara = response?.data;
```

- [ ] **Step 6: Update konfirmasi module to use approve/decline API**

In `modules/wawancara-persetujuan/konfirmasi/index.tsx`, replace the entire form-based confirmation with approve/decline buttons:

Replace `WAWANCARA_DATA` import with hooks:
```typescript
import { useWawancaraPersetujuanDetail, useConfirmWawancara } from '../../../hooks/wawancara-persetujuan/hook';
```

Replace the form submission logic with:
```typescript
const { data: response, isLoading } = useWawancaraPersetujuanDetail(id);
const wawancara = response?.data;
const confirmMutation = useConfirmWawancara();

const handleConfirm = async (statusUser: 'approved' | 'declined') => {
  setIsSubmitting(true);
  try {
    const result = await confirmMutation.mutateAsync({ id, statusUser });
    setIsSuccess(true);
    // If approved, show the zoom link from the response
    if (statusUser === 'approved' && result.data.linkZoom) {
      // Display the zoom link
    }
  } catch (error: any) {
    alert(error.response?.data?.message || 'Gagal mengonfirmasi wawancara');
  } finally {
    setIsSubmitting(false);
  }
};
```

Replace the form with two buttons: "Setuju & Konfirmasi" (calls `handleConfirm('approved')`) and "Tolak" (calls `handleConfirm('declined')`). After approval, display the Zoom link prominently.

- [ ] **Step 7: Verify with build**

Run: `yarn build`
Expected: Build succeeds.

- [ ] **Step 8: Commit**

```bash
git add hooks/wawancara-persetujuan/ modules/wawancara-persetujuan/
git commit -m "feat(wawancara): connect wawancara persetujuan to real API with approve/decline flow"
```

---

## Task 10: Cleanup — Remove Dead Mock Code

**Files:**
- Modify: `hooks/lowongan-diluar/storage.ts` — delete file
- Modify: `hooks/wawancara-persetujuan/constant.ts` — delete file (no longer used)

- [ ] **Step 1: Remove localStorage storage helper**

Delete `hooks/lowongan-diluar/storage.ts` — no longer needed since lamaran is stored in DB.

- [ ] **Step 2: Remove wawancara mock constant**

Delete `hooks/wawancara-persetujuan/constant.ts` — data now comes from API.

- [ ] **Step 3: Check for remaining imports of deleted files**

Run:
```bash
grep -r "lowongan-diluar/storage" hooks/ modules/ app/ --include="*.ts" --include="*.tsx"
grep -r "wawancara-persetujuan/constant" hooks/ modules/ app/ --include="*.ts" --include="*.tsx"
```

Fix any remaining imports.

- [ ] **Step 4: Keep `hooks/lowongan-diluar/constant.ts`**

This file still has useful constants for filter options (`NEGARA_OPTIONS`, `KONTRAK_OPTIONS`, `formatGaji`, `ILowonganDiluar` interface) and is used by the detail/apply pages. Keep it but remove the `DUMMY_LOWONGAN_DILUAR` array and `getLowonganById` function since data comes from API now.

- [ ] **Step 5: Verify with build**

Run: `yarn build`
Expected: Build succeeds with no dead import errors.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: remove dead mock code (localStorage storage, wawancara constants)"
```

---

## Task 11: Final Verification

- [ ] **Step 1: Run full build**

Run: `yarn build`
Expected: Build succeeds clean.

- [ ] **Step 2: Manual test flow**

Start dev server: `yarn dev`

Test the full flow:
1. Go to `/lowongan-diluar` — should see 9 lowongan from DB
2. Click a lowongan — detail page loads from API
3. Click "Lamar" — fill form, submit → should save to DB
4. Go to `/lowongan-diluar/riwayat` — should see lamaran from DB
5. Login as admin → go to admin panel → should see lamaran in admin
6. Admin approves lamaran → creates wawancara with Zoom link
7. User goes to `/wawancara-persetujuan` — sees scheduled wawancara
8. User clicks approve → Zoom link appears

- [ ] **Step 3: Final commit if any fixes needed**

```bash
git add -A
git commit -m "fix: final adjustments for lowongan-wawancara pipeline"
```
