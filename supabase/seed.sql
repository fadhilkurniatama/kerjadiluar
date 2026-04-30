-- ============================================================
-- Kerjadiluar — Seed Data
-- Generated from mock constant files
-- Run AFTER schema.sql
-- ============================================================

-- ════════════════════════════════════════════════════════════
-- USERS
-- ════════════════════════════════════════════════════════════
INSERT INTO users (id, email, full_name, user_name, password, gender, phone_number, role, status) VALUES
  ('00000000-0000-0000-0000-000000000001', 'budi@kerjadiluar.id',   'Budi Santoso',       'budi',   '$2a$10$rQEY0tKMg0wO4bLOCDmXL.VLkn1oGfp8tY6aWRKZ5RCmXxqHKGKWe', 'male',   '081234567801', 'user',       'active'),
  ('00000000-0000-0000-0000-000000000002', 'siti@kerjadiluar.id',   'Siti Rahayu',        'siti',   '$2a$10$rQEY0tKMg0wO4bLOCDmXL.VLkn1oGfp8tY6aWRKZ5RCmXxqHKGKWe', 'female', '081234567802', 'user',       'active'),
  ('00000000-0000-0000-0000-000000000003', 'ahmad@kerjadiluar.id',  'Ahmad Wijaya',       'ahmad',  '$2a$10$rQEY0tKMg0wO4bLOCDmXL.VLkn1oGfp8tY6aWRKZ5RCmXxqHKGKWe', 'male',   '081234567803', 'user',       'active'),
  ('00000000-0000-0000-0000-000000000004', 'admin@kerjadiluar.id',  'Admin Kerjadiluar',  'admin',  '$2a$10$rQEY0tKMg0wO4bLOCDmXL.VLkn1oGfp8tY6aWRKZ5RCmXxqHKGKWe', 'male',   '081234567800', 'superadmin', 'active')
ON CONFLICT (id) DO NOTHING;

-- ════════════════════════════════════════════════════════════
-- PIPELINE HISTORY
-- user-001 Budi: step 12, user-002 Siti: step 6, user-003 Ahmad: step 3
-- ════════════════════════════════════════════════════════════
INSERT INTO pipeline_history (id, user_id, step, status) VALUES
  -- Budi Santoso — completed steps 1-11, in_progress step 12
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  1, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  2, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  3, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  4, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  5, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  6, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  7, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  8, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001',  9, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 10, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 11, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 12, 'in_progress'),
  -- Siti Rahayu — completed steps 1-5, in_progress step 6
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002',  1, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002',  2, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002',  3, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002',  4, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002',  5, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002',  6, 'in_progress'),
  -- Ahmad Wijaya — completed steps 1-2, in_progress step 3
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003',  1, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003',  2, 'completed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003',  3, 'in_progress')
ON CONFLICT (user_id, step) DO NOTHING;

