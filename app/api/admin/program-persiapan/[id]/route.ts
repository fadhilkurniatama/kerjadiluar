import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { prisma } from '@/lib/prisma';

// PATCH /api/admin/program-persiapan/[id] — Update program
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !['superadmin', 'admin'].includes((session.user as any).role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();
    const program = await prisma.programPersiapan.update({
      where: { id: params.id },
      data: body,
    });

    return NextResponse.json({ code: 200, status: 'success', data: program });
  } catch (error) {
    console.error('PATCH /api/admin/program-persiapan/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE /api/admin/program-persiapan/[id] — Delete program
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !['superadmin', 'admin'].includes((session.user as any).role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    await prisma.programPersiapan.delete({ where: { id: params.id } });

    return NextResponse.json({ code: 200, status: 'success', message: 'Program berhasil dihapus' });
  } catch (error) {
    console.error('DELETE /api/admin/program-persiapan/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
