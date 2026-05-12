# Intern 06 — KOMUNITAS

## Scope
Forum komunitas peserta: postingan, anggota, moderasi.

## Deliverables
- [ ] Tabel `komunitas_post`, `komunitas_anggota`
- [ ] API CRUD post + moderation
- [ ] API kelola anggota (ban, promote moderator)
- [ ] Upload gambar post ke Storage
- [ ] UI: feed view + moderation panel
- [ ] Stats aktivitas komunitas

## Database
Tabel `komunitas` sudah ada. Buat:

```sql
CREATE TABLE IF NOT EXISTS komunitas_post (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  komunitas_id TEXT REFERENCES komunitas(id) ON DELETE CASCADE,
  user_id TEXT REFERENCES users(id),
  judul TEXT,
  konten TEXT NOT NULL,
  media_url TEXT[],
  tipe TEXT DEFAULT 'text',  -- text, image, poll
  jumlah_like INTEGER DEFAULT 0,
  jumlah_komentar INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published',  -- published, pending, hidden, rejected
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS komunitas_anggota (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  komunitas_id TEXT REFERENCES komunitas(id) ON DELETE CASCADE,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member',  -- member, moderator, admin
  status TEXT DEFAULT 'active',  -- active, banned, left
  joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(komunitas_id, user_id)
);
```

Seed 15 post + 30 anggota across multiple komunitas.

## API Endpoints
```
app/api/admin/komunitas/route.ts              (sudah ada)
app/api/admin/komunitas/[id]/route.ts         (sudah ada)
app/api/admin/komunitas/posts/route.ts        (GET, POST)
app/api/admin/komunitas/posts/[id]/route.ts   (GET, PUT, DELETE)
app/api/admin/komunitas/posts/[id]/moderate/route.ts (POST approve/reject/hide)
app/api/admin/komunitas/[id]/anggota/route.ts (GET, POST add)
app/api/admin/komunitas/[id]/anggota/[userId]/route.ts (PUT role/ban, DELETE kick)
```

## UI Requirements
- Tab: Komunitas, Postingan, Anggota, Stats
- Feed view untuk postingan: card dengan preview media
- Moderation panel: filter status pending/flagged
- Action per post: approve, hide, delete
- Anggota panel: search, filter role, actions (ban, promote, kick)
- Stats: post per bulan, top komunitas, aktivitas peak

## Acceptance Criteria
1. CRUD postingan dengan upload media
2. Admin bisa hide/delete post yang melanggar
3. Kelola anggota: ban, promote moderator, kick
4. Stats dashboard komunitas
5. Build passes

## Resources
- Referensi pattern: `modules/admin/lowongan/` (punya banyak nested data)
- Storage bucket: `komunitas-media`
