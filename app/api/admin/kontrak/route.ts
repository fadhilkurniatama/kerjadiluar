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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const type = searchParams.get('type') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('kontrak').select('*, users!user_id(full_name)', { count: 'exact' });
    if (search) query = query.or(`company.ilike.%${search}%,position.ilike.%${search}%`);
    if (type) query = query.eq('type', type);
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
    const { data, error } = await supabaseAdmin.from('kontrak').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
