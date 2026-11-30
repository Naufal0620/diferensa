import {
  pgTable,
  text,
  varchar,
  timestamp,
  numeric,
  integer,
  boolean,
  jsonb,
  uuid,
} from 'drizzle-orm/pg-core';

// ==========================================
// 1. PENGGUNA & AUTH (GURU & ADMIN)
// ==========================================
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  school: varchar('school', { length: 255 }).default('Sekolah / Satuan Pendidikan'),
  role: varchar('role', { length: 20 }).default('teacher').notNull(), // 'teacher' | 'admin'
  passwordHash: text('password_hash'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 2. TAHAP 1: BANK SOAL DIAGNOSTIK DINAMIS
// ==========================================
export const diagnosticQuestions = pgTable('diagnostic_questions', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderIndex: integer('order_index').notNull().default(1),
  pillar: varchar('pillar', { length: 50 }).notNull(),
  subTopic: varchar('sub_topic', { length: 100 }).notNull(),
  scenarioText: text('scenario_text').notNull(),
  promptQuestion: text('prompt_question').notNull(),
  options: jsonb('options').notNull(),
  pedagogicalExplanation: text('pedagogical_explanation').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 3. TAHAP 2: MODUL PEMBELAJARAN DINAMIS
// ==========================================
export const educationalModules = pgTable('educational_modules', {
  id: varchar('id', { length: 50 }).primaryKey(),
  orderIndex: integer('order_index').notNull().default(1),
  title: varchar('title', { length: 255 }).notNull(),
  pillar: varchar('pillar', { length: 50 }).notNull(),
  subtitle: text('subtitle').notNull(),
  summary: text('summary').notNull(),
  conceptBody: text('concept_body').notNull(),
  misconceptions: jsonb('misconceptions').notNull(),
  classroomExamples: jsonb('classroom_examples').notNull(),
  heyzineFlipbookUrl: text('heyzine_flipbook_url'),
  isActive: boolean('is_active').default(true).notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 4. TAHAP 3: SKENARIO SIMULASI KELAS BERCABANG
// ==========================================
export const classroomScenarios = pgTable('classroom_scenarios', {
  id: varchar('id', { length: 50 }).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  subject: varchar('subject', { length: 100 }).notNull(),
  gradeLevel: varchar('grade_level', { length: 50 }).notNull(),
  studentBreakdown: jsonb('student_breakdown').notNull(),
  contextDescription: text('context_description').notNull(),
  challengeQuestion: text('challenge_question').notNull(),
  options: jsonb('options').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
});

// ==========================================
// 5. TAHAP 5: BANK SOAL EVALUASI BERTINGKAT
// ==========================================
export const evaluationQuestions = pgTable('evaluation_questions', {
  id: uuid('id').defaultRandom().primaryKey(),
  category: varchar('category', { length: 50 }).notNull(),
  difficultyLevel: varchar('difficulty_level', { length: 20 }).notNull(),
  focusPillar: varchar('focus_pillar', { length: 50 }).notNull(),
  teacherCaseTitle: varchar('teacher_case_title', { length: 255 }).notNull(),
  scenarioText: text('scenario_text').notNull(),
  questionText: text('question_text').notNull(),
  options: jsonb('options').notNull(),
  correctOptionId: varchar('correct_option_id', { length: 5 }).notNull(),
  pedagogicalFeedback: text('pedagogical_feedback').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
});

// ==========================================
// 6. PROGRES GURU (5 TAHAP)
// ==========================================
export const teacherProgress = pgTable('teacher_progress', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' })
    .unique(),

  diagnosticCompleted: boolean('diagnostic_completed').default(false).notNull(),
  diagnosticScore: numeric('diagnostic_score', { precision: 5, scale: 2 }),
  diagnosticReadinessIndex: numeric('diagnostic_readiness_index', { precision: 3, scale: 2 }),
  diagnosticCategory: varchar('diagnostic_category', { length: 50 }),

  completedModuleIds: jsonb('completed_module_ids').default('[]').notNull(),
  completedSimulationIds: jsonb('completed_simulation_ids').default('[]').notNull(),
  savedLessonPlansCount: integer('saved_lesson_plans_count').default(0).notNull(),

  evaluationCompleted: boolean('evaluation_completed').default(false).notNull(),
  evaluationFinalScore: numeric('evaluation_final_score', { precision: 5, scale: 2 }),

  overallProgressPercent: integer('overall_progress_percent').default(0).notNull(),
  completedStagesCount: integer('completed_stages_count').default(0).notNull(),
  isEligibleForCertificate: boolean('is_eligible_for_certificate').default(false).notNull(),

  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 7. SERTIFIKAT KELULUSAN
// ==========================================
export const certificates = pgTable('certificates', {
  id: uuid('id').defaultRandom().primaryKey(),
  certificateNumber: varchar('certificate_number', { length: 100 }).notNull().unique(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  recipientName: varchar('recipient_name', { length: 255 }).notNull(),
  schoolName: varchar('school_name', { length: 255 }).notNull(),
  finalScore: numeric('final_score', { precision: 5, scale: 2 }).notNull(),
  issuedAt: timestamp('issued_at', { withTimezone: true }).defaultNow().notNull(),
});
