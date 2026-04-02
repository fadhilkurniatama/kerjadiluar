import { NextRequest, NextResponse } from 'next/server';
import { MOCK_MATCHES } from '@/hooks/matching/constant';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get('search');
  const status = searchParams.get('status');
  const country = searchParams.get('country');

  let filtered = [...MOCK_MATCHES];

  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(
      (match) =>
        match.lowonganTitle.toLowerCase().includes(searchLower) ||
        match.company.toLowerCase().includes(searchLower) ||
        match.position.toLowerCase().includes(searchLower)
    );
  }

  if (status) {
    filtered = filtered.filter((match) => match.status === status);
  }

  if (country) {
    filtered = filtered.filter((match) => match.country === country);
  }

  // Sort by match score descending
  filtered.sort((a, b) => b.matchScore - a.matchScore);

  return NextResponse.json(filtered);
}
