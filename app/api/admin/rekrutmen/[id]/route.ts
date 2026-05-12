import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.name ?? '',
    country: row.country ?? 'jp',
    industry: row.industry ?? '',
    positions: Array.isArray(row.positions) ? row.positions : [],
    status: row.status ?? 'active',
    contactPerson: row.contact_person ?? '',
    contactEmail: row.contact_email ?? '',
    assignedParticipants: row.assigned_participants ?? [],
    createdAt: row.created_at ?? '',
  };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin.from('rekrutmen').select('*').eq('id', id).single();
    if (error) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();
    const update: any = {};
    if (body.name !== undefined) update.name = body.name;
    if (body.country !== undefined) update.country = body.country;
    if (body.industry !== undefined) update.industry = body.industry;
    if (body.positions !== undefined) update.positions = body.positions;
    if (body.status !== undefined) update.status = body.status;
    if (body.contactPerson !== undefined) update.contact_person = body.contactPerson;
    if (body.contact_person !== undefined) update.contact_person = body.contact_person;
    if (body.contactEmail !== undefined) update.contact_email = body.contactEmail;
    if (body.contact_email !== undefined) update.contact_email = body.contact_email;
    const { data, error } = await supabaseAdmin.from('rekrutmen').update(update).eq('id', id).select().single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data: mapRow(data) });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { error } = await supabaseAdmin.from('rekrutmen').delete().eq('id', id);
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
