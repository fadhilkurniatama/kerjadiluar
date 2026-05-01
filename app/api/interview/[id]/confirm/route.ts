import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ code: 200, status: 'success', data: null });
}
