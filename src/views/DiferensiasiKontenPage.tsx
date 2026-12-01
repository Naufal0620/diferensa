import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { HeyzineViewer } from '../components/HeyzineViewer';
import { QuickCheckQuiz, type QuizAnswerStatus } from '../components/QuickCheckQuiz';
import type { NavRoute, SavedKontenPlan } from '../types/diferensa';

interface DiferensiasiKontenPageProps {
  savedPlans?: SavedKontenPlan[];
  onSavePlan?: (plan: SavedKontenPlan) => void;
  onDeletePlan?: (planId: string) => void;
  onNavigate: (route: NavRoute) => void;
  isCompleted?: boolean;
  onToggleComplete?: (moduleId: string) => void;
}

export function DiferensiasiKontenPage({
  onNavigate,
  isCompleted = false,
  onToggleComplete = () => {},
}: DiferensiasiKontenPageProps) {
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
            className="px-3.5 py-2 rounded-xl bg-blue-900 text-white text-xs font-semibold cursor-pointer"
          >
            Diferensiasi Konten
          </button>
          <button
            type="button"
            onClick={() => onNavigate('diferensiasi-proses')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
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
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Kategori A · Materi Pembelajaran Berdiferensiasi</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Diferensiasi Konten
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>Diferensiasi konten</strong> merupakan penyesuaian materi atau sumber belajar
              berdasarkan kebutuhan, kesiapan, dan karakteristik peserta didik. Guru tetap menjaga
              tujuan kompetensi inti yang sama, namun membuka pintu akses materi melalui ragam
              media dan tingkat kompleksitas yang ramah bagi peserta didik.
            </p>
            <div className="rounded-xl bg-sky-50 border border-sky-100 p-4">
              <h2 className="text-xs font-bold text-blue-900 mb-1">
                Contoh Penerapan di Pendidikan Dasar & Menengah
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Pada materi <em>Siklus Hidup Hewan</em> Fase B (Kelas 4), guru menyediakan kartu gambar
                berseri bagi pembaca pemula, infografis alur berwarna bagi kelompok cakap, dan artikel
                ringkas pengayaan bagi kelompok mahir.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-sky-100 bg-sky-50/40">
              <SafeImage
                src="/src/assets/images/konten_differentiation_1795505156521.jpg"
                alt="Ilustrasi variasi sumber belajar: buku cerita bergambar, infografis, video pembelajaran tablet, headphone audio, dan kartu baca bertingkat"
                className="w-full h-full min-h-[220px] object-cover"
                fallbackTitle="Ilustrasi Diferensiasi Konten"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Direct Flipbook Viewer */}
      <section className="rounded-2xl bg-white border border-blue-200 p-4 sm:p-6 shadow-sm space-y-3">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
            E-Modul Digital: Diferensiasi Konten
          </h2>
          <p className="text-xs text-slate-500">
            Buku panduan resmi format Flipbook 3D interaktif yang dapat dibaca per lembar.
          </p>
        </div>
        <HeyzineViewer
          url="https://heyzine.com/flip-book/37107af0c8.html"
          title="E-Modul Diferensiasi Konten"
          height="560px"
        />
      </section>

      {/* Quick Check Formative Quiz for Content Pillar */}
      <QuickCheckQuiz
        moduleId="mod-konten"
        moduleTitle="Pilar 01 · Diferensiasi Konten"
        question="Ibu Ratna ingin menerapkan diferensiasi konten pada materi ekosistem. Tindakan manakah yang paling mencerminkan prinsip diferensiasi konten yang adil?"
        options={[
          "Memberikan topik yang sama dengan pilihan akses bahan ajar: teks bertingkat, diagram visual, dan video penjelasan pendek.",
          "Menurunkan tujuan pembelajaran bagi murid yang lambat membaca agar cukup menyebutkan 1 nama hewan saja.",
          "Memberikan buku bacaan yang berbeda tema kepada setiap murid tanpa mengaitkannya dengan kompetensi dasar."
        ]}
        correctIndex={0}
        explanation="Diferensiasi konten menjaga tujuan belajar tetap sama, namun memvariasikan cara dan moda murid dalam mengakses materi sesuai kebutuhan belajar mereka."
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
            onClick={() => onNavigate('diferensiasi-proses')}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              canProceed
                ? 'bg-blue-900 text-white hover:bg-blue-800 cursor-pointer shadow-xs'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-60'
            }`}
          >
            <span>Lanjut ke Diferensiasi Proses</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
