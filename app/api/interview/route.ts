import { NextRequest, NextResponse } from 'next/server';
import { MOCK_INTERVIEWS } from '@/hooks/interview-awal/constant';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';
  const result = searchParams.get('result') || '';
  const type = searchParams.get('type') || '';

  let filtered = [...MOCK_INTERVIEWS];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (i) =>
        i.lowonganTitle.toLowerCase().includes(q) ||
        i.company.toLowerCase().includes(q)
    );
  }
  if (status) filtered = filtered.filter((i) => i.status === status);
  if (result) filtered = filtered.filter((i) => i.result === result);
  if (type) filtered = filtered.filter((i) => i.type === type);

  return NextResponse.json({ code: 200, status: 'success', data: filtered });
}
