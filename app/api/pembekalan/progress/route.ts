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
      .from('pembekalan_progress')
      .select('id, completed_modules, total_modules')
      .eq('user_id', user_id)
      .eq('pembekalan_id', pembekalan_id)
      .single();

    if (existing) {
      const completed = (existing.completed_modules ?? 0) + 1;
      const total = existing.total_modules ?? 0;
      const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
      const status = progress >= 100 ? 'completed' : 'in_progress';
      const { data, error } = await supabaseAdmin
        .from('pembekalan_progress')
        .update({ completed_modules: completed, progress, status })
        .eq('id', existing.id)
        .select()
        .single();
      if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
      return NextResponse.json({ code: 200, status: 'success', data });
    }

    const { data, error } = await supabaseAdmin
      .from('pembekalan_progress')
      .insert({ user_id, pembekalan_id, completed_modules: 1, status: 'in_progress' })
      .select()
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
