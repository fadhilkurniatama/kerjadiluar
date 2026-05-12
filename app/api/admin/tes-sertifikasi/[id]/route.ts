import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.nama ?? row.name ?? '',
    type: row.tipe ?? row.type ?? '',
    country: row.negara ?? '',
    level: row.level ?? '',
    duration: row.durasi ?? row.duration ?? 0,
    passingScore: row.nilai_lulus ?? row.passing_score ?? 70,
    price: row.biaya ?? row.price ?? 0,
    isFree: row.is_free ?? true,
    description: row.deskripsi ?? row.description ?? '',
    schedule: row.next_schedule ?? row.schedule ?? '',
    isRequired: row.is_required ?? false,
    status: row.status ?? 'active',
    participantCount: row.participant_count ?? 0,
    passRate: row.pass_rate ?? 0,
    createdAt: row.created_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('tes_sertifikasi').select('*').eq('id', id).single();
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
    const fields = ['name','type','level','duration','passing_score','price','is_free','schedule','is_required','status'];
    for (const f of fields) {
      if (body[f] !== undefined) update[f] = body[f];
    }
    if (body.passingScore !== undefined) update.passing_score = body.passingScore;
    if (body.isFree !== undefined) update.is_free = body.isFree;
    if (body.isRequired !== undefined) update.is_required = body.isRequired;
    const { data, error } = await supabaseAdmin.from('tes_sertifikasi').update(update).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('tes_sertifikasi').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
