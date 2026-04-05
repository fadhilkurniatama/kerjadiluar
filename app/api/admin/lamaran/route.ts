import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json(
        { code: 403, status: 'error', message: 'Forbidden' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const where: any = {};
    if (search) {
      where.OR = [
        { namaLengkap: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { lowongan: { judul: { contains: search, mode: 'insensitive' } } },
      ];
    }
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      prisma.lamaran.findMany({
        where,
        include: {
          user: { select: { id: true, fullName: true, email: true, avatar: true } },
          lowongan: { select: { id: true, judul: true, perusahaan: true, negara: true, kota: true } },
          wawancara: { select: { id: true, statusUser: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lamaran.count({ where }),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/admin/lamaran error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
