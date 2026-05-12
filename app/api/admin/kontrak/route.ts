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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const status = searchParams.get('status') ?? '';
    const type = searchParams.get('type') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('kontrak').select('*, users!user_id(full_name)', { count: 'exact' });
    if (search) query = query.or(`perusahaan.ilike.%${search}%,posisi.ilike.%${search}%,judul.ilike.%${search}%`);
    if (status) query = query.eq('status', status);
    if (type) query = query.eq('tipe', type);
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
    const insert: any = {};
    const fields = ['user_id','type','company','position','duration','start_date','end_date','salary','benefits','terms','document_url','status'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.participantId !== undefined) insert.user_id = body.participantId;
    if (body.startDate !== undefined) insert.start_date = body.startDate;
    if (body.endDate !== undefined) insert.end_date = body.endDate;
    if (body.documentUrl !== undefined) insert.document_url = body.documentUrl;
    const { data, error } = await supabaseAdmin.from('kontrak').insert(insert).select('*, users!user_id(full_name)').single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
