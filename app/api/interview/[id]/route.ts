import { NextRequest, NextResponse } from 'next/server';
import { MOCK_INTERVIEWS } from '@/hooks/interview-awal/constant';

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const interview = MOCK_INTERVIEWS.find((i) => i.id === params.id);
  if (!interview) {
    return NextResponse.json(
      { code: 404, status: 'error', message: 'Interview tidak ditemukan' },
      { status: 404 }
    );
  }
  return NextResponse.json({ code: 200, status: 'success', data: interview });
}
