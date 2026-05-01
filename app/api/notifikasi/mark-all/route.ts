import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';
    if (!user_id) return NextResponse.json({ code: 400, status: 'error', message: 'user_id required' }, { status: 400 });

    const { error } = await supabaseAdmin
      .from('notifikasi')
      .update({ is_read: true })
      .eq('user_id', user_id)
      .eq('is_read', false);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'All marked as read' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
