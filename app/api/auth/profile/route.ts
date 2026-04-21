import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '../[...nextauth]/options';

const USER_SELECT = 'id, email, full_name, user_name, gender, phone_number, avatar, role, status, created_at, updated_at';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select(USER_SELECT)
      .eq('id', userId)
      .single();

    if (error || !user) {
      return NextResponse.json({ error: 'User tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ data: user });
  } catch (error) {
    console.error('GET /api/auth/profile error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const { fullName, userName, gender, phoneNumber, avatar } = body;

    const updateData: Record<string, string | null> = {};
    if (fullName !== undefined) updateData.full_name = fullName;
    if (userName !== undefined) updateData.user_name = userName;
    if (gender !== undefined) updateData.gender = gender;
    if (phoneNumber !== undefined) updateData.phone_number = phoneNumber;
    if (avatar !== undefined) updateData.avatar = avatar;

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .update(updateData)
      .eq('id', userId)
      .select(USER_SELECT)
      .single();

    if (error) throw error;

    return NextResponse.json({ data: user });
  } catch (error) {
    console.error('PUT /api/auth/profile error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
