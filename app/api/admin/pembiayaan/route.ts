import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const [skema, pengajuan] = await Promise.all([
      prisma.skemaPembiayaan.findMany({ orderBy: { nama: 'asc' } }),
      prisma.pengajuanPembiayaan.findMany({
        include: {
          user: { select: { id: true, fullName: true, email: true } },
          skema: { select: { id: true, nama: true, tipe: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data: { skema, pengajuan } });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const data = await prisma.skemaPembiayaan.create({ data: body });
    return NextResponse.json({ code: 201, status: 'success', message: 'Skema berhasil dibuat', data });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
