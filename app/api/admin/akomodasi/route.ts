import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? row.nama ?? '',
    type: row.type ?? row.tipe ?? '',
    country: row.country ?? row.negara ?? '',
    city: row.city ?? row.kota ?? '',
    monthlyFee: row.monthly_fee ?? row.biaya_per_bulan ?? 0,
    isFree: row.is_free ?? false,
    description: row.description ?? row.deskripsi ?? '',
    facilities: row.facilities ?? row.fasilitas ?? [],
    capacity: row.capacity ?? row.kapasitas ?? 0,
    availableUnits: row.available_units ?? row.unit_tersedia ?? 0,
    images: row.images ?? (row.thumbnail ? [row.thumbnail] : []),
    status: row.status ?? 'active',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const country = searchParams.get('country') ?? '';
    const type = searchParams.get('type') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('akomodasi').select('*', { count: 'exact' });
    if (search) query = query.or(`nama.ilike.%${search}%,kota.ilike.%${search}%,name.ilike.%${search}%`);
    if (country) query = query.or(`negara.eq.${country},country.eq.${country}`);
    if (type) query = query.or(`tipe.eq.${type},type.eq.${type}`);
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
    const { data, error } = await supabaseAdmin.from('akomodasi').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

