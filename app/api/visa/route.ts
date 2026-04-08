import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

// GET all visa types (public) + user's active application
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const negara = searchParams.get('negara') || '';

    const where: any = {};
    if (negara) where.negara = negara;

    const tipeVisa = await prisma.tipeVisa.findMany({ where, orderBy: { nama: 'asc' } });

    // If user is authenticated, also return their pengajuan
    const session = await getServerSession(authOptions);
    let pengajuan = null;
    if (session?.user) {
      const userId = (session.user as any).id;
      pengajuan = await prisma.pengajuanVisa.findFirst({
        where: { userId },
        include: { tipeVisa: true },
        orderBy: { createdAt: 'desc' },
      });
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: { tipeVisa, pengajuan },
    });
  } catch (error) {
    console.error('GET /api/visa error:', error);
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
    const { tipeVisaId } = await request.json();

    if (!tipeVisaId) {
      return NextResponse.json({ code: 400, status: 'error', message: 'tipeVisaId wajib diisi' }, { status: 400 });
    }

    const data = await prisma.pengajuanVisa.create({
      data: { userId, tipeVisaId, status: 'submitted' },
    });

    return NextResponse.json({ code: 201, status: 'success', message: 'Pengajuan visa berhasil dikirim', data });
  } catch (error) {
    console.error('POST /api/visa error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
