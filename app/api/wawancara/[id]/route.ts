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
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const wawancara = await prisma.wawancara.findUnique({
      where: { id: params.id },
      include: {
        lamaran: {
          include: {
            lowongan: true,
          },
        },
      },
    });

    if (!wawancara) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Wawancara tidak ditemukan' }, { status: 404 });
    }

    if (wawancara.lamaran.userId !== userId) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: {
        ...wawancara,
        linkZoom: wawancara.statusUser === 'approved' ? wawancara.linkZoom : null,
      },
    });
  } catch (error) {
    console.error('GET /api/wawancara/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH — User approve/decline wawancara
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const existing = await prisma.wawancara.findUnique({
      where: { id: params.id },
      include: { lamaran: true },
    });

    if (!existing) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Wawancara tidak ditemukan' }, { status: 404 });
    }
    if (existing.lamaran.userId !== userId) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }
    if (existing.statusUser !== 'waiting') {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Wawancara sudah dikonfirmasi sebelumnya' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { statusUser } = body;

    if (!statusUser || !['approved', 'declined'].includes(statusUser)) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Status harus approved atau declined' },
        { status: 400 }
      );
    }

    const wawancara = await prisma.wawancara.update({
      where: { id: params.id },
      data: { statusUser },
      include: {
        lamaran: {
          include: { lowongan: { select: { judul: true, perusahaan: true } } },
        },
      },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: statusUser === 'approved'
        ? 'Wawancara berhasil dikonfirmasi'
        : 'Wawancara berhasil ditolak',
      data: {
        ...wawancara,
        linkZoom: statusUser === 'approved' ? wawancara.linkZoom : null,
      },
    });
  } catch (error) {
    console.error('PATCH /api/wawancara/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
