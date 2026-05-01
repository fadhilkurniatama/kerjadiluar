import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const role = searchParams.get('role') ?? 'user';
    const status = searchParams.get('status') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('users')
      .select('*, pipeline_history(step, status, created_at)', { count: 'exact' })
      .eq('role', role);
    if (search) query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
    if (status) query = query.eq('status', status);
    query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((u: any) => {
      const latestStep = (u.pipeline_history ?? []).reduce(
        (max: number, h: any) => Math.max(max, h.step ?? 0),
        0
      );
      return {
        id: u.id,
        name: u.full_name,
        email: u.email,
        phone: u.phone_number ?? '',
        gender: u.gender ?? '',
        birthDate: u.birth_date ?? '',
        address: u.address ?? '',
        stage: latestStep,
        stageLabel: '',
        country: u.country ?? '',
        paket: u.paket ?? '',
        registeredAt: u.created_at,
        avatar: u.avatar ?? undefined,
        status: u.status,
        documents: [],
        pipelineHistory: u.pipeline_history ?? [],
      };
    });

    return NextResponse.json({ code: 200, status: 'success', data: mapped, meta: { total: count ?? 0, page, limit, totalPages: Math.ceil((count ?? 0) / limit) } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
