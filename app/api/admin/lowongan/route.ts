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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const negara = searchParams.get('negara') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('lowongan').select('*', { count: 'exact' });
    if (search) query = query.or(`title.ilike.%${search}%,company.ilike.%${search}%,judul.ilike.%${search}%,perusahaan.ilike.%${search}%`);
    if (negara) query = query.or(`country.eq.${negara},negara.eq.${negara}`);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map(mapRow);
    return NextResponse.json({ code: 200, status: 'success', data: mapped, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, error } = await supabaseAdmin.from('lowongan').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
