import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const category = searchParams.get('category') ?? '';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin.from('pelatihan').select('*', { count: 'exact' });
    if (search) query = query.or(`name.ilike.%${search}%,instructor.ilike.%${search}%`);
    if (category) query = query.eq('category', category);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((row: any) => ({
      id: row.id,
      name: row.name ?? '',
      description: row.description ?? '',
      category: row.category ?? '',
      duration: row.duration ?? '',
      schedule: row.schedule ?? '',
      instructor: row.instructor ?? '',
      capacity: row.capacity ?? 0,
      enrolled: row.enrolled ?? 0,
      thumbnail: row.thumbnail ?? '',
      is_free: row.is_free ?? false,
      status: row.status,
    }));

    return NextResponse.json({ code: 200, status: 'success', data: mapped, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
