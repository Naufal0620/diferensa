import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, Italianno } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const italianno = Italianno({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-italianno',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DIFERENSA - Laboratorium Belajar Berdiferensiasi Pendidik',
  description:
    'Platform belajar interaktif khusus guru Pendidikan Dasar & Menengah untuk mengenali keragaman kebutuhan murid, berlatih simulasi kasus kelas nyata, dan menyusun rencana ajar berdiferensiasi yang ramah anak.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${outfit.variable} ${plusJakartaSans.variable} ${italianno.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
