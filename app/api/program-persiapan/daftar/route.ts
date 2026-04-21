import { NextResponse } from 'next/server';

export async function POST(_req: Request) {
  return NextResponse.json({ code: 201, status: 'success', message: 'Created' }, { status: 201 });
}
