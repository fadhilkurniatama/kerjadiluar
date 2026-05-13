import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const VALID_ACTIONS = ['publish', 'hide', 'flag', 'delete'] as const;
type Action = (typeof VALID_ACTIONS)[number];

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await req.json();
    const { action } = body as { action: string };

    if (!VALID_ACTIONS.includes(action as Action)) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Aksi tidak valid' },
        { status: 400 }
      );
    }

    // Check if record exists
    const { data: existing, error: findError } = await supabaseAdmin
      .from('komunitas_post')
      .select('id')
      .eq('id', id)
      .single();

    if (findError || !existing) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Post tidak ditemukan' },
        { status: 404 }
      );
    }

    if (action === 'delete') {
      const { error } = await supabaseAdmin
        .from('komunitas_post')
        .delete()
        .eq('id', id);
      if (error) {
        return NextResponse.json(
          { code: 500, status: 'error', message: error.message },
          { status: 500 }
        );
      }
      return NextResponse.json({
        code: 200,
        status: 'success',
        message: 'Post berhasil dihapus',
      });
    }

    const statusMap: Record<Exclude<Action, 'delete'>, string> = {
      publish: 'published',
      hide: 'hidden',
      flag: 'flagged',
    };

    const { data, error } = await supabaseAdmin
      .from('komunitas_post')
      .update({ status: statusMap[action as Exclude<Action, 'delete'>] })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { code: 500, status: 'error', message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ code: 200, status: 'success', data });
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
