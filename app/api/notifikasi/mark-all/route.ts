import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function PUT() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    const userId = (session.user as any).id;

    await prisma.notifikasi.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
    return NextResponse.json({ code: 200, status: 'success', message: 'All marked as read' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
