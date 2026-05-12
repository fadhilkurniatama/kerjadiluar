import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';

function generateId() {
  return crypto.randomBytes(16).toString('hex').slice(0, 25);
}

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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const country = searchParams.get('country') ?? '';
    const status = searchParams.get('status') ?? '';
    const type = searchParams.get('type') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('lowongan').select('*', { count: 'exact' });
    if (search) query = query.or(`judul.ilike.%${search}%,perusahaan.ilike.%${search}%`);
    if (country) query = query.eq('negara', country);
    if (type) query = query.eq('tipe_kontrak', type);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: (data ?? []).map(mapRow), meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const now = new Date().toISOString();
    const defaultDeadline = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();
    const insert: any = {
      id: generateId(),
      judul: '',
      perusahaan: '',
      negara: '',
      kota: '',
      gaji_min: 0,
      gaji_max: 0,
      mata_uang: 'JPY',
      tipe_kontrak: 'full-time',
      status: 'active',
      deskripsi: '',
      deskripsi_lengkap: '',
      tanggung_jawab: [],
      kualifikasi: [],
      benefit: [],
      kategori: '',
      deadline: defaultDeadline,
      created_at: now,
      updated_at: now,
    };
    if (body.title !== undefined) insert.judul = body.title;
    if (body.company !== undefined) insert.perusahaan = body.company;
    if (body.country !== undefined) insert.negara = body.country;
    if (body.city !== undefined) insert.kota = body.city;
    if (body.type !== undefined) insert.tipe_kontrak = body.type;
    if (body.industry !== undefined) insert.kategori = body.industry;
    if (body.salaryMin !== undefined) insert.gaji_min = body.salaryMin;
    if (body.salaryMax !== undefined) insert.gaji_max = body.salaryMax;
    if (body.salary !== undefined && body.salaryMin === undefined) {
      insert.gaji_min = parseInt(body.salary) || 0;
      insert.gaji_max = parseInt(body.salary) || 0;
    }
    if (body.currency !== undefined) insert.mata_uang = body.currency;
    if (body.description !== undefined) insert.deskripsi = body.description;
    if (body.descriptionFull !== undefined) insert.deskripsi_lengkap = body.descriptionFull;
    if (body.responsibilities !== undefined) insert.tanggung_jawab = body.responsibilities;
    if (body.requirements !== undefined) insert.kualifikasi = body.requirements;
    if (body.benefits !== undefined) insert.benefit = body.benefits;
    if (body.deadline !== undefined) insert.deadline = body.deadline;
    if (body.status !== undefined) insert.status = body.status;
    if (body.logo !== undefined) insert.logo_perusahaan = body.logo;
    const { data, error } = await supabaseAdmin.from('lowongan').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
