# Intern 04 — BANTUAN DARURAT & CUSTOMER CARE

## Scope
Helpdesk sistem (customer care ticket) + bantuan darurat (emergency support).

## Deliverables
- [ ] Tabel `tiket_support`
- [ ] API CRUD + reply system
- [ ] Fitur assign ticket ke admin tertentu
- [ ] Fitur priority & status management
- [ ] UI inbox style untuk admin
- [ ] Email notification (optional, bonus)

## Database
Tabel `bantuan_darurat` sudah ada. Buat `tiket_support`:

```sql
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
```

Format `replies`:
```json
[
  {"from": "admin", "admin_id": "x", "message": "...", "created_at": "..."},
  {"from": "user", "message": "...", "created_at": "..."}
]
```

Seed 10 ticket + 6 bantuan darurat.

## API Endpoints
```
app/api/admin/customer-care/route.ts           (GET, POST)
app/api/admin/customer-care/[id]/route.ts      (GET, PUT status, DELETE)
app/api/admin/customer-care/[id]/reply/route.ts (POST balasan)
app/api/admin/customer-care/[id]/assign/route.ts (POST assign ke admin)
app/api/admin/bantuan-darurat/route.ts         (sudah ada, enhance)
app/api/admin/bantuan-darurat/[id]/route.ts    (sudah ada, enhance)
```

## UI Requirements
- Inbox layout: sidebar list tickets + main panel detail
- Filter: status (open/in_progress/resolved/closed), priority, category
- Form reply dengan rich text (minimal textarea)
- Status dropdown + assign dropdown
- Badge priority color: critical (red), high (orange), normal (blue), low (gray)
- Search by subject + message

## Acceptance Criteria
1. Admin bisa balas tiket dan balasan tersimpan di array `replies`
2. Bisa assign tiket ke admin lain
3. Filter + search berfungsi
4. Status transition tracked
5. Build passes

## Resources
- Referensi pattern: `modules/admin/komunitas/` (punya nested data)
- Format reply mirip chat thread
