import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const { type, ...body } = await request.json();
    if (type === 'tiket') {
      const data = await prisma.tiketPerjalanan.update({ where: { id: params.id }, data: body });
      return NextResponse.json({ code: 200, status: 'success', message: 'Tiket diupdate', data });
    } else {
      const data = await prisma.paketAsuransi.update({ where: { id: params.id }, data: body });
      return NextResponse.json({ code: 200, status: 'success', message: 'Paket asuransi diupdate', data });
    }
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    // Try tiket first, then paket asuransi
    try {
      await prisma.tiketPerjalanan.delete({ where: { id: params.id } });
    } catch {
      await prisma.paketAsuransi.delete({ where: { id: params.id } });
    }
    return NextResponse.json({ code: 200, status: 'success', message: 'Berhasil dihapus' });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
