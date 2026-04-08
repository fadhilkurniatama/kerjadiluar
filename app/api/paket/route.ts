import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET() {
  try {
    const paket = await prisma.paket.findMany({ where: { status: 'active' }, orderBy: { harga: 'asc' } });

    const session = await getServerSession(authOptions);
    let paketAktif = null;
    if (session?.user) {
      paketAktif = await prisma.userPaket.findFirst({
        where: { userId: (session.user as any).id, status: 'active' },
        include: { paket: true },
      });
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: { paket, paketAktif },
    });
  } catch (error) {
    console.error('GET /api/paket error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
