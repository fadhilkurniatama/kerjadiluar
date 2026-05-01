import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const [userRes, pipelineRes] = await Promise.all([
      supabaseAdmin.from('users').select('*').eq('id', id).single(),
      supabaseAdmin.from('pipeline_history').select('*').eq('user_id', id).order('created_at', { ascending: false }),
    ]);

    if (userRes.error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });

    const u = userRes.data;
    const latestStep = (pipelineRes.data ?? []).reduce(
      (max: number, h: any) => Math.max(max, h.step ?? 0),
      0
    );

    const mapped = {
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
      pipelineHistory: pipelineRes.data ?? [],
    };

    return NextResponse.json({ code: 200, status: 'success', data: mapped });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();
    const { data, error } = await supabaseAdmin.from('users').update(body).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
