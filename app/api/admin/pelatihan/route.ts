import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  if (!session?.user) return false;
  const role = (session.user as any).role;
  return role === 'superadmin' || role === 'admin';
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const kategori = searchParams.get('kategori') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const where: any = {};
    if (search) where.OR = [{ judul: { contains: search, mode: 'insensitive' } }];
    if (kategori) where.kategori = kategori;

    const [data, total] = await Promise.all([
      prisma.pelatihan.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
      prisma.pelatihan.count({ where }),
    ]);

    return NextResponse.json({
      code: 200, status: 'success', message: 'Data retrieved successfully',
      data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/admin/pelatihan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const data = await prisma.pelatihan.create({ data: body });
    return NextResponse.json({ code: 201, status: 'success', message: 'Pelatihan berhasil dibuat', data });
  } catch (error) {
    console.error('POST /api/admin/pelatihan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
