import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import {
  DIAGNOSTIC_QUESTIONS,
  LEARNING_MODULES,
  CLASSROOM_SCENARIOS,
  EVALUATION_QUESTIONS,
} from '../data/educationalContent';

async function seed() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema });

  console.log('🌱 Mulai proses seeding konten 5 tahap ke Neon Database...');

  // 1. Seed Akun Default (Admin & Demo Teacher)
  console.log('1/5 Seeding Akun Admin & Guru...');
  await db
    .insert(schema.users)
    .values([
      {
        name: 'Administrator DIFERENSA',
        email: 'admin@diferensa.id',
        role: 'admin',
        school: 'Kementerian & Tim Pengembang Kurikulum',
      },
      {
        name: 'Budi Santoso, S.Pd.',
        email: 'guru@diferensa.id',
        role: 'teacher',
        school: 'Sekolah / Satuan Pendidikan Sukamaju 01',
      },
    ])
    .onConflictDoNothing();

  // 2. Seed Tahap 1: Soal Diagnostik
  console.log('2/5 Seeding Soal Diagnostik...');
  for (let idx = 0; idx < DIAGNOSTIC_QUESTIONS.length; idx++) {
    const q = DIAGNOSTIC_QUESTIONS[idx];
    await db
      .insert(schema.diagnosticQuestions)
      .values({
        orderIndex: idx + 1,
        pillar: q.dimension || 'kesiapan',
        subTopic: q.contextLabel || 'Pemetaan Kelas',
        scenarioText: q.contextLabel || 'Studi Kasus Kelas',
        promptQuestion: q.prompt,
        options: q.options as any,
        pedagogicalExplanation: 'Diferensiasi berfokus pada kesiapan belajar dan scaffolding adaptif.',
      })
      .onConflictDoNothing();
  }

  // 3. Seed Tahap 2: Modul Belajar & Flipbook
  console.log('3/5 Seeding Modul Pembelajaran...');
  const flipbookMap: Record<string, string> = {
    'mod-konten': 'https://heyzine.com/flip-book/37107af0c8.html',
    'mod-proses': 'https://heyzine.com/flip-book/2df6c5e563.html',
    'mod-produk': 'https://heyzine.com/flip-book/7f4ed803c4.html',
    'mod-inklusif': 'https://online.fliphtml5.com/ranie1253jly/halaman_01_cover/',
  };

  for (let idx = 0; idx < LEARNING_MODULES.length; idx++) {
    const mod = LEARNING_MODULES[idx];
    await db
      .insert(schema.educationalModules)
      .values({
        id: mod.id,
        orderIndex: idx + 1,
        title: mod.title,
        pillar: mod.id.replace('mod-', ''),
        subtitle: mod.subtitle,
        summary: mod.coreIdea,
        conceptBody: mod.coreIdea,
        misconceptions: (mod.keyPoints ?? []) as any,
        classroomExamples: (mod.sdExample ?? {}) as any,
        heyzineFlipbookUrl: flipbookMap[mod.id] || null,
      })
      .onConflictDoNothing();
  }

  // 4. Seed Tahap 3: Skenario Simulasi Kelas
  console.log('4/5 Seeding Skenario Simulasi Kelas...');
  for (const sim of CLASSROOM_SCENARIOS) {
    await db
      .insert(schema.classroomScenarios)
      .values({
        id: sim.id,
        title: `${sim.topik} (${sim.kelas})`,
        subject: sim.mataPelajaran,
        gradeLevel: sim.kelas,
        studentBreakdown: sim.studentGroups as any,
        contextDescription: sim.classroomContext,
        challengeQuestion: sim.challenge,
        options: sim.options as any,
      })
      .onConflictDoNothing();
  }

  // 5. Seed Tahap 5: Bank Soal Evaluasi
  console.log('5/5 Seeding Bank Soal Evaluasi...');
  const optionLetters = ['A', 'B', 'C', 'D'];
  for (const ev of EVALUATION_QUESTIONS) {
    await db
      .insert(schema.evaluationQuestions)
      .values({
        category: 'diferensiasi_reguler',
        difficultyLevel: 'level_1',
        focusPillar: ev.category || 'Konsep Dasar',
        teacherCaseTitle: `Evaluasi - ${ev.category}`,
        scenarioText: ev.category,
        questionText: ev.question,
        options: ev.options as any,
        correctOptionId: optionLetters[ev.correctIndex] ?? 'A',
        pedagogicalFeedback: ev.explanation,
      })
      .onConflictDoNothing();
  }

  console.log('✅ Seeding selesai sukses! Seluruh materi 5 tahap kini tersimpan di database Neon.');
}

seed().catch((err) => {
  console.error('❌ Error during seeding:', err);
  process.exit(1);
});
