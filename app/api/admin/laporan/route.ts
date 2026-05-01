import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const [usersRes, pipelineRes, ticketsRes, komunitasRes] = await Promise.all([
      supabaseAdmin.from('users').select('id, role, created_at', { count: 'exact' }).eq('role', 'user'),
      supabaseAdmin.from('pipeline_history').select('step, status'),
      supabaseAdmin.from('tiket_support').select('id, status, category', { count: 'exact' }),
      supabaseAdmin.from('komunitas').select('id, member_count', { count: 'exact' }),
    ]);

    const data = {
      totalPeserta: usersRes.count ?? 0,
      pipelineDistribution: pipelineRes.data ?? [],
      totalTickets: ticketsRes.count ?? 0,
      totalKomunitas: komunitasRes.count ?? 0,
    };

    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const filter = await req.json();
    const { type, dateStart, dateEnd } = filter ?? {};

    let table = 'users';
    if (type === 'lamaran') table = 'lamaran';
    else if (type === 'pelatihan') table = 'pelatihan_progress';
    else if (type === 'tiket') table = 'tiket_support';

    let query = supabaseAdmin.from(table as any).select('*');
    if (dateStart) query = query.gte('created_at', dateStart);
    if (dateEnd) query = query.lte('created_at', dateEnd);

    const { data: rows, error } = await query.limit(500);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const headers = rows && rows.length > 0 ? Object.keys(rows[0]) : [];
    return NextResponse.json({ code: 200, status: 'success', data: { headers, rows: rows ?? [] } });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
