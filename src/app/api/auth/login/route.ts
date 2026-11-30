import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { hashPassword, verifyPassword, signSessionToken, AUTH_COOKIE_NAME } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, email, password, name, school } = body;

    // Normalisasi email
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      return NextResponse.json(
        { error: 'Email dan kata sandi wajib diisi.' },
        { status: 400 }
      );
    }

    // ==========================================
    // 1. REGISTER PENGGUNA BARU (TEACHER)
    // ==========================================
    if (action === 'register') {
      if (!name || name.trim().length < 3) {
        return NextResponse.json(
          { error: 'Nama lengkap minimal 3 karakter.' },
          { status: 400 }
        );
      }

      if (password.length < 6) {
        return NextResponse.json(
          { error: 'Kata sandi minimal 6 karakter.' },
          { status: 400 }
        );
      }

      // Periksa apakah email sudah terdaftar
      const existing = await db
        .select()
        .from(users)
        .where(eq(users.email, cleanEmail))
        .limit(1);

      if (existing.length > 0) {
        return NextResponse.json(
          { error: 'Email ini sudah terdaftar. Silakan masuk.' },
          { status: 409 }
        );
      }

      const hashedPassword = hashPassword(password);
      const inserted = await db
        .insert(users)
        .values({
          name: name.trim(),
          email: cleanEmail,
          school: school?.trim() || 'Sekolah / Satuan Pendidikan',
          role: 'teacher',
          passwordHash: hashedPassword,
        })
        .returning();

      const newUser = inserted[0];
      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        school: newUser.school || 'Sekolah / Satuan Pendidikan',
        role: newUser.role as 'teacher' | 'admin',
      };

      const token = signSessionToken(sessionUser);

      const response = NextResponse.json({
        success: true,
        user: sessionUser,
        message: 'Registrasi berhasil!',
      });

      // Simpan session cookie
      response.cookies.set(AUTH_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 hari
      });

      return response;
    }

    // ==========================================
    // 2. LOGIN USER BIASA (TEACHER)
    // ==========================================
    const userList = await db
      .select()
      .from(users)
      .where(eq(users.email, cleanEmail))
      .limit(1);

    if (userList.length === 0) {
      // Jika akun demo guru@diferensa.id belum punya password, auto-create
      if (cleanEmail === 'guru@diferensa.id' && password === 'guru123') {
        const hashedPassword = hashPassword('guru123');
        const inserted = await db
          .insert(users)
          .values({
            name: 'Budi Santoso, S.Pd.',
            email: 'guru@diferensa.id',
            school: 'Sekolah / Satuan Pendidikan Sukamaju 01',
            role: 'teacher',
            passwordHash: hashedPassword,
          })
          .returning();
        const demoUser = inserted[0];
        const sessionUser = {
          id: demoUser.id,
          name: demoUser.name,
          email: demoUser.email,
          school: demoUser.school || 'Sekolah / Satuan Pendidikan',
          role: 'teacher' as const,
        };
        const token = signSessionToken(sessionUser);
        const res = NextResponse.json({
          success: true,
          user: sessionUser,
          message: 'Berhasil masuk sebagai Pengajar.',
        });
        res.cookies.set(AUTH_COOKIE_NAME, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
        });
        return res;
      }

      return NextResponse.json(
        { error: 'Email atau kata sandi tidak sesuai.' },
        { status: 401 }
      );
    }

    const foundUser = userList[0];

    // Cek password hash
    let passwordValid = false;
    if (foundUser.passwordHash) {
      passwordValid = verifyPassword(password, foundUser.passwordHash);
    } else {
      // Fallback untuk akun demo lama yang belum di-hash
      if (cleanEmail === 'guru@diferensa.id' && password === 'guru123') {
        passwordValid = true;
        // Update hash otomatis
        const newHash = hashPassword('guru123');
        await db
          .update(users)
          .set({ passwordHash: newHash })
          .where(eq(users.id, foundUser.id));
      }
    }

    if (!passwordValid) {
      return NextResponse.json(
        { error: 'Email atau kata sandi tidak sesuai.' },
        { status: 401 }
      );
    }

    const sessionUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      school: foundUser.school || 'Sekolah / Satuan Pendidikan',
      role: foundUser.role as 'teacher' | 'admin',
    };

    const token = signSessionToken(sessionUser);

    const response = NextResponse.json({
      success: true,
      user: sessionUser,
      message: 'Berhasil masuk!',
    });

    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error: any) {
    console.error('Error login user:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem saat proses masuk.' },
      { status: 500 }
    );
  }
}
