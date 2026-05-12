import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const CATEGORY_LABELS: Record<string, string> = { bahasa: 'Bahasa', teknis: 'Teknis', softskill: 'Soft Skill' };

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? '',
    category: row.category ?? '',
    categoryLabel: CATEGORY_LABELS[row.category] ?? row.category ?? '',
    level: row.level ?? 'beginner',
    description: row.description ?? '',
    duration: row.duration ?? '',
    totalModules: row.total_modules ?? 0,
    thumbnail: row.thumbnail ?? '',
    price: row.price ?? 0,
    isFree: row.is_free ?? true,
    status: row.status ?? 'active',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const category = searchParams.get('category') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('program_persiapan').select('*', { count: 'exact' });
    if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    if (category) query = query.eq('category', category);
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
    const fields = ['name','category','level','description','duration','total_modules','thumbnail','price','is_free','status'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.totalModules !== undefined) insert.total_modules = body.totalModules;
    if (body.isFree !== undefined) insert.is_free = body.isFree;
    const { data, error } = await supabaseAdmin.from('program_persiapan').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
