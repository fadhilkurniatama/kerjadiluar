import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

// POST — Admin create wawancara for approved lamaran
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { lamaranId, tanggal, waktu, linkZoom, catatanAdmin } = body;

    if (!lamaranId || !tanggal || !waktu || !linkZoom) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lamaran, tanggal, waktu, dan link Zoom wajib diisi' },
        { status: 400 }
      );
    }

    // Check lamaran exists and is approved
    const lamaran = await prisma.lamaran.findUnique({ where: { id: lamaranId } });
    if (!lamaran) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Lamaran tidak ditemukan' }, { status: 404 });
    }
    if (lamaran.status !== 'approved') {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lamaran harus di-approve terlebih dahulu' },
        { status: 400 }
      );
    }

    // Check no existing wawancara for this lamaran
    const existing = await prisma.wawancara.findUnique({ where: { lamaranId } });
    if (existing) {
      return NextResponse.json(
        { code: 409, status: 'error', message: 'Wawancara sudah dijadwalkan untuk lamaran ini' },
        { status: 409 }
      );
    }

    const wawancara = await prisma.wawancara.create({
      data: {
        lamaranId,
        tanggal: new Date(tanggal),
        waktu,
        linkZoom,
        catatanAdmin: catatanAdmin || null,
      },
      include: {
        lamaran: {
          include: {
            user: { select: { id: true, fullName: true, email: true } },
            lowongan: { select: { id: true, judul: true, perusahaan: true } },
          },
        },
      },
    });

    return NextResponse.json({
      code: 201,
      status: 'success',
      message: 'Jadwal wawancara berhasil dibuat',
      data: wawancara,
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/wawancara error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// GET — Admin list all wawancara
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const [data, total] = await Promise.all([
      prisma.wawancara.findMany({
        include: {
          lamaran: {
            include: {
              user: { select: { id: true, fullName: true, email: true } },
              lowongan: { select: { id: true, judul: true, perusahaan: true, negara: true } },
            },
          },
        },
        orderBy: { tanggal: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.wawancara.count(),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/admin/wawancara error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
