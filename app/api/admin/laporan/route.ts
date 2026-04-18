import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '../../auth/[...nextauth]/options';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

async function requireSuperadmin(session: any) {
  return (session?.user as any)?.role === 'superadmin';
}

function buildCSV(headers: string[], rows: Record<string, string | number>[]): string {
  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(','));
  }
  return lines.join('\n');
}

function buildPDF(type: string, headers: string[], rows: Record<string, string | number>[]): Buffer {
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(14);
  doc.text(`Laporan ${type.charAt(0).toUpperCase() + type.slice(1)}`, 14, 16);
  doc.setFontSize(9);
  doc.text(`Digenerate: ${new Date().toLocaleString('id-ID')}`, 14, 22);
  autoTable(doc, {
    startY: 28,
    head: [headers],
    body: rows.map((r) => headers.map((h) => String(r[h] ?? ''))),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [37, 99, 235] },
  });
  return Buffer.from(doc.output('arraybuffer'));
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!await requireSuperadmin(session)) {
      return NextResponse.json({ code: 403, status: 'error', message: 'Forbidden' }, { status: 403 });
    }

    const { type, dateFrom, dateTo, format = 'json' } = await request.json();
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

    if (format === 'csv') {
      const csv = buildCSV(headers, rows);
      return new Response(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="laporan-${type}-${dateFrom}-${dateTo}.csv"`,
        },
      });
    }

    if (format === 'pdf') {
      const pdf = buildPDF(type, headers, rows);
      return new Response(pdf, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="laporan-${type}-${dateFrom}-${dateTo}.pdf"`,
        },
      });
    }

    return NextResponse.json({ code: 200, status: 'success', message: 'OK', data: { type, headers, rows, generatedAt } });
  } catch (error) {
    console.error('POST /api/admin/laporan error:', error);
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
