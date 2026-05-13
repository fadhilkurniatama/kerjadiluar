import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    order: row.sort_order ?? row.order ?? 0,
    title: row.title ?? '',
    description: row.description ?? '',
    icon: row.icon ?? '',
    isActive: row.is_active ?? true,
  };
}

function toDbFields(body: any) {
  const fields: any = {};
  if (body.order !== undefined) fields.sort_order = body.order;
  if (body.title !== undefined) fields.title = body.title;
  if (body.description !== undefined) fields.description = body.description;
  if (body.icon !== undefined) fields.icon = body.icon;
  if (body.isActive !== undefined) fields.is_active = body.isActive;
  return fields;
}

export async function GET(req: NextRequest) {
  try {
    const { data, error } = await supabaseAdmin
      .from('konten')
      .select('*')
      .eq('type', 'cara-kerja')
      .order('sort_order', { ascending: true });
    if (error)
      return NextResponse.json(
        { code: 500, status: 'error', message: error.message },
        { status: 500 }
      );
    return NextResponse.json({
      code: 200,
      status: 'success',
      data: (data ?? []).map(mapRow),
    });
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const insert = { ...toDbFields(body), type: 'cara-kerja' };
    const { data, error } = await supabaseAdmin
      .from('konten')
      .insert(insert)
      .select()
      .single();
    if (error)
      return NextResponse.json(
        { code: 500, status: 'error', message: error.message },
        { status: 500 }
      );
    return NextResponse.json(
      { code: 201, status: 'success', data: mapRow(data) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
