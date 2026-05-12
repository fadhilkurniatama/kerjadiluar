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
