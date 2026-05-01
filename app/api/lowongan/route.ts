import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const country = searchParams.get('negara') ?? searchParams.get('country') ?? '';
    const type = searchParams.get('tipe_kontrak') ?? searchParams.get('type') ?? '';
    const status = searchParams.get('status') ?? 'active';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('lowongan').select('*', { count: 'exact' });
    if (search) query = query.or(`judul.ilike.%${search}%,perusahaan.ilike.%${search}%`);
    if (country) query = query.eq('negara', country);
    if (type) query = query.eq('tipe_kontrak', type);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
