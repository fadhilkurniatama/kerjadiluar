import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? row.nama ?? '',
    type: row.type ?? row.tipe ?? '',
    country: row.country ?? row.negara ?? '',
    description: row.description ?? row.deskripsi ?? '',
    duration: row.duration ?? row.durasi ?? '',
    passingScore: row.passing_score ?? row.nilai_lulus ?? 0,
    price: row.price ?? row.biaya ?? 0,
    isFree: row.is_free ?? (row.biaya === 0),
    isRequired: row.is_required ?? false,
    schedule: row.schedule ?? row.next_schedule ?? '',
    status: row.status ?? 'published',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const status = searchParams.get('status') ?? '';
    const country = searchParams.get('country') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('tes_sertifikasi').select('*', { count: 'exact' });
    if (search) query = query.or(`nama.ilike.%${search}%,name.ilike.%${search}%`);
    if (status) query = query.eq('status', status);
    if (country) query = query.or(`negara.eq.${country},country.eq.${country}`);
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
    const { data, error } = await supabaseAdmin.from('tes_sertifikasi').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

