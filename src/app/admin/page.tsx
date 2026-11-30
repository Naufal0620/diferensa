'use client';

import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  ClipboardList,
  Database,
  GraduationCap,
  LayoutDashboard,
  MonitorPlay,
  RotateCcw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Link from 'next/link';

interface AdminStats {
  totalUsers: number;
  totalCertificates: number;
  totalDiagnosticQuestions: number;
  totalModules: number;
  totalSimulations: number;
  totalEvaluationQuestions: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [certList, setCertList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stats');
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

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-sm">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold">DIFERENSA · Panel Administrator</h1>
            <p className="text-xs text-slate-400">Pusat Kelola Konten Dinamis &amp; Peserta Pelatihan Guru</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchStats}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Segarkan Data</span>
          </button>
          <Link
            href="/"
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Metric Cards */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
              <Users className="w-4 h-4 text-blue-600" /> Guru Terdaftar
            </span>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {stats?.totalUsers ?? '—'}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
              <Award className="w-4 h-4 text-amber-600" /> Sertifikat Terbit
            </span>
            <div className="text-2xl font-extrabold text-amber-700 tabular-nums">
              {stats?.totalCertificates ?? '—'}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
              <ClipboardList className="w-4 h-4 text-emerald-600" /> Soal Diagnostik
            </span>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {stats?.totalDiagnosticQuestions ?? '—'}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
              <BookOpen className="w-4 h-4 text-indigo-600" /> Modul Belajar
            </span>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {stats?.totalModules ?? '—'}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
              <MonitorPlay className="w-4 h-4 text-teal-600" /> Simulasi Kelas
            </span>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {stats?.totalSimulations ?? '—'}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
              <GraduationCap className="w-4 h-4 text-rose-600" /> Soal Evaluasi
            </span>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {stats?.totalEvaluationQuestions ?? '—'}
            </div>
          </div>
        </section>

        {/* Dynamic Database Status Banner */}
        <section className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <Database className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">
                Neon Cloud Postgres Terhubung
              </span>
              <h2 className="text-lg font-bold">Seluruh Konten 5 Tahap Bersifat Dinamis</h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Data soal, modul, simulasi, dan rubrik tersimpan secara tersentralisasi di cloud database.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Sistem Aktif (Production Branch)
            </span>
          </div>
        </section>

        {/* Data Tables Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Guru Terdaftar */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-900" />
                <span>Daftar Guru &amp; Akun Terdaftar</span>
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
                    <th className="py-2.5 px-3">Instansi / Sekolah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3 font-medium text-slate-900">{u.name}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                            u.role === 'admin'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-blue-100 text-blue-800'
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

          {/* Sertifikat Resmi */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Log Sertifikat Kelulusan Terbit</span>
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
    </div>
  );
}
