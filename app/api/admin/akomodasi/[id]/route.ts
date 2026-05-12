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

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('akomodasi').select('*').eq('id', id).single();
    if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();
    const update: any = {};
    const fields = ['name','type','country','city','monthly_fee','is_free','description','facilities','capacity','available_units','status'];
    for (const f of fields) {
      if (body[f] !== undefined) update[f] = body[f];
    }
    if (body.monthlyFee !== undefined) update.monthly_fee = body.monthlyFee;
    if (body.isFree !== undefined) update.is_free = body.isFree;
    if (body.availableUnits !== undefined) update.available_units = body.availableUnits;
    const { data, error } = await supabaseAdmin.from('akomodasi').update(update).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('akomodasi').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
