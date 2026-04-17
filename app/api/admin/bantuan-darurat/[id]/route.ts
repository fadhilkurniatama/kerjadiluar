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

    const { status, catatanAdmin } = await request.json();
    const data = await prisma.bantuanDarurat.update({
      where: { id: params.id },
      data: { status, catatanAdmin },
    });
    return NextResponse.json({ code: 200, status: 'success', message: 'Status diperbarui', data });
  } catch (error) {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
