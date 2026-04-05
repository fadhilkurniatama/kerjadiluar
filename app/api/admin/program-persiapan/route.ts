import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { prisma } from '@/lib/prisma';

// GET /api/admin/program-persiapan — List all programs (admin)
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !['superadmin', 'admin'].includes((session.user as any).role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const programs = await prisma.programPersiapan.findMany({
      include: { _count: { select: { pendaftaran: true } } },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      data: programs,
    });
  } catch (error) {
    console.error('GET /api/admin/program-persiapan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST /api/admin/program-persiapan — Create program
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !['superadmin', 'admin'].includes((session.user as any).role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();
    const { name, description, duration, category, level, moduleCount, isFree, thumbnail } = body;

    if (!name || !description || !duration || !category || !level || !moduleCount) {
      return NextResponse.json({ code: 400, status: 'error', message: 'Field wajib tidak lengkap' }, { status: 400 });
    }

    const program = await prisma.programPersiapan.create({
      data: { name, description, duration, category, level, moduleCount, isFree: isFree || false, thumbnail },
    });

    return NextResponse.json({ code: 201, status: 'success', data: program }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/program-persiapan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
