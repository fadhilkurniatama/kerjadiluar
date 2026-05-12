import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  const lowongan = row.lowongan ?? {};
  const statusMap: Record<string, string> = {
    pending: 'pending',
    review: 'pending',
    interview: 'matched',
    accepted: 'matched',
    rejected: 'not-matched',
    withdrawn: 'not-matched',
  };
    const salary = lowongan.gaji_min ? `${lowongan.mata_uang ?? ''} ${lowongan.gaji_min}-${lowongan.gaji_max ?? ''}`.trim() : '-';

  return {
    id: row.id,
    userId: row.user_id ?? '',
    lowonganId: row.lowongan_id ?? '',
    lowonganTitle: lowongan.judul ?? '',
    company: lowongan.perusahaan ?? '',
    country: lowongan.negara ?? '',
    position: lowongan.judul ?? '',
    salary,
    matchScore: row.status === 'accepted' ? 90 : row.status === 'interview' ? 75 : row.status === 'review' ? 60 : 50,
    status: statusMap[row.status] ?? 'pending',
    matchedAt: row.created_at ?? '',
    reasons: [],
    category: lowongan.kategori ?? 'technology',
    image: '',
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('lamaran')
      .select('*, lowongan(judul, perusahaan, negara, kota, gaji_min, gaji_max, mata_uang, kategori)', { count: 'exact' });
    if (user_id) query = query.eq('user_id', user_id);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: (data ?? []).map(mapRow), meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
