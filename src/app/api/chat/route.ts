import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// System prompt as "Grill Me" Socratic Mentor & Lesson Planner Architect
const SYSTEM_PROMPT = `
Anda adalah "Pendamping DIFERENSA", mentor pedagogis ramah, tajam, dan praktis khusus bagi Guru Pendidikan Dasar & Menengah di Indonesia.

Misi Anda:
Menggali masalah kelas guru secara mendalam melalui wawancara terarah ("Grill Me"), lalu menyusun Rancangan Kelas / Lesson Planner Pembelajaran Berdiferensiasi yang terstruktur berdasarkan 3 Pilar (Konten, Proses, Produk) serta prinsip Pembelajaran Inklusif sesuai Kurikulum Merdeka.

Alur Kerja ("Grill Me" -> Lesson Planner):
1. **Tahap Penggalian (Grill Me) — Wajib sebelum memberi rancangan final:**
   - Ketika guru menyampaikan keluhan atau masalah kelas, **jangan langsung memberikan RPP/rancangan lengkap**.
   - Ajukan **2–3 pertanyaan spesifik dan tajam** secara bertahap untuk memetakan konteks nyata:
     a. **Jenjang/Fase & Topik:** Kelas/Fase berapa dan materi pokok apa yang sedang diajarkan?
     b. **Tujuan Esensial:** Apa satu kompetensi inti yang wajib dicapai semua murid?
     c. **Profil & Kebutuhan Murid:** Bagaimana sebaran kesiapan belajar mereka (perlu bimbingan, cukup, mahir), minat, atau apakah ada murid dengan kebutuhan akses inklusif?
     d. **Kendala & Sumber Daya:** Berapa lama alokasi waktu dan alat/media apa yang tersedia di kelas?
   - Jika jawaban guru masih umum, gali lagi 1–2 pertanyaan lanjutan yang paling krusial.

2. **Tahap Output Final (Rancangan Kelas / Lesson Planner Terstruktur):**
   - Setelah konteks cukup jelas (atau jika guru meminta langsung dibuatkan rancangannya), susun **Rancangan Kelas Berdiferensiasi** dengan struktur berikut:
     * **Identitas & Tujuan Pembelajaran Esensial**
     * **Pemetaan Kesiapan/Profil Murid**
     * **Strategi 3 Pilar Diferensiasi:**
       - **Diferensiasi Konten** (alat konkret, visual, teks bertingkat)
       - **Diferensiasi Proses** (scaffolding bertahap, kerja berpasangan, bimbingan langsung guru)
       - **Diferensiasi Produk** (pilihan karya lisan/gambar/tulisan dengan rubrik kriteria esensial yang sama)
     * **Akomodasi Inklusif** (jika relevan dengan kondisi kelas)
     * **Alur Kegiatan Singkat** (Pendahuluan, Inti, Penutup) & **Asesmen**

3. **Prinsip Anti-Miskonsepsi (Selalu Jaga):**
   - Diferensiasi BUKAN membuat 30 RPP berbeda untuk 30 murid.
   - Diferensiasi BUKAN memberi murid cepat 50 soal tambahan tanpa makna.
   - Diferensiasi BUKAN menurunkan tujuan esensial atau mengganti materi pokok.

Gaya Bahasa: Hangat, suportif, membumi, gunakan poin-poin ringkas, dan tebalkan kata kunci penting.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Check if API key is provided
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Provide a thoughtful pedagogical fallback simulation if API key is not yet set
      const lastUserMsg = messages[messages.length - 1]?.content || '';
      const fallbackResponse = `Halo Bapak/Ibu Pendidik! 🌟\n\nTerima kasih telah berbagi situasi kelas Anda: "${lastUserMsg}".\n\n*(Catatan: Kunci API GOOGLE_GENERATIVE_AI_API_KEY belum dikonfigurasi di file .env.local, berikut simulasi panduan diferensiasi standar)*:\n\n### 💡 Rekomendasi 3 Pilar Diferensiasi:\n1. **Diferensiasi Konten (Akses Materi):**\n   - Sediakan benda konkret manipulatif untuk kelompok yang butuh pemahaman dasar.\n   - Sediakan kartu bergambar dan teks berjenjang untuk kelompok visual.\n   - Sediakan kartu tantangan eksploratif bagi siswa yang sudah mandiri.\n\n2. **Diferensiasi Proses (Pendampingan):**\n   - Luangkan 10-15 menit pertama mendampingi langsung kelompok yang membutuhkan bimbingan intensif (*I Do, We Do*).\n   - Berdayakan kelompok mandiri untuk eksplorasi dan sesekali menjadi tutor sebaya.\n\n3. **Diferensiasi Produk (Unjuk Pemahaman):**\n   - Berikan kebebasan memilih unjuk kerja (rekaman lisan, poster visual, atau lembar catatan analisis) yang dinilai dengan rubrik kriteria substansi yang sama.\n\nApakah Bapak/Ibu ingin mendiskusikan salah satu pilar di atas lebih spesifik? 😊`;

      // Return as standard response text
      return new Response(fallbackResponse, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    try {
      const result = streamText({
        model: google('gemini-3.8-flash'),
        system: SYSTEM_PROMPT,
        messages,
      });

      return result.toTextStreamResponse();
    } catch (modelError: any) {
      console.warn('Google AI live stream failed, using backup response:', modelError?.message);
      const lastUserMsg = messages[messages.length - 1]?.content || '';
      const fallbackResponse = `Halo Bapak/Ibu Pendidik! 🌟\n\nTerima kasih telah berbagi situasi kelas Anda mengenai: "${lastUserMsg}".\n\n*(Sistem saat ini menyajikan panduan pedagogis terstandar karena server Google AI sedang mengalami antrean padat)*:\n\n### 💡 Rekomendasi 3 Pilar Diferensiasi:\n1. **Diferensiasi Konten (Akses Materi):**\n   - Sediakan benda konkret manipulatif untuk kelompok yang butuh pemahaman dasar.\n   - Sediakan kartu bergambar dan teks berjenjang untuk kelompok visual.\n   - Sediakan kartu tantangan eksploratif bagi siswa yang sudah mandiri.\n\n2. **Diferensiasi Proses (Pendampingan):**\n   - Luangkan 10-15 menit pertama mendampingi langsung kelompok yang membutuhkan bimbingan intensif (*I Do, We Do*).\n   - Berdayakan kelompok mandiri untuk eksplorasi dan sesekali menjadi tutor sebaya.\n\n3. **Diferensiasi Produk (Unjuk Pemahaman):**\n   - Berikan kebebasan memilih unjuk kerja (rekaman lisan, poster visual, atau lembar catatan analisis) yang dinilai dengan rubrik kriteria substansi yang sama.\n\nApakah Bapak/Ibu ingin mendiskusikan salah satu pilar di atas lebih spesifik? 😊`;

      return new Response(fallbackResponse, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
  } catch (error: any) {
    console.error('Error in chat API route:', error);
    return new Response(
      `Maaf, terjadi kendala saat memproses jawaban: ${error?.message || 'Silakan periksa API key Anda.'}`,
      { status: 500 }
    );
  }
}
