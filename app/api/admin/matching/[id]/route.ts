import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const SELECT = '*, users!user_id(full_name, email), lowongan!lowongan_id(judul, perusahaan, negara)';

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

function reverseMapStatus(feStatus: string): string {
  const statusMap: Record<string, string> = {
    suggested: 'pending',
    approved: 'accepted',
    rejected: 'rejected',
  };
  return statusMap[feStatus] ?? feStatus;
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

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('matching').select(SELECT).eq('id', id).single();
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
    if (body.status !== undefined) update.status = reverseMapStatus(body.status);
    if (body.score !== undefined) update.score = body.score;
    if (body.criteria !== undefined) update.criteria = body.criteria;
    if (body.reasons !== undefined) update.reasons = body.reasons;
    if (body.admin_notes !== undefined) update.admin_notes = body.admin_notes;
    if (body.adminNotes !== undefined) update.admin_notes = body.adminNotes;
    if (body.reviewed_by !== undefined) update.reviewed_by = body.reviewed_by;
    if (body.reviewedBy !== undefined) update.reviewed_by = body.reviewedBy;
    update.updated_at = new Date().toISOString();
    const { data, error } = await supabaseAdmin.from('matching').update(update).eq('id', id).select(SELECT).single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('matching').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
