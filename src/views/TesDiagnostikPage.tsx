'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  RotateCcw,
  Tag,
} from 'lucide-react';
import { SBM_DIAGNOSTIC_QUESTIONS, type SbmDiagnosticQuestion } from '../data/sbmCurriculumData';
import type { DiagnosticSummary, LearningStyle, NavRoute } from '../types/diferensa';

interface TesDiagnostikPageProps {
  savedResult: DiagnosticSummary | null;
  onSaveResult: (summary: DiagnosticSummary) => void;
  onNavigate: (route: NavRoute) => void;
}

export function TesDiagnostikPage({
  savedResult,
  onSaveResult,
  onNavigate,
}: TesDiagnostikPageProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [validationMessage, setValidationMessage] = useState<string>('');
  const [showQuiz, setShowQuiz] = useState<boolean>(savedResult === null);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = SBM_DIAGNOSTIC_QUESTIONS.length;

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    if (validationMessage) setValidationMessage('');
  };

  const handleAnalyze = () => {
    if (answeredCount < totalQuestions) {
      setValidationMessage(
        `Mohon lengkapi seluruh ${totalQuestions} butir soal terlebih dahulu (${answeredCount}/${totalQuestions} terisi).`
      );
      return;
    }

    // Hitung skor kesiapan berdasarkan bobot SBM
    let totalScore = 0;
    let totalWeight = 0;

    SBM_DIAGNOSTIC_QUESTIONS.forEach((q) => {
      const selectedOptId = answers[q.id];
      const selectedOpt = q.options.find((o) => o.id === selectedOptId);
      if (selectedOpt) {
        totalScore += selectedOpt.score;
        totalWeight += selectedOpt.readinessWeight;
      }
    });

    const readinessAvg = Number((totalWeight / totalQuestions).toFixed(1));
    let readinessCategory: 'Perlu Bimbingan Intensif' | 'Siap dengan Penguatan' | 'Mandiri & Siap Pengayaan' = 'Siap dengan Penguatan';

    if (readinessAvg >= 2.6) {
      readinessCategory = 'Mandiri & Siap Pengayaan';
    } else if (readinessAvg <= 1.8) {
      readinessCategory = 'Perlu Bimbingan Intensif';
    }

    const summary: DiagnosticSummary = {
      completedAt: new Date().toISOString(),
      dominantStyle: 'Visual', // Fallback internal
      styleBreakdown: { Visual: 10, Auditori: 0, Kinestetik: 0 },
      readinessAverage: readinessAvg,
      readinessCategory,
      recommendedContent:
        'Sediakan bahan ajar bertingkat (tiering) dan media multimodal (teks dilengkapi ilustrasi & taktil) sesuai variasi kesiapan siswa.',
      recommendedProcess:
        'Terapkan scaffolding bertahap, variasikan kelompok kecil yang aman, dan berikan pendampingan meja terukur bagi kelompok bimbingan.',
      recommendedProduct:
        'Berikan pilihan format unjuk kerja yang beragam (laporan, poster, video, model) yang dinilai dengan rubrik kompetensi yang setara.',
    };

    onSaveResult(summary);
    setShowQuiz(false);
  };

  const handleRetake = () => {
    setAnswers({});
    setValidationMessage('');
    setShowQuiz(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <header className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Tahap 1 · Asesmen Diagnostik Resmi SBM</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tes Diagnostik Kesiapan &amp; Strategi Pembelajaran
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Instrumen 10 studi kasus riil untuk memetakan kesiapan, strategi belajar, dan kemampuan diferensiasi guru dalam merancang kelas yang adil dan inklusif.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!showQuiz && savedResult && (
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Pemetaan</span>
            </button>
          )}
        </div>
      </header>

      {!showQuiz && savedResult ? (
        <section aria-label="Hasil Tes Diagnostik" className="space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-teal-700">
                    Hasil Pemetaan Kesiapan Belajar Kelas
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                    Kategori Kesiapan: {savedResult.readinessCategory}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Indeks Rata-rata Kesiapan Siswa:{' '}
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {savedResult.readinessAverage} / 3.0
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('materi-pembelajaran')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
              >
                <span>Lanjut ke Materi Pembelajaran</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Score Metric Overview Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
              <div className="rounded-xl p-5 border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Skor Pemetaan Kesiapan
                  </span>
                  <p className="text-2xl sm:text-3xl font-extrabold text-blue-900 font-mono mt-1">
                    {Math.round((savedResult.readinessAverage / 3.0) * 100)}%
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Persentase tingkat kesiapan belajar awal murid
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-blue-100/60 text-blue-900 flex items-center justify-center font-bold text-lg font-mono">
                  {savedResult.readinessAverage}
                </div>
              </div>

              <div className="rounded-xl p-5 border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Tingkat Diferensiasi Yang Dibutuhkan
                  </span>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {savedResult.readinessCategory === 'Perlu Bimbingan Intensif'
                      ? 'Dukungan Konkret & Scaffolding Intensif'
                      : savedResult.readinessCategory === 'Siap dengan Penguatan'
                      ? 'Tantangan Bertingkat Terarah'
                      : 'Eksplorasi Mandiri & Proyek Terbuka'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Berdasarkan asesmen awal 10 aspek studi kasus
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200 p-4 bg-white">
                <h3 className="text-sm font-bold text-sky-900 mb-1.5">Rekomendasi Konten</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {savedResult.recommendedContent}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 bg-white">
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">Rekomendasi Proses</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {savedResult.recommendedProcess}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 bg-white">
                <h3 className="text-sm font-bold text-teal-900 mb-1.5">Rekomendasi Produk</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {savedResult.recommendedProduct}
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAnalyze();
          }}
          className="space-y-6"
        >
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <ClipboardList className="w-4 h-4 text-blue-900" />
              <span>Kemajuan Pengisian 10 Butir Asesmen</span>
            </div>
            <span className="font-mono text-sm font-semibold text-blue-900 tabular-nums">
              {answeredCount} / {totalQuestions} terjawab
            </span>
          </div>

          {SBM_DIAGNOSTIC_QUESTIONS.map((q, index) => {
            const selectedId = answers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-bold">
                    <Tag className="w-3 h-3 text-blue-900" />
                    <span>{q.tag}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-400">Soal {index + 1} dari 10</span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-relaxed block">
                  {q.prompt}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 items-stretch">
                  {q.options.map((opt) => {
                    const isSelected = selectedId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        aria-pressed={isSelected}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 h-full ${
                          isSelected
                            ? 'bg-blue-50/70 border-blue-900 ring-1 ring-blue-900 text-slate-900 shadow-xs'
                            : 'bg-slate-50/60 border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                            isSelected ? 'bg-blue-900 text-white' : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span className="text-xs sm:text-sm leading-relaxed flex-1">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {validationMessage && (
            <div
              role="alert"
              className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm font-medium text-amber-900"
            >
              {validationMessage}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {savedResult && (
              <button
                type="button"
                onClick={() => setShowQuiz(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Kembali ke Hasil Sebelumnya
              </button>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-bold shadow-sm transition-all ml-auto cursor-pointer"
            >
              <span>Analisis &amp; Simpan Hasil Pemetaan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
