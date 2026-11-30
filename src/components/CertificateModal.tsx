'use client';

import { useRef, useState } from 'react';
import { Award, Download, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CertificateModalProps {
  teacherName: string;
  schoolName: string;
  score?: number;
  grade?: string;
  gradeLabel?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function CertificateModal({
  teacherName,
  schoolName,
  score = 100,
  grade = 'A+',
  gradeLabel = 'Istimewa / Sangat Memuaskan',
  isOpen,
  onClose,
}: CertificateModalProps) {
  const certRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const todayStr = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
  }).format(new Date());

  const certNumber = `DIFERENSA/CERT/${new Date().getFullYear()}/${Math.floor(100000 + (teacherName.length * 77) % 900000)}`;

  const handleDownloadPdf = async () => {
    if (!certRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(certRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/png');

      // Landscape A4: 297mm x 210mm
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Sertifikat-Diferensa-${teacherName.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('Gagal mengunduh sertifikat PDF:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 my-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Sertifikat Kelulusan Resmi</h2>
              <p className="text-xs text-slate-500">
                Pencapaian Kompetensi Pembelajaran Berdiferensiasi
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

        {/* Certificate Canvas Area */}
        <div className="overflow-x-auto pb-2">
          <div
            ref={certRef}
            className="w-[842px] h-[595px] mx-auto bg-gradient-to-br from-slate-50 via-white to-sky-50/40 p-8 border-12 border-double border-blue-900 flex flex-col justify-between relative shadow-inner text-slate-800 shrink-0"
          >
            {/* Watermark Logo Accent */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
              <Award className="w-96 h-96 text-blue-950" />
            </div>

            {/* Header */}
            <div className="text-center relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 font-bold text-xs uppercase tracking-widest mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Kementerian Pelatihan DIFERENSA Indonesia</span>
              </div>
              <h1 className="font-serif text-3xl font-extrabold tracking-wide text-blue-950 uppercase">
                Sertifikat Kelulusan & Penguasaan
              </h1>
              <p className="text-xs font-medium text-slate-500 tracking-wider mt-1">
                NOMOR DOKUMEN: {certNumber}
              </p>
            </div>

            {/* Body */}
            <div className="text-center space-y-3 relative z-10 my-auto">
              <p className="text-sm text-slate-600 italic">Diberikan secara terhormat kepada:</p>
              <h2 className="font-serif text-3xl font-bold text-slate-900 underline decoration-amber-500 decoration-2 underline-offset-8">
                {teacherName || 'Nama Pendidik'}
              </h2>
              <p className="text-sm font-semibold text-slate-700">{schoolName || 'Sekolah / Satuan Pendidikan'}</p>

              <div className="max-w-xl mx-auto pt-2">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Telah berhasil menyelesaikan secara tuntas seluruh tahapan pelatihan kompetensi{' '}
                  <strong className="text-blue-950 font-bold">
                    Pembelajaran Berdiferensiasi (Konten, Proses, Produk &amp; Kelas Inklusif)
                  </strong>{' '}
                  pada tingkat Pendidikan Dasar & Menengah dengan predikat kelulusan{' '}
                  <span className="font-extrabold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                    Grade {grade} ({score}/100)
                  </span>{' '}
                  — <em>{gradeLabel}</em>.
                </p>
              </div>
            </div>

            {/* Footer / Signatures */}
            <div className="flex items-end justify-between border-t border-slate-200 pt-4 relative z-10 px-6">
              <div className="text-left text-xs space-y-1">
                <p className="text-slate-500">Diterbitkan pada:</p>
                <p className="font-semibold text-slate-800">{todayStr}</p>
                <span className="inline-flex items-center gap-1 text-[11px] text-teal-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Terverifikasi Digital
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border-4 border-double border-amber-600/40 bg-amber-50/50 flex items-center justify-center text-amber-700 shadow-xs mb-1">
                  <Award className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                  SEAL OF EXCELLENCE
                </span>
              </div>

              <div className="text-right text-xs space-y-1">
                <p className="text-slate-500">Koordinator Tim Pengembang</p>
                <div className="h-8 flex items-center justify-end">
                  <span className="font-serif italic font-bold text-blue-900 text-sm">
                    Tim Pengembang DIFERENSA
                  </span>
                </div>
                <p className="font-semibold text-slate-800">Platform DIFERENSA SBM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            Sertifikat dicetak dalam format resmi <strong>Landscape A4</strong> beresolusi tinggi.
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
              disabled={downloading}
              onClick={handleDownloadPdf}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-bold shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Memproses PDF...' : 'Download Sertifikat (PDF)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
