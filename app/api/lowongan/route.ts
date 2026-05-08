import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  const dbStatus = row.status;
  const status = dbStatus === 'active' ? 'open' : dbStatus;
  const salary = row.salary ?? '';
  const currency = row.currency ?? 'JPY';

  return {
    ...row,
    status,
    gajiMin: 0,
    gajiMax: 0,
    mataUang: currency,
    judul: row.title ?? '',
    perusahaan: row.company ?? '',
    negara: row.country ?? '',
    kota: row.city ?? '',
    tipeKontrak: row.type ?? '',
    kategori: row.industry ?? '',
    deskripsi: row.description ?? '',
    kualifikasi: row.requirements ?? [],
    benefit: row.benefits ?? [],
    tanggungjawab: [],
    logoPerusahaan: null,
    deskripsiLengkap: null,
    salary,
    currency,
    createdAt: row.created_at ?? '',
    updatedAt: row.updated_at ?? '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const negara = searchParams.get('negara') ?? searchParams.get('country') ?? '';
    const tipeKontrak = searchParams.get('tipe_kontrak') ?? searchParams.get('type') ?? '';
    const statusParam = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    const dbStatus = statusParam === 'open' ? 'active' : statusParam;

    let query = supabaseAdmin.from('lowongan').select('*', { count: 'exact' });
    if (search) query = query.or(`title.ilike.%${search}%,company.ilike.%${search}%`);
    if (negara) query = query.eq('country', negara);
    if (tipeKontrak) query = query.eq('type', tipeKontrak);
    if (statusParam) query = query.eq('status', dbStatus);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map(mapRow);
    return NextResponse.json({ code: 200, status: 'success', data: mapped, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
