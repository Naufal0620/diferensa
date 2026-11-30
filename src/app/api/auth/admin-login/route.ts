import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { hashPassword, verifyPassword, signSessionToken, AUTH_COOKIE_NAME } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      return NextResponse.json(
        { error: 'Email dan kata sandi admin wajib diisi.' },
        { status: 400 }
      );
    }

    // Cari user dengan role 'admin'
    const adminList = await db
      .select()
      .from(users)
      .where(and(eq(users.email, cleanEmail), eq(users.role, 'admin')))
      .limit(1);

    if (adminList.length === 0) {
      // Jika akun demo admin@diferensa.id belum ada atau belum punya password
      if (cleanEmail === 'admin@diferensa.id' && password === 'admin123') {
        const hashedPassword = hashPassword('admin123');
        const inserted = await db
          .insert(users)
          .values({
            name: 'Administrator DIFERENSA',
            email: 'admin@diferensa.id',
            school: 'Kementerian & Tim Pengembang Kurikulum',
            role: 'admin',
            passwordHash: hashedPassword,
          })
          .returning();
        const demoAdmin = inserted[0];
        const sessionUser = {
          id: demoAdmin.id,
          name: demoAdmin.name,
          email: demoAdmin.email,
          school: demoAdmin.school || 'Kementerian & Tim Pengembang Kurikulum',
          role: 'admin' as const,
        };
        const token = signSessionToken(sessionUser);
        const res = NextResponse.json({
          success: true,
          user: sessionUser,
          message: 'Berhasil masuk ke Panel Admin.',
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
        { error: 'Kredensial administrator tidak valid atau akun tidak memiliki hak akses.' },
        { status: 401 }
      );
    }

    const adminUser = adminList[0];

    // Cek password hash
    let passwordValid = false;
    if (adminUser.passwordHash) {
      passwordValid = verifyPassword(password, adminUser.passwordHash);
    } else {
      // Fallback untuk akun demo lama yang belum di-hash
      if (cleanEmail === 'admin@diferensa.id' && password === 'admin123') {
        passwordValid = true;
        const newHash = hashPassword('admin123');
        await db
          .update(users)
          .set({ passwordHash: newHash })
          .where(eq(users.id, adminUser.id));
      }
    }

    if (!passwordValid) {
      return NextResponse.json(
        { error: 'Kata sandi administrator salah.' },
        { status: 401 }
      );
    }

    const sessionUser = {
      id: adminUser.id,
      name: adminUser.name,
      email: adminUser.email,
      school: adminUser.school || 'Kementerian & Tim Pengembang Kurikulum',
      role: 'admin' as const,
    };

    const token = signSessionToken(sessionUser);

    const response = NextResponse.json({
      success: true,
      user: sessionUser,
      message: 'Berhasil masuk ke Panel Admin.',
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
    console.error('Error admin login:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem saat proses masuk administrator.' },
      { status: 500 }
    );
  }
}
