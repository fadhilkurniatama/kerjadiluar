-- ==========================================
-- MIGRATION: Create missing tables + seed data
-- Run in Supabase Dashboard > SQL Editor
-- ==========================================

-- 1. VISA_APPLICATION (pengajuan visa individu)
CREATE TABLE IF NOT EXISTS visa_application (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  visa_type_id TEXT REFERENCES visa_type(id),
  nomor_visa TEXT,
  tanggal_pengajuan TIMESTAMPTZ DEFAULT now(),
  tanggal_terbit TIMESTAMPTZ,
  tanggal_expired TIMESTAMPTZ,
  negara TEXT NOT NULL DEFAULT 'Jepang',
  status TEXT NOT NULL DEFAULT 'pending',
  catatan TEXT,
  dokumen_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. DOCUMENTS (upload dokumen peserta)
CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  file_name TEXT,
  file_url TEXT,
  file_size BIGINT DEFAULT 0,
  mime_type TEXT,
  status TEXT DEFAULT 'pending',
  verified_at TIMESTAMPTZ,
  verified_by TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. PERJALANAN (tiket keberangkatan/kepulangan)
CREATE TABLE IF NOT EXISTS perjalanan (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  tipe TEXT NOT NULL DEFAULT 'keberangkatan',
  asal TEXT,
  tujuan TEXT,
  tanggal_berangkat TIMESTAMPTZ,
  tanggal_tiba TIMESTAMPTZ,
  maskapai TEXT,
  nomor_penerbangan TEXT,
  nomor_tiket TEXT,
  kelas TEXT DEFAULT 'economy',
  harga BIGINT DEFAULT 0,
  mata_uang TEXT DEFAULT 'IDR',
  status TEXT NOT NULL DEFAULT 'scheduled',
  catatan TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 4. ASURANSI (asuransi perjalanan)
CREATE TABLE IF NOT EXISTS asuransi (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  perjalanan_id TEXT REFERENCES perjalanan(id),
  provider TEXT NOT NULL,
  nomor_polis TEXT,
  tipe TEXT DEFAULT 'travel',
  cakupan TEXT[],
  nilai_pertanggungan BIGINT DEFAULT 0,
  mata_uang TEXT DEFAULT 'IDR',
  tanggal_mulai TIMESTAMPTZ,
  tanggal_selesai TIMESTAMPTZ,
  premi BIGINT DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  dokumen_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 5. KOMUNITAS_POST (postingan komunitas)
CREATE TABLE IF NOT EXISTS komunitas_post (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  komunitas_id TEXT REFERENCES komunitas(id) ON DELETE CASCADE,
  user_id TEXT REFERENCES users(id),
  judul TEXT,
  konten TEXT NOT NULL,
  media_url TEXT[],
  tipe TEXT DEFAULT 'text',
  jumlah_like INTEGER DEFAULT 0,
  jumlah_komentar INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 6. PAYMENT_HISTORY (riwayat pembayaran paket)
CREATE TABLE IF NOT EXISTS payment_history (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  paket_id TEXT REFERENCES paket(id),
  amount BIGINT NOT NULL DEFAULT 0,
  currency TEXT DEFAULT 'IDR',
  method TEXT DEFAULT 'transfer',
  reference_number TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  paid_at TIMESTAMPTZ,
  invoice_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 7. PEMBIAYAAN_PENGAJUAN (pengajuan pembiayaan)
CREATE TABLE IF NOT EXISTS pembiayaan_pengajuan (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  skema_id TEXT REFERENCES pembiayaan_skema(id),
  jumlah BIGINT NOT NULL DEFAULT 0,
  mata_uang TEXT DEFAULT 'IDR',
  tenor INTEGER DEFAULT 12,
  tujuan_penggunaan TEXT,
  cicilan_per_bulan BIGINT DEFAULT 0,
  sisa_tagihan BIGINT DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  catatan_admin TEXT,
  disetujui_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 8. REPATRIASI (permohonan pemulangan)
CREATE TABLE IF NOT EXISTS repatriasi (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  alasan TEXT NOT NULL,
  negara_asal TEXT DEFAULT 'Indonesia',
  negara_tujuan TEXT,
  tanggal_rencana TIMESTAMPTZ,
  tanggal_aktual TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'pending',
  bantuan TEXT[],
  biaya BIGINT DEFAULT 0,
  catatan_admin TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 9. TIKET_SUPPORT (customer care / helpdesk)
CREATE TABLE IF NOT EXISTS tiket_support (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  category TEXT DEFAULT 'umum',
  priority TEXT DEFAULT 'normal',
  status TEXT NOT NULL DEFAULT 'open',
  assigned_to TEXT,
  replies JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ==========================================
-- SEED DATA
-- ==========================================

-- Get sample user IDs (cmnlb70gv0000lo7v2qdiceyq is primary test user)
DO $$
DECLARE
  test_user_id TEXT := 'cmnlb70gv0000lo7v2qdiceyq';
BEGIN

-- VISA_APPLICATION
INSERT INTO visa_application (id, user_id, visa_type_id, nomor_visa, tanggal_pengajuan, negara, status, catatan) VALUES
  ('va-001', test_user_id, (SELECT id FROM visa_type LIMIT 1), 'JP2026-001234', '2026-03-15', 'Jepang', 'approved', 'Visa kerja disetujui'),
  ('va-002', test_user_id, (SELECT id FROM visa_type LIMIT 1 OFFSET 1), 'KR2026-005678', '2026-04-01', 'Korea', 'in_review', 'Sedang review KBRI'),
  ('va-003', test_user_id, (SELECT id FROM visa_type LIMIT 1), NULL, '2026-04-20', 'Jepang', 'pending', 'Menunggu dokumen lengkap')
ON CONFLICT (id) DO NOTHING;

-- DOCUMENTS
INSERT INTO documents (id, user_id, type, name, file_name, file_url, status) VALUES
  ('doc-001', test_user_id, 'paspor', 'Paspor', 'paspor.pdf', '/uploads/paspor.pdf', 'verified'),
  ('doc-002', test_user_id, 'ktp', 'KTP', 'ktp.pdf', '/uploads/ktp.pdf', 'verified'),
  ('doc-003', test_user_id, 'ijazah', 'Ijazah SMA', 'ijazah.pdf', '/uploads/ijazah.pdf', 'pending'),
  ('doc-004', test_user_id, 'cv', 'Curriculum Vitae', 'cv.pdf', '/uploads/cv.pdf', 'verified'),
  ('doc-005', test_user_id, 'foto', 'Pas Foto 3x4', 'foto.jpg', '/uploads/foto.jpg', 'verified')
ON CONFLICT (id) DO NOTHING;

-- PERJALANAN
INSERT INTO perjalanan (id, user_id, tipe, asal, tujuan, tanggal_berangkat, tanggal_tiba, maskapai, nomor_penerbangan, nomor_tiket, kelas, harga, mata_uang, status) VALUES
  ('trv-001', test_user_id, 'keberangkatan', 'Jakarta (CGK)', 'Tokyo (NRT)', '2026-08-01 08:00', '2026-08-01 18:30', 'Garuda Indonesia', 'GA880', 'ET126-GA-880', 'economy', 12500000, 'IDR', 'scheduled'),
  ('trv-002', test_user_id, 'keberangkatan', 'Jakarta (CGK)', 'Seoul (ICN)', '2026-07-15 23:00', '2026-07-16 08:15', 'Korean Air', 'KE628', 'ET889-KE-628', 'economy', 8500000, 'IDR', 'scheduled'),
  ('trv-003', test_user_id, 'kepulangan', 'Tokyo (NRT)', 'Jakarta (CGK)', '2029-08-01 20:00', '2029-08-02 04:30', 'ANA', 'NH855', 'ET451-NH-855', 'economy', 11000000, 'IDR', 'pending'),
  ('trv-004', test_user_id, 'keberangkatan', 'Jakarta (CGK)', 'Taipei (TPE)', '2026-09-10 10:00', '2026-09-10 15:30', 'EVA Air', 'BR238', 'ET672-BR-238', 'economy', 6200000, 'IDR', 'scheduled')
ON CONFLICT (id) DO NOTHING;

-- ASURANSI
INSERT INTO asuransi (id, user_id, perjalanan_id, provider, nomor_polis, tipe, cakupan, nilai_pertanggungan, mata_uang, tanggal_mulai, tanggal_selesai, premi, status) VALUES
  ('ins-001', test_user_id, 'trv-001', 'AXA Mandiri', 'AXA-TRV-2026-001', 'travel', ARRAY['Kecelakaan','Kesehatan','Evakuasi Medis'], 500000000, 'IDR', '2026-08-01', '2029-08-01', 2500000, 'active'),
  ('ins-002', test_user_id, 'trv-002', 'Allianz', 'ALZ-TRV-2026-042', 'travel', ARRAY['Kecelakaan','Kesehatan','Bagasi','Penundaan'], 300000000, 'IDR', '2026-07-15', '2028-07-15', 1800000, 'active'),
  ('ins-003', test_user_id, NULL, 'Sinar Mas', 'SM-HEALTH-2026-11', 'kesehatan', ARRAY['Rawat Inap','Rawat Jalan','Operasi'], 200000000, 'IDR', '2026-08-01', '2027-08-01', 3600000, 'pending'),
  ('ins-004', test_user_id, 'trv-004', 'Zurich', 'ZUR-TRV-2026-88', 'travel', ARRAY['Kecelakaan','Evakuasi','Kehilangan Dokumen'], 250000000, 'IDR', '2026-09-10', '2028-09-10', 1500000, 'active')
ON CONFLICT (id) DO NOTHING;

-- KOMUNITAS_POST
INSERT INTO komunitas_post (id, komunitas_id, user_id, judul, konten, tipe, jumlah_like, jumlah_komentar, status) VALUES
  ('post-001', 'kom-001', test_user_id, 'Tips Interview Perusahaan Jepang', 'Berdasarkan pengalaman saya interview dengan 5 perusahaan Jepang, berikut tips yang perlu diperhatikan: 1) Datang 10 menit lebih awal. 2) Bawa CV rapi dalam map. 3) Jawab singkat dan jelas...', 'text', 42, 15, 'published'),
  ('post-002', 'kom-001', test_user_id, 'Info Lowongan Kaigo di Osaka', 'Ada lowongan baru untuk caregiver di Osaka. Gaji 200000 yen/bulan. Minat silakan DM', 'text', 28, 8, 'published'),
  ('post-003', 'kom-005', test_user_id, 'Cara Buka Rekening Bank di Korea', 'Step by step cara buka rekening KB Bank sebagai pekerja asing...', 'text', 67, 22, 'published'),
  ('post-004', 'kom-007', test_user_id, 'Sertifikasi Kaigo, Gimana Prosesnya?', 'Sharing pengalaman ambil sertifikasi kaigofukushishi di Jepang', 'text', 35, 12, 'published'),
  ('post-005', 'kom-009', test_user_id, 'Masjid Terdekat di Tokyo', 'List masjid di area Tokyo yang ramah pekerja Indonesia', 'text', 89, 31, 'published')
ON CONFLICT (id) DO NOTHING;

-- PAYMENT_HISTORY
INSERT INTO payment_history (id, user_id, paket_id, amount, currency, method, reference_number, status, paid_at) VALUES
  ('pay-001', test_user_id, 'pkt-002', 1500000, 'IDR', 'transfer_bank', 'TRX-2026-001', 'success', '2026-03-10 14:30'),
  ('pay-002', test_user_id, 'pkt-004', 2500000, 'IDR', 'transfer_bank', 'TRX-2026-002', 'success', '2026-04-05 09:15'),
  ('pay-003', test_user_id, 'pkt-003', 3000000, 'IDR', 'virtual_account', 'VA-BNI-2026-003', 'success', '2026-04-15 11:20'),
  ('pay-004', test_user_id, 'pkt-005', 5000000, 'IDR', 'transfer_bank', 'TRX-2026-004', 'pending', NULL),
  ('pay-005', test_user_id, 'pkt-001', 0, 'IDR', 'free', 'FREE-001', 'success', '2026-02-01 10:00')
ON CONFLICT (id) DO NOTHING;

-- PEMBIAYAAN_PENGAJUAN
INSERT INTO pembiayaan_pengajuan (id, user_id, skema_id, jumlah, tenor, tujuan_penggunaan, cicilan_per_bulan, sisa_tagihan, status, catatan_admin) VALUES
  ('fin-001', test_user_id, (SELECT id FROM pembiayaan_skema LIMIT 1), 25000000, 12, 'Biaya keberangkatan ke Jepang', 2200000, 22000000, 'approved', 'Disetujui, mulai cicilan bulan depan'),
  ('fin-002', test_user_id, (SELECT id FROM pembiayaan_skema LIMIT 1 OFFSET 1), 15000000, 6, 'Biaya pelatihan bahasa', 2600000, 0, 'completed', 'Sudah lunas'),
  ('fin-003', test_user_id, (SELECT id FROM pembiayaan_skema LIMIT 1), 40000000, 24, 'Biaya program lengkap ke Korea', 1800000, 40000000, 'pending', 'Menunggu verifikasi dokumen'),
  ('fin-004', test_user_id, (SELECT id FROM pembiayaan_skema LIMIT 1 OFFSET 2), 10000000, 10, 'Biaya tes sertifikasi', 1050000, 7350000, 'active', 'Cicilan berjalan 3 dari 10')
ON CONFLICT (id) DO NOTHING;

-- REPATRIASI
INSERT INTO repatriasi (id, user_id, alasan, negara_asal, negara_tujuan, tanggal_rencana, status, bantuan, biaya, catatan_admin) VALUES
  ('rep-001', test_user_id, 'Kontrak kerja selesai', 'Jepang', 'Indonesia', '2029-08-15', 'pending', ARRAY['Tiket Pesawat','Shipping Barang'], 15000000, 'Menunggu jadwal keberangkatan'),
  ('rep-002', test_user_id, 'Masalah kesehatan keluarga', 'Korea', 'Indonesia', '2026-06-20', 'approved', ARRAY['Tiket Pesawat','Biaya Transport'], 8500000, 'Disetujui dengan alasan darurat'),
  ('rep-003', test_user_id, 'Pemutusan hubungan kerja', 'Taiwan', 'Indonesia', '2026-05-15', 'completed', ARRAY['Tiket Pesawat','Bantuan Hukum'], 12000000, 'Pemulangan sudah selesai'),
  ('rep-004', test_user_id, 'Kontrak diperpanjang oleh perusahaan baru', 'Jepang', 'Indonesia', '2026-07-01', 'cancelled', ARRAY[]::TEXT[], 0, 'Dibatalkan karena pindah perusahaan')
ON CONFLICT (id) DO NOTHING;

-- TIKET_SUPPORT
INSERT INTO tiket_support (id, user_id, subject, message, category, priority, status, replies) VALUES
  ('tk-001', test_user_id, 'Cara upload dokumen ijazah', 'Saya kesulitan upload ijazah, selalu gagal. Tolong dibantu.', 'teknis', 'normal', 'open', '[]'),
  ('tk-002', test_user_id, 'Pembayaran belum masuk', 'Saya sudah transfer tapi status masih pending sudah 3 hari.', 'pembayaran', 'high', 'in_progress', '[{"from":"admin","message":"Sedang kami cek ke finance","created_at":"2026-04-10"}]'),
  ('tk-003', test_user_id, 'Request perubahan jadwal wawancara', 'Bisakah jadwal wawancara diganti ke minggu depan?', 'wawancara', 'normal', 'resolved', '[{"from":"admin","message":"Sudah diatur ulang","created_at":"2026-04-08"}]'),
  ('tk-004', test_user_id, 'Info visa ditolak', 'Visa saya ditolak, apa langkah selanjutnya?', 'visa', 'high', 'open', '[]'),
  ('tk-005', test_user_id, 'Lupa password akun', 'Tidak bisa login ke akun, tolong reset password.', 'akun', 'low', 'resolved', '[{"from":"admin","message":"Link reset sudah dikirim","created_at":"2026-04-05"}]'),
  ('tk-006', test_user_id, 'Refund paket', 'Saya ingin refund paket yang saya beli karena batal berangkat.', 'pembayaran', 'high', 'open', '[]')
ON CONFLICT (id) DO NOTHING;

END $$;

-- ==========================================
-- VERIFY
-- ==========================================
SELECT 'visa_application' as tbl, COUNT(*) as rows FROM visa_application
UNION ALL SELECT 'documents', COUNT(*) FROM documents
UNION ALL SELECT 'perjalanan', COUNT(*) FROM perjalanan
UNION ALL SELECT 'asuransi', COUNT(*) FROM asuransi
UNION ALL SELECT 'komunitas_post', COUNT(*) FROM komunitas_post
UNION ALL SELECT 'payment_history', COUNT(*) FROM payment_history
UNION ALL SELECT 'pembiayaan_pengajuan', COUNT(*) FROM pembiayaan_pengajuan
UNION ALL SELECT 'repatriasi', COUNT(*) FROM repatriasi
UNION ALL SELECT 'tiket_support', COUNT(*) FROM tiket_support;
