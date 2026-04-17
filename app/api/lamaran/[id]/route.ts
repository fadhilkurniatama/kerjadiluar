import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;

    const lamaran = await prisma.lamaran.findUnique({
      where: { id: params.id },
      include: {
        lowongan: true,
        wawancara: true,
      },
    });

    if (!lamaran) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Lamaran tidak ditemukan' },
        { status: 404 }
      );
    }

    if (lamaran.userId !== userId) {
      return NextResponse.json(
        { code: 403, status: 'error', message: 'Forbidden' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: lamaran,
    });
  } catch (error) {
    console.error('GET /api/lamaran/[id] error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
