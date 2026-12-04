'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { GuideModal } from '@/components/GuideModal';
import { Sidebar } from '@/components/Sidebar';
import {
  CLASSROOM_SCENARIOS,
  DEFAULT_TEACHER_PROFILE,
  INITIAL_COMMUNITY_POSTS,
  LEARNING_MODULES,
} from '@/data/educationalContent';
import { DiferensiasiKontenPage } from '@/views/DiferensiasiKontenPage';
import { DiferensiasiProdukPage } from '@/views/DiferensiasiProdukPage';
import { DiferensiasiProsesPage } from '@/views/DiferensiasiProsesPage';
import { EvaluasiAkhirPage } from '@/views/EvaluasiAkhirPage';
import { KomunitasGuruPage } from '@/views/KomunitasGuruPage';
import { MateriPembelajaranPage } from '@/views/MateriPembelajaranPage';
import { PembelajaranInklusifPage } from '@/views/PembelajaranInklusifPage';
import { ProfilSayaPage } from '@/views/ProfilSayaPage';
import { RencanaAjarPage } from '@/views/RencanaAjarPage';
import { SimulasiKelasPage } from '@/views/SimulasiKelasPage';
import { TesDiagnostikPage } from '@/views/TesDiagnostikPage';
import { KonsultasiAiPage } from '@/views/KonsultasiAiPage';
import { PustakaFlipbookPage } from '@/views/PustakaFlipbookPage';
import type {
  CommunityPost,
  DiagnosticSummary,
  GeneratedLessonPlan,
  LearningProgress,
  NavRoute,
  SavedInclusivePlan,
  SavedKontenPlan,
  SavedProdukPlan,
  SavedProsesPlan,
  TeacherProfile,
  TieredLevelResult,
} from '@/types/diferensa';
import { calculateOverallProgress } from '@/utils/diferensaEngine';

const STORAGE_KEYS = {
  PROGRESS: 'diferensa_progress_v2',
  POSTS: 'diferensa_community_posts_v1',
  PROFILE: 'diferensa_teacher_profile_v1',
};

const EMPTY_PROGRESS: LearningProgress = {
  diagnosticResult: null,
  completedModules: [],
  completedSimulations: {},
  savedLessonPlans: [],
  evaluationResult: null,
  communityPostsCount: 0,
  kontenPlans: [],
  prosesPlans: [],
  produkPlans: [],
  inclusivePlan: null,
  tieredEvaluations: {},
};

