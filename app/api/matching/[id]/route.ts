import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  const lowongan = row.lowongan ?? {};
  const statusMap: Record<string, string> = {
    pending: 'pending', review: 'pending', interview: 'matched',
    accepted: 'matched', rejected: 'not-matched', withdrawn: 'not-matched',
  };
  const salary = lowongan.salary ? `${lowongan.currency ?? ''} ${lowongan.salary}`.trim() : '-';
  return {
    id: row.id,
    userId: row.user_id ?? '',
    lowonganId: row.lowongan_id ?? '',
    lowonganTitle: lowongan.title ?? '',
    company: lowongan.company ?? '',
    country: lowongan.country ?? '',
    position: lowongan.title ?? '',
    salary,
    matchScore: row.status === 'accepted' ? 90 : row.status === 'interview' ? 75 : 60,
    status: statusMap[row.status] ?? 'pending',
    matchedAt: row.created_at ?? '',
    reasons: [],
    category: lowongan.industry ?? 'technology',
    image: '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin
      .from('lamaran')
      .select('*, lowongan(title, company, country, city, salary, currency, industry)')
      .eq('id', id)
      .single();
    if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
