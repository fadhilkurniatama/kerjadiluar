import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const TYPE_LABELS: Record<string, string> = { 'program': 'Program', 'kerja-ln': 'Kerja LN' };

function mapRow(row: any) {
  return {
    id: row.id,
    type: row.type ?? '',
    typeLabel: TYPE_LABELS[row.type] ?? row.type ?? '',
    participantId: row.user_id ?? '',
    participantName: row.users?.full_name ?? '',
    company: row.company ?? '',
    position: row.position ?? '',
    duration: row.duration ?? '',
    startDate: row.start_date ?? '',
    endDate: row.end_date ?? '',
    salary: row.salary ?? '',
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
    documentUrl: row.document_url ?? undefined,
    status: row.status ?? 'draft',
    reviewedBy: row.reviewed_by ?? undefined,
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
    const { data, error } = await supabaseAdmin.from('kontrak').update(body).eq('id', id).select('*, users!user_id(full_name)').single();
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
