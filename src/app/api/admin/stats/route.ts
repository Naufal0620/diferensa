import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { db } from '@/db';
import {
  users,
  teacherProgress,
  diagnosticQuestions,
  educationalModules,
  classroomScenarios,
  evaluationQuestions,
  certificates,
} from '@/db/schema';
import { desc } from 'drizzle-orm';
import { AUTH_COOKIE_NAME, verifySessionToken } from '@/lib/auth';

export async function GET() {
  try {
    // Verifikasi sesi cookie admin
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    const session = token ? verifySessionToken(token) : null;

    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { error: 'Akses ditolak. Anda harus masuk sebagai administrator.' },
        { status: 401 }
      );
    }

    const allUsers = await db.select().from(users).orderBy(desc(users.createdAt));
    const allProgress = await db.select().from(teacherProgress);
    const allCertificates = await db.select().from(certificates).orderBy(desc(certificates.issuedAt));
    const diagCount = await db.select().from(diagnosticQuestions);
    const modCount = await db.select().from(educationalModules);
    const simCount = await db.select().from(classroomScenarios);
    const evalCount = await db.select().from(evaluationQuestions);

    return NextResponse.json({
      success: true,
      stats: {
        totalUsers: allUsers.length,
        totalCertificates: allCertificates.length,
        totalDiagnosticQuestions: diagCount.length,
        totalModules: modCount.length,
        totalSimulations: simCount.length,
        totalEvaluationQuestions: evalCount.length,
      },
      users: allUsers,
      certificates: allCertificates,
      progressList: allProgress,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
