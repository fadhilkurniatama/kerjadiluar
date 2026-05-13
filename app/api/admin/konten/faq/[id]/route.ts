import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    order: row.sort_order ?? row.order ?? 0,
    question: row.title ?? '',
    answer: row.description ?? '',
    isActive: row.is_active ?? true,
  };
}

function toDbFields(body: any) {
  const fields: any = {};
  if (body.order !== undefined) fields.sort_order = body.order;
  if (body.question !== undefined) fields.title = body.question;
  if (body.answer !== undefined) fields.description = body.answer;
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
      .eq('type', 'faq')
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
      .eq('type', 'faq')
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
      .eq('type', 'faq');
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
