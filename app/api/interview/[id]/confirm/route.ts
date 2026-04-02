import { NextRequest, NextResponse } from 'next/server';
import { MOCK_INTERVIEWS } from '@/hooks/interview-awal/constant';

export async function POST(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const idx = MOCK_INTERVIEWS.findIndex((i) => i.id === params.id);
  if (idx === -1) {
    return NextResponse.json(
      { code: 404, status: 'error', message: 'Interview tidak ditemukan' },
      { status: 404 }
    );
  }
  MOCK_INTERVIEWS[idx].status = 'confirmed';
  MOCK_INTERVIEWS[idx].confirmedAt = new Date().toISOString();
  return NextResponse.json({
    code: 200,
    status: 'success',
    data: MOCK_INTERVIEWS[idx],
  });
}
