import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  const countryMap: Record<string, string> = { 'Jepang': 'jp', 'Japan': 'jp', 'Korea': 'kr', 'Korea Selatan': 'kr' };
  const typeMap: Record<string, string> = { 'Full-time': 'full-time', 'Part-time': 'full-time', 'Contract': 'contract', 'Internship': 'contract' };
  return {
    id: row.id,
    title: row.title ?? row.judul ?? '',
    company: row.company ?? row.perusahaan ?? '',
    country: countryMap[row.country ?? row.negara] ?? row.country ?? row.negara ?? 'jp',
    type: typeMap[row.tipe_kontrak] ?? row.type ?? 'full-time',
    status: row.status ?? 'open',
    salary: row.salary ?? (row.gaji_min ? `${row.mata_uang ?? ''} ${row.gaji_min?.toLocaleString()}–${row.gaji_max?.toLocaleString()}` : ''),
    description: row.description ?? row.deskripsi ?? '',
    requirements: row.requirements ?? row.kualifikasi ?? [],
    deadline: row.deadline ?? '',
    postedAt: row.posted_at ?? row.created_at ?? '',
    applicantCount: row.applicant_count ?? row.applicantCount ?? 0,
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
