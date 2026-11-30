# Analisis & Solusi Update 4: Overall Scoring 5 Tahap & Grade Huruf (A+, A, dst) yang Dapat Disetel Admin

## 1. Permasalahan
- Saat ini penerbitan sertifikat kelulusan hanya mengambil skor mentah persentase atau skor dari rata-rata evaluasi bertingkat.
- Belum ada formula komprehensif yang mengagregasikan performa dari **seluruh 5 tahap pembelajaran**:
  - Tahap 1: Tes Diagnostik Kesiapan Belajar.
  - Tahap 2: Ketuntasan Mempelajari 4 Modul Inti (Konten, Proses, Produk, Inklusif).
  - Tahap 3: Keputusan Pedagogis Simulasi Kelas Riil.
  - Tahap 4: Penyusunan Rancangan Modul Ajar Berdiferensiasi.
  - Tahap 5: Evaluasi Akhir Bertingkat Level 1–3.
- Belum ada sistem konversi skor angka (0–100) menjadi **Grade Huruf Mutu Predikat** (misal: A+, A, A-, B+, B, dst) yang transparan dan dapat dikonfigurasi secara dinamis oleh Administrator melalui Panel Admin (`/admin`).

## 2. Solusi & Rencana Tindakan
1. **Formula Pembobotan Komprehensif (Overall Composite Score):**
   - Membuat formula kalkulasi skor kumulatif (skala 0–100) berdasarkan capaian nyata di 5 tahap:
     $$\text{Score} = (W_1 \times S_1) + (W_2 \times S_2) + (W_3 \times S_3) + (W_4 \times S_4) + (W_5 \times S_5)$$
     - Tahap 1 (15%): Indeks pemetaan diagnostik.
     - Tahap 2 (20%): Progres penuntasan bacaan modul & cek pemahaman cepat.
     - Tahap 3 (20%): Skor optimalitas pengambilan keputusan simulasi kelas.
     - Tahap 4 (20%): Kelengkapan komponen modul rencana ajar tersimpan.
     - Tahap 5 (25%): Rata-rata akurasi tes evaluasi bertingkat.
2. **Sistem Skala Predikat Nilai Huruf Default:**
   - 95 – 100: **A+** (Istimewa / Sangat Memuaskan)
   - 90 – 94: **A** (Amat Baik)
   - 85 – 89: **A-** (Sangat Baik)
   - 80 – 84: **B+** (Baik Sekali)
   - 75 – 79: **B** (Baik)
   - 70 – 74: **B-** (Cukup Baik)
   - < 70: **C** (Perlu Penguatan)
3. **Pengaturan Dinamis oleh Admin (Admin Grade Thresholds Manager):**
   - Menambahkan pengaturan ambang batas nilai (*grade threshold settings*) di [src/app/admin/page.tsx](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/app/admin/page.tsx) dan API backend (`/api/admin/grade-settings`), sehingga admin dapat menaikkan atau menurunkan standar minimum untuk memperoleh predikat A+, A, A-, dst.
4. **Integrasi ke Sertifikat PDF:**
   - Memperbarui [CertificateModal.tsx](file:///C:/Users/Nexust/Documents/Developments/Websites/College/diferensa/src/components/CertificateModal.tsx) agar menampilkan nilai angka komposit sekaligus **Predikat Huruf Mutu Resmi (misal: "A+ / Amat Baik")** di samping nomor registrasi dan QR verifikasi sertifikat.
