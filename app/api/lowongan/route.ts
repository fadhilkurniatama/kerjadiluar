import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    ...row,
    status: row.status === 'active' ? 'open' : row.status,
    gajiMin: row.gaji_min ?? 0,
    gajiMax: row.gaji_max ?? 0,
    mataUang: row.mata_uang ?? 'JPY',
    tipeKontrak: row.tipe_kontrak ?? '',
    logoPerusahaan: row.logo_perusahaan ?? null,
    deskripsiLengkap: row.deskripsi_lengkap ?? '',
    tanggungjawab: row.tanggung_jawab ?? [],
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
    if (search) query = query.or(`judul.ilike.%${search}%,perusahaan.ilike.%${search}%`);
    if (negara) query = query.eq('negara', negara);
    if (tipeKontrak) query = query.eq('tipe_kontrak', tipeKontrak);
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
