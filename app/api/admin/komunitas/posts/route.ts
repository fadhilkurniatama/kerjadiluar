import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const search = searchParams.get('search') ?? '';
    const komunitasId = searchParams.get('komunitasId') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '20');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('komunitas_post')
      .select('*, komunitas(name), users!author_id(full_name)', {
        count: 'exact',
      });

    if (search) query = query.ilike('content', `%${search}%`);
    if (komunitasId) query = query.eq('komunitas_id', komunitasId);
    query = query
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    const { data, count, error } = await query;
    if (error)
      return NextResponse.json(
        { code: 500, status: 'error', message: error.message },
        { status: 500 }
      );

    const mapped = (data ?? []).map((p: any) => ({
      id: p.id,
      komunitasId: p.komunitas_id,
      komunitasName: p.komunitas?.name ?? '',
      authorId: p.author_id,
      authorName: p.users?.full_name ?? '',
      content: p.content,
      likesCount: p.likes_count ?? 0,
      commentsCount: p.comments_count ?? 0,
      status: p.status ?? 'published',
      createdAt: p.created_at,
    }));

    return NextResponse.json({
      code: 200,
      status: 'success',
      data: mapped,
      meta: {
        total: count ?? 0,
        page,
        limit,
        totalPages: Math.ceil((count ?? 0) / limit),
      },
    });
  } catch {
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
