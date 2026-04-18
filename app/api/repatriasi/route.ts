import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../auth/[...nextauth]/options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    const userId = (session.user as any).id;

    const data = await prisma.repatriasi.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } });
    return NextResponse.json({ code: 200, status: 'success', message: 'OK', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    const userId = (session.user as any).id;

    const body = await request.json();
    const data = await prisma.repatriasi.create({ data: { userId, ...body } });
    return NextResponse.json({ code: 201, status: 'success', message: 'Created', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
