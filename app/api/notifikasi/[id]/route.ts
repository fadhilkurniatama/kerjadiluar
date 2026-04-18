import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function PUT(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    const userId = (session.user as any).id;

    const data = await prisma.notifikasi.updateMany({
      where: { id: params.id, userId },
      data: { isRead: true },
    });
    return NextResponse.json({ code: 200, status: 'success', message: 'Marked as read', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
