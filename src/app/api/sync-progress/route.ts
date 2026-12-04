import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { db } from '@/db';
import { users, teacherProgress, certificates } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { AUTH_COOKIE_NAME, verifySessionToken } from '@/lib/auth';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.json({ progress: null });
    }

    const sessionUser = verifySessionToken(token);
    if (!sessionUser) {
      return NextResponse.json({ progress: null });
    }

    const rows = await db
      .select()
      .from(teacherProgress)
      .where(eq(teacherProgress.userId, sessionUser.id))
      .limit(1);

    if (rows.length === 0) {
      return NextResponse.json({ progress: null });
    }

    const certRows = await db
      .select({ certificateNumber: certificates.certificateNumber })
      .from(certificates)
      .where(eq(certificates.userId, sessionUser.id))
      .limit(1);

    return NextResponse.json({
      progress: rows[0],
      certificateNumber: certRows[0]?.certificateNumber ?? null,
    });
  } catch (error) {
    console.error('Error fetching progress:', error);
    return NextResponse.json({ progress: null }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { teacherName, schoolName, progress } = body;

    if (!teacherName) {
      return NextResponse.json({ error: 'Nama pengajar diperlukan' }, { status: 400 });
    }

    // 1. Identifikasi Guru: prioritaskan session cookie yang aktif
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    const sessionUser = token ? verifySessionToken(token) : null;

    let userId: string;
    if (sessionUser?.id) {
      userId = sessionUser.id;
    } else {
      const sanitizedEmail = `${teacherName.toLowerCase().replace(/[^a-z0-9]/g, '')}@diferensa.local`;
      const existingUsers = await db.select().from(users).where(eq(users.email, sanitizedEmail)).limit(1);

      if (existingUsers.length > 0) {
        userId = existingUsers[0].id;
        await db
          .update(users)
          .set({ name: teacherName, school: schoolName ?? 'Sekolah / Satuan Pendidikan', updatedAt: new Date() })
          .where(eq(users.id, userId));
      } else {
        const newUsers = await db
          .insert(users)
          .values({
            name: teacherName,
            email: sanitizedEmail,
            school: schoolName ?? 'Sekolah / Satuan Pendidikan',
            role: 'teacher',
          })
          .returning({ id: users.id });
        userId = newUsers[0].id;
      }
    }

    // 2. Upsert Progres Belajar
    const tieredValues = Object.values(progress.tieredEvaluations ?? {}) as Array<{ score?: number }>;
    const hasTieredEval = tieredValues.length >= 6;
    const isEvalDone = progress.evaluationResult !== null || hasTieredEval;
    const tieredAvgScore =
      tieredValues.length > 0
        ? Math.round(
            tieredValues.reduce((acc, item) => acc + Number(item?.score ?? 0), 0) /
              tieredValues.length
          )
        : 0;
    const finalEvalScore = progress.evaluationResult
      ? String(progress.evaluationResult.score)
      : hasTieredEval
        ? String(tieredAvgScore)
        : null;

    const isCompleted =
      progress.diagnosticResult !== null &&
      progress.completedModules?.length >= 3 &&
      Object.keys(progress.completedSimulations ?? {}).length >= 1 &&
      progress.savedLessonPlans?.length >= 1 &&
      isEvalDone;

    const existingProgress = await db.select().from(teacherProgress).where(eq(teacherProgress.userId, userId)).limit(1);

    const progressValues = {
      userId,
      diagnosticCompleted: progress.diagnosticResult !== null,
      diagnosticScore: progress.diagnosticResult ? String(Math.round((progress.diagnosticResult.readinessAverage / 3.0) * 100)) : null,
      diagnosticReadinessIndex: progress.diagnosticResult ? String(progress.diagnosticResult.readinessAverage) : null,
      diagnosticCategory: progress.diagnosticResult ? progress.diagnosticResult.readinessCategory : null,
      completedModuleIds: progress.completedModules ?? [],
      completedSimulationIds: Object.keys(progress.completedSimulations ?? {}),
      savedLessonPlansCount: progress.savedLessonPlans?.length ?? 0,
      evaluationCompleted: isEvalDone,
      evaluationFinalScore: finalEvalScore,
      isEligibleForCertificate: isCompleted,
      updatedAt: new Date(),
    };

    if (existingProgress.length > 0) {
      await db.update(teacherProgress).set(progressValues).where(eq(teacherProgress.userId, userId));
    } else {
      await db.insert(teacherProgress).values(progressValues);
    }

    // 3. Rekam Sertifikat jika berhak dan belum terdaftar
    if (isCompleted) {
      const existingCert = await db.select().from(certificates).where(eq(certificates.userId, userId)).limit(1);
      if (existingCert.length === 0) {
        const certNumber = `DIFERENSA/CERT/${new Date().getFullYear()}/${Math.floor(100000 + Math.random() * 900000)}`;
        await db.insert(certificates).values({
          certificateNumber: certNumber,
          userId,
          recipientName: teacherName,
          schoolName: schoolName ?? 'Sekolah / Satuan Pendidikan',
          finalScore: finalEvalScore ?? '100.00',
        });
      }
    }

    return NextResponse.json({ success: true, userId, isEligibleForCertificate: isCompleted });
  } catch (error: any) {
    console.error('Error sync progress:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
