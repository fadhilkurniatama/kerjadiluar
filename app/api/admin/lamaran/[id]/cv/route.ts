import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { data: lamaran, error } = await supabaseAdmin
      .from('lamaran')
      .select('cv_file_name, user_id')
      .eq('id', id)
      .single();

    if (error || !lamaran?.cv_file_name) {
      return NextResponse.json({ code: 404, status: 'error', message: 'CV not found' }, { status: 404 });
    }

    const filePath = `${lamaran.user_id}/${lamaran.cv_file_name}`;
    const { data: file, error: downloadError } = await supabaseAdmin.storage
      .from('documents')
      .download(filePath);

    if (downloadError || !file) {
      return NextResponse.json(
        { code: 404, status: 'error', message: 'File not found in storage. CV belum di-upload ke storage bucket.' },
        { status: 404 }
      );
    }

    const headers = new Headers();
    headers.set('Content-Type', 'application/pdf');
    headers.set('Content-Disposition', `inline; filename="${lamaran.cv_file_name}"`);

    return new NextResponse(file, { status: 200, headers });
  } catch {
    return NextResponse.json({ code: 500, status: 'error', message: 'Internal Server Error' }, { status: 500 });
  }
}
