import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const status = searchParams.get('status') ?? '';

    let query = supabaseAdmin
      .from('payment_history')
      .select('id, user_id, paket_id, berlaku_sampai, status, created_at, users(full_name, email), paket(nama)');
    if (status) query = query.eq('status', status);
    query = query.order('created_at', { ascending: false }).limit(1000);

    const { data, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
