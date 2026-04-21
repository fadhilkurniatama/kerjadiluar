-- ============================================================
-- Kerjadiluar — Initial Schema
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
-- TABLE: users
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

CREATE INDEX IF NOT EXISTS idx_users_email  ON users (email);
CREATE INDEX IF NOT EXISTS idx_users_role   ON users (role);

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- RLS off — semua query dari server pakai service_role_key (bypass RLS)
-- Intern bisa aktifkan per tabel sesuai kebutuhan modul mereka
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- ────────────────────────────────────────────────────────────
-- TABLE: pipeline_history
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

CREATE INDEX IF NOT EXISTS idx_pipeline_user     ON pipeline_history (user_id);
CREATE INDEX IF NOT EXISTS idx_pipeline_user_step ON pipeline_history (user_id, step);

CREATE TRIGGER pipeline_history_updated_at
  BEFORE UPDATE ON pipeline_history
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE pipeline_history DISABLE ROW LEVEL SECURITY;
