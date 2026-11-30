# Analisis & Solusi Update 2: Navbar Sticky & Isolated Content Scrolling

## 1. Permasalahan
- Pada tata letak dashboard saat ini (`src/app/page.tsx`), pembungkus utama menggunakan `min-h-screen flex flex-col lg:flex-row`.
- Ketika halaman materi, simulasi, atau evaluasi memiliki konten yang panjang, seluruh viewport browser ikut bergulir (*window scrolling*). Hal ini menyebabkan:
  - Sidebar di desktop dapat terdorong keluar layar jika pengguna melakukan scroll jauh ke bawah.
  - Header app bar mobile atau bottom bar dapat menghilang atau bergulir secara tidak konsisten.
  - Kurang nyaman bagi pengguna yang ingin berpindah modul dengan cepat tanpa harus menggulir kembali ke atas layar.

## 2. Solusi & Rencana Tindakan
1. **Container Layout Berbasis Viewport Penuh:**
   - Mengubah container aplikasi di [src/app/page.tsx](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/app/page.tsx) menjadi `h-screen max-h-screen overflow-hidden flex flex-col lg:flex-row`.
2. **Sidebar Sticky Terkunci:**
   - Menetapkan desktop sidebar sebagai elemen tetap setinggi viewport (`h-full shrink-0 flex flex-col border-r border-slate-200 bg-white z-30`).
3. **Independent Content Scroll:**
   - Memastikan elemen `<main>` dan sub-containernya memiliki kelas `flex-1 h-full overflow-y-auto overscroll-contain`.
   - Dengan begitu, navigasi atas (mobile bar) dan sidebar samping (desktop) tetap diam (*sticky / fixed*), sementara hanya area bacaan/konten tengah yang dapat di-scroll secara halus (*isolated content scrolling*).
