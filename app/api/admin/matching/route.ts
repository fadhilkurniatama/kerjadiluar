import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const status = searchParams.get('status') ?? '';
    const country = searchParams.get('country') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('lamaran')
      .select('*', { count: 'exact' });
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data: lamaranData, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const enriched = await Promise.all(
      (lamaranData ?? []).map(async (l: any) => {
        const [userRes, lowonganRes] = await Promise.all([
          supabaseAdmin.from('users').select('full_name, email').eq('id', l.user_id).single(),
          supabaseAdmin.from('lowongan').select('judul, perusahaan, negara').eq('id', l.lowongan_id).single(),
        ]);
        const negara = (lowonganRes.data?.negara ?? 'jp').toLowerCase();
        const countryCode = negara === 'korea' || negara === 'kr' ? 'kr' : 'jp';
        return {
          id: l.id,
          participantId: l.user_id,
          participantName: userRes.data?.full_name ?? l.nama_lengkap ?? '-',
          participantEmail: userRes.data?.email ?? l.email ?? '-',
          cvUrl: l.cv_file_name ?? '',
          lowonganId: l.lowongan_id,
          lowonganTitle: lowonganRes.data?.judul ?? '-',
          company: lowonganRes.data?.perusahaan ?? '-',
          country: countryCode,
          score: l.match_score ?? 0,
          criteria: { bahasa: 0, skill: 0, experience: 0, tipe: 0, gaji: 0 },
          status: l.status ?? 'suggested',
          adminNotes: l.catatan_admin ?? '',
          createdAt: l.created_at,
        };
      })
    );

    const filtered = country ? enriched.filter((m) => m.country === country) : enriched;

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
    const { data, error } = await supabaseAdmin.from('lamaran').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
