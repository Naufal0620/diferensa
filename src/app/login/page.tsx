'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Compass,
  Mail,
  Lock,
  User,
  School,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const endpoint = '/api/auth/login';
      const body = isRegister
        ? { action: 'register', email, password, name, school }
        : { action: 'login', email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal memproses permintaan.');
      }

      setSuccessMsg(data.message || 'Berhasil masuk!');

      // Update profil di localStorage agar sinkron langsung dengan nama pengguna
      if (data.user) {
        const storedProfile = {
          name: data.user.name,
          nip: '',
          school: data.user.school || 'Sekolah / Satuan Pendidikan',
          grade: 'Umum',
          avatarUrl: '',
        };
        window.localStorage.setItem('diferensa_teacher_profile', JSON.stringify(storedProfile));
      }

      setTimeout(() => {
        router.push('/');
        router.refresh();
      }, 600);
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = () => {
    setIsRegister(false);
    setEmail('guru@diferensa.id');
    setPassword('guru123');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Top Header Bar */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-sm shadow-xs">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 block leading-none">
              DIFERENSA
            </span>
            <span className="text-[10px] font-medium text-slate-500 block mt-0.5">
              Portal Pendidik &amp; Guru
            </span>
          </div>
        </Link>
        <Link
          href="/admin/login"
          className="text-xs font-semibold text-slate-500 hover:text-blue-900 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-900/40 bg-white transition-colors"
        >
          Masuk Administrator →
        </Link>
      </header>

      {/* Main Form Center */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          {/* Header Card */}
          <div className="text-center space-y-2 mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-bold border border-blue-100">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isRegister ? 'Pendaftaran Akun Baru' : 'Masuk Akun Pengajar'}</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              {isRegister ? 'Mulai Perjalanan Belajar' : 'Selamat Datang Kembali'}
            </h1>
            <p className="text-xs text-slate-500">
              {isRegister
                ? 'Daftar untuk menyimpan portofolio, asesmen, dan sertifikat kelulusan Anda.'
                : 'Akses 5 tahap pembelajaran berdiferensiasi dan lanjutkan progres Anda.'}
            </p>
          </div>

          {/* Quick Demo Fill Button */}
          {!isRegister && (
            <div className="mb-5 p-3 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-amber-900 block">Ingin coba akun demo?</span>
                <span className="text-[11px] text-amber-700">guru@diferensa.id / guru123</span>
              </div>
              <button
                type="button"
                onClick={handleQuickDemo}
                className="px-2.5 py-1.5 rounded-lg bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold text-[11px] transition-colors cursor-pointer"
              >
                Gunakan Demo
              </button>
            </div>
          )}

          {/* Alert Error / Success */}
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Nama Lengkap &amp; Gelar</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="contoh: Sarah Maulida, S.Pd."
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-blue-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Nama Sekolah / Satuan Pendidikan</label>
                  <div className="relative">
                    <School className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      placeholder="contoh: SMA Negeri 1 Medan"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-blue-900 transition-colors"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Email Pendidik</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@sekolah.sch.id"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-blue-900 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Kata Sandi</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-blue-900 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:bg-blue-300 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
            >
              {loading ? (
                <span>Memproses...</span>
              ) : (
                <>
                  <span>{isRegister ? 'Daftar Sekarang' : 'Masuk ke Platform'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Register / Login */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            {isRegister ? (
              <p className="text-xs text-slate-500">
                Sudah memiliki akun?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(false);
                    setErrorMsg('');
                  }}
                  className="font-bold text-blue-900 hover:underline cursor-pointer"
                >
                  Masuk di sini
                </button>
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                Belum memiliki akun?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(true);
                    setErrorMsg('');
                  }}
                  className="font-bold text-blue-900 hover:underline cursor-pointer"
                >
                  Daftar akun pendidik baru
                </button>
              </p>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200 bg-white">
        DIFERENSA · Platform Pembelajaran Berdiferensiasi &copy; 2026
      </footer>
    </div>
  );
}
