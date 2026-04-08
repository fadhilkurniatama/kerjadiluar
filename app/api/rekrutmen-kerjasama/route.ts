import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const negara = searchParams.get('negara') || '';
    const sektor = searchParams.get('sektor') || '';
    const status = searchParams.get('status') || '';

    const where: any = {};
    if (search) {
      where.OR = [
        { namaProgram: { contains: search, mode: 'insensitive' } },
        { perusahaan: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (negara) where.negara = negara;
    if (sektor) where.sektor = sektor;
    if (status) where.status = status;

    const data = await prisma.rekrutmenKerjasama.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data });
  } catch (error) {
    console.error('GET /api/rekrutmen-kerjasama error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
