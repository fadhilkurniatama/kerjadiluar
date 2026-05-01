import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const grupId = searchParams.get('grupId') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    if (grupId) {
      const { data: komunitas, error: kErr } = await supabaseAdmin
        .from('komunitas')
        .select('*')
        .eq('id', grupId)
        .single();
      if (kErr) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });

      const { data: posts, error: pErr } = await supabaseAdmin
        .from('komunitas_post')
        .select('*, users!author_id(full_name, avatar)')
        .eq('komunitas_id', grupId)
        .order('created_at', { ascending: false })
        .limit(50);
      if (pErr) return NextResponse.json({ code: 500, status: 'error', message: pErr.message }, { status: 500 });

      return NextResponse.json({ code: 200, status: 'success', data: { ...komunitas, posts: posts ?? [] } });
    }

    let query = supabaseAdmin.from('komunitas').select('*', { count: 'exact' });
    if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
