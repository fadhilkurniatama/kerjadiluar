import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    title: row.title ?? '',
    description: row.description ?? '',
    category: row.category ?? 'persiapan',
    isActive: row.is_active ?? true,
  };
}

function toDbFields(body: any) {
  const fields: any = {};
  if (body.title !== undefined) fields.title = body.title;
  if (body.description !== undefined) fields.description = body.description;
  if (body.category !== undefined) fields.category = body.category;
  if (body.isActive !== undefined) fields.is_active = body.isActive;
  return fields;
}

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { data, error } = await supabaseAdmin
      .from('konten')
      .select('*')
      .eq('id', params.id)
      .eq('type', 'solusi')
      .single();
    if (error)
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Not found' },
        { status: 404 }
      );
    return NextResponse.json({
      code: 200,
      status: 'success',
      data: mapRow(data),
    });
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const update = toDbFields(body);
    const { data, error } = await supabaseAdmin
      .from('konten')
      .update(update)
      .eq('id', params.id)
      .eq('type', 'solusi')
      .select()
      .single();
    if (error)
      return NextResponse.json(
        { code: 500, status: 'error', message: error.message },
        { status: 500 }
      );
    return NextResponse.json({
      code: 200,
      status: 'success',
      data: mapRow(data),
    });
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { error } = await supabaseAdmin
      .from('konten')
      .delete()
      .eq('id', params.id)
      .eq('type', 'solusi');
    if (error)
      return NextResponse.json(
        { code: 500, status: 'error', message: error.message },
        { status: 500 }
      );
    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Deleted',
    });
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
