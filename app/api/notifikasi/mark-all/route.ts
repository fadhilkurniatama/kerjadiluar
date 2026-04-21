import { NextResponse } from 'next/server';

export async function PUT(_req: Request) {
  return NextResponse.json({ code: 200, status: 'success', message: 'Updated' });
}
