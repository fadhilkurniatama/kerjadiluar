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
      deskripsiLengkap: 'LINE Corporation mencari UI/UX Designer kreatif untuk merancang pengalaman pengguna yang intuitif dan menarik.',
      tanggungjawab: ['Merancang user interface yang menarik dan user-friendly', 'Melakukan user research dan usability testing', 'Membuat wireframe, prototype, dan mockup high-fidelity', 'Berkolaborasi dengan product manager dan developer', 'Mengembangkan dan memelihara design system', 'Menganalisis user feedback dan data analytics untuk improvement'],
      kualifikasi: ['Minimal 2 tahun pengalaman sebagai UI/UX Designer', 'Portfolio yang menunjukkan kemampuan desain mobile dan web', 'Mahir menggunakan Figma, Sketch, atau Adobe XD', 'Pemahaman tentang design thinking dan user-centered design', 'Kemampuan komunikasi visual yang baik', 'Bahasa Inggris aktif (lisan dan tulisan)'],
      benefit: ['Gaji menarik dengan annual bonus', 'Comprehensive health insurance', 'Visa sponsorship dan relokasi support', 'Kursus bahasa Jepang', 'Lingkungan kerja kreatif dan kolaboratif', 'Career development program'],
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
      deskripsiLengkap: 'Sony Group sedang mencari Backend Developer yang berpengalaman untuk mengembangkan dan memelihara sistem backend untuk platform streaming.',
      tanggungjawab: ['Mengembangkan RESTful API dan microservices menggunakan Node.js', 'Merancang dan mengoptimalkan database architecture', 'Implementasi security best practices', 'Monitoring dan troubleshooting production issues', 'Menulis unit test dan integration test', 'Dokumentasi teknis dan API documentation'],
      kualifikasi: ['Minimal 3 tahun pengalaman dengan Node.js', 'Pengalaman dengan Express.js, NestJS, atau framework sejenis', 'Strong knowledge tentang database (PostgreSQL, MongoDB)', 'Familiar dengan Docker, Kubernetes, dan CI/CD', 'Pengalaman dengan cloud platform (AWS, GCP, atau Azure)', 'Kemampuan problem-solving yang kuat'],
      benefit: ['Salary package yang sangat kompetitif', 'Full health and dental insurance', 'Work visa sponsorship', 'Relocation allowance', 'Flexible working arrangement', 'Latest tech equipment'],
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
      deskripsiLengkap: 'Kakao Corp mencari Data Analyst untuk menganalisis perilaku pengguna dan memberikan insights yang actionable.',
      tanggungjawab: ['Menganalisis data pengguna dan user behavior', 'Membuat dashboard dan visualisasi data', 'Melakukan A/B testing dan experiment analysis', 'Memberikan insights dan rekomendasi berbasis data', 'Berkolaborasi dengan product team untuk data-driven decisions', 'Membuat laporan analisis berkala'],
      kualifikasi: ['Minimal 2 tahun pengalaman sebagai Data Analyst', 'Mahir menggunakan SQL dan Python/R', 'Pengalaman dengan tools visualisasi (Tableau, Power BI)', 'Pemahaman tentang statistical analysis', 'Strong analytical dan problem-solving skills', 'Kemampuan komunikasi yang baik dalam bahasa Inggris'],
      benefit: ['Competitive salary dengan performance bonus', 'Health insurance coverage', 'Visa sponsorship', 'Korean language classes', 'Modern office di pusat Seoul', 'Professional development opportunities'],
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
      deskripsiLengkap: 'Samsung Electronics mencari Mobile Developer untuk mengembangkan aplikasi mobile inovatif.',
      tanggungjawab: ['Mengembangkan aplikasi mobile menggunakan Flutter', 'Implementasi fitur baru sesuai requirement', 'Optimasi performa aplikasi', 'Bug fixing dan maintenance', 'Integrasi dengan native modules jika diperlukan', 'Code review dan mentoring junior developers'],
      kualifikasi: ['Minimal 2 tahun pengalaman dengan Flutter', 'Pemahaman kuat tentang Dart programming language', 'Pengalaman dengan state management (Provider, Riverpod, Bloc)', 'Familiar dengan native development (Android/iOS) adalah plus', 'Pengalaman dengan Git dan agile methodology', 'Portfolio aplikasi yang sudah dipublish'],
      benefit: ['Excellent compensation package', 'Comprehensive insurance', 'Work visa dan relocation support', 'Latest Samsung devices', 'Training dan certification programs', 'International work environment'],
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
      deskripsiLengkap: 'Naver Corporation mencari Marketing Specialist untuk mengelola dan mengeksekusi strategi pemasaran digital.',
      tanggungjawab: ['Merencanakan dan mengeksekusi kampanye marketing digital', 'Mengelola social media channels', 'Analisis performa kampanye dan ROI', 'Koordinasi dengan tim kreatif untuk konten marketing', 'Market research dan competitor analysis', 'Budget management dan reporting'],
      kualifikasi: ['Minimal 2 tahun pengalaman di digital marketing', 'Pemahaman tentang SEO, SEM, dan social media marketing', 'Pengalaman dengan Google Analytics dan marketing tools', 'Kreatif dan up-to-date dengan trend digital', 'Excellent communication skills (Indonesia & English)', 'Familiar dengan pasar Indonesia adalah nilai plus'],
      benefit: ['Competitive contract salary', 'Health insurance', 'Visa support', 'Flexible working hours', 'Exposure to international market', 'Potential for permanent position'],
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
      deskripsiLengkap: 'Fujitsu Limited mencari DevOps Engineer untuk mengelola infrastruktur cloud dan mengimplementasikan best practices.',
      tanggungjawab: ['Mengelola dan maintain cloud infrastructure (AWS/Azure)', 'Implementasi dan optimasi CI/CD pipeline', 'Monitoring system performance dan availability', 'Automation menggunakan Infrastructure as Code', 'Security implementation dan compliance', 'Incident response dan troubleshooting'],
      kualifikasi: ['Minimal 3 tahun pengalaman sebagai DevOps Engineer', 'Expert dengan Docker, Kubernetes, dan container orchestration', 'Pengalaman dengan Terraform, Ansible, atau tools IaC lainnya', 'Strong knowledge tentang Linux/Unix systems', 'Familiar dengan monitoring tools (Prometheus, Grafana)', 'Scripting skills (Bash, Python)'],
      benefit: ['High salary package', 'Premium health insurance', 'Visa dan relocation package', 'Professional certifications support', 'Work-life balance', 'Career advancement opportunities'],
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
      deskripsiLengkap: 'LG Electronics mencari Content Creator yang memahami pasar Indonesia untuk membuat konten engaging.',
      tanggungjawab: ['Membuat konten kreatif untuk social media (Instagram, TikTok, YouTube)', 'Merencanakan content calendar', 'Shooting dan editing video/foto produk', 'Engage dengan audience dan community management', 'Analisis performa konten', 'Kolaborasi dengan marketing team'],
      kualifikasi: ['Minimal 1 tahun pengalaman sebagai content creator', 'Portfolio konten yang menarik', 'Mahir video editing (Adobe Premiere, Final Cut, CapCut)', 'Pemahaman tentang social media trends', 'Native Indonesian speaker', 'Kreatif dan passionate tentang content creation'],
      benefit: ['Flexible part-time schedule', 'Competitive hourly rate', 'Latest LG products untuk konten', 'Creative freedom', 'Networking opportunities', 'Potential untuk full-time position'],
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
      deskripsiLengkap: 'Toyota Motor Corporation mencari QA Engineer untuk memastikan kualitas software automotive.',
      tanggungjawab: ['Melakukan manual dan automated testing', 'Membuat test plan dan test cases', 'Bug tracking dan reporting', 'Regression testing', 'Kolaborasi dengan development team', 'Quality assurance documentation'],
      kualifikasi: ['Minimal 2 tahun pengalaman sebagai QA Engineer', 'Pengalaman dengan automated testing tools (Selenium, Cypress)', 'Pemahaman tentang software testing methodologies', 'Detail-oriented dan analytical thinking', 'Familiar dengan Agile/Scrum', 'Bahasa Inggris business level'],
      benefit: ['Competitive salary', 'Full insurance coverage', 'Visa sponsorship', 'Company car benefit', 'Training programs', 'Stable career di perusahaan global'],
      deadline: new Date('2025-03-10'),
      kategori: 'Teknologi',
    },
  ];

  for (const lowongan of lowonganData) {
    await prisma.lowongan.create({ data: lowongan });
    console.log(`  ✅ Lowongan: ${lowongan.judul} @ ${lowongan.perusahaan}`);
  }

  // === PROGRAM PERSIAPAN ===
  const programData = [
    {
      name: 'Persiapan Bahasa Jepang Level N4',
      description: 'Pelajari bahasa Jepang tingkat lanjut untuk persiapan kerja di berbagai sektor industri di Jepang.',
      duration: '3 Bulan',
      category: 'bahasa',
      level: 'Menengah',
      moduleCount: 12,
      isFree: false,
      thumbnail: '/images/kerjadiluar/landingPage/HeroSection/section_gambar1.png',
    },
    {
      name: 'Percakapan Bahasa Korea Sehari-hari',
      description: 'Kuasai percakapan dasar hingga menengah bahasa Korea untuk bekal kerja di Korea Selatan.',
      duration: '2 Bulan',
      category: 'bahasa',
      level: 'Pemula',
      moduleCount: 8,
      isFree: true,
      thumbnail: '/images/kerjadiluar/landingPage/invitation/poster-1.png',
    },
    {
      name: 'Teknisi Manufaktur Dasar',
      description: 'Pelatihan skill teknis manufaktur untuk memenuhi standar kerja luar negeri, mulai dari pengoperasian mesin hingga Quality Control.',
      duration: '2 Bulan',
      category: 'teknis',
      level: 'Pemula',
      moduleCount: 8,
      isFree: true,
      thumbnail: '/images/kerjadiluar/landingPage/competency/competency-image-1.png',
    },
    {
      name: 'Sistem Mekatronika & Otomasi',
      description: 'Pelajari dasar-dasar sistem otomasi industri yang banyak dibutuhkan di pabrik-pabrik Jepang.',
      duration: '3 Bulan',
      category: 'teknis',
      level: 'Menengah',
      moduleCount: 10,
      isFree: false,
      thumbnail: '/images/kerjadiluar/landingPage/competency/competency-image-2.png',
    },
    {
      name: 'Komunikasi Lintas Budaya',
      description: 'Pahami etika komunikasi dan budaya kerja di negara tujuan agar Anda siap beradaptasi dengan lingkungan baru.',
      duration: '1 Bulan',
      category: 'softskill',
      level: 'Menengah',
      moduleCount: 4,
      isFree: true,
      thumbnail: '/images/kerjadiluar/landingPage/invitation/keterampilan-1.png',
    },
    {
      name: 'Etos Kerja & Adaptasi Budaya',
      description: 'Pelajari etos kerja dan cara beradaptasi dengan budaya kerja di Jepang dan Korea Selatan.',
      duration: '1 Bulan',
      category: 'softskill',
      level: 'Pemula',
      moduleCount: 5,
      isFree: true,
      thumbnail: '/images/kerjadiluar/landingPage/invitation/keterampilan-2.png',
    },
  ];

  for (const program of programData) {
    await prisma.programPersiapan.create({ data: program });
    console.log(`  ✅ Program: ${program.name}`);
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
