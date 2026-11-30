import { NextResponse } from 'next/server';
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

export async function GET() {
  try {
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
