import { NextResponse } from 'next/server';
import { MOCK_INTERVIEWS } from '@/hooks/interview-awal/constant';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const interview = MOCK_INTERVIEWS.find((i) => i.id === params.id) ?? null;
  if (!interview) {
    return NextResponse.json({ code: 404, status: 'not_found', data: null }, { status: 404 });
  }
  return NextResponse.json({ code: 200, status: 'success', data: interview });
}

export async function PUT(_req: Request, { params }: { params: { id: string } }) {
  const interview = MOCK_INTERVIEWS.find((i) => i.id === params.id);
  if (!interview) {
    return NextResponse.json({ code: 404, status: 'not_found', data: null }, { status: 404 });
  }
  const updated = { ...interview, status: 'confirmed' as const, confirmedAt: new Date().toISOString() };
  return NextResponse.json({ code: 200, status: 'success', data: updated });
}
