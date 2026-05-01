import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { akomodasi_id, user_id } = body;
    if (!akomodasi_id || !user_id) {
      return NextResponse.json({ code: 400, status: 'error', message: 'akomodasi_id and user_id required' }, { status: 400 });
    }
    const { data: akomodasi, error: fetchErr } = await supabaseAdmin
      .from('akomodasi')
      .select('available_units')
      .eq('id', akomodasi_id)
      .single();
    if (fetchErr) return NextResponse.json({ code: 404, status: 'error', message: 'Akomodasi not found' }, { status: 404 });
    if ((akomodasi.available_units ?? 0) <= 0) {
      return NextResponse.json({ code: 400, status: 'error', message: 'No available units' }, { status: 400 });
    }
    const { error: updateErr } = await supabaseAdmin
      .from('akomodasi')
      .update({ available_units: akomodasi.available_units - 1 })
      .eq('id', akomodasi_id);
    if (updateErr) return NextResponse.json({ code: 500, status: 'error', message: updateErr.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', message: 'Booking confirmed' }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
