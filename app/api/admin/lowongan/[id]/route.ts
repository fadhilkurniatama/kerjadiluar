import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    title: row.judul ?? '',
    company: row.perusahaan ?? '',
    country: row.negara ?? 'jp',
    city: row.kota ?? '',
    type: row.tipe_kontrak ?? 'full-time',
    industry: row.kategori ?? '',
    salary: row.gaji_min && row.gaji_max ? `${row.gaji_min}-${row.gaji_max}` : String(row.gaji_min ?? ''),
    salaryMin: row.gaji_min ?? 0,
    salaryMax: row.gaji_max ?? 0,
    currency: row.mata_uang ?? 'JPY',
    description: row.deskripsi ?? '',
    descriptionFull: row.deskripsi_lengkap ?? '',
    responsibilities: row.tanggung_jawab ?? [],
    requirements: row.kualifikasi ?? [],
    benefits: row.benefit ?? [],
    deadline: row.deadline ?? '',
    status: row.status ?? 'active',
    logo: row.logo_perusahaan ?? null,
    applicantCount: 0,
    postedAt: row.created_at ?? '',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('lowongan').select('*').eq('id', id).single();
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
    if (body.title !== undefined) update.judul = body.title;
    if (body.company !== undefined) update.perusahaan = body.company;
    if (body.country !== undefined) update.negara = body.country;
    if (body.city !== undefined) update.kota = body.city;
    if (body.type !== undefined) update.tipe_kontrak = body.type;
    if (body.industry !== undefined) update.kategori = body.industry;
    if (body.salaryMin !== undefined) update.gaji_min = body.salaryMin;
    if (body.salaryMax !== undefined) update.gaji_max = body.salaryMax;
    if (body.salary !== undefined && body.salaryMin === undefined) {
      update.gaji_min = parseInt(body.salary) || 0;
      update.gaji_max = parseInt(body.salary) || 0;
    }
    if (body.currency !== undefined) update.mata_uang = body.currency;
    if (body.description !== undefined) update.deskripsi = body.description;
    if (body.descriptionFull !== undefined) update.deskripsi_lengkap = body.descriptionFull;
    if (body.responsibilities !== undefined) update.tanggung_jawab = body.responsibilities;
    if (body.requirements !== undefined) update.kualifikasi = body.requirements;
    if (body.benefits !== undefined) update.benefit = body.benefits;
    if (body.deadline !== undefined) update.deadline = body.deadline;
    if (body.status !== undefined) update.status = body.status;
    if (body.logo !== undefined) update.logo_perusahaan = body.logo;
    const { data, error } = await supabaseAdmin.from('lowongan').update(update).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('lowongan').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
