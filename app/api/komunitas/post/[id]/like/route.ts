import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data: post, error: fetchErr } = await supabaseAdmin
      .from('komunitas_post')
      .select('likes_count')
      .eq('id', id)
      .single();
    if (fetchErr) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });

    const { data, error } = await supabaseAdmin
      .from('komunitas_post')
      .update({ likes_count: (post.likes_count ?? 0) + 1 })
      .eq('id', id)
      .select()
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