-- ════════════════════════════════════════════════════════════
-- PHASE 1: REFERENCE TABLES
-- ════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
-- LOWONGAN (from hooks/admin/lowongan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO lowongan (id, title, company, country, city, type, industry, salary, currency, description, requirements, benefits, deadline, status, applicant_count, posted_at) VALUES
  ('10000000-0000-0000-0000-000000000001', 'Software Engineer - Tokyo',       'Toyota Motor Corporation',   'jp', 'Tokyo',    'full-time', 'Automotive',   '¥350,000/bulan', 'JPY', 'Kami mencari software engineer berpengalaman untuk bergabung dengan tim pengembangan sistem otomotif di kantor pusat Tokyo. Kandidat akan bekerja pada proyek inovatif terkait kendaraan otonom dan sistem infotainment.', '["Minimal 2 tahun pengalaman sebagai software engineer","Menguasai Java, C++, atau Python","Kemampuan bahasa Jepang minimal N3","Pengalaman dengan embedded systems (nilai plus)","Mampu bekerja dalam tim internasional"]', '[]', '2026-04-30', 'active',  3, '2026-02-01T08:00:00Z'),
  ('10000000-0000-0000-0000-000000000002', 'Manufacturing Operator - Seoul',  'Samsung Electronics',        'kr', 'Seoul',    'contract',  'Electronics',  '₩2,800,000/bulan','KRW','Lowongan untuk operator produksi di pabrik Samsung Electronics Seoul. Kandidat akan bekerja di lini produksi smartphone dan komponen elektronik dengan sistem shift.', '["Pendidikan minimal SMA/SMK","Kemampuan bahasa Korea minimal TOPIK 2","Bersedia bekerja sistem shift","Teliti dan dapat bekerja dengan target","Sehat jasmani dan rohani"]', '[]', '2026-05-15', 'active',  2, '2026-02-05T09:00:00Z'),
  ('10000000-0000-0000-0000-000000000003', 'Hospitality Staff - Osaka',       'Hotel Nikko Osaka',          'jp', 'Osaka',    'full-time', 'Hospitality',  '¥280,000/bulan', 'JPY', 'Kami membuka lowongan untuk staf hotel di berbagai departemen: front office, housekeeping, dan F&B service. Kandidat akan melayani tamu internasional di hotel bintang 5.', '["Pengalaman di industri hospitality minimal 1 tahun","Kemampuan bahasa Jepang minimal N4","Kemampuan bahasa Inggris dasar","Ramah dan memiliki service excellence","Bersedia bekerja shift dan hari libur"]', '[]', '2026-04-20', 'active',  3, '2026-02-10T10:00:00Z'),
  ('10000000-0000-0000-0000-000000000004', 'Caregiver - Busan',               'Busan Medical Center',       'kr', 'Busan',    'contract',  'Healthcare',   '₩2,500,000/bulan','KRW','Lowongan caregiver untuk merawat lansia di fasilitas kesehatan modern. Kandidat akan membantu aktivitas harian pasien dan memberikan dukungan emosional.', '["Sertifikat pelatihan caregiver","Kemampuan bahasa Korea minimal TOPIK 3","Sabar dan memiliki empati tinggi","Pengalaman merawat lansia (nilai plus)","Sehat jasmani dan tidak memiliki penyakit menular"]', '[]', '2026-05-10', 'active',  2, '2026-02-12T11:00:00Z'),
  ('10000000-0000-0000-0000-000000000005', 'Construction Worker - Nagoya',     'Kajima Corporation',         'jp', 'Nagoya',   'contract',  'Construction', '¥320,000/bulan', 'JPY', 'Lowongan untuk pekerja konstruksi pada proyek pembangunan infrastruktur di Nagoya. Kandidat akan bekerja pada proyek gedung bertingkat dan jalan tol.', '["Pengalaman konstruksi minimal 2 tahun","Memiliki sertifikat K3","Kemampuan bahasa Jepang minimal N4","Fisik kuat dan sehat","Bersedia bekerja outdoor"]', '[]', '2026-03-31', 'closed',  1, '2026-01-15T08:00:00Z'),
  ('10000000-0000-0000-0000-000000000006', 'IT Support Specialist - Seoul',   'LG Electronics',             'kr', 'Seoul',    'full-time', 'Electronics',  '₩3,200,000/bulan','KRW','Kami mencari IT support specialist untuk memberikan dukungan teknis kepada karyawan internal. Kandidat akan menangani troubleshooting hardware, software, dan jaringan.', '["Minimal D3 Teknik Informatika atau setara","Pengalaman IT support minimal 1 tahun","Kemampuan bahasa Korea minimal TOPIK 3","Menguasai Windows, MacOS, dan Linux","Memiliki sertifikasi IT (CompTIA A+, Network+, dll) nilai plus"]', '[]', '2026-05-20', 'active',  0, '2026-02-18T09:00:00Z'),
  ('10000000-0000-0000-0000-000000000007', 'Agricultural Worker - Hokkaido',   'Hokkaido Farm Cooperative',  'jp', 'Hokkaido', 'contract',  'Agriculture',  '¥250,000/bulan', 'JPY', 'Lowongan untuk pekerja pertanian di Hokkaido. Kandidat akan bekerja di perkebunan sayuran dan buah-buahan dengan sistem musiman.', '["Pengalaman pertanian atau perkebunan","Kemampuan bahasa Jepang minimal N5","Fisik kuat dan tahan bekerja outdoor","Bersedia tinggal di asrama","Dapat bekerja dalam cuaca dingin"]', '[]', '2026-04-15', 'active',  0, '2026-02-08T10:00:00Z'),
  ('10000000-0000-0000-0000-000000000008', 'Graphic Designer - Seoul',        'Naver Corporation',          'kr', 'Seoul',    'full-time', 'Technology',   '₩3,500,000/bulan','KRW','Kami membuka lowongan graphic designer untuk tim kreatif Naver. Kandidat akan membuat desain untuk produk digital, marketing campaign, dan brand identity.', '["Portfolio desain yang kuat","Menguasai Adobe Creative Suite (Photoshop, Illustrator, InDesign)","Kemampuan bahasa Korea minimal TOPIK 4","Pengalaman minimal 2 tahun di bidang desain grafis","Memahami UI/UX design (nilai plus)"]', '[]', '2026-05-25', 'active',  0, '2026-02-20T11:00:00Z'),
  ('10000000-0000-0000-0000-000000000009', 'Warehouse Staff - Yokohama',      'Yamato Transport',           'jp', 'Yokohama', 'contract',  'Logistics',    '¥270,000/bulan', 'JPY', 'Lowongan untuk staf gudang di pusat distribusi Yamato Transport Yokohama. Kandidat akan menangani penerimaan, penyimpanan, dan pengiriman barang.', '["Pendidikan minimal SMA","Kemampuan bahasa Jepang minimal N4","Dapat mengoperasikan forklift (nilai plus)","Teliti dan terorganisir","Bersedia bekerja shift"]', '[]', '2026-03-25', 'closed',  0, '2026-01-20T09:00:00Z'),
  ('10000000-0000-0000-0000-000000000010', 'Restaurant Chef - Busan',         'CJ Foodville',               'kr', 'Busan',    'full-time', 'F&B',          '₩3,000,000/bulan','KRW','Kami mencari chef berpengalaman untuk restoran Korea di Busan. Kandidat akan bertanggung jawab atas menu preparation, cooking, dan quality control.', '["Pengalaman sebagai chef minimal 3 tahun","Menguasai masakan Korea dan internasional","Kemampuan bahasa Korea minimal TOPIK 3","Memiliki sertifikat food safety","Kreatif dan dapat bekerja di bawah tekanan"]', '[]', '2026-05-30', 'active',  0, '2026-02-22T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- PELATIHAN (from hooks/admin/pelatihan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO pelatihan (id, name, category, instructor, duration, schedule, capacity, enrolled, price, is_free, description, thumbnail, total_modules, status, created_at) VALUES
  ('20000000-0000-0000-0000-000000000001', 'Bahasa Jepang N5 untuk Pemula',           'bahasa-jepang', 'Tanaka Sensei',     '3 bulan',   'Senin & Rabu, 19:00-21:00 WIB',  30, 28, 1500000, false, 'Pelatihan bahasa Jepang tingkat dasar untuk persiapan ujian JLPT N5. Materi meliputi hiragana, katakana, kanji dasar, tata bahasa, dan percakapan sehari-hari.', '/images/pelatihan/jlpt-n5.jpg', 12, 'active', '2026-01-15T10:00:00Z'),
  ('20000000-0000-0000-0000-000000000002', 'Bahasa Korea TOPIK 1',                    'bahasa-korea',  'Kim Min-ji',        '4 bulan',   'Selasa & Kamis, 19:00-21:00 WIB', 25, 20, 0,       true,  'Pelatihan gratis bahasa Korea tingkat dasar untuk persiapan TOPIK 1. Mencakup hangeul, kosakata dasar, tata bahasa, dan latihan percakapan.', '/images/pelatihan/topik-1.jpg', 15, 'active', '2026-01-20T14:00:00Z'),
  ('20000000-0000-0000-0000-000000000003', 'Budaya Kerja Jepang',                     'budaya-kerja',  'Yamamoto Hiroshi',  '2 minggu',  'Sabtu, 09:00-12:00 WIB',          40, 35, 500000,  false, 'Memahami etika dan budaya kerja di Jepang, termasuk kebiasaan, tata krama, komunikasi bisnis, dan cara beradaptasi di lingkungan kerja Jepang.', '/images/pelatihan/budaya-jepang.jpg', 4, 'active', '2026-02-01T08:00:00Z'),
  ('20000000-0000-0000-0000-000000000004', 'Membuat CV & Resume Profesional',         'cv-resume',     'Rina Kusuma',       '1 minggu',  'Jumat, 19:00-21:00 WIB',          50, 42, 0,       true,  'Workshop gratis untuk membuat CV dan resume yang menarik perhatian recruiter internasional. Termasuk tips ATS-friendly dan portfolio online.', '/images/pelatihan/cv-resume.jpg', 3, 'active', '2026-02-05T10:00:00Z'),
  ('20000000-0000-0000-0000-000000000005', 'Persiapan Interview Kerja Internasional',  'interview',     'David Anderson',    '2 minggu',  'Rabu, 19:00-21:00 WIB',           30, 18, 750000,  false, 'Pelatihan intensif untuk menghadapi interview kerja di perusahaan Jepang dan Korea. Mencakup mock interview, tips menjawab pertanyaan sulit, dan body language.', '/images/pelatihan/interview.jpg', 6, 'active', '2026-02-10T12:00:00Z'),
  ('20000000-0000-0000-0000-000000000006', 'Membangun Portofolio Digital',             'portofolio',    'Budi Prasetyo',     '3 minggu',  'Minggu, 14:00-17:00 WIB',         20, 15, 600000,  false, 'Belajar membuat portofolio digital yang profesional menggunakan platform modern. Cocok untuk pekerja kreatif dan teknis.', '/images/pelatihan/portfolio.jpg', 0, 'active', '2026-02-15T09:00:00Z'),
  ('20000000-0000-0000-0000-000000000007', 'Bahasa Jepang N4 Intermediate',           'bahasa-jepang', 'Suzuki Kenji',      '4 bulan',   'Senin & Kamis, 19:00-21:00 WIB',  25,  0, 2000000, false, 'Pelatihan bahasa Jepang tingkat menengah untuk persiapan JLPT N4. Fokus pada kanji, tata bahasa kompleks, dan kemampuan membaca.', '/images/pelatihan/jlpt-n4.jpg', 0, 'draft', '2026-03-01T10:00:00Z'),
  ('20000000-0000-0000-0000-000000000008', 'Budaya Kerja Korea Selatan',              'budaya-kerja',  'Park Ji-hoon',      '2 minggu',  'Sabtu, 13:00-16:00 WIB',          35, 30, 0,       true,  'Pelatihan gratis tentang etika dan budaya kerja di Korea Selatan, termasuk hierarki, komunikasi, dan adaptasi lingkungan kerja Korea.', '/images/pelatihan/budaya-korea.jpg', 0, 'active', '2026-02-20T11:00:00Z'),
  ('20000000-0000-0000-0000-000000000009', 'Interview dalam Bahasa Jepang',           'interview',     'Nakamura Yuki',     '1 bulan',   'Selasa, 19:00-21:00 WIB',         20, 12, 1000000, false, 'Pelatihan khusus untuk menghadapi interview kerja dalam bahasa Jepang. Termasuk keigo (bahasa hormat), ekspresi bisnis, dan simulasi interview.', '/images/pelatihan/interview-jp.jpg', 0, 'active', '2026-02-25T08:00:00Z'),
  ('20000000-0000-0000-0000-000000000010', 'Arsip Pelatihan Lama',                    'cv-resume',     'Admin',             '1 minggu',  '-',                               30, 30, 500000,  false, 'Pelatihan yang sudah tidak aktif.', '/images/pelatihan/archived.jpg', 0, 'archived', '2025-12-01T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- PROGRAM PERSIAPAN (from hooks/admin/program-persiapan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO program_persiapan (id, name, category, level, description, duration, total_modules, thumbnail, price, is_free, status, created_at) VALUES
  ('21000000-0000-0000-0000-000000000001', 'Bahasa Jepang Dasar untuk Pekerja',  'bahasa',    'beginner',     'Program persiapan bahasa Jepang dasar yang dirancang khusus untuk calon pekerja. Fokus pada percakapan sehari-hari di lingkungan kerja, kosakata industri, dan etika komunikasi bisnis Jepang.', '2 bulan',   8,  '/images/program/jp-basic.jpg',      1200000, false, 'active', '2026-01-10T10:00:00Z'),
  ('21000000-0000-0000-0000-000000000002', 'Bahasa Korea untuk Pemula',          'bahasa',    'beginner',     'Program gratis untuk mempelajari bahasa Korea dari nol. Mencakup hangeul, tata bahasa dasar, kosakata sehari-hari, dan latihan percakapan sederhana.', '6 minggu',  6,  '/images/program/kr-basic.jpg',      0,       true,  'active', '2026-01-15T09:00:00Z'),
  ('21000000-0000-0000-0000-000000000003', 'Keterampilan Teknis Manufaktur',     'teknis',    'intermediate', 'Pelatihan keterampilan teknis untuk industri manufaktur. Meliputi pengoperasian mesin, quality control, safety procedures, dan standar kerja internasional.', '1 bulan',   10, '/images/program/manufacturing.jpg', 1500000, false, 'active', '2026-01-20T11:00:00Z'),
  ('21000000-0000-0000-0000-000000000004', 'Komunikasi Efektif di Tempat Kerja', 'softskill', 'beginner',     'Program gratis untuk meningkatkan kemampuan komunikasi di lingkungan kerja internasional. Termasuk public speaking, email writing, dan presentasi.', '3 minggu',  5,  '/images/program/communication.jpg', 0,       true,  'active', '2026-02-01T08:00:00Z'),
  ('21000000-0000-0000-0000-000000000005', 'Bahasa Jepang Bisnis Lanjutan',      'bahasa',    'advanced',     'Program lanjutan untuk menguasai bahasa Jepang bisnis. Fokus pada keigo (bahasa hormat), negosiasi, presentasi bisnis, dan korespondensi formal.', '3 bulan',   12, '/images/program/jp-business.jpg',   2500000, false, 'active', '2026-02-05T10:00:00Z'),
  ('21000000-0000-0000-0000-000000000006', 'Keterampilan IT Dasar',              'teknis',    'beginner',     'Pelatihan keterampilan IT dasar untuk pekerja. Mencakup Microsoft Office, email, internet, dan tools kolaborasi digital.', '2 minggu',  4,  '/images/program/it-basic.jpg',      500000,  false, 'active', '2026-02-10T09:00:00Z'),
  ('21000000-0000-0000-0000-000000000007', 'Leadership dan Teamwork',            'softskill', 'intermediate', 'Program pengembangan kepemimpinan dan kerja tim. Cocok untuk calon supervisor atau team leader di perusahaan internasional.', '1 bulan',   8,  '/images/program/leadership.jpg',    1000000, false, 'active', '2026-02-15T11:00:00Z'),
  ('21000000-0000-0000-0000-000000000008', 'Program Arsip Lama',                 'teknis',    'beginner',     'Program yang sudah tidak aktif.', '1 minggu',  3,  '/images/program/archived.jpg',      300000,  false, 'archived', '2025-12-01T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- PAKET (from hooks/admin/paket/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO paket (id, name, price, duration, description, features, is_popular, is_enterprise, status, subscriber_count, created_at) VALUES
  ('30000000-0000-0000-0000-000000000001', 'Starter',    0,      'Selamanya', 'Akses dasar untuk mulai perjalanan karir internasional Anda.', '["Akses lowongan terbatas","Profil dasar","Forum komunitas","1 kali konsultasi"]', false, false, 'active', 1240, '2025-01-01T00:00:00Z'),
  ('30000000-0000-0000-0000-000000000002', 'Basic',      299000, '3 bulan',   'Paket terjangkau untuk persiapan awal kerja di luar negeri.', '["Semua fitur Starter","Akses semua lowongan","Pelatihan bahasa dasar","3 kali konsultasi","Review CV 1x"]', false, false, 'active', 856, '2025-01-01T00:00:00Z'),
  ('30000000-0000-0000-0000-000000000003', 'Premium',    599000, '6 bulan',   'Paket lengkap dengan bimbingan intensif untuk sukses kerja di Jepang & Korea.', '["Semua fitur Basic","Pelatihan bahasa intensif","Simulasi wawancara","Konsultasi unlimited","Review CV unlimited","Pendampingan visa","Akses materi eksklusif"]', true, false, 'active', 423, '2025-01-01T00:00:00Z'),
  ('30000000-0000-0000-0000-000000000004', 'Enterprise', 0,      'Custom',    'Solusi korporat untuk perusahaan yang ingin mengirim karyawan ke luar negeri.', '["Semua fitur Premium","Dedicated account manager","Pelatihan on-site","Pengurusan dokumen penuh","SLA khusus","Laporan bulanan","Integrasi HR system"]', false, true, 'active', 12, '2025-06-01T00:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- TES SERTIFIKASI (from hooks/admin/tes-sertifikasi/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO tes_sertifikasi (id, name, type, level, duration, passing_score, price, is_free, schedule, is_required, status, participant_count, pass_rate, created_at) VALUES
  ('40000000-0000-0000-0000-000000000001', 'JLPT N3 — Bahasa Jepang Menengah',  'bahasa',   'N3',           105, 95,  0,      true,  '2026-04-10T09:00:00Z', true,  'active', 48, 72, '2026-01-05T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000002', 'JLPT N2 — Bahasa Jepang Lanjutan',  'bahasa',   'N2',           155, 90,  0,      true,  '2026-04-15T09:00:00Z', false, 'active', 22, 55, '2026-01-06T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000003', 'TOPIK II Level 4 — Bahasa Korea',   'bahasa',   'TOPIK4',       110, 150, 0,      true,  '2026-04-20T09:00:00Z', true,  'active', 35, 63, '2026-01-07T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000004', 'Tes Teknis Manufaktur Dasar',        'teknis',   'basic',         60, 70,  150000, false, '2026-04-12T13:00:00Z', true,  'active', 60, 80, '2026-01-10T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000005', 'Tes Teknis IT & Programming',        'teknis',   'intermediate',  90, 75,  200000, false, '2026-04-18T13:00:00Z', false, 'active', 18, 67, '2026-01-12T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000006', 'Sertifikasi Keahlian Las (Welding)', 'keahlian', 'intermediate', 120, 80,  300000, false, '2026-05-05T08:00:00Z', false, 'active', 14, 86, '2026-01-15T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000007', 'Tes Psikologi & Kepribadian',        'keahlian', 'basic',         45, 60,  0,      true,  '2026-04-08T10:00:00Z', true,  'active', 95, 91, '2026-01-20T08:00:00Z'),
  ('40000000-0000-0000-0000-000000000008', 'JLPT N5 — Bahasa Jepang Pemula',    'bahasa',   'N5',            75, 80,  0,      true,  '2026-04-05T09:00:00Z', false, 'draft',   0,  0, '2026-02-01T08:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- PEMBEKALAN (from hooks/admin/pembekalan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO pembekalan (id, title, description, modules, total_modules, status, created_at) VALUES
  ('50000000-0000-0000-0000-000000000001', 'Pembekalan Jepang', 'Program pembekalan lengkap untuk calon pekerja ke Jepang. Mencakup orientasi perusahaan, etika kerja Jepang, K3 safety, dan hak & kewajiban pekerja di Jepang.', '[{"id":"mod-001","title":"Orientasi Perusahaan Jepang","description":"Pengenalan budaya perusahaan Jepang, struktur organisasi, sistem kerja, dan ekspektasi perusahaan terhadap pekerja asing.","duration":"2 jam","order":1},{"id":"mod-002","title":"Etika Kerja Jepang","description":"Mempelajari etika kerja Jepang termasuk punctuality, teamwork, respect, dan komunikasi di tempat kerja.","duration":"3 jam","order":2},{"id":"mod-003","title":"K3 dan Safety Procedures","description":"Pelatihan keselamatan dan kesehatan kerja (K3), prosedur darurat, penggunaan APD, dan standar keselamatan industri Jepang.","duration":"2.5 jam","order":3},{"id":"mod-004","title":"Hak & Kewajiban Pekerja","description":"Memahami hak dan kewajiban sebagai pekerja di Jepang, termasuk kontrak kerja, gaji, cuti, asuransi, dan regulasi ketenagakerjaan.","duration":"2 jam","order":4}]', 4, 'active', '2026-01-05T10:00:00Z'),
  ('50000000-0000-0000-0000-000000000002', 'Pembekalan Korea Selatan', 'Program pembekalan komprehensif untuk calon pekerja ke Korea Selatan. Meliputi orientasi perusahaan Korea, etika kerja, safety procedures, dan regulasi ketenagakerjaan Korea.', '[{"id":"mod-005","title":"Orientasi Perusahaan Korea","description":"Pengenalan budaya perusahaan Korea, hierarki organisasi, sistem kerja, dan ekspektasi terhadap pekerja internasional.","duration":"2 jam","order":1},{"id":"mod-006","title":"Etika Kerja Korea","description":"Mempelajari etika kerja Korea termasuk respect untuk senior, teamwork, work-life balance, dan komunikasi bisnis Korea.","duration":"3 jam","order":2},{"id":"mod-007","title":"K3 dan Safety Standards","description":"Pelatihan K3 sesuai standar Korea, prosedur keselamatan kerja, penggunaan alat pelindung, dan emergency response.","duration":"2.5 jam","order":3},{"id":"mod-008","title":"Hak & Kewajiban Pekerja Korea","description":"Memahami hak dan kewajiban pekerja di Korea, kontrak kerja, sistem gaji, asuransi kesehatan, dan labor law Korea.","duration":"2 jam","order":4}]', 4, 'active', '2026-01-10T09:00:00Z'),
  ('50000000-0000-0000-0000-000000000003', 'Pembekalan Umum', 'Program pembekalan umum untuk semua calon pekerja luar negeri. Mencakup dasar-dasar orientasi kerja, etika profesional, keselamatan kerja, dan hak pekerja internasional.', '[{"id":"mod-009","title":"Orientasi Kerja Internasional","description":"Pengenalan umum tentang bekerja di luar negeri, adaptasi budaya, komunikasi lintas budaya, dan persiapan mental.","duration":"2 jam","order":1},{"id":"mod-010","title":"Etika Profesional","description":"Mempelajari etika profesional universal, attitude kerja yang baik, teamwork, dan komunikasi efektif di tempat kerja.","duration":"2.5 jam","order":2},{"id":"mod-011","title":"Keselamatan Kerja Dasar","description":"Pelatihan dasar keselamatan kerja, identifikasi bahaya, penggunaan APD, dan prosedur darurat umum.","duration":"2 jam","order":3},{"id":"mod-012","title":"Hak Pekerja Internasional","description":"Memahami hak dasar pekerja internasional, kontrak kerja, perlindungan hukum, dan cara menghadapi masalah di tempat kerja.","duration":"2 jam","order":4}]', 4, 'active', '2026-01-15T11:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- AKOMODASI (from hooks/admin/akomodasi/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO akomodasi (id, name, type, country, city, monthly_fee, is_free, description, facilities, capacity, available_units, status, created_at) VALUES
  ('60000000-0000-0000-0000-000000000001', 'Sakura Dormitory Tokyo',      'asrama',      'jp', 'Tokyo',   3500000, false, 'Asrama nyaman di pusat kota Tokyo dengan fasilitas lengkap',                    '["WiFi","AC","Laundry","Dapur Bersama","Ruang Belajar"]',                  50,  15, 'available', '2026-01-15T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000002', 'Seoul Share House Gangnam',    'share-house', 'kr', 'Seoul',   4200000, false, 'Share house modern di area Gangnam dengan akses mudah ke transportasi',         '["WiFi","AC","Laundry","Gym","Rooftop"]',                                  20,   8, 'available', '2026-01-20T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000003', 'Osaka Student Apartment',      'apartemen',   'jp', 'Osaka',   5000000, false, 'Apartemen studio untuk mahasiswa dekat kampus',                                 '["WiFi","AC","Kitchen","Bathroom","Balcony"]',                             30,   0, 'full',      '2026-02-01T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000004', 'Busan Dormitory',              'asrama',      'kr', 'Busan',         0, true,  'Asrama gratis untuk peserta program pemerintah',                                '["WiFi","AC","Laundry","Cafeteria","Study Room"]',                        100,  45, 'available', '2026-02-10T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000005', 'Kyoto Traditional House',      'share-house', 'jp', 'Kyoto',   3800000, false, 'Rumah tradisional Jepang yang dimodernisasi',                                   '["WiFi","Heater","Laundry","Garden","Tea Room"]',                          12,   3, 'available', '2026-02-15T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000006', 'Incheon Airport Dormitory',    'asrama',      'kr', 'Incheon', 3200000, false, 'Asrama dekat bandara untuk kemudahan akses',                                    '["WiFi","AC","Laundry","Shuttle Bus","Security 24/7"]',                    60,  22, 'available', '2026-02-20T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000007', 'Nagoya Premium Apartment',     'apartemen',   'jp', 'Nagoya',  6500000, false, 'Apartemen premium dengan fasilitas lengkap',                                    '["WiFi","AC","Kitchen","Gym","Pool","Parking"]',                           40,   5, 'available', '2026-03-01T10:00:00Z'),
  ('60000000-0000-0000-0000-000000000008', 'Daegu Worker Housing',         'share-house', 'kr', 'Daegu',         0, true,  'Tempat tinggal gratis untuk pekerja program E-9',                               '["WiFi","AC","Laundry","Common Area","Bike Parking"]',                     25,  12, 'available', '2026-03-05T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- VISA TYPE (from hooks/admin/visa/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO visa_type (id, name, country, description, requirements, process_time, cost, status) VALUES
  ('70000000-0000-0000-0000-000000000001', 'Specified Skilled Worker (SSW) Type 1', 'jp', 'Visa untuk pekerja terampil di bidang tertentu dengan kontrak maksimal 5 tahun', '["Paspor valid minimal 6 bulan","Sertifikat keahlian bahasa Jepang (JLPT N4)","Sertifikat keterampilan teknis","Surat sponsor dari perusahaan Jepang","Foto 4x6 latar belakang putih"]', '4-6 minggu', 2500000, 'active'),
  ('70000000-0000-0000-0000-000000000002', 'Technical Intern Training (TITP)',      'jp', 'Program magang teknis untuk transfer keterampilan, maksimal 5 tahun',           '["Paspor valid minimal 6 bulan","Sertifikat bahasa Jepang dasar","Surat rekomendasi dari lembaga pengirim","Riwayat kesehatan","Foto 4x6 latar belakang putih"]', '6-8 minggu', 3000000, 'active'),
  ('70000000-0000-0000-0000-000000000003', 'Student Visa',                          'jp', 'Visa untuk pelajar yang mengikuti program pendidikan di Jepang',                '["Paspor valid minimal 6 bulan","Certificate of Eligibility (COE)","Bukti kemampuan finansial","Surat penerimaan dari institusi pendidikan","Foto 4x6 latar belakang putih"]', '3-4 minggu', 1800000, 'active'),
  ('70000000-0000-0000-0000-000000000004', 'E-9 Non-Professional Employment',       'kr', 'Visa kerja untuk tenaga kerja non-profesional di Korea Selatan',                '["Paspor valid minimal 6 bulan","Sertifikat TOPIK (Test of Proficiency in Korean)","Kontrak kerja dari perusahaan Korea","Medical check-up","Foto 3x4 latar belakang putih"]', '5-7 minggu', 2800000, 'active'),
  ('70000000-0000-0000-0000-000000000005', 'D-2 Student Visa',                      'kr', 'Visa untuk pelajar yang mengikuti program pendidikan di Korea Selatan',          '["Paspor valid minimal 6 bulan","Certificate of Admission","Bukti kemampuan finansial","Transkrip nilai terakhir","Foto 3x4 latar belakang putih"]', '3-5 minggu', 2000000, 'active')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- PEMBIAYAAN SKEMA (from hooks/admin/pembiayaan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO pembiayaan_skema (id, name, type, description, terms, min_amount, max_amount, interest_rate, status, created_at) VALUES
  ('80000000-0000-0000-0000-000000000001', 'Cicilan Ringan 12 Bulan',    'cicilan',  'Skema cicilan dengan tenor 12 bulan untuk biaya program persiapan kerja LN.',   'Memiliki penghasilan tetap; Usia 18-35 tahun; Tidak sedang dalam cicilan lain',  1000000, 10000000, 5, 'active', '2026-01-01T00:00:00Z'),
  ('80000000-0000-0000-0000-000000000002', 'Beasiswa Penuh Jepang',      'beasiswa', 'Beasiswa penuh untuk peserta berprestasi yang mendaftar program Jepang.',        'IPK minimal 3.0; Lulus seleksi wawancara; Komitmen 3 tahun kerja di Jepang',     5000000, 20000000, 0, 'active', '2026-01-05T00:00:00Z'),
  ('80000000-0000-0000-0000-000000000003', 'Sponsor Perusahaan Korea',   'sponsor',  'Pembiayaan dari perusahaan mitra Korea Selatan untuk calon karyawan terpilih.',  'Lulus seleksi perusahaan; Kontrak kerja minimal 2 tahun; Kemampuan bahasa Korea dasar', 10000000, 30000000, 0, 'active', '2026-01-10T00:00:00Z'),
  ('80000000-0000-0000-0000-000000000004', 'Cicilan Fleksibel 24 Bulan', 'cicilan',  'Cicilan dengan tenor 24 bulan untuk program premium.',                          'Memiliki penjamin; Usia 20-40 tahun',                                            5000000, 25000000, 7, 'active', '2026-01-15T00:00:00Z'),
  ('80000000-0000-0000-0000-000000000005', 'Beasiswa Parsial Korea',     'beasiswa', 'Beasiswa parsial 50% untuk peserta program Korea Selatan.',                      'Lulus tes bahasa Korea level 2; Rekomendasi dari lembaga pendidikan',            3000000, 15000000, 0, 'active', '2026-02-01T00:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- REKRUTMEN (from hooks/admin/rekrutmen/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO rekrutmen (id, name, country, industry, positions, contact_person, contact_email, status, created_at) VALUES
  ('90000000-0000-0000-0000-000000000001', 'Mitsubishi Motors Manufacturing', 'jp', 'Manufacturing', '[{"title":"Assembly Line Worker","salary":"¥280,000/bulan","slots":20},{"title":"Quality Control","salary":"¥320,000/bulan","slots":10}]', 'Tanaka Hiroshi',  'tanaka@mitsubishi.co.jp',   'active',   '2026-01-15T08:00:00Z'),
  ('90000000-0000-0000-0000-000000000002', 'Kakao Corporation',              'kr', 'IT',            '[{"title":"Software Developer","salary":"₩3,800,000/bulan","slots":5},{"title":"System Analyst","salary":"₩4,200,000/bulan","slots":3}]', 'Kim Min-jun',     'minjun.kim@kakao.com',      'active',   '2026-02-01T09:00:00Z'),
  ('90000000-0000-0000-0000-000000000003', 'Osaka General Hospital',         'jp', 'Healthcare',    '[{"title":"Nurse","salary":"¥350,000/bulan","slots":15},{"title":"Medical Assistant","salary":"¥300,000/bulan","slots":10}]',             'Yamamoto Kenji',  'yamamoto@osaka-hospital.jp', 'active',   '2026-01-20T10:00:00Z'),
  ('90000000-0000-0000-0000-000000000004', 'Lotte Hotel Seoul',              'kr', 'Hospitality',   '[{"title":"Front Desk Staff","salary":"₩2,600,000/bulan","slots":8},{"title":"Housekeeping","salary":"₩2,300,000/bulan","slots":12}]',    'Park Ji-hoon',    'jihoon.park@lotte.co.kr',   'active',   '2026-02-05T11:00:00Z'),
  ('90000000-0000-0000-0000-000000000005', 'Shimizu Construction',           'jp', 'Construction',  '[{"title":"Construction Worker","salary":"¥330,000/bulan","slots":25},{"title":"Site Supervisor","salary":"¥420,000/bulan","slots":5}]',   'Suzuki Takeshi',  'suzuki@shimizu.co.jp',      'active',   '2026-01-10T08:00:00Z'),
  ('90000000-0000-0000-0000-000000000006', 'Hyundai Heavy Industries',       'kr', 'Manufacturing', '[{"title":"Welder","salary":"₩3,200,000/bulan","slots":15}]',                                                                           'Lee Sung-min',    'sungmin.lee@hyundai.com',   'active',   '2026-02-10T09:00:00Z'),
  ('90000000-0000-0000-0000-000000000007', 'Hokkaido Dairy Farm',            'jp', 'Agriculture',   '[{"title":"Farm Worker","salary":"¥260,000/bulan","slots":20}]',                                                                        'Sato Yuki',       'sato@hokkaido-farm.jp',     'active',   '2026-01-25T10:00:00Z'),
  ('90000000-0000-0000-0000-000000000008', 'Tokyo Electronics (Closed)',     'jp', 'Manufacturing', '[{"title":"Electronics Technician","salary":"¥310,000/bulan","slots":10}]',                                                             'Nakamura Akira',  'nakamura@tokyo-elec.jp',    'inactive', '2025-12-01T08:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- KOMUNITAS (from hooks/admin/komunitas/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO komunitas (id, name, country, description, member_count, post_count, status, created_at) VALUES
  ('A0000000-0000-0000-0000-000000000001', 'Komunitas Indonesia di Jepang', 'jp',  'Grup untuk pekerja Indonesia yang berada di Jepang. Berbagi pengalaman, tips kerja, dan info terkini.', 342, 128, 'active', '2026-01-01T00:00:00Z'),
  ('A0000000-0000-0000-0000-000000000002', 'Komunitas Indonesia di Korea',  'kr',  'Grup untuk pekerja Indonesia yang berada di Korea Selatan. Komunitas saling dukung dan berbagi.',       215,  89, 'active', '2026-01-01T00:00:00Z'),
  ('A0000000-0000-0000-0000-000000000003', 'Alumni Kerjadiluar',            'all', 'Komunitas alumni yang telah menyelesaikan program dan kembali ke Indonesia.',                             87,  34, 'active', '2026-02-01T00:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- KONTEN (from hooks/admin/konten/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO konten (id, type, title, description, category, icon, sort_order, is_active) VALUES
  ('B0000000-0000-0000-0000-000000000001', 'cara-kerja', 'Daftar & Isi Profil',      'Buat akun dan lengkapi profil serta dokumen pendukung kamu.',                                  NULL,          'UserPlus',      1, true),
  ('B0000000-0000-0000-0000-000000000002', 'cara-kerja', 'Pilih Program',             'Pilih paket layanan yang sesuai dengan tujuan negara dan karir kamu.',                          NULL,          'ListChecks',    2, true),
  ('B0000000-0000-0000-0000-000000000003', 'cara-kerja', 'Persiapan & Pelatihan',     'Ikuti program pelatihan bahasa, budaya, dan keterampilan kerja.',                               NULL,          'GraduationCap', 3, true),
  ('B0000000-0000-0000-0000-000000000004', 'cara-kerja', 'Proses Penempatan',         'Tim kami menghubungkan kamu dengan perusahaan tujuan dan mengurus dokumen.',                    NULL,          'Building2',     4, true),
  ('B0000000-0000-0000-0000-000000000005', 'cara-kerja', 'Berangkat & Bekerja',       'Keberangkatan resmi dengan pendampingan penuh dari tim Kerjadiluar.',                           NULL,          'Plane',         5, true),
  ('B0000000-0000-0000-0000-000000000006', 'solusi', 'Konsultasi Karir Gratis',       'Sesi konsultasi dengan konselor berpengalaman untuk menentukan jalur terbaik.',                 'persiapan',    NULL, 1, true),
  ('B0000000-0000-0000-0000-000000000007', 'solusi', 'Pelatihan Bahasa Intensif',     'Kursus bahasa Jepang dan Korea dari nol hingga siap kerja.',                                    'persiapan',    NULL, 2, true),
  ('B0000000-0000-0000-0000-000000000008', 'solusi', 'Matching Lowongan Otomatis',    'Sistem AI kami mencocokkan profil kamu dengan lowongan yang tersedia.',                          'penempatan',   NULL, 3, true),
  ('B0000000-0000-0000-0000-000000000009', 'solusi', 'Pengurusan Visa & Dokumen',     'Tim legal kami mengurus semua proses visa dan dokumen keberangkatan.',                           'penempatan',   NULL, 4, true),
  ('B0000000-0000-0000-0000-000000000010', 'solusi', 'Pendampingan 24/7',             'Customer care siap membantu selama kamu bekerja di luar negeri.',                                'pendampingan', NULL, 5, true),
  ('B0000000-0000-0000-0000-000000000011', 'solusi', 'Program Repatriasi',            'Dukungan kepulangan dan re-integrasi setelah masa kontrak selesai.',                             'pendampingan', NULL, 6, false),
  ('B0000000-0000-0000-0000-000000000012', 'faq', 'Berapa biaya program Kerjadiluar?',                    'Biaya bervariasi tergantung paket yang dipilih. Tersedia paket Starter, Basic, dan Premium.', NULL, NULL, 1, true),
  ('B0000000-0000-0000-0000-000000000013', 'faq', 'Apakah saya perlu sudah bisa bahasa Jepang/Korea?',    'Tidak perlu. Kami menyediakan program pelatihan bahasa dari nol.',                             NULL, NULL, 2, true),
  ('B0000000-0000-0000-0000-000000000014', 'faq', 'Berapa lama proses dari daftar hingga berangkat?',     'Rata-rata 6-12 bulan tergantung program dan kesiapan peserta.',                               NULL, NULL, 3, true),
  ('B0000000-0000-0000-0000-000000000015', 'faq', 'Apakah ada garansi penempatan kerja?',                 'Kami tidak menjamin penempatan, namun tingkat keberhasilan kami di atas 85%.',                 NULL, NULL, 4, false)
ON CONFLICT (id) DO NOTHING;

-- ════════════════════════════════════════════════════════════
-- PHASE 2: USER-DEPENDENT TRANSACTIONAL TABLES
-- ════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
-- CV DOCUMENT (from hooks/cv/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO cv_document (id, user_id, filename, file_url, size_kb, type, judul, deskripsi, link, uploaded_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'CV-Budi-Santoso.pdf', '/docs/cv-budi.pdf', 384, 'cv', NULL, NULL, NULL, '2026-03-20'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Aplikasi Manajemen Inventori', NULL, NULL, 'portofolio', 'Aplikasi Manajemen Inventori', 'Sistem manajemen stok berbasis web untuk UMKM lokal.', 'https://github.com/user/inventori', '2026-03-20'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Dashboard Analitik Penjualan', NULL, NULL, 'portofolio', 'Dashboard Analitik Penjualan', 'Dashboard real-time dengan chart dan filter tanggal.', NULL, '2026-03-20');

-- ────────────────────────────────────────────────────────────
-- LAMARAN (from hooks/admin/lowongan/constant.ts — applicants)
-- Assigned to test users where names match
-- ────────────────────────────────────────────────────────────
INSERT INTO lamaran (id, user_id, lowongan_id, status, match_score, notes, applied_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'accepted',    92, NULL, '2026-02-16T14:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000005', 'accepted',    90, NULL, '2026-01-25T11:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'reviewed',    82, NULL, '2026-02-12T15:45:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000004', 'pending',     80, NULL, '2026-02-20T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'pending',     78, NULL, '2026-02-18T09:15:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000003', 'pending',     75, NULL, '2026-03-01T08:30:00Z');

-- ────────────────────────────────────────────────────────────
-- MATCHING (from hooks/admin/matching/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO matching (id, user_id, lowongan_id, score, criteria, reasons, status, reviewed_by, admin_notes, matched_at, created_at) VALUES
  ('C0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 87, '{"bahasa":90,"skill":85,"experience":80,"tipe":95,"gaji":85}', '[]', 'pending',  NULL,      NULL, '2026-04-01T08:00:00Z', '2026-04-01T08:00:00Z'),
  ('C0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 79, '{"bahasa":85,"skill":75,"experience":70,"tipe":80,"gaji":85}', '[]', 'accepted', 'Admin A', 'CV bagus, pengalaman relevan.', '2026-03-28T09:00:00Z', '2026-03-28T09:00:00Z'),
  ('C0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000003', 63, '{"bahasa":60,"skill":65,"experience":55,"tipe":70,"gaji":65}', '[]', 'rejected', 'Admin B', 'Skor bahasa Jepang kurang mencukupi.', '2026-03-29T11:00:00Z', '2026-03-29T11:00:00Z'),
  ('C0000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000004', 91, '{"bahasa":88,"skill":95,"experience":90,"tipe":90,"gaji":92}', '[]', 'pending',  NULL,      NULL, '2026-04-05T07:30:00Z', '2026-04-05T07:30:00Z'),
  ('C0000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 74, '{"bahasa":70,"skill":80,"experience":65,"tipe":80,"gaji":75}', '[]', 'pending',  NULL,      NULL, '2026-04-06T09:00:00Z', '2026-04-06T09:00:00Z');

-- ────────────────────────────────────────────────────────────
-- INTERVIEW (interview awal — step 6, from hooks/interview-awal/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO interview (id, user_id, match_id, lowongan_title, company, country, interview_date, interview_time, type, meeting_link, interviewer, status, result, confirmed_at, notes) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'C0000000-0000-0000-0000-000000000001', 'Production Engineer',        'Toyota Motor Corporation', 'jp', '2026-04-15', '10:00 - 11:00 WIB', 'online',  'https://zoom.us/j/123456789',            'Mr. Tanaka Hiroshi',  'confirmed', 'pending', '2026-04-10T08:00:00Z', NULL),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'C0000000-0000-0000-0000-000000000002', 'Quality Control Technician',  'Samsung Electronics',     'kr', '2026-04-20', '14:00 - 15:30 WIB', 'offline', NULL,                                     'Ms. Kim Ji-won',      'scheduled', 'pending', NULL, NULL),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'C0000000-0000-0000-0000-000000000003', 'Assembly Line Worker',        'Honda Motor Japan',       'jp', '2026-03-10', '09:00 - 10:00 WIB', 'online',  'https://meet.google.com/abc-defg-hij',   'Mr. Yamamoto Kenji',  'completed', 'passed',  '2026-03-05T10:00:00Z', 'Kandidat menunjukkan kemampuan teknis yang baik. Komunikasi lancar. Direkomendasikan untuk tahap selanjutnya.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', NULL,                                   'Food Processing Operator',   'Ajinomoto Japan',        'jp', '2026-03-28', '09:30 - 10:30 WIB', 'online',  'https://zoom.us/j/888999000',            'Ms. Nakamura Yuki',   'completed', 'passed',  '2026-03-24T11:00:00Z', 'Kandidat sangat antusias dan memiliki pengalaman relevan.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', NULL,                                   'IT Support Engineer',        'LG Electronics',          'kr', '2026-02-20', '15:00 - 16:00 WIB', 'online',  'https://zoom.us/j/555666777',            'Mr. Lee Sung-min',    'cancelled', 'pending', NULL, 'Interview dibatalkan karena posisi sudah terisi.');

-- ────────────────────────────────────────────────────────────
-- WAWANCARA (interview perusahaan LN — step 9, from hooks/admin/wawancara/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO wawancara (id, user_id, company, position, date, time, type, location, interviewer, status, result, notes) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Toyota Motor Corporation', 'Production Engineer',     '2026-04-10', '10:00', 'online',  'https://zoom.us/j/123456789',                                          'Mr. Tanaka Hiroshi',   'scheduled', 'pending', 'Siapkan portfolio teknik. Wawancara dalam bahasa Inggris dan Jepang.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Mitsubishi Electric',      'Electrical Engineer',     '2026-03-25', '09:00', 'offline', 'Mitsubishi Office Jakarta, Jl. Sudirman No. 10 - Ruang Meeting Lt. 3',  'Mr. Nakamura Kenji',   'completed', 'passed',  'Wawancara berjalan lancar. Kandidat sangat kompeten.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Toshiba Corporation',      'Electronics Engineer',    '2026-04-22', '13:30', 'online',  'https://teams.microsoft.com/l/meetup-join/xyz',                         'Mr. Kobayashi Ryo',    'scheduled', 'pending', 'Wawancara teknis + presentasi proyek.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Lotte Corporation',         'Food Technologist',      '2026-04-18', '14:30', 'offline', 'Lotte Indonesia HQ, Jakarta - Lab Quality Control',                     'Dr. Choi Min-jun',     'scheduled', 'pending', 'Bawa sertifikat TOPIK dan CV terbaru.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Samsung Electronics Korea', 'Software Developer',     '2026-03-28', '13:00', 'online',  'https://teams.microsoft.com/l/meetup-join/abc',                         'Ms. Kim Ji-won',       'completed', 'passed',  'Kandidat lulus dengan nilai sangat baik.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'Panasonic Corporation',     'Quality Assurance Engineer','2026-04-12','14:00', 'online',  'https://meet.google.com/abc-defg-hij',                                  'Ms. Yamamoto Yuki',    'scheduled', 'pending', 'Bawa sertifikat JLPT N3.'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'Honda Motor Co.',           'Production Operator',    '2026-04-05', '08:00', 'online',  'https://meet.google.com/xyz-abcd-efg',                                  'Mr. Watanabe Hiroshi', 'scheduled', 'pending', NULL);

-- ────────────────────────────────────────────────────────────
-- KONTRAK (from hooks/admin/kontrak/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO kontrak (id, user_id, type, company, position, duration, start_date, end_date, salary, benefits, terms, document_url, status, reviewed_by, created_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'program',  'Kampus Gratis Indonesia',    'Peserta Program Magang Jepang', '12 bulan', '2025-12-01', '2026-11-30', 'Rp 0',              '["Pelatihan bahasa Jepang","Bimbingan karir","Akses platform premium"]', NULL, '/docs/kontrak-k-007.pdf', 'completed', 'Admin A', '2025-11-15T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'kerja-ln', 'Toyota Manufacturing Japan', 'Operator Produksi',             '3 tahun',  '2026-04-01', '2029-03-31', 'JPY 180,000/bulan', '["Akomodasi","Asuransi kesehatan","Tiket PP","Makan siang"]',           NULL, '/docs/kontrak-k-002.pdf', 'pending',   'Admin B', '2026-03-01T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'program',  'Kampus Gratis Indonesia',    'Peserta Program Korea Selatan', '6 bulan',  '2026-03-01', '2026-08-31', 'Rp 0',              '["Pelatihan bahasa Korea","Bimbingan karir"]',                          NULL, NULL,                      'draft',     NULL,      '2026-02-20T14:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'program',  'Kampus Gratis Indonesia',    'Peserta Program Magang Jepang', '12 bulan', '2026-04-01', '2027-03-31', 'Rp 0',              '["Pelatihan bahasa Jepang","Bimbingan karir"]',                         NULL, NULL,                      'draft',     NULL,      '2026-03-13T08:00:00Z');

-- ────────────────────────────────────────────────────────────
-- TES RESULT (from hooks/admin/tes-sertifikasi/constant.ts — results)
-- ────────────────────────────────────────────────────────────
INSERT INTO tes_result (id, user_id, tes_id, score, status, sertifikat_url, taken_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 102, 'passed', '/certs/jlpt-n3-budi.pdf',     '2026-03-10T09:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000004',  92, 'passed', '/certs/manufaktur-budi.pdf',   '2026-03-12T13:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000005',  88, 'passed', '/certs/it-budi.pdf',           '2026-03-18T13:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000002',  95, 'passed', '/certs/jlpt-n2-budi.pdf',     '2026-03-22T09:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000007',  78, 'passed', '/certs/psikologi-budi.pdf',   '2026-03-08T10:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000003', 185, 'passed', '/certs/topik4-siti.pdf',      '2026-03-15T09:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000007',  82, 'passed', '/certs/psikologi-siti.pdf',   '2026-03-08T10:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000007',  55, 'failed', NULL,                           '2026-03-08T10:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000001',  78, 'failed', NULL,                           '2026-03-10T09:30:00Z');

-- ────────────────────────────────────────────────────────────
-- PELATIHAN PROGRESS (from hooks/admin/pelatihan/constant.ts — progress)
-- ────────────────────────────────────────────────────────────
INSERT INTO pelatihan_progress (id, user_id, pelatihan_id, progress, completed_modules, total_modules, status, enrolled_at, completed_at) VALUES
  -- Budi in plt-001 (Bahasa Jepang N5)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 100, 12, 12, 'completed',   '2026-01-20T10:00:00Z', '2026-03-15T14:00:00Z'),
  -- Budi in plt-003 (Budaya Kerja Jepang)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000003', 100,  4,  4, 'completed',   '2026-02-05T09:00:00Z', '2026-02-19T12:00:00Z'),
  -- Budi in plt-005 (Interview Kerja Internasional)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000005',  67,  4,  6, 'in_progress', '2026-02-15T19:00:00Z', NULL),
  -- Siti in plt-002 (Bahasa Korea TOPIK 1)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002',  60,  9, 15, 'in_progress', '2026-01-25T10:00:00Z', NULL),
  -- Siti in plt-004 (CV & Resume)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000004', 100,  3,  3, 'completed',   '2026-02-10T19:00:00Z', '2026-02-17T21:00:00Z'),
  -- Ahmad in plt-001 (Bahasa Jepang N5)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001',   8,  1, 12, 'in_progress', '2026-03-10T10:00:00Z', NULL),
  -- Ahmad in plt-004 (CV & Resume)
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000004',  33,  1,  3, 'in_progress', '2026-02-10T19:00:00Z', NULL);

-- ────────────────────────────────────────────────────────────
-- PEMBEKALAN PROGRESS (from hooks/admin/pembekalan/constant.ts — progress)
-- ────────────────────────────────────────────────────────────
INSERT INTO pembekalan_progress (id, user_id, pembekalan_id, progress, completed_modules, total_modules, status) VALUES
  -- Budi in Pembekalan Jepang
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 75, 3, 4, 'in_progress'),
  -- Budi in Pembekalan Umum
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000003', 25, 1, 4, 'in_progress'),
  -- Siti in Pembekalan Korea Selatan
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000002', 100, 4, 4, 'completed'),
  -- Siti in Pembekalan Umum
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000003', 75, 3, 4, 'in_progress'),
  -- Ahmad in Pembekalan Jepang
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000001',  0, 0, 4, 'enrolled'),
  -- Ahmad in Pembekalan Umum
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000003',  0, 0, 4, 'enrolled');

-- ────────────────────────────────────────────────────────────
-- VISA APPLICATION (from hooks/admin/visa/constant.ts — applications)
-- ────────────────────────────────────────────────────────────
INSERT INTO visa_application (id, user_id, visa_type_id, documents, status, submitted_at, reviewed_by, notes) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '70000000-0000-0000-0000-000000000001', '[{"name":"Paspor","status":"approved"},{"name":"Sertifikat JLPT N4","status":"approved"},{"name":"Sertifikat Keterampilan","status":"approved"}]', 'approved',   '2026-03-15T09:00:00Z', 'Admin Visa', 'Semua dokumen lengkap dan valid'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '70000000-0000-0000-0000-000000000004', '[{"name":"Paspor","status":"pending"},{"name":"Sertifikat TOPIK","status":"pending"}]',                                                         'pending',    '2026-03-28T11:45:00Z', NULL,         NULL),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '70000000-0000-0000-0000-000000000002', '[{"name":"Paspor","status":"approved"},{"name":"Sertifikat Bahasa Jepang","status":"approved"},{"name":"Surat Rekomendasi","status":"pending"}]', 'in_review',  '2026-03-20T14:15:00Z', 'Admin Visa', NULL),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '70000000-0000-0000-0000-000000000001', '[{"name":"Paspor","status":"pending"},{"name":"Sertifikat JLPT N4","status":"pending"}]',                                                       'pending',    '2026-03-25T10:30:00Z', NULL,         NULL);

-- ────────────────────────────────────────────────────────────
-- PEMBIAYAAN PENGAJUAN (from hooks/admin/pembiayaan/constant.ts — pengajuan)
-- ────────────────────────────────────────────────────────────
INSERT INTO pembiayaan_pengajuan (id, user_id, skema_id, amount, status, reviewed_by, notes, created_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '80000000-0000-0000-0000-000000000001', 8000000,  'approved',  'Admin A', NULL,                              '2026-02-01T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '80000000-0000-0000-0000-000000000003', 15000000, 'rejected',  'Admin B', 'Tidak lulus seleksi perusahaan',   '2026-01-10T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '80000000-0000-0000-0000-000000000002', 15000000, 'pending',   NULL,      NULL,                              '2026-02-10T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '80000000-0000-0000-0000-000000000003', 20000000, 'disbursed', 'Admin B', NULL,                              '2025-12-01T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '80000000-0000-0000-0000-000000000001', 5000000,  'pending',   NULL,      NULL,                              '2026-03-13T08:00:00Z');

-- ────────────────────────────────────────────────────────────
-- PERJALANAN (from hooks/admin/perjalanan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO perjalanan (id, user_id, route, airline, departure_date, arrival_date, ticket_number, estimated_cost, status) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Surabaya (SUB) → Osaka (KIX)',  'ANA',              '2026-03-28T08:00:00Z', '2026-03-28T18:00:00Z', 'NH-789012', 9000000,  'departed'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Jakarta (CGK) → Seoul (ICN)',   'Korean Air',       '2026-04-10T14:30:00Z', '2026-04-10T23:00:00Z', 'KE-123456', 7200000,  'booked'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'Jakarta (CGK) → Tokyo (NRT)',   'Garuda Indonesia', '2026-04-15T10:00:00Z', '2026-04-15T20:00:00Z', NULL,        8500000,  'planned');

-- ────────────────────────────────────────────────────────────
-- ASURANSI (from hooks/admin/perjalanan/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO asuransi (id, user_id, package_name, provider, coverage, premium_monthly, valid_until, status) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Premium Protection',              'Prudential',     '["Medical","Accident","Emergency Evacuation","Dental","Vision"]', 750000, '2027-03-28', 'active'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Basic Health Coverage',           'AXA Mandiri',    '["Medical","Accident"]',                                         300000, '2027-04-10', 'active'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'Comprehensive Health Insurance',  'Allianz Global', '["Medical","Accident","Emergency Evacuation","Repatriation"]',    500000, '2027-04-15', 'active');

-- ────────────────────────────────────────────────────────────
-- PAYMENT HISTORY (from hooks/admin/paket/constant.ts — payment history)
-- ────────────────────────────────────────────────────────────
INSERT INTO payment_history (id, user_id, paket_id, amount, payment_method, status, paid_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000003', 599000, 'OVO',           'paid', '2025-11-05T09:15:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 299000, 'Transfer Bank', 'paid', '2025-09-01T08:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 299000, 'GoPay',         'paid', '2026-02-15T14:20:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000001', 0,      '-',             'paid', '2026-03-13T08:00:00Z');

-- ────────────────────────────────────────────────────────────
-- REPATRIASI (from hooks/admin/repatriasi/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO repatriasi (id, user_id, country, company, contract_end_date, flight_date, status, checklist) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'jp', 'Fujitsu Ltd',         '2026-05-15', NULL, 'preparing', '["Tiket pulang sudah dipesan","Clearance dari HRD perusahaan","Pengembalian peralatan kerja"]'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'kr', 'Samsung Electronics', '2026-06-15', NULL, 'preparing', '[]');

-- ────────────────────────────────────────────────────────────
-- EXIT INTERVIEW (from hooks/repatriasi-user/constant.ts)
-- No exit interviews yet — test users are still abroad.
-- Uncomment below to seed a sample:
-- ────────────────────────────────────────────────────────────
-- INSERT INTO exit_interview (id, user_id, repatriasi_id, rating, pengalaman, saran, answers, created_at) VALUES
--   (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', NULL, 4, 'Pengalaman kerja sangat berharga, banyak belajar budaya dan skill baru.', 'Tingkatkan pendampingan di bulan pertama.', '{"q1":"Sangat positif","q2":"Adaptasi budaya","q3":"Ya, cukup baik","q4":"Pendampingan awal","q5":"Ya, pasti"}', '2026-06-01T10:00:00Z');

-- ════════════════════════════════════════════════════════════
-- PHASE 3: SUPPORT TABLES
-- ════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
-- NOTIFIKASI (from hooks/notifikasi-user/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO notifikasi (id, user_id, type, title, message, is_read, link, created_at) VALUES
  -- Budi notifications
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'success', 'Dokumen Visa Disetujui',        'Visa SSW Anda telah disetujui. Silakan lanjut ke tahap berikutnya.',                       false, '/visa-izin-tinggal',     '2026-04-17T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'success', 'Kontrak Program Aktif',         'Kontrak program Anda dengan Kerjadiluar kini telah aktif.',                                false, '/kontrak',               '2026-04-15T14:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'info',    'Jadwal Wawancara Dikonfirmasi', 'Wawancara Anda dengan Fujitsu dijadwalkan 22 April 2026 pukul 10.00 WIB.',                 false, '/wawancara-persetujuan', '2026-04-14T08:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'warning', 'Dokumen Belum Lengkap',         'Mohon lengkapi SKCK dan surat keterangan sehat sebelum 30 April.',                         true,  '/profile',               '2026-04-12T11:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'success', 'Tes JLPT Lulus!',               'Selamat! Anda lulus JLPT N3 dengan skor 95.',                                              true,  '/tes-sertifikasi',       '2026-04-10T16:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'info',    'Pelatihan Baru Tersedia',       'Modul "Etika Bisnis Jepang" sudah bisa diakses.',                                          true,  '/pelatihan',             '2026-04-08T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'info',    'Matching Lowongan Ditemukan',   '3 lowongan cocok dengan profil Anda telah ditemukan.',                                     true,  '/matching',              '2026-04-05T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'success', 'Pembayaran Diterima',           'Pembayaran paket Premium sebesar Rp 2.500.000 telah terkonfirmasi.',                       true,  '/pilihan-paket',         '2026-04-01T14:00:00Z'),
  -- Siti notifications
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'info',    'Jadwal Interview Awal',         'Interview awal Anda dijadwalkan 20 April 2026.',                                           false, '/interview-awal',        '2026-04-14T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'warning', 'Dokumen Visa Belum Lengkap',    'Mohon lengkapi dokumen visa sebelum 15 Mei.',                                              false, '/visa-izin-tinggal',     '2026-04-10T09:00:00Z'),
  -- Ahmad notifications
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'info',    'Selamat Datang!',               'Selamat bergabung di Kerjadiluar. Mulai lengkapi profil Anda.',                             false, '/profile',               '2026-03-13T08:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'info',    'Pelatihan Tersedia',            'Anda bisa mulai mengikuti pelatihan bahasa Jepang N5.',                                    true,  '/pelatihan',             '2026-03-15T10:00:00Z');

-- ────────────────────────────────────────────────────────────
-- TIKET SUPPORT (from hooks/admin/customer-care/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO tiket_support (id, user_id, subject, category, message, status, assigned_to, rating, catatan, needs_follow_up, created_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Pertanyaan tentang proses matching',  'matching',   'Halo admin, sudah 2 minggu sejak upload CV tapi belum ada notifikasi matching. Apakah ada masalah dengan CV saya?', 'open',        NULL,      NULL, NULL, false, '2026-04-15T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Dokumen paspor ditolak',              'dokumen',    'Dokumen paspor saya ditolak tapi tidak ada keterangan alasannya. Mohon bantuannya.',                                 'in_progress', 'Admin A', NULL, NULL, false, '2026-04-14T14:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Jadwal wawancara bentrok',            'wawancara',  'Jadwal wawancara saya bertabrakan dengan jam kerja. Bisa dijadwalkan ulang ke sore hari?',                           'resolved',    'Admin B', NULL, NULL, false, '2026-04-12T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'Tidak bisa akses halaman pelatihan',  'pelatihan',  'Setelah login, halaman pelatihan selalu menampilkan error 403. Sudah coba clear cache tapi masih sama.',              'open',        NULL,      NULL, NULL, false, '2026-04-15T11:00:00Z');

-- ────────────────────────────────────────────────────────────
-- KOMUNITAS POST (from hooks/admin/komunitas/constant.ts — posts)
-- ────────────────────────────────────────────────────────────
INSERT INTO komunitas_post (id, komunitas_id, author_id, content, likes_count, comments_count, created_at) VALUES
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Halo semua! Baru 2 minggu di Tokyo, ada yang punya rekomendasi restoran halal di daerah Shinjuku?', 24, 12, '2026-04-10T08:30:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'WASPADA!! Ada oknum yang mengatasnamakan Kerjadiluar minta bayar biaya visa tambahan via transfer pribadi. JANGAN DIBAYAR! Laporkan ke admin.', 89, 15, '2026-04-08T10:00:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'Akhirnya dapat apartemen di Mapo-gu! Kalau ada yang butuh info soal cari tempat tinggal di Seoul bisa DM ya.', 31, 8, '2026-04-07T09:00:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'Setelah 2 tahun di Korea, sekarang sudah balik ke Indonesia dan buka usaha sendiri pakai tabungan. Makasih Kerjadiluar!', 142, 38, '2026-04-05T11:00:00Z');

-- ────────────────────────────────────────────────────────────
-- KOMUNITAS MEMBER
-- ────────────────────────────────────────────────────────────
INSERT INTO komunitas_member (id, komunitas_id, user_id, joined_at) VALUES
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', '2026-01-15T10:00:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', '2026-03-15T10:00:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', '2026-02-01T10:00:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', '2026-03-01T10:00:00Z'),
  (gen_random_uuid(), 'A0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', '2026-03-01T10:00:00Z')
ON CONFLICT (komunitas_id, user_id) DO NOTHING;

-- ────────────────────────────────────────────────────────────
-- AUDIT LOG (from hooks/admin/audit-log/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO audit_log (id, admin_id, admin_name, action, target, detail, created_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'APPROVE', 'Peserta: Budi Santoso',             'Dokumen paspor disetujui',                     '2026-04-15T09:15:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'REJECT',  'Matching: m-003',                   'CV ditolak — skor bahasa kurang',              '2026-04-15T09:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'UPDATE',  'Peserta: Siti Rahayu',              'Pipeline step diperbarui ke tahap 6',          '2026-04-14T16:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'CREATE',  'Lowongan: Software Engineer Tokyo', 'Lowongan baru ditambahkan',                    '2026-04-14T14:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'ASSIGN',  'Tiket: t-002',                      'Tiket ditugaskan ke Admin A',                  '2026-04-14T13:45:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'LOGIN',   'System',                            'Login dari IP 192.168.1.1',                    '2026-04-14T08:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'DELETE',  'Post: post-005',                    'Post spam dihapus dari komunitas',             '2026-04-13T17:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'APPROVE', 'Matching: m-002',                   'Matching disetujui untuk lanjut ke interview', '2026-04-13T15:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'UPDATE',  'Wawancara: w-003',                  'Hasil wawancara diperbarui: Lulus',            '2026-04-13T14:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'CREATE',  'Admin User: Admin C',               'Akun admin baru dibuat dengan role Admin',     '2026-04-13T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'UPDATE',  'Pelatihan: Bahasa Jepang N3',       'Kapasitas diperbarui dari 20 ke 30 peserta',   '2026-04-12T11:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'APPROVE', 'Visa: Budi Santoso',                'Pengajuan visa disetujui untuk proses',        '2026-04-12T09:30:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'UPDATE',  'Pengaturan Sistem',                 'Nama situs diperbarui',                        '2026-04-11T16:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'CREATE',  'Wawancara: Siti Rahayu',            'Wawancara dijadwalkan 20 April 2026',          '2026-04-11T14:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'REJECT',  'Peserta: Ahmad Wijaya',             'Dokumen CV ditolak — format tidak sesuai',     '2026-04-11T11:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'LOGIN',   'System',                            'Login dari IP 10.0.0.5',                       '2026-04-11T08:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'DELETE',  'Lowongan: Cook Tokyo (Closed)',      'Lowongan expired dihapus',                     '2026-04-10T15:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'ASSIGN',  'Tiket: t-006',                      'Tiket ditugaskan ke Admin C',                  '2026-04-10T13:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'UPDATE',  'Repatriasi: Budi Santoso',          'Status diperbarui ke Tiket Diproses',          '2026-04-10T10:00:00Z'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Admin Kerjadiluar', 'CREATE',  'Paket: Enterprise Plan',            'Paket harga Enterprise ditambahkan',           '2026-04-09T09:00:00Z');

-- ────────────────────────────────────────────────────────────
-- SERTIFIKAT (from hooks/sertifikat/constant.ts)
-- ────────────────────────────────────────────────────────────
INSERT INTO sertifikat (id, user_id, nama, tipe, issuer, tanggal, download_url) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Pelatihan Bahasa Jepang N3',       'pelatihan',  'Kerjadiluar Language Center',                        '2026-01-20', '/sertifikat/bahasa-jepang.pdf'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Pelatihan Budaya Jepang',          'pelatihan',  'Kerjadiluar',                                        '2026-02-05', '/sertifikat/budaya-jepang.pdf'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'JLPT N3',                          'tes',        'Japan Foundation',                                    '2026-02-10', '/sertifikat/jlpt-n3.pdf'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Tes Kompetensi Teknis Manufaktur', 'tes',        'BNSP',                                               '2026-02-25', '/sertifikat/tes-teknis.pdf'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'Pembekalan Keberangkatan',         'pembekalan', 'Kerjadiluar',                                        '2026-03-15', '/sertifikat/pembekalan.pdf'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'TOPIK II Level 4',                 'tes',        'National Institute for International Education',     '2026-03-15', '/sertifikat/topik4-siti.pdf'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Pelatihan Bahasa Korea TOPIK 1',   'pelatihan',  'Kerjadiluar Language Center',                        '2026-02-20', '/sertifikat/bahasa-korea.pdf');

-- ════════════════════════════════════════════════════════════
-- DONE
-- ════════════════════════════════════════════════════════════
