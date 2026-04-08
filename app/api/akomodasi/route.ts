import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const negara = searchParams.get('negara') || '';
    const tipe = searchParams.get('tipe') || '';
    const isFree = searchParams.get('is_free');

    const where: any = {};
    if (negara) where.negara = negara;
    if (tipe) where.tipe = tipe;
    if (isFree === 'true') where.isFree = true;

    const data = await prisma.akomodasi.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data });
  } catch (error) {
    console.error('GET /api/akomodasi error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
