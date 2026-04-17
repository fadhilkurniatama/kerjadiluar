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
    const { skemaId, jumlah, tujuanPenggunaan } = await request.json();

    if (!skemaId || !jumlah || !tujuanPenggunaan) {
      return NextResponse.json({ code: 400, status: 'error', message: 'skemaId, jumlah, dan tujuanPenggunaan wajib diisi' }, { status: 400 });
    }

    const data = await prisma.pengajuanPembiayaan.create({
      data: { userId, skemaId, jumlah: parseInt(jumlah), tujuanPenggunaan },
    });

    return NextResponse.json({ code: 201, status: 'success', message: 'Pengajuan berhasil dikirim', data });
  } catch (error) {
    console.error('POST /api/pembiayaan/ajukan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
