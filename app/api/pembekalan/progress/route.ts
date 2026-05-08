import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { modulId, user_id, pembekalan_id } = body;
    if (!modulId || !user_id || !pembekalan_id) {
      return NextResponse.json({ code: 400, status: 'error', message: 'modulId, user_id, and pembekalan_id required' }, { status: 400 });
    }
    const { data: existing } = await supabaseAdmin
      .from('progress_pembekalan')
      .select('id')
      .eq('user_id', user_id)
      .eq('modul_id', modulId)
      .single();

    if (existing) {
      const { data, error } = await supabaseAdmin
        .from('progress_pembekalan')
        .update({ selesai: true, selesai_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .single();
      if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
      return NextResponse.json({ code: 200, status: 'success', data });
    }

    const { data, error } = await supabaseAdmin
      .from('progress_pembekalan')
      .insert({ user_id, modul_id: modulId, selesai: true, selesai_at: new Date().toISOString() })
      .select()
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
