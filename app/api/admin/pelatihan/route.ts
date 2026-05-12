import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.judul ?? row.name ?? '',
    category: row.kategori ?? row.category ?? '',
    instructor: row.instruktur ?? row.instructor ?? '',
    duration: row.durasi ?? row.duration ?? '',
    schedule: row.jadwal ?? row.schedule ?? '',
    capacity: row.kapasitas ?? row.capacity ?? 30,
    enrolled: row.enrolled ?? 0,
    price: row.harga ?? row.price ?? 0,
    isFree: row.is_free ?? true,
    description: row.deskripsi ?? row.description ?? '',
    thumbnail: row.thumbnail ?? '',
    totalModules: row.total_modules ?? 0,
    country: row.negara ?? '',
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

    let query = supabaseAdmin.from('pelatihan').select('*', { count: 'exact' });
    if (search) query = query.or(`judul.ilike.%${search}%,deskripsi.ilike.%${search}%`);
    if (category) query = query.eq('kategori', category);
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
    if (body.name !== undefined) insert.judul = body.name;
    if (body.judul !== undefined) insert.judul = body.judul;
    if (body.category !== undefined) insert.kategori = body.category;
    if (body.kategori !== undefined) insert.kategori = body.kategori;
    if (body.instructor !== undefined) insert.instruktur = body.instructor;
    if (body.instruktur !== undefined) insert.instruktur = body.instruktur;
    if (body.duration !== undefined) insert.durasi = body.duration;
    if (body.durasi !== undefined) insert.durasi = body.durasi;
    if (body.schedule !== undefined) insert.jadwal = body.schedule;
    if (body.jadwal !== undefined) insert.jadwal = body.jadwal;
    if (body.capacity !== undefined) insert.kapasitas = body.capacity;
    if (body.kapasitas !== undefined) insert.kapasitas = body.kapasitas;
    if (body.price !== undefined) insert.harga = body.price;
    if (body.harga !== undefined) insert.harga = body.harga;
    if (body.is_free !== undefined) insert.is_free = body.is_free;
    if (body.isFree !== undefined) insert.is_free = body.isFree;
    if (body.description !== undefined) insert.deskripsi = body.description;
    if (body.deskripsi !== undefined) insert.deskripsi = body.deskripsi;
    if (body.thumbnail !== undefined) insert.thumbnail = body.thumbnail;
    if (body.country !== undefined) insert.negara = body.country;
    if (body.negara !== undefined) insert.negara = body.negara;
    if (body.status !== undefined) insert.status = body.status;
    const { data, error } = await supabaseAdmin.from('pelatihan').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
