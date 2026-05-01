import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';
    const status = searchParams.get('status') ?? '';

    let query = supabaseAdmin.from('hasil_tes').select('*, tes_sertifikasi(nama, tipe, negara)');
    if (user_id) query = query.eq('user_id', user_id);
    if (status) query = query.eq('lulus', status === 'lulus');
    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
