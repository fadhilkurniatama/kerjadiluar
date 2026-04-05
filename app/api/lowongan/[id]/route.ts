import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const lowongan = await prisma.lowongan.findUnique({
      where: { id: params.id },
    });

    if (!lowongan) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: lowongan,
    });
  } catch (error) {
    console.error('GET /api/lowongan/[id] error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
