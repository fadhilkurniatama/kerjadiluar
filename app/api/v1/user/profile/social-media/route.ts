import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });

    const userId = (session.user as any).id;
    const body = await req.json();

    const { data, error } = await supabaseAdmin
      .from('users')
      .update(body)
      .eq('id', userId)
      .select('id, email, full_name, user_name, gender, phone_number, avatar, role, created_at, updated_at')
      .single();
    if (error) return NextResponse.json({ code: 500, status: 'error', message: error.message }, { status: 500 });
    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
