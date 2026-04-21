import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('id, email, full_name, user_name, gender, phone_number, avatar, role, created_at, updated_at')
      .eq('id', userId)
      .single();

    if (error || !user) {
      return NextResponse.json({ code: 404, status: 'error', message: 'User tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      data: { user: { ...user, email_verified_at: null } },
    });
  } catch (err) {
    console.error('GET /api/v1/user/profile/me error:', err);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
