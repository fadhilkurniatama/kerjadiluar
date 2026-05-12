import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    type: row.type ?? '',
    title: row.title ?? '',
    description: row.description ?? '',
    category: row.category ?? '',
    icon: row.icon ?? '',
    sortOrder: row.sort_order ?? 0,
    isActive: row.is_active ?? true,
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const type = searchParams.get('type') ?? '';
    const category = searchParams.get('category') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('konten').select('*', { count: 'exact' });
    if (search) query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
    if (type) query = query.eq('type', type);
    if (category) query = query.eq('category', category);
    query = query.range(offset, offset + limit - 1).order('sort_order', { ascending: true });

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
    const fields = ['type','title','description','category','icon','sort_order','is_active'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.sortOrder !== undefined) insert.sort_order = body.sortOrder;
    if (body.isActive !== undefined) insert.is_active = body.isActive;
    const { data, error } = await supabaseAdmin.from('konten').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
