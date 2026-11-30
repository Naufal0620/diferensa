'use client';

import { useState } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  ChevronDown,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  HeartHandshake,
  Home,
  Layers,
  LogOut,
  Menu,
  MessageSquareText,
  MonitorPlay,
  Sparkles,
  UserCircle2,
  Workflow,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { NavRoute } from '../types/diferensa';

interface SidebarProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  progressPercent: number;
  completedStages: number;
  totalStages: number;
  teacherName: string;
  mobileOpen: boolean;
  onToggleMobile: (open: boolean) => void;
  onLogout?: () => void;
}

export interface NavCategory {
  id: string;
  label: string;
  icon: typeof Home;
  items: {
    id: NavRoute;
    label: string;
    sublabel?: string;
    icon: typeof Home;
    badge?: string;
  }[];
}

// 7. RESTRUKTURISASI MENU ALUR LINEAR (Anti-Overstimulation)
export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'beranda-group',
    label: 'Utama',
    icon: Home,
    items: [
      { id: 'beranda', label: 'Beranda Portal', sublabel: 'Dashboard & Pengantar Belajar', icon: Home },
    ],
  },
  {
    id: 'alur-5-tahap',
    label: '5 Tahap Alur Belajar',
    icon: ClipboardList,
    items: [
      { id: 'tes-diagnostik', label: 'Tahap 1: Tes Diagnostik', sublabel: 'Pemetaan Skor Kesiapan Kelas', icon: ClipboardList, badge: 'Tahap 1' },
      { id: 'diferensiasi-konten', label: 'Tahap 2: Diferensiasi Konten', sublabel: 'Modul Bahan Ajar & Flipbook', icon: Layers, badge: 'Tahap 2' },
      { id: 'diferensiasi-proses', label: 'Tahap 2: Diferensiasi Proses', sublabel: 'Modul Scaffolding & Flipbook', icon: Workflow, badge: 'Tahap 2' },
      { id: 'diferensiasi-produk', label: 'Tahap 2: Diferensiasi Produk', sublabel: 'Modul Variasi Karya & Flipbook', icon: Sparkles, badge: 'Tahap 2' },
      { id: 'pembelajaran-inklusif', label: 'Tahap 2: Kelas Inklusif', sublabel: 'Modul Akomodasi Khusus & Flipbook', icon: HeartHandshake, badge: 'Tahap 2' },
      { id: 'simulasi-kelas', label: 'Tahap 3: Simulasi Kelas Riil', sublabel: '10 Kasus Pengambilan Keputusan', icon: MonitorPlay, badge: 'Tahap 3' },
      { id: 'rencana-ajar', label: 'Tahap 4: Rencana Ajar (RPP)', sublabel: 'Penyusunan Desain Pembelajaran', icon: FileSpreadsheet, badge: 'Tahap 4' },
      { id: 'evaluasi-akhir', label: 'Tahap 5: Evaluasi Bertingkat', sublabel: 'Post-Test 60 Soal (Level 1–3)', icon: Award, badge: 'Tahap 5' },
    ],
  },
  {
    id: 'kolaborasi-profil',
    label: 'Pendampingan & Kolaborasi',
    icon: UserCircle2,
    items: [
      { id: 'konsultasi-ai', label: 'Tanya Pendamping AI', sublabel: 'Asisten Pedagogis Berdiferensiasi', icon: Bot },
      { id: 'komunitas-guru', label: 'Komunitas Pendidik', sublabel: 'Forum Diskusi Praktik Baik', icon: MessageSquareText },
      { id: 'profil-saya', label: 'Profil & Sertifikat Saya', sublabel: 'Portofolio Kelulusan Resmi', icon: UserCircle2 },
    ],
  },
];

export function DiferensaLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shadow-xs shrink-0">
        <Compass className="w-5 h-5 text-white" aria-hidden="true" />
      </div>
      {!compact && (
        <div className="min-w-0">
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 block leading-none">
            DIFERENSA
          </span>
          <span className="text-[11px] font-medium text-slate-500 block mt-1 truncate">
            Platform Pembelajaran Berdiferensiasi
          </span>
        </div>
      )}
    </div>
  );
}

