import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const CATEGORY_LABELS: Record<string, string> = { bahasa: 'Bahasa', teknis: 'Teknis', softskill: 'Soft Skill' };

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? '',
    category: row.category ?? '',
    categoryLabel: CATEGORY_LABELS[row.category] ?? row.category ?? '',
    level: row.level ?? 'beginner',
    description: row.description ?? '',
    duration: row.duration ?? '',
    totalModules: row.total_modules ?? 0,
    thumbnail: row.thumbnail ?? '',
    price: row.price ?? 0,
    isFree: row.is_free ?? true,
    status: row.status ?? 'active',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('program_persiapan').select('*').eq('id', id).single();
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
    const fields = ['name','category','level','description','duration','total_modules','thumbnail','price','is_free','status'];
    for (const f of fields) {
      if (body[f] !== undefined) update[f] = body[f];
    }
    if (body.totalModules !== undefined) update.total_modules = body.totalModules;
    if (body.isFree !== undefined) update.is_free = body.isFree;
    const { data, error } = await supabaseAdmin.from('program_persiapan').update(update).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('program_persiapan').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
