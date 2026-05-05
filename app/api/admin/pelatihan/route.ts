import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? row.judul ?? '',
    instructor: row.instructor ?? row.instruktur ?? '',
    category: row.category ?? row.kategori ?? '',
    country: row.country ?? row.negara ?? '',
    description: row.description ?? row.deskripsi ?? '',
    duration: row.duration ?? row.durasi ?? '',
    capacity: row.capacity ?? row.kapasitas ?? 0,
    isFree: row.is_free ?? false,
    price: row.price ?? row.harga ?? 0,
    thumbnail: row.thumbnail ?? '',
    status: row.status ?? 'active',
    schedule: row.schedule ?? row.jadwal ?? '',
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

    let query = supabaseAdmin.from('pelatihan').select('*', { count: 'exact' });
    if (search) query = query.or(`judul.ilike.%${search}%,instruktur.ilike.%${search}%,name.ilike.%${search}%`);
    if (category) query = query.or(`kategori.eq.${category},category.eq.${category}`);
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
    const { data, error } = await supabaseAdmin.from('pelatihan').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

