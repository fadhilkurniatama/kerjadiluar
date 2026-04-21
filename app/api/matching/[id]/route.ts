import { NextRequest, NextResponse } from 'next/server';
import { MOCK_MATCHES } from '@/hooks/matching/constant';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const match = MOCK_MATCHES.find((m) => m.id === params.id);

  if (!match) {
    return NextResponse.json({ error: 'Match not found' }, { status: 404 });
  }

  return NextResponse.json({ code: 200, status: 'success', data: match });
}
