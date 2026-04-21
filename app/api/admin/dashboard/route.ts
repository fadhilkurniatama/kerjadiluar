import { NextResponse } from 'next/server';
import { MOCK_DASHBOARD_DATA } from '@/hooks/admin/dashboard/constant';

export async function GET() {
  return NextResponse.json({ code: 200, status: 'success', data: MOCK_DASHBOARD_DATA });
}
