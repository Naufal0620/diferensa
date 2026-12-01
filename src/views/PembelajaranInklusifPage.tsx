import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  HeartHandshake,
  RotateCcw,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { HeyzineViewer } from '../components/HeyzineViewer';
import { QuickCheckQuiz, type QuizAnswerStatus } from '../components/QuickCheckQuiz';
import type { NavRoute, SavedInclusivePlan } from '../types/diferensa';

interface PembelajaranInklusifPageProps {
  savedPlan?: SavedInclusivePlan | null;
  onSavePlan?: (plan: SavedInclusivePlan) => void;
  onNavigate: (route: NavRoute) => void;
  isCompleted?: boolean;
  onToggleComplete?: (moduleId: string) => void;
}

export function PembelajaranInklusifPage({
  onNavigate,
  isCompleted = false,
  onToggleComplete = () => {},
}: PembelajaranInklusifPageProps) {
  const [quizStatus, setQuizStatus] = useState<QuizAnswerStatus>(
    isCompleted ? 'correct' : 'unanswered'
  );
  const [resetSignal, setResetSignal] = useState(0);

  const canProceed = isCompleted || quizStatus === 'correct';

  return (
    <div className="space-y-6">
      {/* Hero Banner with Inclusive Classroom Illustration */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700">
              <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              <span>Ruang Belajar Setara & Ramah Anak</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Pembelajaran Inklusif di Pendidikan Dasar & Menengah
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Pembelajaran inklusif membantu guru merancang kelas yang menerima dan memfasilitasi
              keberagaman kemampuan serta kebutuhan murid—termasuk anak berkebutuhan khusus—agar
              tumbuh belajar bersama secara positif, setara, dan tidak diskriminatif.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('materi-pembelajaran')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Materi Pembelajaran</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-sky-100 bg-sky-50/40">
              <SafeImage
                src="/src/assets/images/inclusive_classroom_1795505158150.jpg"
                alt="Suasana ruang kelas inklusif yang positif dan setara: guru mendampingi siswa berkursi roda, siswa dengan alat bantu dengar, siswa membaca buku berhuruf besar, dan teman sebaya belajar bersama"
                className="w-full h-full min-h-[240px] object-cover"
                fallbackTitle="Ilustrasi Kelas Inklusif"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Direct Flipbook Viewer */}
      <section className="rounded-2xl bg-white border border-blue-200 p-4 sm:p-6 shadow-sm space-y-3">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
            E-Modul Digital: Pembelajaran Inklusif
          </h2>
          <p className="text-xs text-slate-500">
            Panduan praktis akomodasi sensori, motorik, dan kesetaraan belajar di kelas reguler.
          </p>
        </div>
        <HeyzineViewer
          url="https://online.fliphtml5.com/ranie1253jly/halaman_01_cover/"
          title="E-Modul Pembelajaran Inklusif"
          height="560px"
        />
      </section>

      {/* Quick Check Quiz for Inclusive Education */}
      <QuickCheckQuiz
        moduleId="mod-inklusif"
        moduleTitle="Pilar 04 · Pembelajaran Inklusif"
        question="Di kelas Anda terdapat seorang murid dengan hambatan penglihatan (low vision). Penyesuaian materi manakah yang paling mencerminkan prinsip aksesibilitas inklusif?"
        options={[
          "Menyediakan materi dengan teks berhuruf besar (large print) serta benda konkret atau model timbul yang dapat diraba murid.",
          "Menyuruh murid tersebut duduk di baris paling belakang dan mendengarkan ceramah saja tanpa bahan ajar.",
          "Meminta orang tua murid membuat seluruh bahan ajar sendiri di rumah tanpa bantuan sekolah."
        ]}
        correctIndex={0}
        explanation="Pembelajaran inklusif menjamin aksesibilitas materi melalui akomodasi visual (font besar/kontras tinggi) dan multi-sensori (media taktil) tanpa menurunkan esensi kompetensi yang dipelajari."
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
            onClick={() => onNavigate('simulasi-kelas')}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              canProceed
                ? 'bg-blue-900 text-white hover:bg-blue-800 cursor-pointer shadow-xs'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-60'
            }`}
          >
            <span>Lanjut ke Tahap 3: Simulasi Kelas</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
