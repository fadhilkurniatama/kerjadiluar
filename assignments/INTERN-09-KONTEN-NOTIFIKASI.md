# Intern 09 — KONTEN & NOTIFIKASI

## Scope
CMS konten statis + broadcast notifikasi ke peserta.

## Deliverables
- [ ] Connect hook Konten ke API (hapus hardcoded)
- [ ] Connect hook Notifikasi ke API (hapus hardcoded)
- [ ] Fitur broadcast notifikasi ke semua/filtered user
- [ ] CMS untuk FAQ, Cara Kerja, Solusi
- [ ] Rich text editor untuk konten
- [ ] Preview konten sebelum publish

## Database
Tabel `konten` sudah ada (15 rows). Tabel `notifikasi` sudah ada (12 rows).

Tambah kolom di `notifikasi` kalau belum ada:
```sql
ALTER TABLE notifikasi ADD COLUMN IF NOT EXISTS target_role TEXT;  -- all, user, admin
ALTER TABLE notifikasi ADD COLUMN IF NOT EXISTS target_user_ids TEXT[];
ALTER TABLE notifikasi ADD COLUMN IF NOT EXISTS channel TEXT DEFAULT 'in_app';  -- in_app, email, sms
```

## API Endpoints
Sudah ada:
- `/api/admin/konten` (GET, POST)
- `/api/admin/konten/[id]` (GET, PUT, DELETE)
- `/api/admin/konten/cara-kerja`, `/faq`, `/solusi` sub routes
- `/api/admin/notifikasi` (GET, POST)

Tambahkan:
```
app/api/admin/notifikasi/[id]/route.ts       (PUT, DELETE)
app/api/admin/notifikasi/broadcast/route.ts  (POST kirim ke banyak user)
app/api/admin/notifikasi/stats/route.ts      (GET read rate)
```

## UI Requirements

**Konten (CMS):**
- Tab per tipe: FAQ, Cara Kerja, Solusi, dll
- Table dengan drag-handle untuk reorder (`sort_order`)
- Form create/edit dengan rich text editor (pakai `@tiptap/react` atau `react-quill`)
- Toggle `is_active`
- Preview mode sebelum save

**Notifikasi:**
- Table: judul, tipe, target, total sent, read rate, tanggal
- Form broadcast:
  - Judul + pesan
  - Tipe: info, warning, success, error
  - Target: semua user / filter role / pilih user manual
  - Channel: in_app, email (optional)
- Detail: list penerima + status read

## Acceptance Criteria
1. Hooks Konten & Notifikasi connect ke API (tidak hardcoded)
2. CRUD konten dengan rich text
3. Drag-drop reorder konten
4. Broadcast notifikasi ke user ter-filter
5. Stats read rate per notifikasi
6. Build passes

## Resources
- Rich text: install `@tiptap/react` atau pakai `react-quill`
- Drag-drop: `@dnd-kit/core` (mungkin sudah ada)
- Referensi pattern: `modules/admin/lowongan/`
