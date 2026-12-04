import Link from 'next/link';
import { db } from '@/db';
import { certificates } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { ShieldCheck, XCircle, Award, Calendar, Building2, User, ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface VerifyPageProps {
  searchParams: Promise<{ cert?: string }>;
}

export default async function VerifyCertificatePage({ searchParams }: VerifyPageProps) {
  const { cert } = await searchParams;
  const certNumber = (cert || '').trim();

  const record = certNumber
    ? (
        await db
          .select()
          .from(certificates)
          .where(eq(certificates.certificateNumber, certNumber))
          .limit(1)
      )[0] ?? null
    : null;

  const formattedDate = record
    ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(record.issuedAt))
    : '';

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-[#0f294a] px-6 py-5 flex items-center gap-3 text-white">
          <img
            src="/logo.png"
            alt="Logo Diferensa"
            className="w-10 h-10 rounded-xl bg-white p-1 object-contain"
          />
          <div>
            <h1 className="text-lg font-bold tracking-tight">Verifikasi Sertifikat DIFERENSA</h1>
            <p className="text-xs text-slate-300">Sistem Pemeriksaan Keaslian Sertifikat Kompetensi</p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {record ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm sm:text-base">Sertifikat Asli & Terverifikasi</h2>
                  <p className="text-xs sm:text-sm text-emerald-800 mt-0.5">
                    Sertifikat ini terdaftar resmi pada sistem Platform Pembelajaran Berdiferensiasi DIFERENSA.
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <User className="w-4 h-4 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Nama Pemilik</p>
                    <p className="font-bold text-slate-900">{record.recipientName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Satuan Pendidikan / Sekolah</p>
                    <p className="font-semibold text-slate-800">{record.schoolName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Award className="w-4 h-4 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Nomor Sertifikat & Nilai Akhir</p>
                    <p className="font-mono text-xs font-semibold text-slate-800">
                      {record.certificateNumber} · Skor {record.finalScore}/100
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Tanggal Diterbitkan</p>
                    <p className="font-semibold text-slate-800">{formattedDate}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
                <XCircle className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Sertifikat Tidak Ditemukan</h2>
                <p className="text-sm text-slate-600 mt-1">
                  {certNumber
                    ? `Nomor sertifikat "${certNumber}" tidak terdaftar atau tidak valid pada sistem kami.`
                    : 'Parameter nomor sertifikat tidak ditemukan pada tautan verifikasi.'}
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-slate-100 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-900 hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Beranda DIFERENSA
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
