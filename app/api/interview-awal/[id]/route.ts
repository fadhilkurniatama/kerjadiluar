import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });

    const data = await prisma.wawancara.findUnique({
      where: { id: params.id },
      include: {
        lamaran: {
          include: { lowongan: { select: { judul: true, perusahaan: true, negara: true } } },
        },
      },
    });
    if (!data) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });

    return NextResponse.json({ code: 200, status: 'success', message: 'OK', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });

    const { status } = await request.json();
    const data = await prisma.wawancara.update({
      where: { id: params.id },
      data: { statusUser: status },
    });
    return NextResponse.json({ code: 200, status: 'success', message: 'Status wawancara diperbarui', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
