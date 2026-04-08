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

    const [tiket, paketAsuransi] = await Promise.all([
      prisma.tiketPerjalanan.findMany({
        include: { user: { select: { id: true, fullName: true, email: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.paketAsuransi.findMany({ orderBy: { harga: 'asc' } }),
    ]);

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data: { tiket, paketAsuransi } });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const { type, ...rest } = body;

    if (type === 'tiket') {
      const data = await prisma.tiketPerjalanan.create({ data: { ...rest, tanggalBerangkat: new Date(rest.tanggalBerangkat) } });
      return NextResponse.json({ code: 201, status: 'success', message: 'Tiket berhasil dibuat', data });
    } else {
      const data = await prisma.paketAsuransi.create({ data: rest });
      return NextResponse.json({ code: 201, status: 'success', message: 'Paket asuransi berhasil dibuat', data });
    }
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
