import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    participantId: row.user_id ?? '',
    participantName: row.users?.full_name ?? '',
    lamaranId: row.lamaran_id ?? '',
    company: row.company ?? '',
    position: row.position ?? '',
    date: row.tanggal ?? row.date ?? '',
    time: row.waktu ?? row.time ?? '',
    type: row.type ?? 'online',
    location: row.location ?? '',
    zoomLink: row.link_zoom ?? '',
    interviewer: row.interviewer ?? '',
    status: row.status_user ?? row.status ?? 'scheduled',
    result: row.result ?? '',
    notes: row.catatan_admin ?? row.notes ?? '',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('wawancara').select('*', { count: 'exact' });
    if (search) query = query.or(`catatan_admin.ilike.%${search}%`);
    if (status) query = query.eq('status_user', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: (data ?? []).map(mapRow), meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const insert: any = {};
    const fields = ['user_id','company','position','date','time','type','location','interviewer','status','notes'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.participantId !== undefined) insert.user_id = body.participantId;
    const { data, error } = await supabaseAdmin.from('wawancara').insert(insert).select('*, users!user_id(full_name)').single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
