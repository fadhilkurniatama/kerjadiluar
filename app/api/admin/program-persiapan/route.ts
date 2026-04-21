import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ code: 200, status: 'success', data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 0 } });
}

export async function POST(_req: Request) {
  return NextResponse.json({ code: 201, status: 'success', message: 'Created' }, { status: 201 });
}
