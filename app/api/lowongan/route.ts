import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const negara = searchParams.get('negara') || '';
    const tipeKontrak = searchParams.get('tipe_kontrak') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const where: any = {};

    if (search) {
      where.OR = [
        { judul: { contains: search, mode: 'insensitive' } },
        { perusahaan: { contains: search, mode: 'insensitive' } },
        { kota: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (negara) where.negara = negara;
    if (tipeKontrak) where.tipeKontrak = tipeKontrak;
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      prisma.lowongan.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lowongan.count({ where }),
    ]);

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('GET /api/lowongan error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
