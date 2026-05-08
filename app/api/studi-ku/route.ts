import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';
    const status = searchParams.get('status') ?? '';

    let query = supabaseAdmin.from('pelatihan_progress').select('*, pelatihan(id, name, description, duration, category, thumbnail, is_free, total_modules, created_at, updated_at)');
    if (user_id) query = query.eq('user_id', user_id);
    if (status) query = query.eq('status', status);
    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((row: any) => ({
      id: row.id,
      userId: row.user_id,
      programId: row.pelatihan_id,
      progress: row.progress ?? 0,
      status: row.status ?? 'enrolled',
      enrolledAt: row.enrolled_at ?? '',
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      program: row.pelatihan ? {
        id: row.pelatihan.id,
        name: row.pelatihan.name ?? '',
        description: row.pelatihan.description ?? '',
        duration: row.pelatihan.duration ?? '',
        category: row.pelatihan.category ?? '',
        level: '',
        thumbnail: row.pelatihan.thumbnail ?? null,
        moduleCount: row.pelatihan.total_modules ?? 0,
        isFree: row.pelatihan.is_free ?? false,
        createdAt: row.pelatihan.created_at,
        updatedAt: row.pelatihan.updated_at,
      } : null,
    }));

    return NextResponse.json({ code: 200, status: 'success', data: mapped });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
