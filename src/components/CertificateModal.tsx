'use client';

import { useEffect, useRef, useState } from 'react';
import { Award, Download, ShieldCheck, X } from 'lucide-react';
import QRCode from 'qrcode';

export interface CompetencyItem {
  aspect: string;
  score: number | string;
  predicate: string;
}

interface CertificateModalProps {
  teacherName: string;
  schoolName: string;
  score?: number;
  grade?: string;
  gradeLabel?: string;
  competencies?: CompetencyItem[];
  isOpen: boolean;
  onClose: () => void;
}

export function getPredicateFromScore(score: number | string): string {
  const num = Number(score);
  if (Number.isNaN(num)) return String(score);
  if (num >= 85) return 'Sangat Baik';
  if (num >= 75) return 'Baik';
  if (num >= 60) return 'Cukup';
  return 'Butuh Bimbingan';
}

export function CertificateModal({
  teacherName,
  schoolName,
  score = 100,
  competencies,
  isOpen,
  onClose,
}: CertificateModalProps) {
  const certRef = useRef<HTMLDivElement>(null);
  const [dbCertNumber, setDbCertNumber] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const fallbackCertNumber = `DIFERENSA/CERT/${new Date().getFullYear()}/${Math.floor(100000 + (teacherName.length * 77) % 900000)}`;
  const certNumber = dbCertNumber || fallbackCertNumber;

  useEffect(() => {
    if (!isOpen) return;
    fetch('/api/sync-progress')
      .then((res) => res.json())
      .then((data) => {
        if (data?.certificateNumber) {
          setDbCertNumber(data.certificateNumber);
        }
      })
      .catch(() => {});
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const verifyUrl = `${window.location.origin}/verify?cert=${encodeURIComponent(certNumber)}`;
    QRCode.toDataURL(verifyUrl, {
      width: 180,
      margin: 1,
      color: { dark: '#0f294a', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [isOpen, certNumber]);

  if (!isOpen) return null;

  const todayStr = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
  }).format(new Date());

  const defaultPredicate = getPredicateFromScore(score);
  const rows: CompetencyItem[] = competencies ?? [
    { aspect: 'Diferensiasi Konten', score, predicate: defaultPredicate },
    { aspect: 'Diferensiasi Proses', score, predicate: defaultPredicate },
    { aspect: 'Diferensiasi Produk', score, predicate: defaultPredicate },
    { aspect: 'Pembelajaran Inklusif', score, predicate: defaultPredicate },
  ];

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 my-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Sertifikat Kompetensi Resmi</h2>
              <p className="text-xs text-slate-500">
                Pelatihan Pembelajaran Berdiferensiasi untuk Guru (Format Portrait A4)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Canvas Area (Portrait A4: 595x842) */}
        <div className="overflow-x-auto pb-2">
          <div
            id="certificate-print-area"
            ref={certRef}
            className="w-[595px] h-[842px] mx-auto bg-[#fdfcf8] p-7 relative shadow-inner text-slate-800 shrink-0 overflow-hidden flex flex-col justify-between"
          >
            {/* Corner Navy & Gold Ribbons */}
            <div
              className="absolute -top-12 -left-12 w-44 h-44 bg-[#0f294a] -rotate-45 pointer-events-none"
              style={{ boxShadow: '0 6px 0 0 #c59b27' }}
            />
            <div
              className="absolute -bottom-12 -right-12 w-44 h-44 bg-[#0f294a] -rotate-45 pointer-events-none"
              style={{ boxShadow: '0 -6px 0 0 #c59b27' }}
            />

            {/* Outer & Inner Gold Frame */}
            <div className="w-full h-full border-2 border-[#c59b27] p-1.5 relative z-10 flex flex-col">
              <div className="w-full h-full border border-[#c59b27]/70 px-8 py-7 flex flex-col justify-between">
                {/* Header & Logo */}
                <div className="text-center space-y-1.5">
                  <div className="inline-flex flex-col items-center justify-center mb-1">
                    <img
                      src="/diferensa-with-title.png"
                      alt="Logo Diferensa"
                      className="h-14 w-auto object-contain"
                    />
                  </div>

                  <h1 className="text-[26px] font-extrabold tracking-wide text-slate-900 uppercase leading-tight">
                    Sertifikat Kompetensi
                  </h1>
                  <p className="text-sm font-serif text-slate-700">
                    Pelatihan Pembelajaran Berdiferensiasi untuk Guru
                  </p>
                </div>

                {/* Recipient */}
                <div className="text-center space-y-1 my-2">
                  <p className="text-xs font-serif text-slate-600">Diberikan kepada:</p>
                  <h2
                    className="text-[#0f294a] px-4 py-1"
                    style={{
                      fontFamily: 'var(--font-italianno), cursive',
                      fontSize: '40pt',
                      lineHeight: 1.05,
                    }}
                  >
                    {teacherName || 'Nama Pendidik'}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600">
                    {schoolName || 'Sekolah / Satuan Pendidikan'}
                  </p>
                </div>

                {/* Body & Competency Table */}
                <div className="space-y-4">
                  <p className="text-xs font-serif text-center text-slate-700 leading-relaxed px-2">
                    Telah berhasil menyelesaikan 5 Tahap Pembelajaran Mandiri pada Platform
                    Pembelajaran Berdiferensiasi dengan rincian capaian kompetensi sebagai berikut:
                  </p>

                  <table className="w-full border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#0f294a] text-white">
                        <th className="border border-slate-400 py-2 px-2.5 text-center w-10">No.</th>
                        <th className="border border-slate-400 py-2 px-3 text-left">
                          Aspek Kompetensi
                        </th>
                        <th className="border border-slate-400 py-2 px-3 text-center w-20">Skor</th>
                        <th className="border border-slate-400 py-2 px-3 text-center w-24">
                          Predikat
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row, idx) => (
                        <tr key={row.aspect} className="bg-white/80">
                          <td className="border border-slate-400 py-2 px-2.5 text-center font-medium">
                            {idx + 1}.
                          </td>
                          <td className="border border-slate-400 py-2 px-3 font-medium text-slate-800">
                            {row.aspect}
                          </td>
                          <td className="border border-slate-400 py-2 px-3 text-center font-semibold text-slate-900">
                            {row.score}
                          </td>
                          <td className="border border-slate-400 py-2 px-3 text-center font-bold text-[#0f294a]">
                            {row.predicate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Verification Box */}
                <div className="flex flex-col items-center justify-center pt-2">
                  <div className="w-24 h-24 border border-slate-700 bg-white flex flex-col items-center justify-center p-1">
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt="QR Verifikasi Sertifikat"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <ShieldCheck className="w-10 h-10 text-[#0f294a]" />
                    )}
                  </div>
                  <p className="text-xs font-serif italic text-slate-700 mt-1.5">
                    Verifikasi Sertifikat
                  </p>
                  <p className="text-[9px] font-mono text-slate-500 mt-0.5">
                    {certNumber} · {todayStr}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            Sertifikat dicetak dalam format resmi <strong>Portrait A4</strong> beresolusi tinggi.
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-semibold cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download (PDF)</span>
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body * {
            visibility: hidden;
          }
          #certificate-print-area,
          #certificate-print-area * {
            visibility: visible;
          }
          #certificate-print-area {
            position: fixed;
            left: 0;
            top: 0;
            width: 595px !important;
            height: 842px !important;
            zoom: 1.334;
            margin: 0 !important;
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
}
