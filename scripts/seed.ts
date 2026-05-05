/**
 * Seed script — insert 3 akun awal ke Supabase
 *
 * Jalankan SETELAH supabase/schema.sql dieksekusi di dashboard:
 *   npx tsx scripts/seed.ts
 *
 * Butuh file .env.local dengan:
 *   NEXT_PUBLIC_SUPABASE_URL=...
 *   SUPABASE_SERVICE_ROLE_KEY=...
 */

import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(process.cwd(), '.env.local') });

import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const ACCOUNTS = [
  {
    email: 'admin@kerjadiluar.id',
    full_name: 'Admin KerjaDiluar',
    password: 'admin123',
    role: 'superadmin',
  },
  {
    email: 'staff@kerjadiluar.id',
    full_name: 'Staff KerjaDiluar',
    password: 'staff123',
    role: 'admin',
  },
  {
    email: 'user@kerjadiluar.id',
    full_name: 'User KerjaDiluar',
    password: 'user123',
    role: 'user',
  },
];

async function seed() {
  console.log('Seeding users...\n');

  for (const account of ACCOUNTS) {
    const hashed = await bcrypt.hash(account.password, 10);

    const now = new Date().toISOString();
    const { error } = await supabase
      .from('users')
      .upsert(
        { id: randomUUID(), email: account.email, full_name: account.full_name, password: hashed, role: account.role, created_at: now, updated_at: now },
        { onConflict: 'email' }
      );

    if (error) {
      console.error(`✗ ${account.email}:`, error.message);
    } else {
      console.log(`✓ ${account.email} (${account.role})`);
    }
  }

  console.log('\nDone.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
