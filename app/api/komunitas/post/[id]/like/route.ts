import { NextRequest, NextResponse } from 'next/server';

export async function POST(_req: NextRequest, { params: _ }: { params: { id: string } }) {
  return NextResponse.json({ code: 200, status: 'success', data: null });
}
