import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { prisma } from '@/lib/prisma';

// POST /api/program-persiapan/daftar — User mendaftar program
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const {
      programId,
      namaLengkap,
      email,
      nomorTelepon,
      pendidikanTerakhir,
      pengalamanKerja,
      motivasi,
      jadwalPreferensi,
    } = body;

    if (!programId || !namaLengkap || !email || !nomorTelepon || !pendidikanTerakhir || !pengalamanKerja || !motivasi || !jadwalPreferensi) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Semua field wajib diisi' },
        { status: 400 }
      );
    }

    // Check program exists
    const program = await prisma.programPersiapan.findUnique({ where: { id: programId } });
    if (!program) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Program tidak ditemukan' },
        { status: 404 }
      );
    }

    // Check duplicate
    const existing = await prisma.pendaftaranProgram.findUnique({
      where: { userId_programId: { userId, programId } },
    });
    if (existing) {
      return NextResponse.json(
        { code: 409, status: 'error', message: 'Anda sudah terdaftar di program ini' },
        { status: 409 }
      );
    }

    const pendaftaran = await prisma.pendaftaranProgram.create({
      data: {
        userId,
        programId,
        namaLengkap,
        email,
        nomorTelepon,
        pendidikanTerakhir,
        pengalamanKerja,
        motivasi,
        jadwalPreferensi,
      },
      include: { program: true },
    });

    return NextResponse.json({
      code: 201,
      status: 'success',
      message: 'Pendaftaran berhasil',
      data: pendaftaran,
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/program-persiapan/daftar error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
