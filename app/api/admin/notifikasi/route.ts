import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';
import { emitNotification } from '@/lib/socket';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const { userIds, judul, pesan, tipe, link } = body;

    if (!userIds?.length) return NextResponse.json({ code: 400, status: 'error', message: 'userIds required' }, { status: 400 });

    const data = await prisma.notifikasi.createMany({
      data: userIds.map((userId: string) => ({ userId, judul, pesan, tipe: tipe ?? 'info', link })),
    });

    userIds.forEach((userId: string) => {
      emitNotification(userId, { judul, pesan, tipe: tipe ?? 'info', link, seen_at: null, created_at: new Date().toISOString() });
    });

    return NextResponse.json({ code: 201, status: 'success', message: `${data.count} notifikasi dikirim`, data });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
