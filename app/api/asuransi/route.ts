import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('asuransi')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

  // Map DB fields to frontend PaketAsuransi type
  const mapped = (data ?? []).map((row: any) => ({
    id: row.id,
    nama: row.package_name,
    provider: row.provider ?? '',
    coverage: Array.isArray(row.coverage) ? row.coverage : [],
    harga: row.premium_monthly ?? 0,
    mata_uang: 'IDR',
    durasi_tahun: row.valid_until
      ? Math.max(1, Math.round((new Date(row.valid_until).getTime() - Date.now()) / (365 * 24 * 60 * 60 * 1000)))
      : 1,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }));

  return NextResponse.json({ code: 200, status: 'success', data: mapped });
}
