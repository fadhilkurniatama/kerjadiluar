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
    const { akomodasiId, tanggalMasuk, durasi } = await request.json();

    if (!akomodasiId || !tanggalMasuk || !durasi) {
      return NextResponse.json({ code: 400, status: 'error', message: 'akomodasiId, tanggalMasuk, durasi wajib diisi' }, { status: 400 });
    }

    const data = await prisma.bookingAkomodasi.create({
      data: { userId, akomodasiId, tanggalMasuk: new Date(tanggalMasuk), durasi: parseInt(durasi) },
    });

    return NextResponse.json({ code: 201, status: 'success', message: 'Booking berhasil dikirim', data });
  } catch (error) {
    console.error('POST /api/akomodasi/booking error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
