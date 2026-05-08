import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const status = searchParams.get('status') ?? '';
    const country = searchParams.get('country') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('rekrutmen').select('*', { count: 'exact' });
    if (search) query = query.or(`name.ilike.%${search}%`);
    if (status) query = query.eq('status', status);
    if (country) query = query.eq('country', country);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((row: any) => ({
      id: row.id,
      name: row.name ?? '',
      company: row.name ?? '',
      country: row.country ?? '',
      sector: row.industry ?? '',
      description: '',
      quota: 0,
      deadline: '',
      benefits: [],
      requirements: [],
      positions: Array.isArray(row.positions) ? row.positions : [],
      contactPerson: row.contact_person ?? '',
      contactEmail: row.contact_email ?? '',
      status: row.status ?? 'active',
      logo: '',
      createdAt: row.created_at,
    }));

    return NextResponse.json({ code: 200, status: 'success', data: mapped, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
