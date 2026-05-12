import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapStatus(dbStatus: string): string {
  const statusMap: Record<string, string> = {
    approved: 'accepted',
    rejected: 'rejected',
    pending: 'pending',
    reviewed: 'reviewed',
  };
  return statusMap[dbStatus] ?? dbStatus;
}

function mapRow(l: any) {
  return {
    id: l.id,
    participantId: l.user_id,
    participantName: l.nama_lengkap ?? l.users?.full_name ?? '-',
    participantEmail: l.email ?? l.users?.email ?? '-',
    participantPhone: l.nomor_telepon ?? '-',
    cvFileName: l.cv_file_name ?? '',
    cvUrl: l.cv_file_name ? `/api/admin/lamaran/${l.id}/cv` : '',
    suratLamaranFileName: l.surat_lamaran_file_name ?? '',
    portfolioLink: l.portfolio_link ?? '',
    lowonganId: l.lowongan_id,
    lowonganTitle: l.lowongan?.judul ?? '-',
    companyName: l.lowongan?.perusahaan ?? '-',
    company: l.lowongan?.perusahaan ?? '-',
    country: l.lowongan?.negara ?? 'jp',
    status: mapStatus(l.status ?? 'pending'),
    matchScore: 0,
    adminNotes: l.catatan_admin ?? '',
    notes: l.catatan_admin ?? '',
    appliedAt: l.created_at,
    createdAt: l.created_at,
    updatedAt: l.updated_at,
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

    let query = supabaseAdmin.from('lamaran').select(SELECT, { count: 'exact' });
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map(mapRow);
    const filtered = country ? mapped.filter((m: any) => m.country === country) : mapped;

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
    if (body.user_id !== undefined) insert.user_id = body.user_id;
    if (body.participantId !== undefined) insert.user_id = body.participantId;
    if (body.lowongan_id !== undefined) insert.lowongan_id = body.lowongan_id;
    if (body.lowonganId !== undefined) insert.lowongan_id = body.lowonganId;
    if (body.status !== undefined) insert.status = body.status;
    if (body.notes !== undefined) insert.notes = body.notes;
    const { data, error } = await supabaseAdmin.from('lamaran').insert(insert).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
