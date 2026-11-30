export interface GradeThreshold {
  grade: string;
  minScore: number;
  label: string;
  badgeColor: string;
}

export const DEFAULT_GRADE_THRESHOLDS: GradeThreshold[] = [
  { grade: 'A+', minScore: 95, label: 'Istimewa / Sangat Memuaskan', badgeColor: 'bg-emerald-100 text-emerald-950 border-emerald-300' },
  { grade: 'A', minScore: 90, label: 'Amat Baik', badgeColor: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
  { grade: 'A-', minScore: 85, label: 'Sangat Baik', badgeColor: 'bg-blue-100 text-blue-950 border-blue-300' },
  { grade: 'B+', minScore: 80, label: 'Baik Sekali', badgeColor: 'bg-blue-50 text-blue-900 border-blue-200' },
  { grade: 'B', minScore: 75, label: 'Baik', badgeColor: 'bg-sky-50 text-sky-900 border-sky-200' },
  { grade: 'B-', minScore: 70, label: 'Cukup Baik', badgeColor: 'bg-amber-50 text-amber-900 border-amber-200' },
  { grade: 'C', minScore: 0, label: 'Perlu Penguatan', badgeColor: 'bg-rose-50 text-rose-900 border-rose-200' },
];

export const GRADE_SETTINGS_STORAGE_KEY = 'diferensa_admin_grade_thresholds_v1';

export function getGradeThresholds(): GradeThreshold[] {
  if (typeof window === 'undefined') return DEFAULT_GRADE_THRESHOLDS;
  try {
    const raw = window.localStorage.getItem(GRADE_SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_GRADE_THRESHOLDS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {}
  return DEFAULT_GRADE_THRESHOLDS;
}

export function saveGradeThresholds(thresholds: GradeThreshold[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GRADE_SETTINGS_STORAGE_KEY, JSON.stringify(thresholds));
  } catch {}
}

export function calculateOverallStageScore(progress: {
  diagnosticResult: any;
  completedModules: string[];
  completedSimulations: Record<string, string>;
  savedLessonPlans: any[];
  tieredEvaluations?: Record<string, any>;
}): {
  overallScore: number;
  grade: string;
  gradeLabel: string;
  stageScores: {
    tahap1: number;
    tahap2: number;
    tahap3: number;
    tahap4: number;
    tahap5: number;
  };
} {
  // 1. Tahap 1: Diagnostik (bobot 15%)
  let scoreT1 = 0;
  if (progress.diagnosticResult) {
    scoreT1 = Math.min(100, Math.round(((progress.diagnosticResult.overallIndex ?? 2.5) / 3.0) * 100));
  }

  // 2. Tahap 2: Modul Pembelajaran (bobot 20%)
  const modCount = progress.completedModules?.length ?? 0;
  const scoreT2 = Math.min(100, Math.round((modCount / 4) * 100));

  // 3. Tahap 3: Simulasi Kasus (bobot 20%)
  const simCount = Object.keys(progress.completedSimulations ?? {}).length;
  const scoreT3 = Math.min(100, Math.round((simCount / 10) * 100));

  // 4. Tahap 4: Rencana Ajar (bobot 20%)
  const planCount = progress.savedLessonPlans?.length ?? 0;
  const scoreT4 = planCount > 0 ? 95 : 0;

  // 5. Tahap 5: Evaluasi Akhir Bertingkat (bobot 25%)
  let scoreT5 = 0;
  if (progress.tieredEvaluations && Object.keys(progress.tieredEvaluations).length > 0) {
    const values = Object.values(progress.tieredEvaluations) as any[];
    const totalScore = values.reduce((sum, item) => sum + (item.percentageScore ?? 0), 0);
    scoreT5 = Math.round(totalScore / values.length);
  }

  const overallScore = Math.round(
    scoreT1 * 0.15 +
    scoreT2 * 0.20 +
    scoreT3 * 0.20 +
    scoreT4 * 0.20 +
    scoreT5 * 0.25
  );

  const thresholds = getGradeThresholds();
  let grade = 'A';
  let gradeLabel = 'Amat Baik';

  for (const t of thresholds) {
    if (overallScore >= t.minScore) {
      grade = t.grade;
      gradeLabel = t.label;
      break;
    }
  }

  return {
    overallScore,
    grade,
    gradeLabel,
    stageScores: {
      tahap1: scoreT1,
      tahap2: scoreT2,
      tahap3: scoreT3,
      tahap4: scoreT4,
      tahap5: scoreT5,
    },
  };
}
