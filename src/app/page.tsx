'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { GuideModal } from '@/components/GuideModal';
import { CLASSROOM_SCENARIOS, LEARNING_MODULES } from '@/data/educationalContent';
import { BerandaPage } from '@/views/BerandaPage';
import type { LearningProgress, NavRoute } from '@/types/diferensa';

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

export default function HomePage() {
  const router = useRouter();
  const [guideOpen, setGuideOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    name: string;
    email: string;
    school: string;
    role: string;
  } | null>(null);
  const [progress, setProgress] = useState<LearningProgress>(EMPTY_PROGRESS);

  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem('diferensa_progress_v2') ??
        window.localStorage.getItem('diferensa_progress_v1');
      if (raw) {
        setProgress({ ...EMPTY_PROGRESS, ...JSON.parse(raw) });
      }
    } catch {}

    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setCurrentUser(data.user);
        }
      })
      .catch(() => {});
  }, []);

  const handleNavigate = (route: NavRoute) => {
    if (route === 'beranda') return;
    if (!currentUser) {
      router.push('/login');
      return;
    }
    router.push(ROUTE_TO_PATH[route] || '/dashboard/diagnostic');
  };

  return (
    <>
      <BerandaPage
        progress={progress}
        totalModules={LEARNING_MODULES.length}
        totalSimulations={CLASSROOM_SCENARIOS.length}
        onNavigate={handleNavigate}
        onOpenGuide={() => setGuideOpen(true)}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
      />
      <GuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
