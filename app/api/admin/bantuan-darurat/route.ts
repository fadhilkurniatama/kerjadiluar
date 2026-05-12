import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    userId: row.user_id ?? '',
    userName: row.users?.full_name ?? '',
    userEmail: row.users?.email ?? '',
    type: row.jenis ?? '',
    description: row.deskripsi ?? '',
    country: row.negara ?? '',
    status: row.status ?? 'open',
    adminNotes: row.catatan_admin ?? '',
    createdAt: row.created_at ?? '',
    updatedAt: row.updated_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const status = searchParams.get('status') ?? '';
    const type = searchParams.get('type') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('bantuan_darurat').select('*, users!user_id(full_name, email)', { count: 'exact' });
    if (search) query = query.or(`deskripsi.ilike.%${search}%,catatan_admin.ilike.%${search}%`);
    if (status) query = query.eq('status', status);
    if (type) query = query.eq('jenis', type);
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
    const now = new Date().toISOString();
    const insert: any = { updated_at: now, created_at: now };
    if (body.userId !== undefined) insert.user_id = body.userId;
    if (body.user_id !== undefined) insert.user_id = body.user_id;
    if (body.type !== undefined) insert.jenis = body.type;
    if (body.jenis !== undefined) insert.jenis = body.jenis;
    if (body.description !== undefined) insert.deskripsi = body.description;
    if (body.deskripsi !== undefined) insert.deskripsi = body.deskripsi;
    if (body.country !== undefined) insert.negara = body.country;
    if (body.negara !== undefined) insert.negara = body.negara;
    if (body.status !== undefined) insert.status = body.status;
    if (body.adminNotes !== undefined) insert.catatan_admin = body.adminNotes;
    if (body.catatan_admin !== undefined) insert.catatan_admin = body.catatan_admin;

    const { data, error } = await supabaseAdmin.from('bantuan_darurat').insert(insert).select('*, users!user_id(full_name, email)').single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
