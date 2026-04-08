import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const data = await prisma.kontrak.findFirst({ where: { id: params.id, userId } });

    if (!data) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Kontrak tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data });
  } catch (error) {
    console.error('GET /api/kontrak/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
