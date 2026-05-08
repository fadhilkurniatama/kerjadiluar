import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const user_id = searchParams.get('user_id') ?? '';
    const status = searchParams.get('status') ?? '';

    let query = supabaseAdmin.from('perjalanan').select('*');
    if (user_id) query = query.eq('user_id', user_id);
    if (status) query = query.eq('status', status);
    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });

    const mapped = (data ?? []).map((row: any) => ({
      id: row.id,
      participantId: row.user_id ?? '',
      route: row.route ?? '',
      airline: row.airline ?? '',
      departureDate: row.departure_date ?? '',
      status: row.status ?? 'planned',
      ticketNumber: row.ticket_number ?? undefined,
      estimatedCost: row.estimated_cost ?? '',
      notes: row.notes ?? undefined,
    }));

    return NextResponse.json({ code: 200, status: 'success', data: mapped });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
