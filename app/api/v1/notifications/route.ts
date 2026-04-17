import { NextResponse } from 'next/server';

// Stub: GET /api/v1/notifications
export async function GET() {
  return NextResponse.json({
    code: 200,
    status: 'success',
    data: [],
  });
}

// Stub: PUT /api/v1/notifications/mark-all-as-read
export async function PUT() {
  return NextResponse.json({
    code: 200,
    status: 'success',
    message: 'All notifications marked as read',
  });
}
