import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });

    const userId = (session.user as any).id;
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || '';
    const type = searchParams.get('type') || '';

    const where: any = {
      lamaran: { userId },
    };
    if (status) where.statusUser = status;
    if (type) where.tipe = type;

    const data = await prisma.wawancara.findMany({
      where,
      include: {
        lamaran: {
          include: {
            lowongan: { select: { judul: true, perusahaan: true, negara: true } },
          },
        },
      },
      orderBy: { tanggal: 'desc' },
    });

    return NextResponse.json({ code: 200, status: 'success', message: 'OK', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
