import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    participantId: row.user_id ?? '',
    participantName: row.users?.full_name ?? '',
    type: row.tipe ?? row.type ?? '',
    title: row.judul ?? '',
    company: row.perusahaan ?? row.company ?? '',
    position: row.posisi ?? row.position ?? '',
    duration: row.durasi ?? row.duration ?? '',
    startDate: row.tanggal_mulai ?? row.start_date ?? '',
    endDate: row.tanggal_selesai ?? row.end_date ?? '',
    salary: row.gaji_per_bulan ?? row.salary ?? '',
    currency: row.mata_uang ?? 'IDR',
    benefits: row.benefit ?? row.benefits ?? [],
    terms: row.terms ?? [],
    documentUrl: row.dokumen_url ?? row.document_url ?? '',
    status: row.status ?? 'draft',
    reviewedBy: row.reviewed_by ?? '',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('kontrak').select('*, users!user_id(full_name)').eq('id', id).single();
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
    const fields = ['type','company','position','duration','start_date','end_date','salary','benefits','terms','document_url','status','reviewed_by'];
    for (const f of fields) {
      if (body[f] !== undefined) update[f] = body[f];
    }
    if (body.startDate !== undefined) update.start_date = body.startDate;
    if (body.endDate !== undefined) update.end_date = body.endDate;
    if (body.documentUrl !== undefined) update.document_url = body.documentUrl;
    if (body.reviewedBy !== undefined) update.reviewed_by = body.reviewedBy;
    const { data, error } = await supabaseAdmin.from('kontrak').update(update).eq('id', id).select('*, users!user_id(full_name)').single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('kontrak').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
