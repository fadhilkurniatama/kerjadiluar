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

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('pelatihan').select('*').eq('id', id).single();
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
    const fields = ['name','category','instructor','duration','schedule','capacity','price','is_free','description','thumbnail','total_modules','status'];
    for (const f of fields) {
      if (body[f] !== undefined) update[f] = body[f];
    }
    if (body.isFree !== undefined) update.is_free = body.isFree;
    if (body.totalModules !== undefined) update.total_modules = body.totalModules;
    const { data, error } = await supabaseAdmin.from('pelatihan').update(update).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('pelatihan').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
