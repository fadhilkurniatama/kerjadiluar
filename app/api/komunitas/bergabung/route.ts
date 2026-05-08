import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { komunitasId, user_id } = body;
    if (!komunitasId || !user_id) {
      return NextResponse.json({ code: 400, status: 'error', message: 'komunitasId and user_id required' }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from('anggota_komunitas')
      .insert({ komunitas_id: komunitasId, user_id })
      .select()
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
