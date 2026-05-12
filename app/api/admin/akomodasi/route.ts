import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.nama ?? row.name ?? '',
    type: row.tipe ?? row.type ?? '',
    country: row.negara ?? row.country ?? '',
    city: row.kota ?? row.city ?? '',
    monthlyFee: row.biaya_per_bulan ?? row.monthly_fee ?? 0,
    currency: row.mata_uang ?? 'IDR',
    isFree: row.is_free ?? false,
    description: row.deskripsi ?? row.description ?? '',
    facilities: row.fasilitas ?? row.facilities ?? [],
    capacity: row.kapasitas ?? row.capacity ?? 1,
    availableUnits: row.unit_tersedia ?? row.available_units ?? 0,
    thumbnail: row.thumbnail ?? '',
    status: row.status ?? 'available',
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
    if (search) query = query.or(`nama.ilike.%${search}%,kota.ilike.%${search}%`);
    if (country) query = query.eq('negara', country);
    if (type) query = query.eq('tipe', type);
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
    const fields = ['name','type','country','city','monthly_fee','is_free','description','facilities','capacity','available_units','status'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.monthlyFee !== undefined) insert.monthly_fee = body.monthlyFee;
    if (body.isFree !== undefined) insert.is_free = body.isFree;
    if (body.availableUnits !== undefined) insert.available_units = body.availableUnits;
    const { data, error } = await supabaseAdmin.from('akomodasi').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
