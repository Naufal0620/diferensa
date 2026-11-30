# Analisis & Solusi Update 1: Sinkronisasi Soal Evaluasi Akhir (Tahap 5) dengan "Materi website SBM New.pdf"

## 1. Permasalahan
- Pada implementasi sebelumnya, komponen [EvaluasiAkhirPage.tsx](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/views/EvaluasiAkhirPage.tsx) masih mengimpor dan merender soal bertingkat lawas dari `extendedContent.ts` (`TIERED_EVALUATION_QUESTIONS`) yang terdiri dari 5 topik lama (Diferensiasi Konten, Proses, Produk, Lingkungan Belajar, Asesmen & Evaluasi), bukannya 60 soal resmi dari dokumen "Materi website SBM New.pdf".
- Dokumen kurikulum resmi menetapkan bahwa Evaluasi Akhir (Tahap 5) hanya terdiri dari **2 Kategori Utama**:
  1. **Kategori 1 — Pembelajaran Berdiferensiasi** (Level 1 Mudah 10 Soal, Level 2 Sedang 10 Soal, Level 3 Kompleks 10 Soal = 30 Soal).
  2. **Kategori 2 — Pembelajaran Berdiferensiasi dalam Kelas Inklusif** (Level 1 Mudah 10 Soal, Level 2 Sedang 10 Soal, Level 3 Kompleks 10 Soal = 30 Soal).
- Total ada 60 soal pilihan ganda pedagogis berbasis kasus nyata guru yang sudah diekstrak ke dalam [sbmEvaluationData.json](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/data/sbmEvaluationData.json), namun belum tersambung secara mulus ke antarmuka Tahap 5 dan engine penskoran evaluasi.

## 2. Solusi & Rencana Tindakan
1. **Refaktor Data Source Evaluasi Akhir:**
   - Menghubungkan [EvaluasiAkhirPage.tsx](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/views/EvaluasiAkhirPage.tsx) langsung dengan data 60 soal resmi dari `sbmEvaluationData.json` melalui adapter kurikulum di `src/data/sbmCurriculumData.ts`.
   - Mengubah antarmuka pilihan topik di Tahap 5 agar hanya menampilkan 2 Kategori Resmi (Pembelajaran Berdiferensiasi & Kelas Inklusif) dengan 3 Level Kesulitan (Level 1: 10 soal, Level 2: 10 soal, Level 3: 10 soal).
2. **Standardisasi Format Soal:**
   - Menampilkan skenario naratif kasus kelas, pertanyaan fokus, opsi A/B/C/D dengan format card yang seimbang (equal height), serta kunci jawaban & penjelasan pedagogis mendalam untuk setiap nomor.
3. **Penyelarasan Tipe Data & Engine:**
   - Menyesuaikan fungsi `gradeTieredLevel` dan `computeTieredMasterySummary` agar menghitung ketuntasan berdasarkan 2 kategori x 3 level (6 set evaluasi penuh) secara presisi.
