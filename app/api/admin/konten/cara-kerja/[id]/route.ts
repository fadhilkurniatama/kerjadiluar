import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    const body = await request.json();
    const data = await prisma.caraKerja.update({ where: { id: params.id }, data: body });
    return NextResponse.json({ code: 200, status: 'success', message: 'Updated', data });
  } catch { return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 }); }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    await prisma.caraKerja.delete({ where: { id: params.id } });
    return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
  } catch { return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 }); }
}
