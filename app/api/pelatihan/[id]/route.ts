import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { data, error } = await supabaseAdmin.from('pelatihan').select('*').eq('id', params.id).single();
  if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
  const mapped = {
    id: data.id,
    name: data.name ?? '',
    description: data.description ?? '',
    category: data.category ?? '',
    duration: data.duration ?? '',
    schedule: data.schedule ?? '',
    instructor: data.instructor ?? '',
    capacity: data.capacity ?? 0,
    enrolled: data.enrolled ?? 0,
    thumbnail: data.thumbnail ?? '',
    is_free: data.is_free ?? false,
    status: data.status,
  };
  return NextResponse.json({ code: 200, status: 'success', data: mapped });
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const { data, error } = await supabaseAdmin.from('pelatihan').update(body).eq('id', params.id).select().single();
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
  return NextResponse.json({ code: 200, status: 'success', data });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await supabaseAdmin.from('pelatihan').delete().eq('id', params.id);
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
  return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
}
