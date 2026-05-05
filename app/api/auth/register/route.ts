import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, full_name, password, password_confirmation } = body;

    if (!email || !full_name || !password) {
      return NextResponse.json(
        { error: 'Email, nama lengkap, dan password wajib diisi' },
        { status: 400 }
      );
    }

    if (password !== password_confirmation) {
      return NextResponse.json(
        { error: 'Password dan konfirmasi password tidak sama' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password minimal 8 karakter' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const { data: existing } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ error: 'Email sudah terdaftar' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const now = new Date().toISOString();

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .insert({ id: randomUUID(), email: normalizedEmail, full_name, password: hashedPassword, role: 'user', created_at: now, updated_at: now })
      .select('id, email, full_name, role, created_at')
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { error: error.message || 'Gagal menyimpan data user' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Registrasi berhasil', data: user }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/auth/register error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
