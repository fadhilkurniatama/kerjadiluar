import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function mapRow(row: any) {
  return {
    id: row.id,
    name: row.nama ?? row.name ?? '',
    country: row.negara ?? row.country ?? 'all',
    city: row.kota ?? '',
    type: row.tipe ?? '',
    description: row.deskripsi ?? row.description ?? '',
    memberCount: row.jumlah_anggota ?? row.member_count ?? 0,
    postCount: row.post_count ?? 0,
    isPrivate: row.is_private ?? false,
    thumbnail: row.thumbnail ?? '',
    status: row.status ?? 'active',
    createdAt: row.created_at ?? '',
  };
}

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { data, error } = await supabaseAdmin
      .from('komunitas')
      .select('*')
      .eq('id', id)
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
    const { id } = params;
    const body = await req.json();
    const update: any = {};
    if (body.name !== undefined) update.nama = body.name;
    if (body.country !== undefined) update.negara = body.country;
    if (body.description !== undefined) update.deskripsi = body.description;
    console.log('[PUT /admin/komunitas/[id]] id:', id);
    console.log('[PUT /admin/komunitas/[id]] body:', body);
    console.log('[PUT /admin/komunitas/[id]] update payload:', update);
    const { data, error } = await supabaseAdmin
      .from('komunitas')
      .update(update)
      .eq('id', id)
      .select()
      .single();
    console.log('[PUT /admin/komunitas/[id]] result data:', data);
    console.log('[PUT /admin/komunitas/[id]] result error:', error);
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
    const { id } = params;
    const { error } = await supabaseAdmin
      .from('komunitas')
      .delete()
      .eq('id', id);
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
