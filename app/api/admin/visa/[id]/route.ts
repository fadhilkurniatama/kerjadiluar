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

    const body = await request.json();
    // Try updating tipeVisa first, if not found update pengajuanVisa
    try {
      const data = await prisma.tipeVisa.update({ where: { id: params.id }, data: body });
      return NextResponse.json({ code: 200, status: 'success', message: 'Berhasil diupdate', data });
    } catch {
      const data = await prisma.pengajuanVisa.update({ where: { id: params.id }, data: body });
      return NextResponse.json({ code: 200, status: 'success', message: 'Pengajuan berhasil diupdate', data });
    }
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    await prisma.tipeVisa.delete({ where: { id: params.id } });
    return NextResponse.json({ code: 200, status: 'success', message: 'Tipe visa berhasil dihapus' });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
