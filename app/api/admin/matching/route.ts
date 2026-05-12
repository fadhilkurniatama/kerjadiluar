import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapStatus(dbStatus: string): string {
  const statusMap: Record<string, string> = {
    pending: 'suggested',
    matched: 'suggested',
    accepted: 'approved',
    rejected: 'rejected',
    expired: 'rejected',
  };
  return statusMap[dbStatus] ?? 'suggested';
}

function mapRow(row: any) {
  return {
    id: row.id,
    participantId: row.user_id ?? '',
    participantName: row.users?.full_name ?? '',
    participantEmail: row.users?.email ?? '',
    cvUrl: row.user_id ? `/api/admin/lamaran/${row.id}/cv` : '',
    lowonganId: row.lowongan_id ?? '',
    lowonganTitle: row.lowongan?.judul ?? '-',
    company: row.lowongan?.perusahaan ?? '-',
    country: row.lowongan?.negara ?? 'jp',
    score: row.score ?? 0,
    criteria: row.criteria ?? { bahasa: 0, skill: 0, experience: 0, tipe: 0, gaji: 0 },
    reasons: row.reasons ?? [],
    status: mapStatus(row.status ?? 'pending'),
    reviewedBy: row.reviewed_by ?? '',
    adminNotes: row.admin_notes ?? '',
    matchedAt: row.matched_at ?? row.created_at ?? '',
    createdAt: row.created_at ?? '',
  };
}

const SELECT = '*, users!user_id(full_name, email), lowongan!lowongan_id(judul, perusahaan, negara)';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const status = searchParams.get('status') ?? '';
    const country = searchParams.get('country') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('matching').select(SELECT, { count: 'exact' });
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map(mapRow);
    const filtered = country ? mapped.filter((m) => m.country === country) : mapped;

    return NextResponse.json({
      code: 200,
      status: 'success',
      data: filtered,
      meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) },
    });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const insert: any = {};
    const fields = ['user_id','lowongan_id','score','criteria','reasons','status','admin_notes'];
    for (const f of fields) {
      if (body[f] !== undefined) insert[f] = body[f];
    }
    if (body.participantId !== undefined) insert.user_id = body.participantId;
    if (body.adminNotes !== undefined) insert.admin_notes = body.adminNotes;
    const { data, error } = await supabaseAdmin.from('matching').insert(insert).select(SELECT).single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
