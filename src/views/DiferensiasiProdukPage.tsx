import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Palette,
  RotateCcw,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { HeyzineViewer } from '../components/HeyzineViewer';
import { QuickCheckQuiz, type QuizAnswerStatus } from '../components/QuickCheckQuiz';
import type { NavRoute, SavedProdukPlan } from '../types/diferensa';

interface DiferensiasiProdukPageProps {
  savedPlans?: SavedProdukPlan[];
  onSavePlan?: (plan: SavedProdukPlan) => void;
  onDeletePlan?: (planId: string) => void;
  onNavigate: (route: NavRoute) => void;
  isCompleted?: boolean;
  onToggleComplete?: (moduleId: string) => void;
}

export function DiferensiasiProdukPage({
  onNavigate,
  isCompleted = false,
  onToggleComplete = () => {},
}: DiferensiasiProdukPageProps) {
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
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            Diferensiasi Proses
          </button>
          <button
            type="button"
            onClick={() => onNavigate('diferensiasi-produk')}
            className="px-3.5 py-2 rounded-xl bg-blue-900 text-white text-xs font-semibold cursor-pointer"
          >
            Diferensiasi Produk
          </button>
        </div>
      </div>

      {/* Hero Explanation Card */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700">
              <Palette className="w-4 h-4" aria-hidden="true" />
              <span>Kategori C · Bukti Pemahaman & Unjuk Kerja</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Diferensiasi Produk
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>Diferensiasi produk</strong> memberi keleluasaan bagi peserta didik untuk
              menunjukkan penguasaan kompetensi inti melalui ragam bentuk karya akhir—tulisan, visual,
              model 3D, atau presentasi lisan—dengan tetap terikat oleh rubrik penilaian yang sama adilnya.
            </p>
            <div className="rounded-xl bg-teal-50 border border-teal-100 p-4">
              <h2 className="text-xs font-bold text-teal-900 mb-1">
                Contoh Penerapan di Pendidikan Dasar & Menengah
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Pada akhir bab <em>Lingkungan Bersih</em> di Fase B (Kelas 4), siswa dapat memilih membuat
                poster kampanye, peta konsep, maket rumah hijau dari kardus, atau rekaman suara
                penjelasan berdurasi 2 menit.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-teal-100 bg-teal-50/40">
              <SafeImage
                src="/src/assets/images/produk_differentiation_1795505159871.jpg"
                alt="Ilustrasi peserta didik memamerkan beragam karya akhir: poster lingkungan, peta konsep, maket rumah hijau, buku cerita tertulis, dan papan presentasi"
                className="w-full h-full min-h-[220px] object-cover"
                fallbackTitle="Ilustrasi Diferensiasi Produk"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Direct Flipbook Viewer */}
      <section className="rounded-2xl bg-white border border-blue-200 p-4 sm:p-6 shadow-sm space-y-3">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
            E-Modul Digital: Diferensiasi Produk
          </h2>
          <p className="text-xs text-slate-500">
            Buku panduan resmi format Flipbook 3D interaktif yang dapat dibaca per lembar.
          </p>
        </div>
        <HeyzineViewer
          url="https://heyzine.com/flip-book/7f4ed803c4.html"
          title="E-Modul Diferensiasi Produk"
          height="560px"
        />
      </section>

      {/* Quick Check Quiz for Product Pillar */}
      <QuickCheckQuiz
        moduleId="mod-produk"
        moduleTitle="Pilar 03 · Diferensiasi Produk"
        question="Pak Dedi memberikan kebebasan bagi murid untuk menyajikan laporan siklus air dalam bentuk komik, drama mini, atau rekaman suara. Agar penilaian tetap adil dan valid, apa yang wajib disiapkan Pak Dedi?"
        options={[
          "Rubrik kriteria penilaian esensial yang sama (misal: kelengkapan tahapan evaporasi, presipitasi, dan kondensasi) terlepas dari format karya yang dipilih murid.",
          "Memberikan nilai lebih tinggi otomatis kepada murid yang membuat karya paling mahal atau berwarna paling mencolok.",
          "Menilai karya hanya berdasarkan panjang halaman tulisan atau durasi rekaman tanpa melihat isi konsepnya."
        ]}
        correctIndex={0}
        explanation="Diferensiasi produk membebaskan bentuk karya unjuk kerja, tetapi penilaiannya wajib diikat oleh rubrik kompetensi inti yang sama agar adil bagi semua murid."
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
            onClick={() => onNavigate('pembelajaran-inklusif')}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              canProceed
                ? 'bg-blue-900 text-white hover:bg-blue-800 cursor-pointer shadow-xs'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-60'
            }`}
          >
            <span>Lanjut ke Pembelajaran Inklusif</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
