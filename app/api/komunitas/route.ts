import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const negara = searchParams.get('negara') || '';
    const tipe = searchParams.get('tipe') || '';

    const where: any = {};
    if (negara) where.negara = negara;
    if (tipe) where.tipe = tipe;

    const data = await prisma.komunitas.findMany({
      where,
      orderBy: { jumlahAnggota: 'desc' },
    });

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data });
  } catch (error) {
    console.error('GET /api/komunitas error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
