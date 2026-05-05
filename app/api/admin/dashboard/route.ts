import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const PIPELINE_LABELS: Record<number, string> = {
  1: 'Registrasi', 2: 'Verifikasi', 3: 'Tes Awal', 4: 'Pelatihan',
  5: 'Tes Sertifikasi', 6: 'Interview', 7: 'Matching', 8: 'Pembekalan',
  9: 'Wawancara LN', 10: 'Kontrak', 11: 'Visa', 12: 'Perjalanan',
  13: 'Penempatan', 14: 'Repatriasi',
};

const PIPELINE_COLORS = [
  '#6366f1','#8b5cf6','#a855f7','#ec4899','#f43f5e',
  '#f97316','#eab308','#22c55e','#10b981','#14b8a6',
  '#06b6d4','#3b82f6','#6366f1','#8b5cf6',
];

export async function GET() {
  try {
    const [usersRes, pipelineRes, recentRes, ticketsRes] = await Promise.all([
      supabaseAdmin.from('users').select('id', { count: 'exact', head: true }).eq('role', 'user'),
      supabaseAdmin.from('pipeline_history').select('step, status'),
      supabaseAdmin.from('users').select('id, full_name, email, created_at').eq('role', 'user').order('created_at', { ascending: false }).limit(5),
      supabaseAdmin.from('bantuan_darurat').select('id', { count: 'exact', head: true }).eq('status', 'open'),
    ]);

    const totalPeserta = usersRes.count ?? 0;
    const openTickets = ticketsRes.count ?? 0;

    // Build pipeline stage counts
    const stepCounts: Record<number, number> = {};
    for (const row of (pipelineRes.data ?? [])) {
      if (row.status === 'completed') {
        stepCounts[row.step] = (stepCounts[row.step] ?? 0) + 1;
      }
    }

    const pipeline = Array.from({ length: 14 }, (_, i) => ({
      step: i + 1,
      label: PIPELINE_LABELS[i + 1],
      count: stepCounts[i + 1] ?? 0,
      color: PIPELINE_COLORS[i],
    }));

    const stats = [
      { id: 'total-peserta', label: 'Total Peserta', value: totalPeserta, change: 0, icon: 'Users' },
      { id: 'aktif', label: 'Peserta Aktif', value: totalPeserta, change: 0, icon: 'UserCheck' },
      { id: 'tiket', label: 'Tiket Terbuka', value: openTickets, change: 0, icon: 'Ticket' },
      { id: 'pipeline', label: 'Dalam Pipeline', value: (pipelineRes.data ?? []).length, change: 0, icon: 'GitBranch' },
    ];

    const recentParticipants = (recentRes.data ?? []).map((u: any) => ({
      id: u.id,
      name: u.full_name,
      email: u.email,
      stage: 1,
      stageLabel: 'Registrasi',
      country: 'jp',
      registeredAt: u.created_at,
      paket: '-',
    }));

    const data = { stats, pipeline, recentParticipants, alerts: [] };

    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
