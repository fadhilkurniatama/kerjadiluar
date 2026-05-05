import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const TYPE_LABELS: Record<string, string> = { cicilan: 'Cicilan', beasiswa: 'Beasiswa', sponsor: 'Sponsor' };

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? row.nama ?? '',
    type: row.type ?? row.tipe ?? 'cicilan',
    typeLabel: TYPE_LABELS[row.type ?? row.tipe] ?? row.type ?? row.tipe ?? '',
    description: row.description ?? row.deskripsi ?? '',
    terms: row.terms ?? row.syarat ?? [],
    minAmount: row.min_amount ?? 0,
    maxAmount: row.max_amount ?? row.max_pinjaman ?? 0,
    interestRate: row.interest_rate ?? row.bunga ?? 0,
    status: row.status ?? 'active',
    createdAt: row.created_at ?? '',
  };
}

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('skema_pembiayaan')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: (data ?? []).map(mapRow) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, error } = await supabaseAdmin.from('skema_pembiayaan').insert(body).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 201, status: 'success', data: mapRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
