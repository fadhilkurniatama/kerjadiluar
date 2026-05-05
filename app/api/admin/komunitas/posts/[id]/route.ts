import { NextRequest, NextResponse } from 'next/server';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  return NextResponse.json({ code: 404, status: 'error', message: 'Not found' }, { status: 404 });
}

