export type TKontrak = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type TStatus = 'open' | 'closed';
export type TNegara = 'Jepang' | 'Korea';

export interface ILowonganDiluar {
  id: string;
  judul: string;
  perusahaan: string;
  negara: TNegara;
  kota: string;
  gaji_min: number;
  gaji_max: number;
  mata_uang: string;
  tipe_kontrak: TKontrak;
  status: TStatus;
  logo_perusahaan?: string;
  deskripsi: string;
  deskripsi_lengkap?: string;
  tanggung_jawab?: string[];
  kualifikasi?: string[];
  benefit?: string[];
  deadline: string;
  kategori: string;
}

export const DUMMY_LOWONGAN_DILUAR: ILowonganDiluar[] = [
  {
    id: '1',
    judul: 'Software Engineer (React)',
    perusahaan: 'Rakuten Inc.',
    negara: 'Jepang',
    kota: 'Tokyo',
    gaji_min: 300000,
    gaji_max: 500000,
    mata_uang: 'JPY',
    tipe_kontrak: 'Full-time',
    status: 'open',
    deskripsi:
      'Bergabunglah dengan tim engineering Rakuten untuk membangun produk e-commerce berskala global.',
    deskripsi_lengkap:
      'Kami mencari Software Engineer berpengalaman untuk bergabung dengan tim pengembangan produk e-commerce kami. Anda akan bekerja dengan teknologi terkini dan berkontribusi dalam membangun platform yang digunakan oleh jutaan pengguna di seluruh dunia.',
    tanggung_jawab: [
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
    deadline: '2025-04-30',
    kategori: 'Teknologi',
  },
  {
    id: '2',
    judul: 'UI/UX Designer',
    perusahaan: 'LINE Corporation',
    negara: 'Jepang',
    kota: 'Osaka',
    gaji_min: 280000,
    gaji_max: 420000,
    mata_uang: 'JPY',
    tipe_kontrak: 'Full-time',
    status: 'open',
    deskripsi:
      'Desain pengalaman pengguna untuk aplikasi pesan LINE yang digunakan jutaan orang di Asia.',
    deskripsi_lengkap:
      'LINE Corporation mencari UI/UX Designer kreatif untuk merancang pengalaman pengguna yang intuitif dan menarik. Anda akan bekerja pada produk yang digunakan oleh lebih dari 200 juta pengguna aktif di seluruh Asia.',
    tanggung_jawab: [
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
    deadline: '2025-05-15',
    kategori: 'Desain',
  },
  {
    id: '3',
    judul: 'Backend Developer (Node.js)',
    perusahaan: 'Sony Group',
    negara: 'Jepang',
    kota: 'Tokyo',
    gaji_min: 350000,
    gaji_max: 600000,
    mata_uang: 'JPY',
    tipe_kontrak: 'Full-time',
    status: 'open',
    deskripsi:
      'Kembangkan sistem backend untuk platform hiburan digital Sony di pasar global.',
    deskripsi_lengkap:
      'Sony Group sedang mencari Backend Developer yang berpengalaman untuk mengembangkan dan memelihara sistem backend untuk platform streaming musik dan video kami yang digunakan secara global.',
    tanggung_jawab: [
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
    deadline: '2025-04-20',
    kategori: 'Teknologi',
  },
  {
    id: '4',
    judul: 'Data Analyst',
    perusahaan: 'Kakao Corp.',
    negara: 'Korea',
    kota: 'Seoul',
    gaji_min: 3500000,
    gaji_max: 5500000,
    mata_uang: 'KRW',
    tipe_kontrak: 'Full-time',
    status: 'open',
    deskripsi:
      'Analisis data pengguna untuk platform Kakao Talk dan layanan digital lainnya.',
    deskripsi_lengkap:
      'Kakao Corp mencari Data Analyst untuk menganalisis perilaku pengguna dan memberikan insights yang actionable untuk meningkatkan produk dan layanan kami.',
    tanggung_jawab: [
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
    deadline: '2025-05-01',
    kategori: 'Data',
  },
  {
    id: '5',
    judul: 'Mobile Developer (Flutter)',
    perusahaan: 'Samsung Electronics',
    negara: 'Korea',
    kota: 'Suwon',
    gaji_min: 4000000,
    gaji_max: 6500000,
    mata_uang: 'KRW',
    tipe_kontrak: 'Full-time',
    status: 'open',
    deskripsi:
      'Kembangkan aplikasi mobile cross-platform untuk perangkat Samsung terbaru.',
    deskripsi_lengkap:
      'Samsung Electronics mencari Mobile Developer untuk mengembangkan aplikasi mobile inovatif yang akan digunakan pada perangkat Samsung Galaxy di seluruh dunia.',
    tanggung_jawab: [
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
    deadline: '2025-04-25',
    kategori: 'Teknologi',
  },
  {
    id: '6',
    judul: 'Marketing Specialist',
    perusahaan: 'Naver Corporation',
    negara: 'Korea',
    kota: 'Seongnam',
    gaji_min: 3000000,
    gaji_max: 4500000,
    mata_uang: 'KRW',
    tipe_kontrak: 'Contract',
    status: 'open',
    deskripsi:
      'Kelola kampanye pemasaran digital untuk mesin pencari Naver di pasar Asia Tenggara.',
    deskripsi_lengkap:
      'Naver Corporation mencari Marketing Specialist untuk mengelola dan mengeksekusi strategi pemasaran digital di pasar Asia Tenggara, khususnya Indonesia.',
    tanggung_jawab: [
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
    deadline: '2025-05-10',
    kategori: 'Marketing',
  },
  {
    id: '7',
    judul: 'DevOps Engineer',
    perusahaan: 'Fujitsu Limited',
    negara: 'Jepang',
    kota: 'Tokyo',
    gaji_min: 400000,
    gaji_max: 650000,
    mata_uang: 'JPY',
    tipe_kontrak: 'Full-time',
    status: 'closed',
    deskripsi:
      'Kelola infrastruktur cloud dan CI/CD pipeline untuk layanan enterprise Fujitsu.',
    deskripsi_lengkap:
      'Fujitsu Limited mencari DevOps Engineer untuk mengelola infrastruktur cloud dan mengimplementasikan best practices dalam deployment automation.',
    tanggung_jawab: [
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
    deadline: '2025-03-15',
    kategori: 'Teknologi',
  },
  {
    id: '8',
    judul: 'Content Creator (Indonesian Market)',
    perusahaan: 'LG Electronics',
    negara: 'Korea',
    kota: 'Seoul',
    gaji_min: 2800000,
    gaji_max: 4000000,
    mata_uang: 'KRW',
    tipe_kontrak: 'Part-time',
    status: 'open',
    deskripsi:
      'Buat konten kreatif untuk pasar Indonesia dan Asia Tenggara di platform LG Electronics.',
    deskripsi_lengkap:
      'LG Electronics mencari Content Creator yang memahami pasar Indonesia untuk membuat konten engaging di berbagai platform digital.',
    tanggung_jawab: [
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
    deadline: '2025-06-01',
    kategori: 'Kreatif',
  },
  {
    id: '9',
    judul: 'Quality Assurance Engineer',
    perusahaan: 'Toyota Motor Corp.',
    negara: 'Jepang',
    kota: 'Nagoya',
    gaji_min: 320000,
    gaji_max: 480000,
    mata_uang: 'JPY',
    tipe_kontrak: 'Full-time',
    status: 'closed',
    deskripsi:
      'Pastikan kualitas software untuk sistem navigasi dan hiburan kendaraan Toyota.',
    deskripsi_lengkap:
      'Toyota Motor Corporation mencari QA Engineer untuk memastikan kualitas software automotive yang digunakan pada kendaraan Toyota di seluruh dunia.',
    tanggung_jawab: [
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
    deadline: '2025-03-10',
    kategori: 'Teknologi',
  },
];

export const NEGARA_OPTIONS: TNegara[] = ['Jepang', 'Korea'];

export const KONTRAK_OPTIONS: TKontrak[] = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
];

export const formatGaji = (
  gaji_min: number,
  gaji_max: number,
  mata_uang: string
): string => {
  const formatter = new Intl.NumberFormat('id-ID');
  return `${mata_uang} ${formatter.format(gaji_min)} - ${formatter.format(
    gaji_max
  )}`;
};

export const getLowonganById = (id: string): ILowonganDiluar | undefined => {
  return DUMMY_LOWONGAN_DILUAR.find((lowongan) => lowongan.id === id);
};
