import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    participantId: row.user_id ?? '',
    participantName: row.users?.full_name ?? '',
    lamaranId: row.lamaran_id ?? '',
    company: row.company ?? '',
    position: row.position ?? '',
    date: row.tanggal ?? row.date ?? '',
    time: row.waktu ?? row.time ?? '',
    type: row.type ?? 'online',
    location: row.location ?? '',
    zoomLink: row.link_zoom ?? '',
    interviewer: row.interviewer ?? '',
    status: row.status_user ?? row.status ?? 'scheduled',
    result: row.result ?? '',
    notes: row.catatan_admin ?? row.notes ?? '',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('wawancara').select('*').eq('id', id).single();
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
    const fields = ['company','position','date','time','type','location','interviewer','status','result','notes'];
    for (const f of fields) {
      if (body[f] !== undefined) update[f] = body[f];
    }
    const { data, error } = await supabaseAdmin.from('wawancara').update(update).eq('id', id).select('*').single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('wawancara').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
