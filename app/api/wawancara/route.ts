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

    const wawancara = await prisma.wawancara.findMany({
      where: {
        lamaran: { userId },
      },
      include: {
        lamaran: {
          include: {
            lowongan: {
              select: { id: true, judul: true, perusahaan: true, negara: true, kota: true },
            },
          },
        },
      },
      orderBy: { tanggal: 'desc' },
    });

    // Hide linkZoom unless user has approved
    const sanitized = wawancara.map((w) => ({
      ...w,
      linkZoom: w.statusUser === 'approved' ? w.linkZoom : null,
    }));

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: sanitized,
    });
  } catch (error) {
    console.error('GET /api/wawancara error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
