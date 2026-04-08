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
    const { komunitasId } = await request.json();

    if (!komunitasId) {
      return NextResponse.json({ code: 400, status: 'error', message: 'komunitasId required' }, { status: 400 });
    }

    const existing = await prisma.anggotaKomunitas.findUnique({
      where: { userId_komunitasId: { userId, komunitasId } },
    });
    if (existing) {
      return NextResponse.json({ code: 409, status: 'error', message: 'Sudah bergabung' }, { status: 409 });
    }

    const [anggota] = await prisma.$transaction([
      prisma.anggotaKomunitas.create({ data: { userId, komunitasId } }),
      prisma.komunitas.update({ where: { id: komunitasId }, data: { jumlahAnggota: { increment: 1 } } }),
    ]);

    return NextResponse.json({ code: 201, status: 'success', message: 'Berhasil bergabung', data: anggota });
  } catch (error) {
    console.error('POST /api/komunitas/bergabung error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
