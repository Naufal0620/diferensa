# Analisis & Solusi Update 5: Penambahan 7 Kasus Simulasi Baru dari "Materi website SBM New.pdf"

## 1. Permasalahan
- Pada versi sebelumnya, website DIFERENSA hanya memiliki 3 skenario simulasi di Tahap 3:
  1. Simulasi 1: Pecahan Senilai & Media Konkret (Matematika).
  2. Simulasi 2: Ekosistem Pesisir & Lingkungan Belajar (IPAS).
  3. Simulasi 3: Dinamika Musik & Lagu Daerah (Seni Budaya).
- Dokumen terbaru "Materi website SBM New.pdf" menambahkan **7 kasus simulasi baru** yang sangat kaya akan dinamika kelas riil, manajemen keberagaman siswa, akomodasi khusus (ABK/inklusif), serta manajemen konflik sosial:
  1. **Simulasi 4 (Hal 63):** Menulis Laporan Hasil Pengamatan Lingkungan Sekolah (Bahasa Indonesia). Menghadapi dinamika kelompok heterogen dengan siswa dominan (K) dan siswa terdistraksi (T).
  2. **Simulasi 5 (Hal 66):** Musyawarah dan Menghargai Perbedaan Pendapat (Pendidikan Pancasila). Mengelola perdebatan tema mading kelas antara opsi A (Dewan Kelas Heterogen) vs opsi B (Kelompok Homogen Minat) vs opsi C (Kerja Mandiri Bebas).
  3. **Simulasi Inklusi 1 (Hal 69):** Penjumlahan dan Pengurangan Bilangan sampai 100 (Matematika Kelas II-B Inklusi). Akomodasi siswa ADHD (B), hambatan wicara (N), slow learner (R), dan gifted (6 siswa).
  4. **Simulasi Inklusi 2 (Hal 71):** Menulis Paragraf Deskripsi "Ruang Kelas Impian" (Bahasa Indonesia). Akomodasi hambatan motorik halus (H), hambatan konsentrasi (F), dan kecemasan bicara (M).
  5. **Simulasi Inklusi 3 (Hal 73):** Bagian Tumbuhan dan Fungsinya (IPAS). Akomodasi siswa low vision (A), hambatan pendengaran ringan (D), dan tantangan fasilitas tanpa proyektor.
  6. **Simulasi Inklusi 4 (Hal 75):** Gerak Lokomotor dan Keseimbangan (PJOK). Akomodasi siswa dengan hemiparesis ringan (S) dan tantangan kebugaran variatif.
  7. **Simulasi Inklusi 5 (Hal 77):** Musyawarah Inklusif Tata Tertib Kelas (Pendidikan Pancasila). Mengelola partisipasi bermakna siswa cemas presentasi (N), sering absen (D), dan pendiam (P).

## 2. Solusi & Rencana Tindakan
1. **Ekstraksi & Standardisasi 7 Kasus:**
   - Memasukkan seluruh teks skenario, rincian profil murid (*student breakdown* dengan label warna amber/sky/emerald), tantangan pedagogis guru, dan pilihan keputusan (Opsi A, B, C) beserta konsekuensi & alasan pedagogis ke dalam [sbmCurriculumData.ts](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/data/sbmCurriculumData.ts).
2. **Kategorisasi Simulasi di Antarmuka:**
   - Menyajikan total **10 Kasus Simulasi** (3 Skenario Fondasional + 2 Skenario Lanjutan + 5 Skenario Khusus Kelas Inklusif).
   - Menyediakan filter tab yang rapi: *"Semua Kasus (10)"*, *"Diferensiasi Reguler (5)"*, dan *"Kelas Inklusif & Kebutuhan Khusus (5)"*.
3. **Penyimpanan Keputusan & Progres:**
   - Memperbarui penyimpanan state di `progress.completedSimulations` sehingga guru dapat menuntaskan simulasi satu per satu dan memperoleh umpan balik reflektif yang komprehensif.
