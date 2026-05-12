import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.nama ?? row.name ?? '',
    country: row.negara ?? row.country ?? 'all',
    city: row.kota ?? '',
    type: row.tipe ?? '',
    description: row.deskripsi ?? row.description ?? '',
    memberCount: row.jumlah_anggota ?? row.member_count ?? 0,
    postCount: row.post_count ?? 0,
    isPrivate: row.is_private ?? false,
    thumbnail: row.thumbnail ?? '',
    status: row.status ?? 'active',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const country = searchParams.get('country') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('komunitas').select('*', { count: 'exact' });
    if (search) query = query.or(`nama.ilike.%${search}%,deskripsi.ilike.%${search}%`);
    if (country) query = query.eq('negara', country);
    if (status) query = query.eq('status', status);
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
    const fields = ['name','country','description','status'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    const { data, error } = await supabaseAdmin.from('komunitas').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
