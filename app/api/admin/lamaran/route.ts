import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const status = searchParams.get('status') ?? '';
    const search = searchParams.get('search') ?? '';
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

    // Enrich with user and lowongan data
    const enriched = await Promise.all(
      (lamaranData ?? []).map(async (l: any) => {
        const [userRes, lowonganRes] = await Promise.all([
          supabaseAdmin.from('users').select('full_name, email').eq('id', l.user_id).single(),
          supabaseAdmin.from('lowongan').select('judul, title, perusahaan, company').eq('id', l.lowongan_id).single(),
        ]);
        return {
          id: l.id,
          participantName: userRes.data?.full_name ?? '-',
          participantEmail: userRes.data?.email ?? '-',
          lowonganTitle: lowonganRes.data?.title ?? lowonganRes.data?.judul ?? '-',
          companyName: lowonganRes.data?.company ?? lowonganRes.data?.perusahaan ?? '-',
          status: l.status,
          matchScore: l.match_score,
          notes: l.notes,
          appliedAt: l.applied_at ?? l.created_at,
        };
      })
    );

    return NextResponse.json({
      code: 200,
      status: 'success',
      data: enriched,
      meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) },
    });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
