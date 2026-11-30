'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Award,
  BookOpen,
  ClipboardList,
  Compass,
  Database,
  GraduationCap,
  Home,
  LogOut,
  MonitorPlay,
  RotateCcw,
  Save,
  ShieldCheck,
  Sliders,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import {
  getGradeThresholds,
  saveGradeThresholds,
  type GradeThreshold,
  DEFAULT_GRADE_THRESHOLDS,
} from '@/utils/gradingEngine';

interface AdminStats {
  totalUsers: number;
  totalCertificates: number;
  totalDiagnosticQuestions: number;
  totalModules: number;
  totalSimulations: number;
  totalEvaluationQuestions: number;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [certList, setCertList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [gradeThresholds, setGradeThresholds] = useState<GradeThreshold[]>(() => getGradeThresholds());
  const [gradeSavedToast, setGradeSavedToast] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stats');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
        setUsersList(data.users || []);
        setCertList(data.certificates || []);
      }
    } catch (err) {
      console.error('Gagal mengambil data admin:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch {
      router.push('/admin/login');
    }
  };

  const handleUpdateMinScore = (grade: string, val: number) => {
    setGradeThresholds((prev) =>
      prev.map((item) => (item.grade === grade ? { ...item, minScore: val } : item))
    );
  };

  const handleSaveThresholds = () => {
    saveGradeThresholds(gradeThresholds);
    setGradeSavedToast(true);
    setTimeout(() => setGradeSavedToast(false), 3000);
  };

  const handleResetThresholds = () => {
    setGradeThresholds(DEFAULT_GRADE_THRESHOLDS);
    saveGradeThresholds(DEFAULT_GRADE_THRESHOLDS);
    setGradeSavedToast(true);
    setTimeout(() => setGradeSavedToast(false), 3000);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans">
      {/* App Topbar - Clean White Style with Brand Identity */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shadow-xs shrink-0">
            <Compass className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                DIFERENSA
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-950 uppercase tracking-wider">
                Admin Panel
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-500 block mt-0.5">
              Pusat Manajemen Konten &amp; Peserta Pelatihan
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={fetchStats}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Segarkan Data</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer"
            title="Keluar dari Admin"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{loggingOut ? 'Keluar...' : 'Keluar'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1 w-full">
        {/* Banner Identitas & Cloud Connection */}
        <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-blue-900" />
              <span>Sistem Manajemen Pembelajaran Berdiferensiasi</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Panel Pengelolaan &amp; Monitoring
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
              Pantau partisipasi pendidik, penerbitan sertifikat kelulusan resmi, serta status sinkronisasi materi dinamis yang tersimpan di cloud database Neon.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 self-start md:self-auto shrink-0">
            <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-blue-900 flex items-center justify-center shrink-0">
              <Database className="w-5 h-5 text-blue-900" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Neon Cloud PostgreSQL</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] text-slate-500 font-mono">Branch: production</span>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Metric Cards */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-900" /> Pendidik
            </span>
            <div className="mt-2">
              <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {stats?.totalUsers ?? '—'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Akun terdaftar</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600" /> Sertifikat
            </span>
            <div className="mt-2">
              <div className="font-display text-2xl font-extrabold text-amber-700 tabular-nums">
                {stats?.totalCertificates ?? '—'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Telah diterbitkan</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <ClipboardList className="w-4 h-4 text-teal-700" /> Diagnostik
            </span>
            <div className="mt-2">
              <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {stats?.totalDiagnosticQuestions ?? '—'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Soal aktif SBM</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-900" /> Modul Ajar
            </span>
            <div className="mt-2">
              <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {stats?.totalModules ?? '—'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Materi &amp; Flipbook</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <MonitorPlay className="w-4 h-4 text-indigo-700" /> Simulasi
            </span>
            <div className="mt-2">
              <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {stats?.totalSimulations ?? '—'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Kasus bercabang</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-slate-700" /> Evaluasi
            </span>
            <div className="mt-2">
              <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {stats?.totalEvaluationQuestions ?? '—'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Soal Level 1–3</p>
            </div>
          </div>
        </section>

        {/* Panel Pengaturan Skala Nilai & Huruf Kelulusan */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-900" />
                <span>Pengaturan Skala Predikat Nilai Huruf Sertifikat (Admin Setting)</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Atur batas nilai minimum kumulatif dari kelima tahap untuk menentukan huruf mutu kelulusan (A+, A, A-, B+, B, dst) pada sertifikat pendidik.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetThresholds}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Reset Default
              </button>
              <button
                type="button"
                onClick={handleSaveThresholds}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Standar Nilai</span>
              </button>
            </div>
          </div>

          {gradeSavedToast && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
              Standar skala nilai huruf berhasil diperbarui dan diterapkan ke seluruh sertifikat!
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {gradeThresholds.map((gt) => (
              <div
                key={gt.grade}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base font-extrabold text-blue-900">
                    Grade {gt.grade}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                    {gt.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                    Skor Minimal:
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={gt.minScore}
                    onChange={(e) => handleUpdateMinScore(gt.grade, Number(e.target.value))}
                    className="w-20 px-2.5 py-1 text-xs font-bold rounded-lg border border-slate-300 bg-white text-right focus:outline-hidden focus:border-blue-900"
                  />
                  <span className="text-xs text-slate-400">/ 100</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Data Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pendidik Terdaftar */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-900" />
                <span>Daftar Pendidik &amp; Akun</span>
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {usersList.length} akun
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-2.5 px-3">Nama</th>
                    <th className="py-2.5 px-3">Peran</th>
                    <th className="py-2.5 px-3">Satuan Pendidikan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3 font-semibold text-slate-900">{u.name}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                            u.role === 'admin'
                              ? 'bg-blue-900 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">{u.school}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Log Sertifikat Resmi */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Log Sertifikat Kelulusan Resmi</span>
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {certList.length} sertifikat
              </span>
            </div>

            {certList.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                Belum ada sertifikat kelulusan yang diterbitkan.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="py-2.5 px-3">Nomor Sertifikat</th>
                      <th className="py-2.5 px-3">Penerima</th>
                      <th className="py-2.5 px-3">Skor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {certList.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-3 font-mono font-medium text-slate-900">
                          {c.certificateNumber}
                        </td>
                        <td className="py-2.5 px-3">{c.recipientName}</td>
                        <td className="py-2.5 px-3 font-bold text-blue-900">{c.finalScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500">
        DIFERENSA · Platform Pembelajaran Berdiferensiasi &amp; Pendidikan Inklusif
      </footer>
    </div>
  );
}
