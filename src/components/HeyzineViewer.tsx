'use client';

import { useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, BookOpen, RotateCcw } from 'lucide-react';

interface HeyzineViewerProps {
  url: string;
  title: string;
  subtitle?: string;
  height?: string;
}

export function HeyzineViewer({ url, title, subtitle, height }: HeyzineViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  if (!url) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
        <BookOpen className="w-8 h-8 mx-auto text-slate-400 mb-2" />
        <p className="text-sm font-semibold">E-Modul Flipbook Sedang Disiapkan</p>
        <p className="text-xs text-slate-400 mt-1">
          Tautan modul interaktif untuk topik ini akan segera tersedia.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`transition-all duration-300 ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-md p-4 sm:p-6 flex flex-col'
          : 'relative rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs'
      }`}
    >
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className={`font-bold text-sm ${isFullscreen ? 'text-white' : 'text-slate-900'}`}>
              {title}
            </h3>
            {subtitle && (
              <p className={`text-xs ${isFullscreen ? 'text-slate-300' : 'text-slate-500'}`}>
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIframeKey((prev) => prev + 1)}
            title="Muat Ulang Flipbook"
            className={`p-2 rounded-lg border text-xs font-semibold cursor-pointer ${
              isFullscreen
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            title="Buka di Tab Baru"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              isFullscreen
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Buka Penuh</span>
          </a>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-900 text-white hover:bg-blue-800 text-xs font-bold cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Tutup</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Layar Penuh</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Iframe Container */}
      <div
        className={`w-full overflow-hidden rounded-xl bg-slate-950 shadow-inner ${
          isFullscreen ? 'flex-1 h-full' : 'aspect-[16/10] sm:aspect-[16/9]'
        }`}
      >
        <iframe
          key={iframeKey}
          src={url}
          title={title}
          allowFullScreen
          allow="clipboard-write"
          className="w-full h-full border-0"
        />
      </div>
    </div>
  );
}
