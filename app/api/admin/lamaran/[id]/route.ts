import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../../auth/[...nextauth]/options';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const lamaran = await prisma.lamaran.findUnique({
      where: { id: params.id },
      include: {
        user: { select: { id: true, fullName: true, email: true, phoneNumber: true, avatar: true } },
        lowongan: true,
        wawancara: true,
      },
    });

    if (!lamaran) {
      return NextResponse.json({ code: 404, status: 'error', message: 'Lamaran tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ code: 200, status: 'success', message: 'Data retrieved successfully', data: lamaran });
  } catch (error) {
    console.error('GET /api/admin/lamaran/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH — Admin update lamaran status (approve/reject)
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ code: 401, status: 'error', message: 'Unauthorized' }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (!['superadmin', 'admin'].includes(role)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { status, catatanAdmin } = body;

    if (!status || !['review', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        { code: 400, status: 'error', message: 'Status harus review, approved, atau rejected' },
        { status: 400 }
      );
    }

    const lamaran = await prisma.lamaran.update({
      where: { id: params.id },
      data: {
        status,
        catatanAdmin: catatanAdmin || null,
      },
      include: { lowongan: true, user: true },
    });

    return NextResponse.json({
      code: 200,
      status: 'success',
      message: `Lamaran berhasil di-${status}`,
      data: lamaran,
    });
  } catch (error) {
    console.error('PATCH /api/admin/lamaran/[id] error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
