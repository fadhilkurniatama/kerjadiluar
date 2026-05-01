import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';

    let query = supabaseAdmin
      .from('tes_result')
      .select('*, tes_sertifikasi(name, passing_score)');
    if (user_id) query = query.eq('user_id', user_id);
    query = query.order('taken_at', { ascending: false });

    const { data, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((row: any) => ({
      id: row.id,
      tesId: row.tes_id,
      tesName: row.tes_sertifikasi?.name ?? '',
      skor: row.score ?? 0,
      passing_score: row.tes_sertifikasi?.passing_score ?? 0,
      status: row.status === 'passed' ? 'lulus' : row.status === 'failed' ? 'tidak_lulus' : 'pending',
      tanggal: row.taken_at,
      sertifikatUrl: row.sertifikat_url ?? undefined,
    }));

    return NextResponse.json({ code: 200, status: 'success', data: mapped });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
