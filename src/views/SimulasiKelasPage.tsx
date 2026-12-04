'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MonitorPlay,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { SBM_SIMULATION_SCENARIOS, type SbmSimulationScenario } from '../data/sbmCurriculumData';
import type { NavRoute } from '../types/diferensa';

interface SimulasiKelasPageProps {
  completedSimulations: Record<string, string>;
  onSelectSimulationDecision: (scenarioId: string, optionId: string) => void;
  onNavigate: (route: NavRoute) => void;
}

export function SimulasiKelasPage({
  completedSimulations,
  onSelectSimulationDecision,
  onNavigate,
}: SimulasiKelasPageProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    SBM_SIMULATION_SCENARIOS[0].id
  );
  const [pendingOptionCode, setPendingOptionCode] = useState<string | null>(
    completedSimulations[SBM_SIMULATION_SCENARIOS[0].id] ?? null
  );

  const scenario =
    SBM_SIMULATION_SCENARIOS.find((s) => s.id === activeScenarioId) ??
    SBM_SIMULATION_SCENARIOS[0];

  const appliedOptionCode = completedSimulations[scenario.id];
  const appliedOption = scenario.options.find((o) => o.code === appliedOptionCode);

  const handleSwitchScenario = (id: string) => {
    setActiveScenarioId(id);
    setPendingOptionCode(completedSimulations[id] ?? null);
  };

  const handleApplyStrategy = () => {
    if (!pendingOptionCode) return;
    onSelectSimulationDecision(scenario.id, pendingOptionCode);
  };

  const completedCount = Object.keys(completedSimulations).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2">
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>Tahap 3 · Simulasi Pengambilan Keputusan Resmi SBM</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Laboratorium Simulasi Kasus Kelas
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Analisis 10 skenario kelas nyata (Diferensiasi Reguler dan Kelas Inklusif), lalu tentukan rancangan instruksional terbaik untuk melihat skor kesesuaian dan umpan balik pedagogisnya.
            </p>
          </div>
          <div className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 shrink-0 tabular-nums">
            {Math.min(completedCount, 10)} / 10 Kasus Penilaian
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-6 mt-6 border-t border-slate-100">
          {SBM_SIMULATION_SCENARIOS.map((sc, idx) => {
            const isDone = !!completedSimulations[sc.id];
            const isActive = sc.id === activeScenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSwitchScenario(sc.id)}
                className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-xs'
                    : isDone
                    ? 'bg-teal-50 text-teal-800 border border-teal-200'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>Kasus {String(idx + 1).padStart(2, '0')}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />}
              </button>
            );
          })}
        </div>
      </header>

      {/* Case Details */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
            {scenario.subject} · {scenario.gradeLevel} · {scenario.totalStudents} Siswa
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {scenario.title}
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
            {scenario.schoolContext}
          </p>
        </div>

        {/* Pemetaan Kondisi Murid */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-900" />
            <span>Hasil Pemetaan Asesmen Awal Kelas</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {scenario.studentBreakdown.map((grp, i) => {
              const badgeStyle =
                i === 0
                  ? 'bg-amber-100 text-amber-900 border-amber-200'
                  : i === 1
                  ? 'bg-sky-100 text-sky-950 border-sky-200'
                  : 'bg-emerald-100 text-emerald-950 border-emerald-200';

              const cardBg =
                i === 0
                  ? 'bg-amber-50/40 border-amber-200/70'
                  : i === 1
                  ? 'bg-sky-50/40 border-sky-200/70'
                  : 'bg-emerald-50/40 border-emerald-200/70';

              return (
                <div
                  key={i}
                  className={`p-4 rounded-xl border space-y-1.5 ${cardBg}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{grp.group}</span>
                    <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md border ${badgeStyle}`}>
                      {grp.count} Siswa
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{grp.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tantangan Guru */}
        <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm font-medium text-amber-950 leading-relaxed">
          <strong>Tantangan Guru:</strong> {scenario.challenge}
        </div>

        {/* Options */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Pilih Rancangan Pembelajaran yang Anda Terapkan:
          </h3>

          <div className="space-y-3">
            {scenario.options.map((opt) => {
              const isSelected = pendingOptionCode === opt.code;
              return (
                <div
                  key={opt.code}
                  onClick={() => setPendingOptionCode(opt.code)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-900 bg-blue-50/40 ring-2 ring-blue-900/10'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isSelected ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {opt.code}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900">{opt.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {opt.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              disabled={!pendingOptionCode}
              onClick={handleApplyStrategy}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>Terapkan Keputusan Ini &amp; Tampilkan Konsekuensi</span>
            </button>
          </div>
        </div>

        {/* Feedback Area if Applied */}
        {appliedOption && (
          <div className="p-6 rounded-2xl border-2 border-blue-900/20 bg-gradient-to-br from-blue-50/50 via-white to-sky-50/30 space-y-4 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-100 pb-3">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 block">
                  Analisis Umpan Balik Keputusan
                </span>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 break-words">
                  Opsi {appliedOption.code}: {appliedOption.title}
                </h4>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <span className="font-mono text-lg font-extrabold text-blue-900 tabular-nums whitespace-nowrap">
                  {appliedOption.score} / 5.0
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 whitespace-nowrap">
                  {appliedOption.category}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {appliedOption.feedback}
            </p>

            <div className="pt-2 flex justify-end">
              {(() => {
                const currentIdx = SBM_SIMULATION_SCENARIOS.findIndex((s) => s.id === activeScenarioId);
                const nextScenario = currentIdx >= 0 && currentIdx < SBM_SIMULATION_SCENARIOS.length - 1
                  ? SBM_SIMULATION_SCENARIOS[currentIdx + 1]
                  : null;
                return nextScenario ? (
                  <button
                    type="button"
                    onClick={() => handleSwitchScenario(nextScenario.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 hover:underline cursor-pointer"
                  >
                    <span>Lanjut ke Kasus Selanjutnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('rencana-ajar')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 hover:underline cursor-pointer"
                  >
                    <span>Lanjut ke Tahap 4: Rencana Ajar Digital</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                );
              })()}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
