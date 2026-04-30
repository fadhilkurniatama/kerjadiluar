import { NextResponse } from 'next/server';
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
