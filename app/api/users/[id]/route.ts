import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '../../auth/[...nextauth]/options';

type Params = { params: { id: string } };

const USER_SELECT = 'id, email, full_name, user_name, gender, phone_number, avatar, role, status, created_at, updated_at';

export async function GET(request: Request, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select(USER_SELECT)
      .eq('id', params.id)
      .single();

    if (error || !user) {
      return NextResponse.json({ error: 'User tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ data: user });
  } catch (error) {
    console.error('GET /api/users/[id] error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const currentUserId = (session.user as any).id;
    const currentRole = (session.user as any).role;

    if (currentUserId !== params.id && !['superadmin', 'admin'].includes(currentRole)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { fullName, userName, gender, phoneNumber, avatar, role, status } = body;

    const updateData: Record<string, string | null> = {};
    if (fullName !== undefined) updateData.full_name = fullName;
    if (userName !== undefined) updateData.user_name = userName;
    if (gender !== undefined) updateData.gender = gender;
    if (phoneNumber !== undefined) updateData.phone_number = phoneNumber;
    if (avatar !== undefined) updateData.avatar = avatar;

    if (currentRole === 'superadmin') {
      if (role !== undefined) updateData.role = role;
      if (status !== undefined) updateData.status = status;
    }

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .update(updateData)
      .eq('id', params.id)
      .select(USER_SELECT)
      .single();

    if (error) throw error;

    return NextResponse.json({ data: user });
  } catch (error) {
    console.error('PUT /api/users/[id] error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as any).role;
    if (role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { error } = await supabaseAdmin.from('users').delete().eq('id', params.id);
    if (error) throw error;

    return NextResponse.json({ message: 'User berhasil dihapus' });
  } catch (error) {
    console.error('DELETE /api/users/[id] error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
