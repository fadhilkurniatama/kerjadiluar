import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const user_id = req.nextUrl.searchParams.get('user_id') ?? '';
  if (!user_id) return NextResponse.json({ code: 400, status: 'error', message: 'user_id required' }, { status: 400 });
  return NextResponse.json({ code: 200, status: 'success', data: null });
}

export async function POST() {
  return NextResponse.json({ code: 501, status: 'error', message: 'Not implemented' }, { status: 501 });
}
