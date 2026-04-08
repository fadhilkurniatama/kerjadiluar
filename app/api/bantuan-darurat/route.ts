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
    const data = await prisma.bantuanDarurat.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data });
  } catch (error) {
    console.error('GET /api/bantuan-darurat error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const { jenis, deskripsi, negara } = body;

    if (!jenis || !deskripsi || !negara) {
      return NextResponse.json({ code: 400, status: 'error', message: 'jenis, deskripsi, dan negara wajib diisi' }, { status: 400 });
    }

    const data = await prisma.bantuanDarurat.create({
      data: { userId, jenis, deskripsi, negara },
    });

    return NextResponse.json({ code: 201, status: 'success', message: 'Laporan berhasil dikirim', data });
  } catch (error) {
    console.error('POST /api/bantuan-darurat error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
