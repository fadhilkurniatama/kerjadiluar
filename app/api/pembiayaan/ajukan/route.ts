import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { user_id, skema_id, amount, notes } = body;
    if (!user_id || !skema_id || !amount) {
      return NextResponse.json({ code: 400, status: 'error', message: 'user_id, skema_id, and amount required' }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from('pembiayaan_pengajuan')
      .insert({ user_id, skema_id, jumlah: amount, tujuan_penggunaan: notes ?? '', status: 'pending' })
      .select()
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
