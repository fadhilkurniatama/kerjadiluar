import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

// Returns user's tiket perjalanan + available paket asuransi + user's active asuransi
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const [tiket, paketAsuransi, asuransiAktif] = await Promise.all([
      prisma.tiketPerjalanan.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } }),
      prisma.paketAsuransi.findMany({ orderBy: { harga: 'asc' } }),
      prisma.asuransiUser.findFirst({
        where: { userId, status: 'active' },
        include: { paketAsuransi: true },
      }),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: { tiket, paketAsuransi, asuransiAktif },
    });
  } catch (error) {
    console.error('GET /api/perjalanan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