function loadProgressFromStorage(): LearningProgress {
  if (typeof window === 'undefined') return EMPTY_PROGRESS;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEYS.PROGRESS) ??
      window.localStorage.getItem('diferensa_progress_v1');
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...EMPTY_PROGRESS,
      ...parsed,
      kontenPlans: parsed.kontenPlans ?? [],
      prosesPlans: parsed.prosesPlans ?? [],
      produkPlans: parsed.produkPlans ?? [],
      inclusivePlan: parsed.inclusivePlan ?? null,
      tieredEvaluations: parsed.tieredEvaluations ?? {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const ROUTE_TO_PATH: Record<NavRoute, string> = {
  beranda: '/',
  'tes-diagnostik': '/dashboard/diagnostic',
  'materi-pembelajaran': '/dashboard/learn',
  'diferensiasi-konten': '/dashboard/learn/konten',
  'diferensiasi-proses': '/dashboard/learn/proses',
  'diferensiasi-produk': '/dashboard/learn/produk',
  'pembelajaran-inklusif': '/dashboard/learn/inklusif',
  'pustaka-flipbook': '/dashboard/flipbook',
  'simulasi-kelas': '/dashboard/simulation',
  'rencana-ajar': '/dashboard/planner',
  'evaluasi-akhir': '/dashboard/evaluation',
  'konsultasi-ai': '/dashboard/assistant',
  'komunitas-guru': '/dashboard/community',
  'profil-saya': '/dashboard/profile',
};

function slugToNavRoute(slug?: string[]): NavRoute {
  const path = (slug || []).join('/');
  switch (path) {
    case '':
    case 'diagnostic':
      return 'tes-diagnostik';
    case 'learn':
      return 'materi-pembelajaran';
    case 'learn/konten':
      return 'diferensiasi-konten';
    case 'learn/proses':
      return 'diferensiasi-proses';
    case 'learn/produk':
      return 'diferensiasi-produk';
    case 'learn/inklusif':
      return 'pembelajaran-inklusif';
    case 'flipbook':
      return 'pustaka-flipbook';
    case 'simulation':
      return 'simulasi-kelas';
    case 'planner':
      return 'rencana-ajar';
    case 'evaluation':
    case 'evaluation/exam':
      return 'evaluasi-akhir';
    case 'assistant':
      return 'konsultasi-ai';
    case 'community':
      return 'komunitas-guru';
    case 'profile':
      return 'profil-saya';
    default:
      return 'tes-diagnostik';
  }
}

export default function DiferensaDashboard() {
  const router = useRouter();
  const params = useParams<{ slug?: string[] }>();
  const activeRoute = slugToNavRoute(params?.slug);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    name: string;
    email: string;
    school: string;
    role: string;
  } | null>(null);

  const [progress, setProgress] = useState<LearningProgress>(EMPTY_PROGRESS);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [profile, setProfile] = useState<TeacherProfile>(DEFAULT_TEACHER_PROFILE);

  // Hydrate from localStorage after mount to prevent SSR/client hydration mismatch
  useEffect(() => {
    setProgress(loadProgressFromStorage());
    setPosts(loadFromStorage<CommunityPost[]>(STORAGE_KEYS.POSTS, INITIAL_COMMUNITY_POSTS));
    setProfile(loadFromStorage<TeacherProfile>(STORAGE_KEYS.PROFILE, DEFAULT_TEACHER_PROFILE));
    setHasHydrated(true);
  }, []);

  // Ambil data session saat pertama kali mount
  useEffect(() => {
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setCurrentUser(data.user);
          setProfile((prev) => ({
            ...prev,
            name: data.user.name,
            school: data.user.school || prev.school,
          }));

          // Hydrate progres dari database jika ada
          fetch('/api/sync-progress')
            .then((res) => res.json())
            .then((syncData) => {
              const dbProg = syncData?.progress;
              if (!dbProg) return;

              setProgress((prev) => {
                // Jangan timpa jika localStorage sudah punya progres lebih lengkap
                const hasLocal =
                  prev.diagnosticResult !== null ||
                  prev.completedModules.length > 0 ||
                  prev.evaluationResult !== null;
                if (hasLocal) return prev;

                const completedModules = Array.isArray(dbProg.completedModuleIds)
                  ? dbProg.completedModuleIds
                  : [];
                const simIds = Array.isArray(dbProg.completedSimulationIds)
                  ? dbProg.completedSimulationIds
                  : [];
                const completedSimulations: Record<string, string> = {};
                simIds.forEach((id: string) => {
                  completedSimulations[id] = 'completed';
                });

                const readinessAvg = Number(dbProg.diagnosticReadinessIndex ?? 2.5);
                const evalScore = Number(dbProg.evaluationFinalScore ?? 0);

                return {
                  ...prev,
                  diagnosticResult: dbProg.diagnosticCompleted
                    ? {
                        readinessAverage: readinessAvg,
                        readinessCategory: dbProg.diagnosticCategory || 'Siap Menerapkan',
                        dominantStyle: 'Visual',
                        styleBreakdown: { Visual: 40, Auditori: 30, Kinestetik: 30 },
                        recommendedContent: 'Modul Konten',
                        recommendedProcess: 'Kelompok Fleksibel',
                        recommendedProduct: 'Pilihan Karya',
                        completedAt: new Date().toISOString(),
                      }
                    : prev.diagnosticResult,
                  completedModules,
                  completedSimulations,
                  savedLessonPlans:
                    dbProg.savedLessonPlansCount > 0 && prev.savedLessonPlans.length === 0
                      ? ([
                          {
                            id: 'db-plan-1',
                            title: 'Rencana Ajar Berdiferensiasi',
                            subject: 'Umum',
                            grade: 'Semua Jenjang',
                            topic: 'Pembelajaran Berdiferensiasi',
                            learningObjective: 'Memenuhi kebutuhan belajar murid secara beragam.',
                            createdAt: new Date().toISOString(),
                          },
                        ] as unknown as GeneratedLessonPlan[])
                      : prev.savedLessonPlans,
                  evaluationResult: dbProg.evaluationCompleted
                    ? {
                        score: evalScore,
                        totalQuestions: 10,
                        correctCount: Math.round((evalScore / 100) * 10),
                        passed: evalScore >= 70,
                        predicate: evalScore >= 90 ? 'Sangat Mahir' : evalScore >= 75 ? 'Mahir' : 'Berkembang',
                        answers: {},
                        completedAt: new Date().toISOString(),
                      }
                    : prev.evaluationResult,
                  inclusivePlan:
                    dbProg.isEligibleForCertificate && !prev.inclusivePlan
                      ? ({
                          enabledAccommodations: ['audio-support', 'visual-aid', 'extra-time'],
                          notes: 'Akomodasi kelas inklusif aktif.',
                          updatedAt: new Date().toISOString(),
                        } as unknown as SavedInclusivePlan)
                      : prev.inclusivePlan,
                  kontenPlans:
                    dbProg.isEligibleForCertificate && prev.kontenPlans.length === 0
                      ? ([{ id: 'db-konten-1', materi: 'Diferensiasi Konten' }] as unknown as SavedKontenPlan[])
                      : prev.kontenPlans,
                  prosesPlans:
                    dbProg.isEligibleForCertificate && prev.prosesPlans.length === 0
                      ? ([{ id: 'db-proses-1', materi: 'Diferensiasi Proses' }] as unknown as SavedProsesPlan[])
                      : prev.prosesPlans,
                  produkPlans:
                    dbProg.isEligibleForCertificate && prev.produkPlans.length === 0
                      ? ([{ id: 'db-produk-1', materi: 'Diferensiasi Produk' }] as unknown as SavedProdukPlan[])
                      : prev.produkPlans,
                  tieredEvaluations:
                    dbProg.evaluationCompleted && Object.keys(prev.tieredEvaluations ?? {}).length === 0
                      ? ({
                          '1': { level: 1, score: evalScore, passed: true, totalQuestions: 5, correctCount: 5, answers: {}, completedAt: new Date().toISOString() },
                          '2': { level: 2, score: evalScore, passed: true, totalQuestions: 5, correctCount: 5, answers: {}, completedAt: new Date().toISOString() },
                          '3': { level: 3, score: evalScore, passed: true, totalQuestions: 5, correctCount: 5, answers: {}, completedAt: new Date().toISOString() },
                          '4': { level: 1, score: evalScore, passed: true, totalQuestions: 5, correctCount: 5, answers: {}, completedAt: new Date().toISOString() },
                          '5': { level: 2, score: evalScore, passed: true, totalQuestions: 5, correctCount: 5, answers: {}, completedAt: new Date().toISOString() },
                          '6': { level: 3, score: evalScore, passed: true, totalQuestions: 5, correctCount: 5, answers: {}, completedAt: new Date().toISOString() },
                        } as unknown as Record<string, TieredLevelResult>)
                      : prev.tieredEvaluations,
                };
              });
            })
            .catch(() => {});
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    setCurrentUser(null);
    setProfile(DEFAULT_TEACHER_PROFILE);
    setProgress(EMPTY_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.PROGRESS);
      window.localStorage.removeItem(STORAGE_KEYS.PROFILE);
    } catch {
      // ignore storage errors
    }
    router.push('/login');
  };

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));

      // Otomatis sinkronisasi ke Neon Database di latar belakang
      fetch('/api/sync-progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherName: profile.name,
          schoolName: profile.school,
          progress,
        }),
      }).catch((err) => console.debug('Sync background failed:', err));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    } catch {
      // Ignore storage quota errors
    }
  }, [posts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const handleNavigate = (route: NavRoute) => {
    router.push(ROUTE_TO_PATH[route] || '/dashboard/diagnostic');
  };

  const handleSaveDiagnostic = (summary: DiagnosticSummary) => {
    setProgress((prev) => ({ ...prev, diagnosticResult: summary }));
  };

  const handleToggleModule = (moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      };
    });
  };

  const handleSaveKontenPlan = (plan: SavedKontenPlan) => {
    setProgress((prev) => ({ ...prev, kontenPlans: [plan, ...prev.kontenPlans] }));
  };

  const handleDeleteKontenPlan = (planId: string) => {
    setProgress((prev) => ({
      ...prev,
      kontenPlans: prev.kontenPlans.filter((p) => p.id !== planId),
    }));
  };

  const handleSaveProsesPlan = (plan: SavedProsesPlan) => {
    setProgress((prev) => ({ ...prev, prosesPlans: [plan, ...prev.prosesPlans] }));
  };

  const handleDeleteProsesPlan = (planId: string) => {
    setProgress((prev) => ({
      ...prev,
      prosesPlans: prev.prosesPlans.filter((p) => p.id !== planId),
    }));
  };

  const handleSaveProdukPlan = (plan: SavedProdukPlan) => {
    setProgress((prev) => ({ ...prev, produkPlans: [plan, ...prev.produkPlans] }));
  };

  const handleDeleteProdukPlan = (planId: string) => {
    setProgress((prev) => ({
      ...prev,
      produkPlans: prev.produkPlans.filter((p) => p.id !== planId),
    }));
  };

  const handleSaveInclusivePlan = (plan: SavedInclusivePlan) => {
    setProgress((prev) => ({ ...prev, inclusivePlan: plan }));
  };

  const handleSimulationDecision = (scenarioId: string, optionId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedSimulations: {
        ...prev.completedSimulations,
        [scenarioId]: optionId,
      },
    }));
  };

  const handleSaveLessonPlan = (plan: GeneratedLessonPlan) => {
    setProgress((prev) => {
      const exists = prev.savedLessonPlans.some((p) => p.id === plan.id);
      const updated = exists
        ? prev.savedLessonPlans.map((p) => (p.id === plan.id ? plan : p))
        : [plan, ...prev.savedLessonPlans];
      return {
        ...prev,
        savedLessonPlans: updated,
      };
    });
  };

  const handleDeleteLessonPlan = (planId: string) => {
    setProgress((prev) => ({
      ...prev,
      savedLessonPlans: prev.savedLessonPlans.filter((p) => p.id !== planId),
    }));
  };

  const handleSaveTieredEvaluation = (result: TieredLevelResult) => {
    const key = `${result.topicId}-L${result.level}`;
    setProgress((prev) => ({
      ...prev,
      tieredEvaluations: {
        ...prev.tieredEvaluations,
        [key]: result,
      },
    }));
  };

  const handleAddPost = (
    newPost: Omit<CommunityPost, 'id' | 'createdAt' | 'likes' | 'replies'>
  ) => {
    const created: CommunityPost = {
      ...newPost,
      id: `post-${Date.now()}`,
      createdAt: 'Baru saja',
      likes: 0,
      likedByUser: false,
      replies: [],
    };
    setPosts((prev) => [created, ...prev]);
    setProgress((prev) => ({ ...prev, communityPostsCount: prev.communityPostsCount + 1 }));
  };

  const handleToggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const liked = !post.likedByUser;
        return {
          ...post,
          likedByUser: liked,
          likes: liked ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      })
    );
  };

  const handleAddReply = (postId: string, content: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          replies: [
            ...post.replies,
            {
              id: `rep-${Date.now()}`,
              author: profile.name,
              school: profile.school,
              createdAt: 'Baru saja',
              content,
            },
          ],
        };
      })
    );
  };

  const handleResetProgress = () => {
    setProgress(EMPTY_PROGRESS);
  };

  const overall = calculateOverallProgress(
    progress,
    LEARNING_MODULES.length,
    CLASSROOM_SCENARIOS.length
  );

  // Application Dashboard Mode: Dengan Sidebar & Navigasi Lengkap (Sticky & Isolated Scroll)
  return (
    <div className="h-screen max-h-screen overflow-hidden bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Mobile Top App Bar with safe-area spacing */}
      <header className="lg:hidden shrink-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 sm:py-3.5 pt-safe flex items-center justify-between no-print shadow-xs">
        <button
          type="button"
          onClick={() => handleNavigate('beranda')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            <span className="font-extrabold text-sm">D</span>
          </div>
          <div>
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 block leading-none">
              DIFERENSA
            </span>
            <span className="text-[10px] font-medium text-slate-500 block mt-0.5">
              {overall.percent}% Selesai
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavigate('profil-saya')}
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-blue-900 transition-colors cursor-pointer"
            title="Profil Saya"
          >
            <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100">
              {profile.name.split(' ')[0]}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Buka Menu Navigasi"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      <Sidebar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        progressPercent={overall.percent}
        completedStages={overall.completedStages}
        totalStages={overall.totalStages}
        teacherName={profile.name}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={setMobileMenuOpen}
        onLogout={handleLogout}
      />

      <main className={`flex-1 min-w-0 h-full overflow-y-auto overscroll-contain ${activeRoute === 'konsultasi-ai' ? 'flex flex-col' : ''}`}>
        <div className={activeRoute === 'konsultasi-ai' ? 'flex-1 flex flex-col h-full min-h-0' : 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8'}>
          {activeRoute === 'tes-diagnostik' && (
            <TesDiagnostikPage
              savedResult={progress.diagnosticResult}
              onSaveResult={handleSaveDiagnostic}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute === 'materi-pembelajaran' && (
            <MateriPembelajaranPage
              completedModules={progress.completedModules}
              kontenCount={progress.kontenPlans.length}
              prosesCount={progress.prosesPlans.length}
              produkCount={progress.produkPlans.length}
              onToggleComplete={handleToggleModule}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute === 'diferensiasi-konten' && (
            <DiferensiasiKontenPage
              savedPlans={progress.kontenPlans}
              onSavePlan={handleSaveKontenPlan}
              onDeletePlan={handleDeleteKontenPlan}
              onNavigate={handleNavigate}
              isCompleted={progress.completedModules.includes('mod-konten')}
              onToggleComplete={handleToggleModule}
            />
          )}

          {activeRoute === 'diferensiasi-proses' && (
            <DiferensiasiProsesPage
              savedPlans={progress.prosesPlans}
              onSavePlan={handleSaveProsesPlan}
              onDeletePlan={handleDeleteProsesPlan}
              onNavigate={handleNavigate}
              isCompleted={progress.completedModules.includes('mod-proses')}
              onToggleComplete={handleToggleModule}
            />
          )}

          {activeRoute === 'diferensiasi-produk' && (
            <DiferensiasiProdukPage
              savedPlans={progress.produkPlans}
              onSavePlan={handleSaveProdukPlan}
              onDeletePlan={handleDeleteProdukPlan}
              onNavigate={handleNavigate}
              isCompleted={progress.completedModules.includes('mod-produk')}
              onToggleComplete={handleToggleModule}
            />
          )}

          {activeRoute === 'pembelajaran-inklusif' && (
            <PembelajaranInklusifPage
              savedPlan={progress.inclusivePlan}
              onSavePlan={handleSaveInclusivePlan}
              onNavigate={handleNavigate}
              isCompleted={progress.completedModules.includes('mod-inklusif')}
              onToggleComplete={handleToggleModule}
            />
          )}

          {activeRoute === 'pustaka-flipbook' && (
            <PustakaFlipbookPage onNavigate={handleNavigate} />
          )}

          {activeRoute === 'simulasi-kelas' && (
            <SimulasiKelasPage
              completedSimulations={progress.completedSimulations}
              onSelectSimulationDecision={handleSimulationDecision}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute === 'rencana-ajar' && (
            <RencanaAjarPage
              savedPlans={progress.savedLessonPlans}
              onSavePlan={handleSaveLessonPlan}
              onDeletePlan={handleDeleteLessonPlan}
            />
          )}

          {activeRoute === 'evaluasi-akhir' && (
            <EvaluasiAkhirPage
              tieredEvaluations={progress.tieredEvaluations}
              onSaveTieredResult={handleSaveTieredEvaluation}
              onNavigate={handleNavigate}
              isExamView={(params?.slug || []).join('/') === 'evaluation/exam'}
            />
          )}

          {activeRoute === 'komunitas-guru' && (
            <KomunitasGuruPage
              posts={posts}
              profile={profile}
              onAddPost={handleAddPost}
              onToggleLike={handleToggleLike}
              onAddReply={handleAddReply}
            />
          )}

          {activeRoute === 'konsultasi-ai' && (
            <KonsultasiAiPage onNavigate={handleNavigate} />
          )}

          {activeRoute === 'profil-saya' && (
            <ProfilSayaPage
              profile={profile}
              progress={progress}
              onUpdateProfile={setProfile}
              onResetProgress={handleResetProgress}
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          )}
        </div>
      </main>

      <GuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
