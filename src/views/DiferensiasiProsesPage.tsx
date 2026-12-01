import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Route,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { HeyzineViewer } from '../components/HeyzineViewer';
import { QuickCheckQuiz, type QuizAnswerStatus } from '../components/QuickCheckQuiz';
import type { NavRoute, SavedProsesPlan } from '../types/diferensa';

interface DiferensiasiProsesPageProps {
  savedPlans?: SavedProsesPlan[];
  onSavePlan?: (plan: SavedProsesPlan) => void;
  onDeletePlan?: (planId: string) => void;
  onNavigate: (route: NavRoute) => void;
  isCompleted?: boolean;
  onToggleComplete?: (moduleId: string) => void;
}

export function DiferensiasiProsesPage({
  onNavigate,
  isCompleted = false,
  onToggleComplete = () => {},
}: DiferensiasiProsesPageProps) {
  const [quizStatus, setQuizStatus] = useState<QuizAnswerStatus>(
    isCompleted ? 'correct' : 'unanswered'
  );
  const [resetSignal, setResetSignal] = useState(0);

  const canProceed = isCompleted || quizStatus === 'correct';

  return (
    <div className="space-y-6">
      {/* Top Category Switcher & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('materi-pembelajaran')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Materi Pembelajaran</span>
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('diferensiasi-konten')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            Diferensiasi Konten
          </button>
          <button
            type="button"
            onClick={() => onNavigate('diferensiasi-proses')}
            className="px-3.5 py-2 rounded-xl bg-blue-900 text-white text-xs font-semibold cursor-pointer"
          >
            Diferensiasi Proses
          </button>
          <button
            type="button"
            onClick={() => onNavigate('diferensiasi-produk')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            Diferensiasi Produk
          </button>
        </div>
      </div>

      {/* Hero Explanation Card */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700">
              <Route className="w-4 h-4" aria-hidden="true" />
              <span>Kategori B · Aktivitas & Interaksi Berdiferensiasi</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Diferensiasi Proses
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>Diferensiasi proses</strong> menitikberatkan pada cara peserta didik
              mengolah ide, informasi, dan keterampilan baru. Guru merancang perancah belajar
              (scaffolding), stasiun belajar bertingkat, dan ragam pola interaksi agar setiap murid
              memiliki jalur pemahaman yang bermakna.
            </p>
            <div className="rounded-xl bg-violet-50 border border-violet-100 p-4">
              <h2 className="text-xs font-bold text-violet-900 mb-1">
                Contoh Penerapan di Pendidikan Dasar & Menengah
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Pada pembelajaran <em>Pecahan</em> Fase C (Kelas 5), kelompok yang butuh penguatan
                menggunakan manipulatif balok pecahan bersama guru, kelompok cakap menyelesaikan soal cerita berpasangan,
                sementara kelompok siap memainkan kartu tantangan keliling meja kelompok.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-violet-100 bg-violet-50/40">
              <SafeImage
                src="/src/assets/images/proses_differentiation_1795505156957.jpg"
                alt="Ilustrasi peserta didik melakukan beragam aktivitas proses belajar: diskusi meja bundar, percobaan kaca pembesar, dan permainan kartu bersama guru"
                className="w-full h-full min-h-[220px] object-cover"
                fallbackTitle="Ilustrasi Diferensiasi Proses"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Direct Flipbook Viewer */}
      <section className="rounded-2xl bg-white border border-blue-200 p-4 sm:p-6 shadow-sm space-y-3">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
            E-Modul Digital: Diferensiasi Proses
          </h2>
          <p className="text-xs text-slate-500">
            Buku panduan resmi format Flipbook 3D interaktif yang dapat dibaca per lembar.
          </p>
        </div>
        <HeyzineViewer
          url="https://heyzine.com/flip-book/2df6c5e563.html"
          title="E-Modul Diferensiasi Proses"
          height="560px"
        />
      </section>

      {/* Quick Check Quiz for Process Pillar */}
      <QuickCheckQuiz
        moduleId="mod-proses"
        moduleTitle="Pilar 02 · Diferensiasi Proses"
        question="Bagaimana cara guru mengatur kegiatan belajar saat sebagian siswa membutuhkan bimbingan intensif dan sebagian lainnya sudah siap belajar mandiri?"
        options={[
          "Membagi kelas dalam stasiun belajar atau kelompok berjenjang: guru mendampingi kelompok yang membutuhkan bimbingan, sementara kelompok mandiri mengerjakan instruksi terstruktur.",
          "Meminta seluruh siswa menunggu guru selesai mengajari murid yang lambat satu per satu di depan kelas.",
          "Menugaskan kelompok mahir mengajari murid yang lambat tanpa arahan peran yang jelas dari guru."
        ]}
        correctIndex={0}
        explanation="Diferensiasi proses mengombinasikan scaffolding bertahap dengan rutinitas mandiri agar setiap murid tetap produktif belajar sesuai ritme pemahamannya."
        isCompleted={isCompleted}
        onComplete={onToggleComplete}
        onAnswerStatus={setQuizStatus}
        resetSignal={resetSignal}
      />

      {/* Navigation Footer */}
      <div className="flex justify-end pt-2">
        {quizStatus === 'wrong' && !isCompleted ? (
          <button
            type="button"
            onClick={() => setResetSignal((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 transition-all cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        ) : (
          <button
            type="button"
            disabled={!canProceed}
            onClick={() => onNavigate('diferensiasi-produk')}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              canProceed
                ? 'bg-blue-900 text-white hover:bg-blue-800 cursor-pointer shadow-xs'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-60'
            }`}
          >
            <span>Lanjut ke Diferensiasi Produk</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
