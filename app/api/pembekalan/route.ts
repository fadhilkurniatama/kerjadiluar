import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const [modul, progress] = await Promise.all([
      prisma.modulPembekalan.findMany({ orderBy: { urutan: 'asc' } }),
      prisma.progressPembekalan.findMany({ where: { userId } }),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: { modul, progress },
    });
  } catch (error) {
    console.error('GET /api/pembekalan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
