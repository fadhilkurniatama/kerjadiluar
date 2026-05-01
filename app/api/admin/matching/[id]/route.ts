import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ code: 200, status: 'success', data: null });
}

export async function PUT() {
  return NextResponse.json({ code: 200, status: 'success', data: null });
}

export async function DELETE() {
  return NextResponse.json({ code: 200, status: 'success', message: 'Deleted' });
}
