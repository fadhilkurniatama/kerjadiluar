import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const data = await prisma.tiket.update({
      where: { id: params.id },
      data: {
        status: body.status,
        catatanAdmin: body.catatanAdmin,
        resolvedAt: body.status === 'resolved' ? new Date() : undefined,
      },
    });
    return NextResponse.json({ code: 200, status: 'success', message: 'Updated', data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
