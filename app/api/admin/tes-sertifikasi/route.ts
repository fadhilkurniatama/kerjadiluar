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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const type = searchParams.get('type') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('tes_sertifikasi').select('*', { count: 'exact' });
    if (search) query = query.or(`nama.ilike.%${search}%,deskripsi.ilike.%${search}%`);
    if (type) query = query.eq('tipe', type);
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
    const insert: any = {};
    const fields = ['name','type','level','duration','passing_score','price','is_free','schedule','is_required','status'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.passingScore !== undefined) insert.passing_score = body.passingScore;
    if (body.isFree !== undefined) insert.is_free = body.isFree;
    if (body.isRequired !== undefined) insert.is_required = body.isRequired;
    const { data, error } = await supabaseAdmin.from('tes_sertifikasi').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
