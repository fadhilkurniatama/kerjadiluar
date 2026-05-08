import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const [totalRes, pendingRes, approvedRes, rejectedRes] = await Promise.all([
      supabaseAdmin.from('visa_application').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('visa_application').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabaseAdmin.from('visa_application').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
      supabaseAdmin.from('visa_application').select('id', { count: 'exact', head: true }).eq('status', 'rejected'),
    ]);
    return NextResponse.json({
      code: 200,
      status: 'success',
      data: {
        total: totalRes.count ?? 0,
        pending: pendingRes.count ?? 0,
        approved: approvedRes.count ?? 0,
        rejected: rejectedRes.count ?? 0,
      },
    });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

