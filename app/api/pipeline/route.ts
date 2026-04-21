import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const { data: history, error } = await supabaseAdmin
      .from('pipeline_history')
      .select('*')
      .eq('user_id', userId)
      .order('step', { ascending: true });

    if (error) throw error;

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data: history });
  } catch (error) {
    console.error('GET /api/pipeline error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
