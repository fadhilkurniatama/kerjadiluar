import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { modulId } = await request.json();

    if (!modulId) {
      return NextResponse.json({ code: 400, status: 'error', message: 'modulId wajib diisi' }, { status: 400 });
    }

    const data = await prisma.progressPembekalan.upsert({
      where: { userId_modulId: { userId, modulId } },
      update: { selesai: true, selesaiAt: new Date() },
      create: { userId, modulId, selesai: true, selesaiAt: new Date() },
    });

    return NextResponse.json({ code: 200, status: 'success', message: 'Progress disimpan', data });
  } catch (error) {
    console.error('POST /api/pembekalan/progress error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
