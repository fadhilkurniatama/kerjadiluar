import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    title: row.title ?? '',
    company: row.company ?? '',
    country: row.country ?? 'jp',
    type: row.type ?? 'full-time',
    status: row.status ?? 'open',
    salary: row.salary ?? '',
    description: row.description ?? '',
    requirements: row.requirements ?? [],
    deadline: row.deadline ?? '',
    postedAt: row.posted_at ?? row.created_at ?? '',
    applicantCount: row.applicant_count ?? 0,
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const { data, error } = await supabaseAdmin.from('lowongan').select('*').eq('id', id).single();
  if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
  return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const body = await req.json();
  const { data, error } = await supabaseAdmin.from('lowongan').update(body).eq('id', id).select().single();
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
  return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const { error } = await supabaseAdmin.from('lowongan').delete().eq('id', id);
  if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
  return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
}
