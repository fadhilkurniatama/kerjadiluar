import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? '',
    country: row.country ?? 'jp',
    industry: row.industry ?? '',
    positions: Array.isArray(row.positions) ? row.positions : [],
    status: row.status ?? 'active',
    contactPerson: row.contact_person ?? '',
    contactEmail: row.contact_email ?? '',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const country = searchParams.get('country') ?? '';
    const status = searchParams.get('status') ?? '';
    const type = searchParams.get('type') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('rekrutmen').select('*', { count: 'exact' });
    if (search) query = query.or(`name.ilike.%${search}%`);
    if (country) query = query.eq('country', country);
    if (type) query = query.eq('industry', type);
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
    if (body.name !== undefined) insert.name = body.name;
    if (body.country !== undefined) insert.country = body.country;
    if (body.industry !== undefined) insert.industry = body.industry;
    if (body.positions !== undefined) insert.positions = body.positions;
    if (body.status !== undefined) insert.status = body.status;
    if (body.contactPerson !== undefined) insert.contact_person = body.contactPerson;
    if (body.contact_person !== undefined) insert.contact_person = body.contact_person;
    if (body.contactEmail !== undefined) insert.contact_email = body.contactEmail;
    if (body.contact_email !== undefined) insert.contact_email = body.contact_email;
    const { data, error } = await supabaseAdmin.from('rekrutmen').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
