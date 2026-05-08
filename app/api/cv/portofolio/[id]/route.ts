import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(_req: NextRequest, _ctx: { params: { id: string } }) {
  return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
}
