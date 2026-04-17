import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { prisma } from '@/lib/prisma';

// GET /api/studi-ku — User's enrolled programs
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { code: 401, status: 'error', message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;

    const pendaftaran = await prisma.pendaftaranProgram.findMany({
      where: { userId },
      include: {
        program: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: pendaftaran,
    });
  } catch (error) {
    console.error('GET /api/studi-ku error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
