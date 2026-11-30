'use client';

import { useState } from 'react';
import { BookOpen, ExternalLink, HeartHandshake, Layers, Sparkles, Workflow } from 'lucide-react';
import { HeyzineViewer } from '../components/HeyzineViewer';
import type { NavRoute } from '../types/diferensa';

interface PustakaFlipbookPageProps {
  onNavigate: (route: NavRoute) => void;
}

const FLIPBOOK_COLLECTION = [
  {
    id: 'konten',
    title: 'E-Modul Diferensiasi Konten',
    subtitle: 'Ragam Media, Tingkat Aksesibilitas & Bahan Ajar Berpendidikan',
    url: 'https://heyzine.com/flip-book/37107af0c8.html',
    icon: Layers,
    relatedRoute: 'diferensiasi-konten' as NavRoute,
    desc: 'Panduan lengkap penyesuaian materi pembelajaran berdasarkan kesiapan belajar, minat, dan preferensi sensori murid di ruang kelas.',
    badge: 'Tersedia Lengkap',
  },
  {
    id: 'proses',
    title: 'E-Modul Diferensiasi Proses',
    subtitle: 'Scaffolding Bertahap, Pendampingan & Aktivitas Fleksibel',
    url: 'https://heyzine.com/flip-book/2df6c5e563.html',
    icon: Workflow,
    relatedRoute: 'diferensiasi-proses' as NavRoute,
    desc: 'Strategi mengelola kelas beragam tanpa membuat 30 RPP berbeda, termasuk model stasiun belajar dan pendampingan meja.',
    badge: 'Tersedia Lengkap',
  },
  {
    id: 'produk',
    title: 'E-Modul Diferensiasi Produk',
    subtitle: 'Variasi Unjuk Kerja, Rubrik Asesmen & Bukti Pemahaman',
    url: 'https://heyzine.com/flip-book/7f4ed803c4.html',
    icon: Sparkles,
    relatedRoute: 'diferensiasi-produk' as NavRoute,
    desc: 'Merancang pilihan asesmen sumatif yang adil bagi siswa dengan kriteria rubrik yang terstandar namun fleksibel dalam media ekspresi.',
    badge: 'Tersedia Lengkap',
  },
  {
    id: 'inklusif',
    title: 'E-Modul Pembelajaran Inklusif',
    subtitle: 'Akomodasi Sensori, Kebutuhan Khusus & Kesetaraan Belajar',
    url: 'https://online.fliphtml5.com/ranie1253jly/halaman_01_cover/',
    icon: HeartHandshake,
    relatedRoute: 'pembelajaran-inklusif' as NavRoute,
    desc: 'Panduan praktis guru dalam mengidentifikasi, memfasilitasi, dan mengadaptasi materi bagi siswa dengan hambatan sensori, motorik, maupun neurodivergen di kelas reguler.',
    badge: 'FlipHTML5',
  },
];

export function PustakaFlipbookPage({ onNavigate }: PustakaFlipbookPageProps) {
  const [selectedBook, setSelectedBook] = useState(FLIPBOOK_COLLECTION[0]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pustaka Digital Heyzine</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            E-Modul Interaktif Pembelajaran Berdiferensiasi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Jelajahi buku modul resmi dengan sensasi membalik halaman digital interaktif. Tersedia mode layar penuh untuk kenyamanan membaca di perangkat laptop maupun tablet.
          </p>
        </div>
      </header>

      {/* Flipbook Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FLIPBOOK_COLLECTION.map((book) => {
          const Icon = book.icon;
          const isSelected = selectedBook.id === book.id;
          return (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-900 bg-blue-50/50 shadow-sm ring-2 ring-blue-900/10'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${
                      isSelected ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      book.url
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {book.badge}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 mt-2">{book.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{book.desc}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-900">
                  {isSelected ? 'Sedang Dibaca' : 'Pilih Modul'}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(book.relatedRoute);
                  }}
                  className="text-xs text-slate-400 hover:text-blue-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Buka Teori</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Flipbook Viewer */}
      <section className="space-y-4">
        <HeyzineViewer
          url={selectedBook.url}
          title={selectedBook.title}
          subtitle={selectedBook.subtitle}
        />
      </section>
    </div>
  );
}
