import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('paket_asuransi')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

  return NextResponse.json({ code: 200, status: 'success', data: data ?? [] });
}
