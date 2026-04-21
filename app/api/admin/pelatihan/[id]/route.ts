import { NextResponse } from 'next/server';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ code: 200, status: 'success', data: null });
}

export async function PATCH(_req: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ code: 200, status: 'success', message: 'Updated' });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
}
