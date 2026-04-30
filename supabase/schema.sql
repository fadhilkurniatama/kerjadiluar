-- ============================================================
-- Kerjadiluar — Full Schema
-- Jalankan di: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- FUNCTION: auto-update updated_at
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ────────────────────────────────────────────────────────────
-- TABLE: users (existing)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  email            TEXT        UNIQUE NOT NULL,
  full_name        TEXT        NOT NULL,
  user_name        TEXT,
  password         TEXT        NOT NULL,
  gender           TEXT,
  phone_number     TEXT,
  avatar           TEXT,
  role             TEXT        NOT NULL DEFAULT 'user'
                               CHECK (role IN ('user', 'admin', 'superadmin')),
  status           TEXT        NOT NULL DEFAULT 'active'
                               CHECK (status IN ('active', 'inactive', 'suspended')),
  reset_token      TEXT,
  reset_token_expiry TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
CREATE INDEX IF NOT EXISTS idx_users_role  ON users (role);
CREATE TRIGGER users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pipeline_history (existing)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pipeline_history (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  step       INTEGER     NOT NULL CHECK (step BETWEEN 1 AND 14),
  status     TEXT        NOT NULL DEFAULT 'pending'
                         CHECK (status IN ('pending', 'in_progress', 'completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, step)
);
CREATE INDEX IF NOT EXISTS idx_pipeline_user ON pipeline_history (user_id);
CREATE TRIGGER pipeline_history_updated_at BEFORE UPDATE ON pipeline_history FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pipeline_history DISABLE ROW LEVEL SECURITY;

-- ════════════════════════════════════════════════════════════
-- PHASE 1: REFERENCE TABLES (no user dependency)
-- ════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
-- TABLE: lowongan
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS lowongan (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title           TEXT        NOT NULL,
  company         TEXT        NOT NULL,
  country         TEXT        NOT NULL,
  city            TEXT,
  type            TEXT        NOT NULL DEFAULT 'full-time'
                              CHECK (type IN ('full-time','part-time','contract','internship')),
  industry        TEXT,
  salary          TEXT,
  currency        TEXT        DEFAULT 'JPY',
  description     TEXT,
  requirements    JSONB       DEFAULT '[]',
  benefits        JSONB       DEFAULT '[]',
  deadline        TIMESTAMPTZ,
  status          TEXT        NOT NULL DEFAULT 'active'
                              CHECK (status IN ('active','closed','draft')),
  applicant_count INTEGER     DEFAULT 0,
  posted_at       TIMESTAMPTZ DEFAULT NOW(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_lowongan_country ON lowongan (country);
CREATE INDEX IF NOT EXISTS idx_lowongan_status  ON lowongan (status);
CREATE TRIGGER lowongan_updated_at BEFORE UPDATE ON lowongan FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE lowongan DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pelatihan
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pelatihan (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  category        TEXT        NOT NULL,
  instructor      TEXT,
  duration        TEXT,
  schedule        TEXT,
  capacity        INTEGER     DEFAULT 30,
  enrolled        INTEGER     DEFAULT 0,
  price           NUMERIC     DEFAULT 0,
  is_free         BOOLEAN     DEFAULT true,
  description     TEXT,
  thumbnail       TEXT,
  total_modules   INTEGER     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'active'
                              CHECK (status IN ('active','draft','archived')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER pelatihan_updated_at BEFORE UPDATE ON pelatihan FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pelatihan DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: program_persiapan
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS program_persiapan (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  category        TEXT        NOT NULL,
  level           TEXT        NOT NULL CHECK (level IN ('beginner','intermediate','advanced')),
  description     TEXT,
  duration        TEXT,
  total_modules   INTEGER     DEFAULT 0,
  thumbnail       TEXT,
  price           NUMERIC     DEFAULT 0,
  is_free         BOOLEAN     DEFAULT true,
  status          TEXT        NOT NULL DEFAULT 'active'
                              CHECK (status IN ('active','draft','archived')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER program_persiapan_updated_at BEFORE UPDATE ON program_persiapan FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE program_persiapan DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: paket
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS paket (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name             TEXT        NOT NULL,
  price            NUMERIC     NOT NULL,
  duration         TEXT,
  description      TEXT,
  features         JSONB       DEFAULT '[]',
  is_popular       BOOLEAN     DEFAULT false,
  is_enterprise    BOOLEAN     DEFAULT false,
  status           TEXT        NOT NULL DEFAULT 'active'
                               CHECK (status IN ('active','inactive')),
  subscriber_count INTEGER     DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER paket_updated_at BEFORE UPDATE ON paket FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE paket DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: tes_sertifikasi
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tes_sertifikasi (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name              TEXT        NOT NULL,
  type              TEXT        NOT NULL,
  level             TEXT,
  duration          INTEGER,
  passing_score     INTEGER     DEFAULT 70,
  price             NUMERIC     DEFAULT 0,
  is_free           BOOLEAN     DEFAULT true,
  schedule          TIMESTAMPTZ,
  is_required       BOOLEAN     DEFAULT false,
  status            TEXT        NOT NULL DEFAULT 'active'
                                CHECK (status IN ('active','draft','archived')),
  participant_count INTEGER     DEFAULT 0,
  pass_rate         NUMERIC     DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER tes_sertifikasi_updated_at BEFORE UPDATE ON tes_sertifikasi FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE tes_sertifikasi DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pembekalan
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pembekalan (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title           TEXT        NOT NULL,
  description     TEXT,
  modules         JSONB       DEFAULT '[]',
  total_modules   INTEGER     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'active'
                              CHECK (status IN ('active','draft','archived')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER pembekalan_updated_at BEFORE UPDATE ON pembekalan FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pembekalan DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: akomodasi
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS akomodasi (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  type            TEXT        NOT NULL,
  country         TEXT        NOT NULL,
  city            TEXT        NOT NULL,
  monthly_fee     NUMERIC     DEFAULT 0,
  is_free         BOOLEAN     DEFAULT false,
  description     TEXT,
  facilities      JSONB       DEFAULT '[]',
  capacity        INTEGER     DEFAULT 1,
  available_units INTEGER     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'available'
                              CHECK (status IN ('available','full','maintenance')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER akomodasi_updated_at BEFORE UPDATE ON akomodasi FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE akomodasi DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: visa_type
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS visa_type (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  country         TEXT        NOT NULL,
  description     TEXT,
  requirements    JSONB       DEFAULT '[]',
  process_time    TEXT,
  cost            NUMERIC     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'active',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER visa_type_updated_at BEFORE UPDATE ON visa_type FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE visa_type DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pembiayaan_skema
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pembiayaan_skema (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  type            TEXT        NOT NULL CHECK (type IN ('cicilan','beasiswa','sponsor')),
  description     TEXT,
  terms           TEXT,
  min_amount      NUMERIC     DEFAULT 0,
  max_amount      NUMERIC     DEFAULT 0,
  interest_rate   NUMERIC     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'active',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER pembiayaan_skema_updated_at BEFORE UPDATE ON pembiayaan_skema FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pembiayaan_skema DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: rekrutmen
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS rekrutmen (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  country         TEXT        NOT NULL,
  industry        TEXT,
  positions       JSONB       DEFAULT '[]',
  contact_person  TEXT,
  contact_email   TEXT,
  status          TEXT        NOT NULL DEFAULT 'active'
                              CHECK (status IN ('active','inactive','pending')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER rekrutmen_updated_at BEFORE UPDATE ON rekrutmen FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE rekrutmen DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: komunitas
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS komunitas (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT        NOT NULL,
  country         TEXT        NOT NULL,
  description     TEXT,
  member_count    INTEGER     DEFAULT 0,
  post_count      INTEGER     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'active',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER komunitas_updated_at BEFORE UPDATE ON komunitas FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE komunitas DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: konten (FAQ, solusi, cara kerja)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS konten (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  type            TEXT        NOT NULL CHECK (type IN ('faq','solusi','cara-kerja')),
  title           TEXT        NOT NULL,
  description     TEXT,
  category        TEXT,
  icon            TEXT,
  sort_order      INTEGER     DEFAULT 0,
  is_active       BOOLEAN     DEFAULT true,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TRIGGER konten_updated_at BEFORE UPDATE ON konten FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE konten DISABLE ROW LEVEL SECURITY;

-- ════════════════════════════════════════════════════════════
-- PHASE 2: USER-DEPENDENT TRANSACTIONAL TABLES
-- ════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
-- TABLE: cv_document
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cv_document (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  filename    TEXT        NOT NULL,
  file_url    TEXT,
  size_kb     INTEGER,
  type        TEXT        NOT NULL CHECK (type IN ('cv','portofolio','sertifikat','dokumen')),
  judul       TEXT,
  deskripsi   TEXT,
  link        TEXT,
  uploaded_at TIMESTAMPTZ DEFAULT NOW(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_cv_document_user ON cv_document (user_id);
ALTER TABLE cv_document DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: lamaran
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS lamaran (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID        NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
  status      TEXT        NOT NULL DEFAULT 'pending'
                          CHECK (status IN ('pending','reviewed','shortlisted','accepted','rejected','withdrawn')),
  match_score INTEGER,
  notes       TEXT,
  applied_at  TIMESTAMPTZ DEFAULT NOW(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_lamaran_user ON lamaran (user_id);
CREATE INDEX IF NOT EXISTS idx_lamaran_lowongan ON lamaran (lowongan_id);
CREATE TRIGGER lamaran_updated_at BEFORE UPDATE ON lamaran FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE lamaran DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: matching
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS matching (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lowongan_id UUID        NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
  score       INTEGER     DEFAULT 0,
  criteria    JSONB       DEFAULT '{}',
  reasons     JSONB       DEFAULT '[]',
  status      TEXT        NOT NULL DEFAULT 'pending'
                          CHECK (status IN ('pending','matched','accepted','rejected','expired')),
  reviewed_by TEXT,
  admin_notes TEXT,
  matched_at  TIMESTAMPTZ DEFAULT NOW(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_matching_user ON matching (user_id);
CREATE INDEX IF NOT EXISTS idx_matching_lowongan ON matching (lowongan_id);
CREATE TRIGGER matching_updated_at BEFORE UPDATE ON matching FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE matching DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: interview (interview awal — step 6)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS interview (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_id        UUID        REFERENCES matching(id),
  lowongan_title  TEXT,
  company         TEXT,
  country         TEXT,
  interview_date  DATE,
  interview_time  TEXT,
  type            TEXT        NOT NULL CHECK (type IN ('online','offline','phone')),
  meeting_link    TEXT,
  interviewer     TEXT,
  status          TEXT        NOT NULL DEFAULT 'scheduled'
                              CHECK (status IN ('scheduled','confirmed','completed','cancelled','no_show')),
  result          TEXT        CHECK (result IN ('passed','failed','pending')),
  confirmed_at    TIMESTAMPTZ,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_interview_user ON interview (user_id);
CREATE TRIGGER interview_updated_at BEFORE UPDATE ON interview FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE interview DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: wawancara (interview perusahaan LN — step 9)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS wawancara (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company     TEXT        NOT NULL,
  position    TEXT,
  date        DATE,
  time        TEXT,
  type        TEXT        NOT NULL CHECK (type IN ('online','offline','phone')),
  location    TEXT,
  interviewer TEXT,
  status      TEXT        NOT NULL DEFAULT 'scheduled'
                          CHECK (status IN ('scheduled','confirmed','completed','cancelled','no_show')),
  result      TEXT        CHECK (result IN ('passed','failed','pending')),
  notes       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wawancara_user ON wawancara (user_id);
CREATE TRIGGER wawancara_updated_at BEFORE UPDATE ON wawancara FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE wawancara DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: kontrak
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS kontrak (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type         TEXT        NOT NULL CHECK (type IN ('program','kerja-ln')),
  company      TEXT,
  position     TEXT,
  duration     TEXT,
  start_date   DATE,
  end_date     DATE,
  salary       TEXT,
  benefits     JSONB       DEFAULT '[]',
  terms        TEXT,
  document_url TEXT,
  status       TEXT        NOT NULL DEFAULT 'draft'
                           CHECK (status IN ('draft','pending','active','completed','terminated')),
  reviewed_by  TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kontrak_user ON kontrak (user_id);
CREATE TRIGGER kontrak_updated_at BEFORE UPDATE ON kontrak FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE kontrak DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: tes_result
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tes_result (
  id             UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id        UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tes_id         UUID        NOT NULL REFERENCES tes_sertifikasi(id) ON DELETE CASCADE,
  score          INTEGER,
  status         TEXT        NOT NULL DEFAULT 'pending'
                             CHECK (status IN ('pending','passed','failed')),
  sertifikat_url TEXT,
  taken_at       TIMESTAMPTZ DEFAULT NOW(),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_tes_result_user ON tes_result (user_id);
ALTER TABLE tes_result DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pelatihan_progress
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pelatihan_progress (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id           UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pelatihan_id      UUID        NOT NULL REFERENCES pelatihan(id) ON DELETE CASCADE,
  progress          INTEGER     DEFAULT 0,
  completed_modules INTEGER     DEFAULT 0,
  total_modules     INTEGER     DEFAULT 0,
  status            TEXT        NOT NULL DEFAULT 'enrolled'
                                CHECK (status IN ('enrolled','in_progress','completed','dropped')),
  enrolled_at       TIMESTAMPTZ DEFAULT NOW(),
  completed_at      TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_pelatihan_progress_user ON pelatihan_progress (user_id);
CREATE TRIGGER pelatihan_progress_updated_at BEFORE UPDATE ON pelatihan_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pelatihan_progress DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pembekalan_progress
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pembekalan_progress (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id           UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pembekalan_id     UUID        NOT NULL REFERENCES pembekalan(id) ON DELETE CASCADE,
  progress          INTEGER     DEFAULT 0,
  completed_modules INTEGER     DEFAULT 0,
  total_modules     INTEGER     DEFAULT 0,
  status            TEXT        NOT NULL DEFAULT 'enrolled'
                                CHECK (status IN ('enrolled','in_progress','completed','dropped')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_pembekalan_progress_user ON pembekalan_progress (user_id);
CREATE TRIGGER pembekalan_progress_updated_at BEFORE UPDATE ON pembekalan_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pembekalan_progress DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: visa_application
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS visa_application (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  visa_type_id UUID        NOT NULL REFERENCES visa_type(id),
  documents    JSONB       DEFAULT '[]',
  status       TEXT        NOT NULL DEFAULT 'pending'
                           CHECK (status IN ('pending','submitted','in_review','approved','rejected')),
  submitted_at TIMESTAMPTZ,
  reviewed_by  TEXT,
  notes        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_visa_application_user ON visa_application (user_id);
CREATE TRIGGER visa_application_updated_at BEFORE UPDATE ON visa_application FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE visa_application DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pembiayaan_pengajuan
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pembiayaan_pengajuan (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skema_id    UUID        NOT NULL REFERENCES pembiayaan_skema(id),
  amount      NUMERIC     NOT NULL,
  status      TEXT        NOT NULL DEFAULT 'pending'
                          CHECK (status IN ('pending','approved','rejected','disbursed')),
  reviewed_by TEXT,
  notes       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_pembiayaan_pengajuan_user ON pembiayaan_pengajuan (user_id);
CREATE TRIGGER pembiayaan_pengajuan_updated_at BEFORE UPDATE ON pembiayaan_pengajuan FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE pembiayaan_pengajuan DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: perjalanan
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS perjalanan (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  route           TEXT        NOT NULL,
  airline         TEXT,
  departure_date  TIMESTAMPTZ,
  arrival_date    TIMESTAMPTZ,
  ticket_number   TEXT,
  estimated_cost  NUMERIC     DEFAULT 0,
  status          TEXT        NOT NULL DEFAULT 'planned'
                              CHECK (status IN ('planned','booked','departed','arrived','cancelled')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_perjalanan_user ON perjalanan (user_id);
CREATE TRIGGER perjalanan_updated_at BEFORE UPDATE ON perjalanan FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE perjalanan DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: asuransi
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS asuransi (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  package_name    TEXT        NOT NULL,
  provider        TEXT,
  coverage        JSONB       DEFAULT '[]',
  premium_monthly NUMERIC     DEFAULT 0,
  valid_until     TIMESTAMPTZ,
  status          TEXT        NOT NULL DEFAULT 'active'
                              CHECK (status IN ('active','expired','cancelled')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_asuransi_user ON asuransi (user_id);
CREATE TRIGGER asuransi_updated_at BEFORE UPDATE ON asuransi FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE asuransi DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: payment_history
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS payment_history (
  id             UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id        UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paket_id       UUID        REFERENCES paket(id),
  amount         NUMERIC     NOT NULL,
  payment_method TEXT,
  status         TEXT        NOT NULL DEFAULT 'pending'
                             CHECK (status IN ('pending','paid','failed','refunded')),
  paid_at        TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_payment_history_user ON payment_history (user_id);
ALTER TABLE payment_history DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: repatriasi
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS repatriasi (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id           UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  country           TEXT        NOT NULL,
  company           TEXT,
  contract_end_date DATE,
  flight_date       DATE,
  status            TEXT        NOT NULL DEFAULT 'preparing'
                                CHECK (status IN ('preparing','ready','departed','arrived','completed')),
  checklist         JSONB       DEFAULT '[]',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_repatriasi_user ON repatriasi (user_id);
CREATE TRIGGER repatriasi_updated_at BEFORE UPDATE ON repatriasi FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE repatriasi DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: exit_interview
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS exit_interview (
  id             UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id        UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  repatriasi_id  UUID        REFERENCES repatriasi(id),
  rating         INTEGER     CHECK (rating BETWEEN 1 AND 5),
  pengalaman     TEXT,
  saran          TEXT,
  answers        JSONB       DEFAULT '{}',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_exit_interview_user ON exit_interview (user_id);
ALTER TABLE exit_interview DISABLE ROW LEVEL SECURITY;

-- ════════════════════════════════════════════════════════════
-- PHASE 3: SUPPORT TABLES
-- ════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
-- TABLE: notifikasi
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifikasi (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type       TEXT        NOT NULL CHECK (type IN ('info','warning','success','error','system')),
  title      TEXT        NOT NULL,
  message    TEXT,
  is_read    BOOLEAN     DEFAULT false,
  link       TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_notifikasi_user ON notifikasi (user_id);
ALTER TABLE notifikasi DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: tiket_support
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tiket_support (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject         TEXT        NOT NULL,
  category        TEXT        NOT NULL,
  message         TEXT        NOT NULL,
  status          TEXT        NOT NULL DEFAULT 'open'
                              CHECK (status IN ('open','in_progress','resolved','closed')),
  assigned_to     TEXT,
  rating          INTEGER,
  catatan         TEXT,
  needs_follow_up BOOLEAN     DEFAULT false,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_tiket_support_user ON tiket_support (user_id);
CREATE TRIGGER tiket_support_updated_at BEFORE UPDATE ON tiket_support FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER TABLE tiket_support DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: komunitas_post
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS komunitas_post (
  id             UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  komunitas_id   UUID        NOT NULL REFERENCES komunitas(id) ON DELETE CASCADE,
  author_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content        TEXT        NOT NULL,
  likes_count    INTEGER     DEFAULT 0,
  comments_count INTEGER     DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_komunitas_post_komunitas ON komunitas_post (komunitas_id);
CREATE INDEX IF NOT EXISTS idx_komunitas_post_author ON komunitas_post (author_id);
ALTER TABLE komunitas_post DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: komunitas_member
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS komunitas_member (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  komunitas_id UUID        NOT NULL REFERENCES komunitas(id) ON DELETE CASCADE,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(komunitas_id, user_id)
);
ALTER TABLE komunitas_member DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: audit_log
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS audit_log (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id   UUID        REFERENCES users(id),
  admin_name TEXT,
  action     TEXT        NOT NULL,
  target     TEXT,
  detail     TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_audit_log_admin ON audit_log (admin_id);
ALTER TABLE audit_log DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: sertifikat
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sertifikat (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nama         TEXT        NOT NULL,
  tipe         TEXT        NOT NULL,
  issuer       TEXT,
  tanggal      DATE,
  download_url TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_sertifikat_user ON sertifikat (user_id);
ALTER TABLE sertifikat DISABLE ROW LEVEL SECURITY;
