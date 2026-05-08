import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('pembiayaan_skema').select('*', { count: 'exact' });
    if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((row: any) => ({
      id: row.id,
      nama: row.name,
      tipe: row.type,
      deskripsi: row.description ?? '',
      syarat: row.terms ? [row.terms] : [],
      bunga: row.interest_rate ?? 0,
      tenor_bulan: 0,
      max_pinjaman: row.max_amount ?? 0,
      status: row.status,
      created_at: row.created_at,
      updated_at: row.updated_at,
    }));

    return NextResponse.json({ code: 200, status: 'success', data: mapped, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { user_id, skema_id, amount, notes } = body;
    if (!user_id || !skema_id || !amount) {
      return NextResponse.json({ code: 400, status: 'error', message: 'user_id, skema_id, and amount required' }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from('pembiayaan_pengajuan')
      .insert({ user_id, skema_id, jumlah: amount, tujuan_penggunaan: notes ?? '', status: 'pending' })
      .select()
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
