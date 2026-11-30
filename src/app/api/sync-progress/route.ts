import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users, teacherProgress, certificates } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { teacherName, schoolName, progress } = body;

    if (!teacherName) {
      return NextResponse.json({ error: 'Nama pengajar diperlukan' }, { status: 400 });
    }

    // Buat email virtual atau unik berdasarkan nama
    const sanitizedEmail = `${teacherName.toLowerCase().replace(/[^a-z0-9]/g, '')}@diferensa.local`;

    // 1. Upsert Guru
    const existingUsers = await db.select().from(users).where(eq(users.email, sanitizedEmail)).limit(1);
    let userId: string;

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

    // 2. Upsert Progres Belajar
    const isCompleted =
      progress.diagnosticResult !== null &&
      progress.completedModules?.length >= 3 &&
      Object.keys(progress.completedSimulations ?? {}).length >= 1 &&
      progress.savedLessonPlans?.length >= 1 &&
      progress.evaluationResult !== null;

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
      evaluationCompleted: progress.evaluationResult !== null,
      evaluationFinalScore: progress.evaluationResult ? String(progress.evaluationResult.score) : null,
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
          finalScore: progress.evaluationResult ? String(progress.evaluationResult.score) : '100.00',
        });
      }
    }

    return NextResponse.json({ success: true, userId, isEligibleForCertificate: isCompleted });
  } catch (error: any) {
    console.error('Error sync progress:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
