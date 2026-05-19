import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'An account already exists for this email' },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .insert([
        {
          name,
          email,
          password_hash: passwordHash,
          provider: 'credentials',
          role: 'user',
        },
      ])
      .select('id, email, name, role')
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data: user,
      message: 'Account created successfully',
    });
  } catch (error) {
    console.error('Error creating account:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create account' },
      { status: 500 }
    );
  }
}
