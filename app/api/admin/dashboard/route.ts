import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const [usersRes, pipelineRes, recentRes, ticketsRes] = await Promise.all([
      supabaseAdmin.from('users').select('id', { count: 'exact' }).eq('role', 'user'),
      supabaseAdmin.from('pipeline_history').select('step, status'),
      supabaseAdmin.from('users').select('id, full_name, email, created_at').eq('role', 'user').order('created_at', { ascending: false }).limit(5),
      supabaseAdmin.from('tiket_support').select('id', { count: 'exact' }).eq('status', 'open'),
    ]);

    const data = {
      totalPeserta: usersRes.count ?? 0,
      pipelineStats: pipelineRes.data ?? [],
      recentPeserta: recentRes.data ?? [],
      openTickets: ticketsRes.count ?? 0,
    };

    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
