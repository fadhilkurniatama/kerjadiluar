import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    const [skema, pengajuan] = await Promise.all([
      prisma.skemaPembiayaan.findMany({ where: { status: 'active' }, orderBy: { nama: 'asc' } }),
      session?.user
        ? prisma.pengajuanPembiayaan.findMany({
            where: { userId: (session.user as any).id },
            include: { skema: { select: { id: true, nama: true, tipe: true } } },
            orderBy: { createdAt: 'desc' },
          })
        : [],
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: { skema, pengajuan },
    });
  } catch (error) {
    console.error('GET /api/pembiayaan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
