import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ code: 200, status: 'success', data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 0 } });
}

export async function POST() {
  return NextResponse.json({ code: 200, status: 'success', data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 0 } });
}
