'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  BookMarked,
  BookOpen,
  Bot,
  ChevronDown,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  HeartHandshake,
  Home,
  Layers,
  Menu,
  MessageSquareText,
  MonitorPlay,
  Sparkles,
  UserCircle2,
  Workflow,
  X,
} from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

const ROUTE_CATEGORIES = [
  {
    id: 'utama',
    label: 'Beranda & Utama',
    icon: Home,
    items: [
      { path: '/', label: 'Beranda', sublabel: 'Dashboard Alur Belajar', icon: Home },
    ],
  },
  {
    id: 'asesmen',
    label: 'Asesmen & Praktik',
    icon: ClipboardList,
    items: [
      { path: '/diagnostic', label: 'Tes Diagnostik Kelas', sublabel: 'Tahap 1 · Pemetaan Skor Kesiapan', icon: ClipboardList, badge: 'Tahap 1' },
      { path: '/simulation', label: 'Simulasi Kelas Riil', sublabel: 'Tahap 3 · Latihan Keputusan Guru', icon: MonitorPlay, badge: 'Tahap 3' },
      { path: '/evaluation', label: 'Evaluasi Akhir Bertingkat', sublabel: 'Tahap 5 · Post-Test Level 1–3', icon: Award, badge: 'Tahap 5' },
    ],
  },
  {
    id: 'modul',
    label: 'Modul Belajar & E-Book',
    icon: BookOpen,
    items: [
      { path: '/learn', label: 'Ikhtisar Materi Pembelajaran', sublabel: 'Tahap 2 · Modul Utama', icon: BookOpen, badge: 'Tahap 2' },
      { path: '/#pustaka-flipbook', label: 'Pustaka Flipbook Heyzine', sublabel: 'E-Modul Digital Interaktif', icon: BookMarked, badge: 'Interaktif' },
    ],
  },
  {
    id: 'perencanaan',
    label: 'Perencanaan & AI',
    icon: FileSpreadsheet,
    items: [
      { path: '/planner', label: 'Rencana Ajar Digital (RPP)', sublabel: 'Tahap 4 · Canvas 3 Pilar', icon: FileSpreadsheet, badge: 'Tahap 4' },
      { path: '/assistant', label: 'Tanya Pendamping AI', sublabel: 'Konsultasi Sokrates Gemini', icon: Bot },
    ],
  },
];

export function SidebarNavigation() {
  const pathname = usePathname();
  const { progress } = useProgress();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const completedStages =
    (progress.preTest ? 1 : 0) +
    (progress.completedSteps.includes(2) ? 1 : 0) +
    (progress.simulationScore?.completed ? 1 : 0) +
    (progress.customLessonPlan ? 1 : 0) +
    (progress.postTest ? 1 : 0);

  const progressPercent = Math.min(100, Math.round((completedStages / 5) * 100));

  return (
    <>
      {/* DESKTOP SIDEBAR WITH CATEGORIZED ACCORDION */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen select-none no-print justify-between">
        <div className="p-5 flex flex-col flex-1 overflow-y-auto">
          {/* Brand Header */}
          <div className="pb-5 border-b border-slate-100 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shadow-xs shrink-0">
                <Compass className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 block leading-none">
                  DIFERENSA
                </span>
                <span className="text-[11px] font-medium text-slate-500 block mt-1 truncate">
                  Platform Pembelajaran Berdiferensiasi
                </span>
              </div>
            </Link>
          </div>

          {/* Quick Progress Banner */}
          <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="font-bold">Progres Pelatihan</span>
              <span className="font-mono text-blue-900 font-extrabold tabular-nums">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mt-2">
              <div
                className="h-full rounded-full bg-blue-900 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1.5">
              <span>5 Tahap Utama</span>
              <span className="font-mono tabular-nums font-bold text-slate-700">
                {completedStages}/5 Selesai
              </span>
            </div>
          </div>

          {/* Categorized Navigation */}
          <nav className="mt-5 space-y-4 flex-1">
            {ROUTE_CATEGORIES.map((cat) => {
              const isCatActive = cat.items.some((item) => item.path === pathname);
              const isOpen = openDropdown === cat.id || (openDropdown === null && isCatActive);

              return (
                <div key={cat.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === cat.id ? '__closed' : cat.id))
                    }
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      isCatActive
                        ? 'text-blue-950 bg-blue-50/60'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/70'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <cat.icon className="w-3.5 h-3.5 text-blue-900" />
                      <span>{cat.label}</span>
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-900' : 'text-slate-400'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pl-2 space-y-1 pt-0.5">
                      {cat.items.map((item) => {
                        const Icon = item.icon;
                        const isSelected = pathname === item.path;
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                              isSelected
                                ? 'bg-blue-900 text-white shadow-xs'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              <Icon
                                className={`w-4 h-4 shrink-0 ${
                                  isSelected ? 'text-white' : 'text-slate-400'
                                }`}
                              />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.badge && (
                              <span
                                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md shrink-0 uppercase tracking-wider ${
                                  isSelected
                                    ? 'bg-blue-800 text-sky-200'
                                    : 'bg-slate-200 text-slate-600'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer Credit */}
        <div className="p-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
          DIFERENSA · Pendidikan Dasar &amp; Menengah
        </div>
      </aside>

      {/* MOBILE FLOATING TRIGGER & POP-UP SHEET */}
      <div className="lg:hidden no-print">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3.5 pt-safe flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-xs">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-base font-extrabold text-slate-900">
              DIFERENSA
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end">
            <div
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <div className="relative w-full max-h-[85vh] bg-white rounded-t-3xl shadow-2xl p-6 overflow-y-auto flex flex-col gap-4 z-10 animate-in slide-in-from-bottom">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-display text-base font-extrabold text-slate-900">
                  Navigasi Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {ROUTE_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 flex items-center gap-1.5">
                      <cat.icon className="w-3.5 h-3.5 text-blue-900" />
                      <span>{cat.label}</span>
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {cat.items.map((item) => {
                        const Icon = item.icon;
                        const isSelected = pathname === item.path;
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            onClick={() => setMobileOpen(false)}
                            className={`p-3 rounded-xl border text-left flex items-center justify-between ${
                              isSelected
                                ? 'bg-blue-900 text-white border-blue-900'
                                : 'bg-slate-50 text-slate-800 border-slate-200'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 text-xs font-semibold">
                              <Icon className="w-4 h-4" />
                              <span>{item.label}</span>
                            </span>
                            {item.badge && (
                              <span
                                className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                  isSelected ? 'bg-blue-800 text-sky-200' : 'bg-blue-100 text-blue-900'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
