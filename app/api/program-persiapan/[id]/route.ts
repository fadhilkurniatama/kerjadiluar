import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/program-persiapan/[id] — Public detail
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const program = await prisma.programPersiapan.findUnique({
      where: { id: params.id },
    });

    if (!program) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'Program tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: program,
    });
  } catch (error) {
    console.error('GET /api/program-persiapan/[id] error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
