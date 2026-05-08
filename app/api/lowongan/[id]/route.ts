import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  const status = row.status === 'active' ? 'open' : row.status;
  return {
    ...row,
    status,
    gajiMin: 0,
    gajiMax: 0,
    mataUang: row.currency ?? 'JPY',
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
    createdAt: row.created_at ?? '',
    updatedAt: row.updated_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('lowongan').select('*').eq('id', id).single();
    if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
