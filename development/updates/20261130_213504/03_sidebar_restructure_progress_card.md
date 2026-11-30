# Analisis & Solusi Update 3: Restrukturisasi 3-Section Sidebar & Pemindahan Card Progres

## 1. Permasalahan
- Pada [Sidebar.tsx](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/components/Sidebar.tsx) saat ini:
  - Card ringkasan progres belajar guru ditempatkan di atas navigasi, persis di bawah logo DIFERENSA.
  - Ketika menu navigasi bertambah banyak atau accordion dibuka, tinggi menu melebihi batas layar sehingga card progres memakan ruang vertikal utama, dan link navigasi di bawah terpotong atau sulit dicapai.
  - Bagian logo, menu tautan, dan footer logout belum terisolasi secara struktural dengan flexbox yang tepat.

## 2. Solusi & Rencana Tindakan
1. **Pemisahan 3 Zona Terisolasi (Top, Middle, Bottom):**
   - **Zona 1 (Top Header - Fixed):**
     Logo brand `DIFERENSA` dan subjudul kurikulum. Tidak terpengaruh scrolling.
   - **Zona 2 (Middle Navigation - Scrollable Overflow):**
     Daftar menu navigasi terstruktur dengan kelas `flex-1 overflow-y-auto px-4 py-2 space-y-1`. Dilengkapi custom scrollbar halus sehingga ketika menu panjang atau accordion dibuka, hanya zona navigasi ini yang bergulir tanpa menggeser logo atau tombol logout.
   - **Zona 3 (Bottom Footer - Fixed):**
     Diletakkan di bagian paling bawah (`shrink-0 border-t border-slate-100 p-4 space-y-3 bg-slate-50/50`).
2. **Pemindahan Card Progres ke Zona Bawah:**
   - Memindahkan komponen kartu progres (persentase tuntas, bar indikator, dan status `X dari 5 Tahap Selesai`) tepat di atas tombol Logout di Zona 3.
   - Posisi ini memastikan guru dapat selalu memantau progres kelulusan mereka secara konstan di bagian bawah panel navigasi tanpa mengorbankan keterbacaan menu utama.
