import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

// POST /api/lamaran — User submit lamaran
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const { lowonganId, namaLengkap, email, nomorTelepon, cvFileName, portfolioLink, suratLamaranFileName, suratLamaranLink } = body;

    if (!lowonganId || !namaLengkap || !email || !nomorTelepon || !cvFileName) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lowongan, nama, email, telepon, dan CV wajib diisi' },
        { status: 400 }
      );
    }

    // Check lowongan exists and is open
    const lowongan = await prisma.lowongan.findUnique({ where: { id: lowonganId } });
    if (!lowongan) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }
    if (lowongan.status !== 'open') {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Lowongan sudah ditutup' },
        { status: 400 }
      );
    }

    // Check user hasn't already applied
    const existing = await prisma.lamaran.findFirst({
      where: { userId, lowonganId },
    });
    if (existing) {
      return NextResponse.json(
        { code: 409, status: 'error', message: 'Anda sudah melamar posisi ini' },
        { status: 409 }
      );
    }

    const lamaran = await prisma.lamaran.create({
      data: {
        userId,
        lowonganId,
        namaLengkap,
        email,
        nomorTelepon,
        cvFileName,
        portfolioLink: portfolioLink || null,
        suratLamaranFileName: suratLamaranFileName || null,
        suratLamaranLink: suratLamaranLink || null,
      },
      include: { lowongan: true },
    });

    return NextResponse.json({
      code: 201,
      status: 'success',
      message: 'Lamaran berhasil dikirim',
      data: lamaran,
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/lamaran error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

// GET /api/lamaran — User's own lamaran list
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;

    const lamaran = await prisma.lamaran.findMany({
      where: { userId },
      include: {
        lowongan: {
          select: {
            id: true,
            judul: true,
            perusahaan: true,
            negara: true,
            kota: true,
            tipeKontrak: true,
          },
        },
        wawancara: {
          select: { id: true, statusUser: true, tanggal: true, waktu: true, linkZoom: true, catatanAdmin: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Hide linkZoom unless user has approved wawancara
    const sanitized = lamaran.map((l: any) => ({
      ...l,
      wawancara: l.wawancara
        ? {
            ...l.wawancara,
            linkZoom: l.wawancara.statusUser === 'approved' ? l.wawancara.linkZoom : null,
          }
        : null,
    }));

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: sanitized,
    });
  } catch (error) {
    console.error('GET /api/lamaran error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
