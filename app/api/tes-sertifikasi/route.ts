import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const tipe = searchParams.get('tipe') || '';
    const negara = searchParams.get('negara') || '';
    const isRequired = searchParams.get('is_required');

    const where: any = {};
    if (tipe) where.tipe = tipe;
    if (negara) where.negara = negara;
    if (isRequired === 'true') where.isRequired = true;

    const data = await prisma.tesSertifikasi.findMany({
      where,
      orderBy: { nama: 'asc' },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
    });
  } catch (error) {
    console.error('GET /api/tes-sertifikasi error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
