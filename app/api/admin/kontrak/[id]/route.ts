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

    const data = await prisma.kontrak.findUnique({
      where: { id: params.id },
      include: { user: { select: { id: true, fullName: true, email: true } } },
    });
    if (!data) return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const updateData: any = { ...body };
    if (body.tanggalMulai) updateData.tanggalMulai = new Date(body.tanggalMulai);
    if (body.tanggalSelesai) updateData.tanggalSelesai = new Date(body.tanggalSelesai);

    const data = await prisma.kontrak.update({ where: { id: params.id }, data: updateData });
    return NextResponse.json({ code: 200, status: 'success', message: 'Kontrak berhasil diupdate', data });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    await prisma.kontrak.delete({ where: { id: params.id } });
    return NextResponse.json({ code: 200, status: 'success', message: 'Kontrak berhasil dihapus' });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
