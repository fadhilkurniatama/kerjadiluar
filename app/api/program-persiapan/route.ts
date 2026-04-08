import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/program-persiapan — Public list
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const level = searchParams.get('level');
    const isFree = searchParams.get('isFree');
    const search = searchParams.get('search');

    const where: any = {};
    if (category) where.category = category;
    if (level) where.level = level;
    if (isFree === 'true') where.isFree = true;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const programs = await prisma.programPersiapan.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: 'Data retrieved successfully',
      data: programs,
    });
  } catch (error) {
    console.error('GET /api/program-persiapan error:', error);
    return NextResponse.json(
      { code: 500, status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
