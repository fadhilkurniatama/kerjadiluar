import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    userId: row.user_id ?? '',
    company: row.company ?? '',
    position: row.position ?? '',
    interviewDate: row.date ?? '',
    interviewTime: row.time ?? '',
    type: row.type ?? 'online',
    meetingLink: row.location ?? '',
    location: row.location ?? '',
    interviewer: row.interviewer ?? '',
    status: row.status ?? 'scheduled',
    result: row.result ?? 'pending',
    notes: row.notes ?? '',
    confirmedAt: row.updated_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('wawancara')
      .select('*', { count: 'exact' });
    if (user_id) query = query.eq('user_id', user_id);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: (data ?? []).map(mapRow), meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
