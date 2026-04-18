import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';

async function requireAdmin(session: any) {
  const role = (session?.user as any)?.role;
  return role === 'superadmin' || role === 'admin';
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireAdmin(session)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const { type, dateFrom, dateTo } = await request.json();
    const from = new Date(dateFrom);
    const to = new Date(dateTo);
    const generatedAt = new Date().toISOString();

    let headers: string[] = [];
    let rows: Record<string, string | number>[] = [];

    if (type === 'peserta') {
      headers = ['Nama', 'Email', 'Status', 'Paket', 'Tanggal Daftar'];
      const data = await prisma.user.findMany({
        where: { role: 'user', createdAt: { gte: from, lte: to } },
        select: { fullName: true, email: true, status: true, createdAt: true, userPaket: { select: { paket: { select: { nama: true } } } } },
      });
      rows = data.map((u) => ({
        Nama: u.fullName,
        Email: u.email,
        Status: u.status,
        Paket: u.userPaket[0]?.paket?.nama ?? '-',
        'Tanggal Daftar': u.createdAt.toISOString().split('T')[0],
      }));
    } else if (type === 'lowongan') {
      headers = ['Judul', 'Perusahaan', 'Negara', 'Status', 'Pelamar', 'Tanggal Buat'];
      const data = await prisma.lowongan.findMany({
        where: { createdAt: { gte: from, lte: to } },
        include: { _count: { select: { lamaran: true } } },
      });
      rows = data.map((l) => ({
        Judul: l.judul,
        Perusahaan: l.perusahaan,
        Negara: l.negara,
        Status: l.status,
        Pelamar: l._count.lamaran,
        'Tanggal Buat': l.createdAt.toISOString().split('T')[0],
      }));
    } else if (type === 'visa') {
      headers = ['Nama Peserta', 'Tipe Visa', 'Negara', 'Status', 'Tanggal Pengajuan'];
      const data = await prisma.pengajuanVisa.findMany({
        where: { createdAt: { gte: from, lte: to } },
        include: { user: { select: { fullName: true } }, tipeVisa: { select: { nama: true, negara: true } } },
      });
      rows = data.map((v) => ({
        'Nama Peserta': v.user.fullName,
        'Tipe Visa': v.tipeVisa.nama,
        Negara: v.tipeVisa.negara,
        Status: v.status,
        'Tanggal Pengajuan': v.createdAt.toISOString().split('T')[0],
      }));
    } else if (type === 'kontrak') {
      headers = ['Nama Peserta', 'Tipe', 'Perusahaan', 'Status', 'Tanggal Mulai', 'Tanggal Selesai'];
      const data = await prisma.kontrak.findMany({
        where: { createdAt: { gte: from, lte: to } },
        include: { user: { select: { fullName: true } } },
      });
      rows = data.map((k) => ({
        'Nama Peserta': k.user.fullName,
        Tipe: k.tipe,
        Perusahaan: k.perusahaan ?? '-',
        Status: k.status,
        'Tanggal Mulai': k.tanggalMulai.toISOString().split('T')[0],
        'Tanggal Selesai': k.tanggalSelesai.toISOString().split('T')[0],
      }));
    } else if (type === 'keuangan') {
      headers = ['Nama Peserta', 'Skema', 'Jumlah', 'Status', 'Tanggal Pengajuan'];
      const data = await prisma.pengajuanPembiayaan.findMany({
        where: { createdAt: { gte: from, lte: to } },
        include: { user: { select: { fullName: true } }, skema: { select: { nama: true } } },
      });
      rows = data.map((p) => ({
        'Nama Peserta': p.user.fullName,
        Skema: p.skema.nama,
        Jumlah: p.jumlah,
        Status: p.status,
        'Tanggal Pengajuan': p.createdAt.toISOString().split('T')[0],
      }));
    }

    return NextResponse.json({ code: 200, status: 'success', message: 'OK', data: { type, headers, rows, generatedAt } });
  } catch (error) {
    console.error('POST /api/admin/laporan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
