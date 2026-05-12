import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapDetail(l: any) {
  return {
    id: l.id,
    participantId: l.user_id,
    participantName: l.nama_lengkap ?? l.users?.full_name ?? '-',
    participantEmail: l.email ?? l.users?.email ?? '-',
    participantPhone: l.nomor_telepon ?? '-',
    participantProfile: {
      birthDate: null,
      address: '-',
      education: '-',
      experience: '-',
      skills: [],
    },
    cvFileName: l.cv_file_name ?? '',
    cvUrl: l.cv_file_name ? `/api/admin/lamaran/${l.id}/cv` : '',
    suratLamaranFileName: l.surat_lamaran_file_name ?? '',
    portfolioLink: l.portfolio_link ?? '',
    lowonganId: l.lowongan_id,
    lowonganTitle: l.lowongan?.judul ?? '-',
    company: l.lowongan?.perusahaan ?? '-',
    country: l.lowongan?.negara ?? 'jp',
    status: l.status ?? 'pending',
    adminNotes: l.catatan_admin ?? '',
    createdAt: l.created_at,
    updatedAt: l.updated_at,
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin
      .from('lamaran')
      .select('*, users!user_id(full_name, email), lowongan!lowongan_id(judul, perusahaan, negara)')
      .eq('id', id)
      .single();
    if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ code: 200, status: 'success', data: mapDetail(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();
    const update: any = {};
    if (body.status !== undefined) update.status = body.status;
    if (body.adminNotes !== undefined) update.catatan_admin = body.adminNotes;
    if (body.catatan_admin !== undefined) update.catatan_admin = body.catatan_admin;
    update.updated_at = new Date().toISOString();
    const { data, error } = await supabaseAdmin.from('lamaran').update(update).eq('id', id).select('*, users!user_id(full_name, email), lowongan!lowongan_id(judul, perusahaan, negara)').single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapDetail(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
