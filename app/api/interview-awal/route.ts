import { NextRequest, NextResponse } from 'next/server';
import { MOCK_INTERVIEWS } from '@/hooks/interview-awal/constant';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const search = searchParams.get('search') ?? '';
  const status = searchParams.get('status') ?? '';
  const result = searchParams.get('result') ?? '';
  const type = searchParams.get('type') ?? '';

  let data = [...MOCK_INTERVIEWS];
  if (search) {
    const q = search.toLowerCase();
    data = data.filter(
      (i) =>
        i.lowonganTitle.toLowerCase().includes(q) ||
        i.company.toLowerCase().includes(q)
    );
  }
  if (status) data = data.filter((i) => i.status === status);
  if (result) data = data.filter((i) => i.result === result);
  if (type) data = data.filter((i) => i.type === type);

  return NextResponse.json({ code: 200, status: 'success', data });
}