export function Sidebar({
  activeRoute,
  onNavigate,
  progressPercent,
  completedStages,
  totalStages,
  teacherName,
  mobileOpen,
  onToggleMobile,
  onLogout,
}: SidebarProps) {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleNavClick = (route: NavRoute) => {
    onNavigate(route);
    setOpenDropdown(null);
    onToggleMobile(false);
  };

  const handleLogoutClick = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    if (onLogout) {
      onLogout();
    } else {
      router.push('/login');
      router.refresh();
    }
  };

  return (
    <>
      {/* ======================================================== */}
      {/* DESKTOP SIDEBAR WITH 3 ISOLATED SECTIONS (FIXED & SCROLL)*/}
      {/* ======================================================== */}
      <aside
        aria-label="Navigasi Utama"
        className="hidden lg:flex w-72 shrink-0 flex-col h-screen sticky top-0 border-r border-slate-200 bg-white z-30 select-none"
      >
        {/* SECTION 1: TOP LOGO HEADER (FIXED) */}
        <div className="p-5 pb-4 border-b border-slate-100 shrink-0">
          <DiferensaLogo />
        </div>

        {/* SECTION 2: MIDDLE NAVIGATION (SCROLLABLE OVERFLOW) */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          <nav className="space-y-3">
            {NAV_CATEGORIES.map((cat) => {
              const isCatActive = cat.items.some((item) => item.id === activeRoute);
              const isOpen = openDropdown === cat.id || (openDropdown === null && isCatActive) || cat.id === 'alur-5-tahap';

              return (
                <div key={cat.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === cat.id ? '__closed' : cat.id))
                    }
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      isCatActive
                        ? 'text-blue-950 bg-blue-50/70'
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
                    <div className="pl-1.5 space-y-1 pt-0.5">
                      {cat.items.map((item) => {
                        const Icon = item.icon;
                        const isSelected = activeRoute === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNavClick(item.id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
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
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* SECTION 3: BOTTOM PROGRESS CARD & LOGOUT (FIXED) */}
        <div className="shrink-0 border-t border-slate-200/80 p-4 space-y-3 bg-slate-50/70">
          {/* Card Progres di Bawah */}
          <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="truncate max-w-[130px] font-bold">{teacherName}</span>
              <span className="font-mono text-blue-900 font-extrabold tabular-nums">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden mt-1.5">
              <div
                className="h-full rounded-full bg-blue-900 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
              <span>Kelulusan 5 Tahap</span>
              <span className="font-mono tabular-nums font-bold text-slate-700">
                {completedStages}/{totalStages} Selesai
              </span>
            </div>
          </div>

          {/* Tombol Logout & Footer */}
          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={handleLogoutClick}
              className="flex items-center gap-2 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              title="Keluar dari Akun"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar (Logout)</span>
            </button>
            <span className="text-[11px] font-medium text-slate-400">v2.1</span>
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* MOBILE BOTTOM SHEET / POP-UP DRAWER NAVIGATION            */}
      {/* ======================================================== */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          {/* Backdrop */}
          <div
            onClick={() => onToggleMobile(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          {/* Action Pop-up Sheet */}
          <div className="relative w-full max-h-[85vh] bg-white rounded-t-3xl shadow-2xl p-6 overflow-y-auto flex flex-col gap-4 z-10 animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
              <DiferensaLogo />
              <button
                type="button"
                onClick={() => onToggleMobile(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Progress Banner Mobile */}
            <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-blue-950">{teacherName}</p>
                <p className="text-[11px] text-slate-500">
                  {completedStages} dari {totalStages} tahap selesai
                </p>
              </div>
              <span className="font-mono text-base font-extrabold text-blue-900 tabular-nums">
                {progressPercent}%
              </span>
            </div>

            {/* Categorized Mobile Navigation Grid */}
            <div className="space-y-4">
              {NAV_CATEGORIES.map((cat) => (
                <div key={cat.id} className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 flex items-center gap-1.5">
                    <cat.icon className="w-3.5 h-3.5 text-blue-900" />
                    <span>{cat.label}</span>
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cat.items.map((item) => {
                      const Icon = item.icon;
                      const isSelected = activeRoute === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                              : 'bg-slate-50/80 hover:bg-slate-100 border-slate-200/80 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                isSelected ? 'bg-blue-800 text-white' : 'bg-white text-blue-900 shadow-xs'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold truncate">{item.label}</p>
                              {item.sublabel && (
                                <p
                                  className={`text-[10px] truncate ${
                                    isSelected ? 'text-sky-200' : 'text-slate-400'
                                  }`}
                                >
                                  {item.sublabel}
                                </p>
                              )}
                            </div>
                          </div>

                          {item.badge && (
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                                isSelected ? 'bg-blue-800 text-sky-200' : 'bg-blue-100 text-blue-900'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <button
                type="button"
                onClick={handleLogoutClick}
                className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 py-1 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar (Logout)</span>
              </button>
              <span>DIFERENSA v2.1</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
