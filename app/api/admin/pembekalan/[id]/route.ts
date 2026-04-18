import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const modul = await prisma.modulPembekalan.findUnique({ where: { id: params.id }, include: { progress: { include: { user: { select: { fullName: true, email: true } } } } } });
    if (!modul) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });

    return NextResponse.json({ code: 200, status: 'success', message: 'OK', data: modul });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const data = await prisma.modulPembekalan.update({ where: { id: params.id }, data: body });
    return NextResponse.json({ code: 200, status: 'success', message: 'Modul berhasil diupdate', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    await prisma.modulPembekalan.delete({ where: { id: params.id } });
    return NextResponse.json({ code: 200, status: 'success', message: 'Modul berhasil dihapus' });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
