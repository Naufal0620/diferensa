import sbmJson from './sbmEvaluationData.json';

export interface SbmDiagnosticOption {
  id: string;
  text: string;
  score: number;
  readinessWeight: number;
  isBest: boolean;
}

export interface SbmDiagnosticQuestion {
  id: string;
  tag: string;
  prompt: string;
  options: SbmDiagnosticOption[];
  explanation: string;
}

// 1. TAHAP 1: 10 SOAL TES DIAGNOSTIK RESMI SBM (Halaman 1-6)
export const SBM_DIAGNOSTIC_QUESTIONS: SbmDiagnosticQuestion[] = [
  {
    id: 'diag-1',
    tag: 'Kesiapan Belajar Siswa',
    prompt:
      'Seorang guru sedang mengajarkan materi sistem pencernaan manusia. Setelah melakukan asesmen awal, guru menemukan bahwa beberapa peserta didik sudah memahami organ pencernaan, sedangkan sebagian lainnya masih kesulitan mengenali fungsi organ tersebut. Apa tindakan paling tepat yang dapat dilakukan guru?',
    options: [
      {
        id: 'A',
        text: 'Memberikan materi bertingkat, yaitu penguatan dasar bagi siswa yang belum paham dan materi pengembangan bagi siswa yang sudah menguasai.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'B',
        text: 'Menggunakan satu bahan ajar utama, lalu meminta seluruh siswa mempelajari bagian yang sama sesuai urutan pembelajaran.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Mengulang penjelasan materi kepada seluruh kelas sebelum meminta siswa mengerjakan latihan dengan tingkat kesulitan serupa.',
        score: 5,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Memberikan latihan tambahan kepada siswa yang sudah paham, sementara siswa lainnya melanjutkan kegiatan awal secara mandiri.',
        score: 4,
        readinessWeight: 1.5,
        isBest: false,
      },
    ],
    explanation:
      'Diferensiasi konten dilakukan dengan menyediakan materi bertingkat (tiering) sesuai kesiapan awal siswa menuju capaian kompetensi yang sama.',
  },
  {
    id: 'diag-2',
    tag: 'Minat Belajar Siswa',
    prompt:
      'Dalam pembelajaran IPS tentang keberagaman budaya Indonesia, guru mengetahui bahwa beberapa peserta didik lebih tertarik pada budaya daerah, sementara peserta didik lainnya lebih tertarik pada makanan tradisional dan pakaian adat. Bagaimana guru dapat menerapkan diferensiasi konten?',
    options: [
      {
        id: 'A',
        text: 'Menentukan satu tema budaya untuk dipelajari seluruh siswa melalui bahan bacaan dan penjelasan yang sama.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Membagi siswa ke dalam kelompok, lalu memberi setiap kelompok topik budaya yang telah ditentukan guru.',
        score: 5,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Menyediakan bacaan, gambar, dan video tentang beberapa topik budaya agar siswa dapat memilih sesuai minat.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'D',
        text: 'Meminta siswa mencari informasi tentang budaya daerah masing-masing menggunakan sumber yang tersedia di kelas.',
        score: 6,
        readinessWeight: 2.0,
        isBest: false,
      },
    ],
    explanation:
      'Menyediakan berbagai ragam media dan konteks topik memungkinkan siswa mengeksplorasi konsep sesuai minat mereka.',
  },
  {
    id: 'diag-3',
    tag: 'Kebutuhan dan Preferensi Akses Materi',
    prompt:
      'Pada pembelajaran Bahasa Indonesia, guru menemukan bahwa beberapa peserta didik lebih mudah memahami cerita melalui teks tertulis, sementara yang lain lebih terbantu dengan gambar dan ilustrasi. Apa yang sebaiknya dilakukan guru?',
    options: [
      {
        id: 'A',
        text: 'Menggunakan teks utama yang sama, lalu meminta seluruh siswa membacanya secara mandiri sebelum berdiskusi.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Menyampaikan isi cerita melalui penjelasan lisan, lalu meminta seluruh siswa mencatat informasi penting.',
        score: 4,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Menggunakan ilustrasi sebagai pengganti teks agar seluruh siswa mempelajari cerita melalui gambar.',
        score: 5,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Menyediakan cerita dalam bentuk teks yang dilengkapi ilustrasi untuk membantu siswa memahami isi bacaan.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
    ],
    explanation:
      'Menyediakan teks multimodal (teks yang diperkaya ilustrasi) memberikan akses yang adil bagi berbagai preferensi siswa.',
  },
  {
    id: 'diag-4',
    tag: 'Kesiapan dan Strategi Belajar',
    prompt:
      'Guru mengajarkan materi perkalian. Setelah mengamati proses belajar, guru menemukan bahwa sebagian peserta didik lebih mudah memahami perkalian menggunakan benda konkret, sedangkan sebagian lainnya sudah mampu menyelesaikan perkalian melalui perhitungan abstrak. Apa yang sebaiknya dilakukan guru?',
    options: [
      {
        id: 'A',
        text: 'Mengajarkan perkalian dengan metode bersusun, lalu meminta seluruh siswa mengikuti contoh penyelesaian yang sama.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Menyediakan benda konkret bagi siswa yang membutuhkan dan latihan abstrak bagi siswa yang sudah siap.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'C',
        text: 'Meminta siswa menghafalkan tabel perkalian sebelum mencoba menyelesaikan soal secara mandiri.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Memberikan latihan dengan tingkat kesulitan seragam, lalu membahas jawaban bersama di akhir pelajaran.',
        score: 4,
        readinessWeight: 1.5,
        isBest: false,
      },
    ],
    explanation:
      'Diferensiasi proses mengadaptasi scaffolding: benda konkret untuk tahap pemula dan operasi abstrak bagi yang telah siap.',
  },
  {
    id: 'diag-5',
    tag: 'Partisipasi dan Kepercayaan Diri Siswa',
    prompt:
      'Dalam pembelajaran PPKn tentang musyawarah, guru ingin melatih peserta didik memahami cara mengambil keputusan bersama. Namun, beberapa peserta didik masih pasif ketika diminta berbicara di depan kelas. Strategi diferensiasi proses yang tepat adalah...',
    options: [
      {
        id: 'A',
        text: 'Memberi waktu kepada siswa untuk mengamati diskusi, lalu mengajak mereka menyampaikan pendapat secara bertahap.',
        score: 7,
        readinessWeight: 2.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Memberikan tugas mencatat hasil diskusi kepada siswa yang belum percaya diri untuk berbicara.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Menyediakan diskusi kelompok kecil, tanggapan tertulis, dan kesempatan berbicara secara bertahap.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'D',
        text: 'Menetapkan giliran presentasi bagi setiap siswa dan meminta mereka menyampaikan pendapat di depan kelas.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
    ],
    explanation:
      'Memberikan variasi moda partisipasi (kelompok kecil dan tertulis sebelum pleno) membangun keyakinan siswa secara aman.',
  },
  {
    id: 'diag-6',
    tag: 'Pilihan Bentuk Hasil Belajar',
    prompt:
      'Guru mengajarkan materi siklus air. Pada akhir pembelajaran, guru ingin mengetahui sejauh mana peserta didik memahami proses terjadinya hujan. Bentuk penilaian produk yang paling sesuai dengan diferensiasi adalah...',
    options: [
      {
        id: 'A',
        text: 'Memberi pilihan poster, diagram, model sederhana, atau uraian tertulis dengan kriteria penilaian yang sama.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'B',
        text: 'Meminta seluruh siswa menulis rangkuman tentang siklus air dengan jumlah paragraf yang telah ditentukan.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Meminta seluruh siswa menggambar siklus air dan memberi keterangan pada setiap tahap prosesnya.',
        score: 5,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Membebaskan siswa memilih bentuk karya tanpa menetapkan indikator pemahaman yang perlu ditunjukkan.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
    ],
    explanation:
      'Diferensiasi produk memberikan ragam format ekspresi namun tetap diikat oleh rubrik kompetensi yang jelas dan setara.',
  },
  {
    id: 'diag-7',
    tag: 'Minat dan Kreativitas dalam Menghasilkan Produk',
    prompt:
      'Guru mengajarkan materi tentang pelestarian lingkungan. Pada akhir pembelajaran, peserta didik diminta menunjukkan pemahamannya mengenai cara menjaga lingkungan. Bagaimana guru menerapkan diferensiasi produk?',
    options: [
      {
        id: 'A',
        text: 'Meminta seluruh siswa membuat poster kampanye lingkungan dengan tema dan format yang sama.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Membebaskan siswa membuat karya pilihan tanpa mengaitkannya dengan tujuan pembelajaran yang ditetapkan.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Menilai hasil karya terutama berdasarkan kerapian, kreativitas, dan bahan yang digunakan siswa.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Memberi pilihan video edukasi, poster, atau laporan tertulis dengan kriteria sesuai tujuan pembelajaran.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
    ],
    explanation:
      'Pilihan format unjuk kerja yang dihubungkan dengan tujuan pembelajaran memacu kreativitas tanpa mengorbankan asesmen inti.',
  },
  {
    id: 'diag-8',
    tag: 'Aksesibilitas Materi bagi Siswa dengan Hambatan Penglihatan',
    prompt:
      'Di kelas terdapat seorang peserta didik dengan hambatan penglihatan yang membutuhkan bantuan untuk mengakses materi pembelajaran. Guru akan mengajarkan materi tentang sistem tata surya menggunakan gambar dan diagram. Apa tindakan yang paling tepat?',
    options: [
      {
        id: 'A',
        text: 'Menggunakan gambar cetak yang sama sambil memberikan penjelasan lisan selama kegiatan pembelajaran berlangsung.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Menyediakan format aksesibel sesuai kebutuhan, deskripsi verbal, dan model taktil bila diperlukan.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'C',
        text: 'Meminta teman sebangku menjelaskan gambar dan mendampingi siswa selama mengerjakan tugas.',
        score: 5,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Mengganti materi tata surya dengan materi lebih sederhana agar dapat diikuti siswa tersebut.',
        score: 2,
        readinessWeight: 1.0,
        isBest: false,
      },
    ],
    explanation:
      'Aksesibilitas pembelajaran inklusif menjamin anak tetap mempelajari konsep utama melalui modifikasi media taktil dan deskripsi audio.',
  },
  {
    id: 'diag-9',
    tag: 'Aksesibilitas Komunikasi bagi Siswa dengan Hambatan Pendengaran',
    prompt:
      'Seorang guru memiliki peserta didik dengan hambatan pendengaran. Ketika guru menjelaskan materi secara lisan, peserta didik tersebut mengalami kesulitan memahami instruksi pembelajaran. Apa tindakan guru yang paling tepat?',
    options: [
      {
        id: 'A',
        text: 'Menggunakan media visual, instruksi tertulis, dan dukungan bahasa isyarat atau komunikasi yang sesuai.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'B',
        text: 'Mengulang penjelasan secara lisan dengan suara lebih keras selama siswa memperhatikan guru.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Meminta siswa duduk di depan kelas agar dapat melihat gerak bibir guru dengan jelas.',
        score: 5,
        readinessWeight: 1.5,
        isBest: false,
      },
      {
        id: 'D',
        text: 'Memberikan tugas tertulis terpisah agar siswa dapat menyelesaikan kegiatan tanpa mengikuti diskusi.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
    ],
    explanation:
      'Dukungan visual, teks tertulis terstruktur, dan isyarat memberi akses komunikasi yang bermartabat dan efektif bagi siswa tuna rungu.',
  },
  {
    id: 'diag-10',
    tag: 'Kebutuhan Struktur dan Rutinitas Belajar Siswa Autistik',
    prompt:
      'Guru memiliki peserta didik dengan spektrum autisme yang merasa kesulitan ketika terjadi perubahan kegiatan pembelajaran secara mendadak. Pada hari tersebut, guru berencana mengubah jadwal pembelajaran karena adanya kegiatan sekolah. Apa yang sebaiknya dilakukan guru?',
    options: [
      {
        id: 'A',
        text: 'Menjalankan perubahan jadwal tanpa pemberitahuan agar siswa terbiasa menghadapi kegiatan yang berbeda.',
        score: 2,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'B',
        text: 'Membebaskan siswa dari seluruh kegiatan agar tidak merasa terganggu oleh perubahan jadwal.',
        score: 4,
        readinessWeight: 1.0,
        isBest: false,
      },
      {
        id: 'C',
        text: 'Memberi tahu perubahan sebelumnya, memperbarui jadwal visual, dan menjelaskan urutan kegiatan baru.',
        score: 10,
        readinessWeight: 3.0,
        isBest: true,
      },
      {
        id: 'D',
        text: 'Menyampaikan perubahan setelah kegiatan dimulai dan meminta siswa mengikuti arahan seperti biasa.',
        score: 3,
        readinessWeight: 1.0,
        isBest: false,
      },
    ],
    explanation:
      'Pemberitahuan awal dan jadwal visual terstruktur memberikan kepastian dan keamanan emosional bagi siswa autistik.',
  },
];

// 2. TAHAP 3: 3 SKENARIO SIMULASI RESMI SBM (Halaman 7-15)
export interface SbmSimulationScenario {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  totalStudents: number;
  schoolContext: string;
  studentBreakdown: {
    group: string;
    count: number;
    description: string;
  }[];
  challenge: string;
  options: {
    code: string;
    title: string;
    score: number;
    category: string;
    description: string;
    feedback: string;
  }[];
}

export const SBM_SIMULATION_SCENARIOS: SbmSimulationScenario[] = [
  {
    id: 'simulasi-pecahan',
    title: 'Simulasi 1: Membandingkan Nilai Pecahan',
    subject: 'Matematika',
    gradeLevel: 'Fase B / Kelas IV',
    totalStudents: 28,
    schoolContext:
      'Di kelas terdapat 28 siswa. Berdasarkan asesmen awal selama lima menit, guru menemukan perbedaan kemampuan dalam memahami pembilang, penyebut, dan hubungan nilai antarpecahan.',
    studentBreakdown: [
      {
        group: 'Kelompok Perlu Bimbingan',
        count: 8,
        description: 'Masih menganggap 1/4 lebih besar dari 1/2 karena angka 4 lebih besar dari 2. Membutuhkan benda konkret untuk memahami besar bagian pecahan.',
      },
      {
        group: 'Kelompok Cakap',
        count: 14,
        description: 'Sudah memahami pecahan sederhana melalui gambar arsiran, tetapi masih membutuhkan latihan membandingkan pecahan dan menjelaskan alasannya.',
      },
      {
        group: 'Kelompok Mahir',
        count: 6,
        description: 'Cepat menyelesaikan soal berbasis gambar dan mulai membutuhkan tantangan berupa soal cerita kontekstual.',
      },
    ],
    challenge:
      'Guru perlu merancang kegiatan inti selama 45 menit agar siswa memperoleh aktivitas dan pendampingan sesuai kesiapan belajarnya tanpa ada kelompok yang tertinggal atau merasa kurang tertantang.',
    options: [
      {
        code: 'A',
        title: 'Pengelompokan Berbasis Kesiapan dengan Paket Belajar Bertingkat',
        score: 4.0,
        category: 'Sangat Sesuai',
        description:
          'Guru membagi siswa ke dalam tiga kelompok berdasarkan asesmen awal: kelompok 1 memakai kertas lipat pecahan bersama guru, kelompok 2 memakai kartu batang pecahan visual, dan kelompok 3 menyelesaikan soal cerita kontekstual pembagian kue.',
        feedback:
          'Rancangan ini memiliki kekuatan dalam menyesuaikan media dan tingkat kesulitan dengan kesiapan awal siswa. Namun pengelompokan yang kaku tanpa dievaluasi di tengah kegiatan berpotensi kurang responsif.',
      },
      {
        code: 'B',
        title: 'Pembelajaran Bertahap dengan Pengelompokan Fleksibel (Rekomendasi Utama)',
        score: 4.5,
        category: 'Sangat Sesuai',
        description:
          'Guru memulai dengan demonstrasi model pecahan bersama seluruh kelas, lalu siswa berlatih di kelompok kesiapan. Di tengah kegiatan, guru melakukan pemeriksaan pemahaman singkat untuk menyesuaikan kembali bentuk pendampingan atau tantangan.',
        feedback:
          'Keunggulannya terletak pada fleksibilitas pendampingan berdasarkan perkembangan riil siswa di tengah proses belajar, bukan hanya berpatokan pada skor awal.',
      },
      {
        code: 'C',
        title: 'Pembelajaran Berbasis Pilihan Bebas Siswa',
        score: 3.5,
        category: 'Cukup Sesuai',
        description:
          'Guru menyediakan 3 pilihan media (kertas lipat, kartu batang, soal cerita) dan membebaskan siswa memilih sendiri aktivitas yang diinginkan.',
        feedback:
          'Rancangan ini memberi otonomi, namun kebebasan memilih tanpa bimbingan guru berisiko membuat siswa yang miskonsepsi memilih aktivitas yang kurang tepat bagi pemulihan pemahamannya.',
      },
    ],
  },
  {
    id: 'simulasi-pesisir',
    title: 'Simulasi 2: Kegiatan Ekonomi Masyarakat Pesisir & Kondisi Geografis',
    subject: 'Ilmu Pengetahuan Sosial (IPS/IPAS)',
    gradeLevel: 'Fase C / Kelas V',
    totalStudents: 34,
    schoolContext:
      'Sekolah berada di kawasan pesisir. Sebagian orang tua bekerja sebagai nelayan, pedagang ikan, atau buruh pengolahan laut. Tersedia papan tulis, kartu gambar, kertas plano, dan proyektor terbatas tanpa koneksi internet.',
    studentBreakdown: [
      {
        group: 'Kelompok Perlu Bimbingan',
        count: 10,
        description: 'Belum memahami istilah ekonomi pesisir, kesulitan membaca teks panjang, dan belum bisa menghubungkan kondisi geografis dengan pekerjaan. Membutuhkan kartu kata bergambar dan kalimat rumpang.',
      },
      {
        group: 'Kelompok Cakap',
        count: 16,
        description: 'Sudah mengenal contoh pekerjaan, tetapi belum lancar menjelaskan sebab-akibat. Membutuhkan tabel relasi.',
      },
      {
        group: 'Kelompok Mahir',
        count: 8,
        description: 'Sudah memahami konsep dasar dan mampu menganalisis perbandingan dampak ekonomi.',
      },
    ],
    challenge:
      'Guru perlu merancang kegiatan inti 45 menit agar semua siswa memperoleh aktivitas dan pendampingan sesuai kesiapan belajarnya, sekaligus tetap ada penguatan konsep bersama.',
    options: [
      {
        code: 'A',
        title: 'Stasiun Pesisir Fleksibel dengan Cek Pemahaman di Tengah Kegiatan',
        score: 5.0,
        category: 'Sangat Sesuai',
        description:
          '10 menit penguatan konsep bersama peta sederhana; 15 menit kegiatan stasiun bertingkat (kartu rumpang, tabel sebab-akibat, analisis kasus); 10 menit cek pemahaman satu kalimat; 10 menit penyesuaian bantuan.',
        feedback:
          'Rancangan paling ideal! Menggabungkan penguatan konsep bersama, penugasan bertingkat, dan pemeriksaan pemahaman formatif di tengah pembelajaran.',
      },
      {
        code: 'B',
        title: 'Proyek Mini Bertingkat Tanpa Cek Kemajuan',
        score: 3.5,
        category: 'Cukup Sesuai',
        description:
          'Siswa dibagi 3 kelompok membuat poster mini dengan tuntutan berbeda: kalimat rumpang bergambar, poster penjelasan 3 pekerjaan, dan poster komparasi dampak.',
        feedback:
          'Diferensiasi penugasan cukup baik, namun ketiadaan cek pemahaman formatif di tengah jalan membuat guru sulit mendeteksi siswa yang mengalami hambatan sebelum jam pelajaran berakhir.',
      },
      {
        code: 'C',
        title: 'Ceramah Seragam Berdasarkan Nomor Absen',
        score: 1.5,
        category: 'Tidak Sesuai',
        description:
          'Guru memberi ceramah 30 menit ke seluruh siswa dan membagi kelompok berdasarkan nomor urut absen dengan lembar kerja yang sama.',
        feedback:
          'Tidak memenuhi prinsip pembelajaran berdiferensiasi. Kelompok bimbingan tertinggal dan kelompok mahir kehilangan kesempatan eksplorasi bernalar kritis.',
      },
    ],
  },
  {
    id: 'simulasi-dinamika-musik',
    title: 'Simulasi 3: Menyusun Aransemen Ritmis Sederhana Lagu Daerah',
    subject: 'Seni Musik & Kolaborasi Kelas',
    gradeLevel: 'Fase B / Kelas IV',
    totalStudents: 26,
    schoolContext:
      'Sekolah memiliki alat musik terbatas (tamborin, marakas, kendang kecil, body percussion). Dinamika sosial kelas sangat menonjol: ada siswa sangat dominan, siswa pemalu, dan siswa yang menolak kerja kelompok.',
    studentBreakdown: [
      {
        group: 'Siswa Menolak Kelompok / Pemalu',
        count: 4,
        description: '2 siswa sangat pemalu, 1 siswa berkonflik, 1 siswa lebih nyaman sendiri.',
      },
      {
        group: 'Siswa Sangat Aktif & Dominan',
        count: 6,
        description: 'Cepat mengambil alat, sering mengatur teman, dan cenderung mendominasi kegiatan.',
      },
      {
        group: 'Siswa Pasif / Pendiam',
        count: 5,
        description: 'Cenderung diam dan mudah tersisih bila dinamika kelompok tidak diatur secara terstruktur.',
      },
    ],
    challenge:
      'Guru perlu merancang kegiatan inti 45 menit agar semua siswa memperoleh aktivitas sesuai kesiapan akademik dan sosial-emosionalnya, memastikan semua siswa memiliki peran aman dan bertanggung jawab.',
    options: [
      {
        code: 'A',
        title: 'Kelompok Tetap Berdasarkan Kemampuan & LKS Bertingkat',
        score: 3.0,
        category: 'Cukup Sesuai',
        description:
          'Penjelasan klasikal lalu siswa dibagi berdasarkan kemampuan akademik musik. Tugas di dalam kelompok diserahkan bebas kepada siswa.',
        feedback:
          'Memperhatikan aspek akademis musik, namun mengabaikan dinamika sosial sehingga siswa dominan tetap menguasai kelompok dan siswa pemalu makin tersisih.',
      },
      {
        code: 'B',
        title: 'Kelompok Heterogen dengan Peran Bergilir & Cek Pemahaman Aman',
        score: 5.0,
        category: 'Sangat Sesuai',
        description:
          'Mini-lesson 8 menit, lalu kelompok heterogen 4-5 orang dengan kartu peran bergilir (penjaga tempo, pencatat pola, pengatur giliran). Siswa pemalu diberi peran aman terlebih dahulu.',
        feedback:
          'Solusi pedagogis luar biasa! Mengelola aspek sosial-emosional sekaligus kompetensi musik ritmis dengan struktur peran yang adil bagi seluruh anak.',
      },
      {
        code: 'C',
        title: 'Menu Tugas Bebas & Bebas Memilih Kelompok',
        score: 2.0,
        category: 'Kurang Sesuai',
        description:
          'Siswa bebas memilih teman kelompok dan bebas memilih jenis tugas aransemen ritme.',
        feedback:
          'Kebebasan memilih tanpa pengaturan sosial berisiko memperkuat klik pertemanan (eksklusivitas), memperparah pengucilan siswa pasif, dan siswa pemalu semakin terisolasi.',
      },
    ],
  },
  {
    "id": "sim-4",
    "title": "Menulis Laporan Hasil Pengamatan Lingkungan Sekolah",
    "subject": "Bahasa Indonesia",
    "gradeLevel": "Kelas V (Dasar & Menengah)",
    "totalStudents": 30,
    "schoolContext": "Sekolah di kawasan padat penduduk, proyektor tidak dapat dipakai. Guru perlu merancang kegiatan 45 menit agar siswa memperoleh aktivitas sesuai kesiapan akademik dan sosial, miskonsepsi siswa B tertangani, akomodasi siswa M, N, D, R terpenuhi, siswa dominan terkelola, dan bukti individu terhimpun.",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "10 siswa: belum membedakan laporan dan cerita, kalimat masih umum, kosakata rincian terbatas. Catatan: Siswa M (huruf besar), Siswa N (checklist bertahap), Siswa D (sering absen), Siswa B (miskonsepsi cerita)."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "17 siswa: struktur cukup, tetapi rincian sedikit dan belum lancar merevisi. Siswa P, A, L pendiam, Siswa R bahasa Indonesia terbatas."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "7 siswa: ide kaya, organisasi paragraf belum konsisten. Siswa F dan S dominan, Siswa K cemas/mudah tersinggung, Siswa T cemas tampil."
        }
    ],
    "challenge": "Bagaimana rancangan pembelajaran yang paling efektif mengakomodasi keberagaman kesiapan dan dinamika sosial kelas tersebut?",
    "options": [
        {
            "code": "A",
            "title": "Rotasi Stasiun dengan Kelompok Fleksibel, Kartu Peran, dan Cek Pemahaman",
            "score": 4.5,
            "category": "Sangat Sesuai",
            "description": "Mini-lesson 8 menit, pembagian kelompok heterogen sosiometri dengan kartu peran bergilir (pembaca, pencatat, penjaga waktu, penyaji). Siswa T pencatat awal, K checklist pribadi, F & S dipisah. Siswa M contoh teks huruf besar, N checklist bertahap, D ringkasan, R kartu kata bergambar. Kelompok bimbingan kalimat rumpang, cakap revisi kalimat umum, mahir susun paragraf & menyunting. Cek pemahaman menit ke-25 dan mini-konferensi 5 menit.",
            "feedback": "Sangat sesuai (Skor 4.5/5). Menggabungkan penguatan konsep, diferensiasi akademik, dinamika sosial terstruktur, akomodasi spesifik, dan cek pemahaman berkala."
        },
        {
            "code": "B",
            "title": "Kontrak Belajar Mandiri Berjenjang dengan Konferensi Guru dan Buddy Terpilih",
            "score": 4.0,
            "category": "Sangat Sesuai",
            "description": "Anchor chart 8 menit ciri laporan pengamatan. Kontrak berjenjang: jalur A kartu gambar & rumpang, jalur B revisi 3 kalimat, jalur C susun 2 paragraf & checklist. Siswa T dan K bekerja mandiri dengan partner suportif terpilih. F dan S menjadi pemeriksa checklist teman. M teks huruf besar, N tanda centang, D ringkasan & tugas susulan. Konferensi 3 menit dan exit ticket menit ke-30.",
            "feedback": "Sangat sesuai (Skor 4.0/5). Menekankan akuntabilitas individu, rasa aman siswa cemas, dan jalur akomodasi jelas. Tantangannya guru harus mengelola kontrak dan konferensi individual secara cepat."
        },
        {
            "code": "C",
            "title": "Proyek Kelompok Bebas dengan Pilihan Produk dan Tutor Sebaya",
            "score": 2.0,
            "category": "Kurang Sesuai",
            "description": "Penjelasan 10 menit, 3 pilihan produk bebas dan kelompok bebas. Siswa F dan S tutor sebaya bebas. Siswa T bekerja sendiri tanpa presentasi. Kelompok selesai menampilkan hasil, siswa menulis refleksi.",
            "feedback": "Kurang sesuai (Skor 2.0/5). Pemilihan kelompok bebas berisiko memperkuat dominasi siswa vokal dan menyisihkan siswa pendiam. Bantuan guru pasif (menunggu siswa bertanya) sehingga miskonsepsi tidak terdeteksi dini."
        }
    ]
},
  {
    "id": "sim-5",
    "title": "Musyawarah dan Menghargai Perbedaan Pendapat",
    "subject": "Pendidikan Pancasila",
    "gradeLevel": "Kelas V/VI (Dasar & Menengah)",
    "totalStudents": 30,
    "schoolContext": "Tema musyawarah untuk menentukan tema mading kelas. Terdapat dinamika konflik: siswa K dominan dan sering memotong pembicaraan, siswa T pernah berkonflik dengan K, siswa pendiam (N, D, P) rentan tidak bersuara.",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "9 siswa: ragu menyampaikan pendapat, belum paham alur musyawarah dan cara memberi alasan logis."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "18 siswa: mampu memilih opsi dan memberi alasan sederhana, tetapi belum terbiasa menanggapi pendapat yang berbeda secara santun."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "7 siswa: argumentasi kuat dan aktif, namun cenderung memaksakan pendapat kelompoknya."
        }
    ],
    "challenge": "Bagaimana guru mengelola musyawarah agar adil, tidak didominasi segelintir siswa, dan melatih penalaran kritis seluruh peserta didik?",
    "options": [
        {
            "code": "A",
            "title": "Simulasi Dewan Kelas dengan Kelompok Heterogen, Kartu Peran, dan Cek Pemahaman",
            "score": 4.5,
            "category": "Sangat Sesuai",
            "description": "Mini-lesson 8 menit aturan musyawarah dan kalimat tanggapan santun. Simulasi 4 dewan kelas heterogen dengan kartu peran bergilir: pemimpin, pencatat argumen, penjaga waktu, dan penyaji. Siswa K dan T di dewan terpisah. Format lembar musyawarah berjenjang: jalur A kalimat rumpang persetujuan, jalur B tanggapan pro-kontra, jalur C sintesis alternatif solusi. Cek pemahaman menit ke-25.",
            "feedback": "Sangat sesuai (Skor 4.5/5). Memisahkan siswa berkonflik, menjamin peran setiap peserta didik melalui kartu peran terstruktur, serta menyediakan scaffolding berpikir kritis."
        },
        {
            "code": "B",
            "title": "Musyawarah Berjenjang dengan Fishbowl Discussion dan Exit Ticket Individu",
            "score": 4.0,
            "category": "Sangat Sesuai",
            "description": "Pembagian kelompok minat tema. Diskusi lingkaran dalam (fishbowl) secara bergantian dengan kursi kosong untuk tanggapan audiens luar. Siswa mencatat ringkasan argumen teman di lembar kerja terpandu dan mengumpulkan exit ticket penilaian alasan terbaik.",
            "feedback": "Sesuai (Skor 4.0/5). Memberikan struktur visual yang menarik, tetapi rotasi kursi fishbowl memerlukan disiplin kelas tinggi agar siswa di lingkaran luar tetap aktif mencatat."
        },
        {
            "code": "C",
            "title": "Debat Terbuka dan Pemungutan Suara Mayoritas (Voting Cepat)",
            "score": 1.5,
            "category": "Kurang Sesuai",
            "description": "Guru membuka forum debat bebas antar kubu tema mading, dilanjutkan voting cepat dengan angkat tangan terbanyak tanpa refleksi alasan minoritas.",
            "feedback": "Tidak sesuai (Skor 1.5/5). Mengabaikan esensi musyawarah mufakat, menimbulkan tirani mayoritas, dan memperparah ketimpangan dominasi siswa vokal terhadap siswa pendiam."
        }
    ]
},
  {
    "id": "sim-ink-1",
    "title": "Penjumlahan & Pengurangan Bilangan Sampai 100 di Kelas Inklusi",
    "subject": "Matematika",
    "gradeLevel": "Kelas Rendah Inklusi",
    "totalStudents": 30,
    "schoolContext": "Kelas inklusi dengan 28 siswa reguler dan beberapa siswa kebutuhan khusus: Siswa B (ADHD/mudah terdistraksi), Siswa N (hambatan bicara/wicara), Siswa R (lambat belajar/slow learner dengan huruf besar), serta 6 siswa cepat/mahir.",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "Siswa R (slow learner butuh benda konkret), Siswa B (ADHD butuh peran aktif & timer), Siswa N (wicara butuh kartu visual/tulis), serta 8 siswa belum lancar nilai tempat."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "14 siswa: mampu berhitung penjumlahan dasar dengan bantuan garis bilangan atau blok puluhan."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "6 siswa mahir: cepat menghitung mental dan memerlukan tantangan soal cerita kontekstual tingkat lanjut."
        }
    ],
    "challenge": "Strategi diferensiasi proses dan produk apa yang paling tepat diterapkan agar anak berkebutuhan khusus terfasilitasi tanpa menghambat anak mahir?",
    "options": [
        {
            "code": "A",
            "title": "Stasiun Aktivitas Berjenjang dengan Media Konkret, Kartu Komunikasi Visual, dan Peran Penjaga Waktu",
            "score": 4.8,
            "category": "Sangat Sesuai",
            "description": "Stasiun 1: manipulatif blok dienes & kartu angka rumpang (Siswa R & bimbingan). Stasiun 2: permainan belanja pasar kelas (Siswa B diberi peran kasir/penjaga waktu fisik). Stasiun 3: teka-teki logika cerita (mahir). Siswa N menyampaikan jawaban dengan kartu bilangan bergambar. Cek pemahaman berkala menit ke-24.",
            "feedback": "Sangat optimal (Skor 4.8/5). Memadukan Universal Design for Learning (UDL): multi-representasi media, keterlibatan aktif siswa ADHD, dan ekspresi non-verbal bagi siswa wicara."
        },
        {
            "code": "B",
            "title": "Pengelompokan Homogen Berdasarkan Kemampuan Akademik Murni",
            "score": 2.5,
            "category": "Kurang Sesuai",
            "description": "Siswa dipisah menjadi kelompok ABK di pojok kelas dengan guru pendamping khusus, kelompok reguler di tengah, dan kelompok mahir di baris depan dengan latihan mandiri.",
            "feedback": "Kurang tepat (Skor 2.5/5). Cenderung melakukan segregasi terselubung di dalam kelas inklusi dan mengurangi interaksi sosial yang sehat antar siswa."
        },
        {
            "code": "C",
            "title": "Instruksi Klasikal Sama dengan Waktu Tambahan untuk Siswa Lambat",
            "score": 1.5,
            "category": "Kurang Sesuai",
            "description": "Guru menerangkan cara bersusun di papan tulis, seluruh siswa mengerjakan lembar kerja yang sama. Siswa berkebutuhan khusus hanya diberi tambahan waktu 20 menit saat istirahat.",
            "feedback": "Tidak sesuai (Skor 1.5/5). Mengabaikan kebutuhan modalitas belajar konkret dan membebani siswa tanpa penyesuaian strategi pedagogis yang bermakna."
        }
    ]
},
  {
    "id": "sim-ink-2",
    "title": "Menulis Paragraf Deskripsi Ruang Kelas Impian",
    "subject": "Bahasa Indonesia",
    "gradeLevel": "Kelas Inklusi",
    "totalStudents": 30,
    "schoolContext": "Siswa diminta menulis deskripsi rinci. Di kelas terdapat Siswa H (hambatan motorik halus/kesulitan memegang pensil lama), Siswa F (hambatan atensi), dan Siswa M (kecemasan tinggi saat bicara di depan umum).",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "Siswa H (butuh opsi ketik digital/kartu tempel/rekaman suara), Siswa F (instruksi 2 langkah & timer visual), 9 siswa perlu kosakata sensorik terpandu."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "15 siswa: mampu menyusun 3-4 kalimat sederhana namun belum menggunakan kata sifat rincian (panca indera)."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "6 siswa: mampu menyusun deskripsi imajinatif dengan variasi konjungsi dan kosakata kaya."
        }
    ],
    "challenge": "Bagaimana bentuk diferensiasi produk dan proses yang menjamin Siswa H, F, dan M tetap mencapai tujuan kompetensi deskripsi?",
    "options": [
        {
            "code": "A",
            "title": "Variasi Moda Ekspresi (Tulis, Tempel Frasa, atau Rekaman Suara) dengan Rubrik Deskripsi Tunggal",
            "score": 4.8,
            "category": "Sangat Sesuai",
            "description": "Siswa H boleh menyusun deskripsi menggunakan kartu frasa bergambar atau rekaman voice note; Siswa M mempresentasikan dalam kelompok kecil 3 orang; Siswa F menggunakan panduan centang per kalimat. Semua dinilai berdasarkan ada tidaknya rincian indrawi pada rubrik yang sama.",
            "feedback": "Sangat sesuai (Skor 4.8/5). Esensi kompetensi mendeskripsikan tetap terukur adil tanpa diskriminasi terhadap hambatan fisik/motorik siswa."
        },
        {
            "code": "B",
            "title": "Mewajibkan Seluruh Siswa Menulis Tangan Minimal 2 Halaman Rapi",
            "score": 1.5,
            "category": "Kurang Sesuai",
            "description": "Menilai kemampuan deskripsi dari kerapian tulisan tangan dan panjang paragraf di buku bergaris.",
            "feedback": "Tidak adil (Skor 1.5/5). Mengacaukan penilaian kompetensi bahasa dengan hambatan disgrafia/motorik halus peserta didik."
        },
        {
            "code": "C",
            "title": "Meminta Siswa H Cukup Menggambar Tanpa Menjelaskan Deskripsinya",
            "score": 2.0,
            "category": "Kurang Sesuai",
            "description": "Siswa H dibebaskan dari menulis atau bercerita dan hanya diminta mewarnai gambar kelas.",
            "feedback": "Kurang sesuai (Skor 2.0/5). Menurunkan standar ekspektasi pembelajaran secara sepihak tanpa memberikan akses alternatif untuk menunjukkan kemampuan berbahasa."
        }
    ]
},
  {
    "id": "sim-ink-3",
    "title": "Bagian Tumbuhan dan Fungsinya Tanpa Proyektor",
    "subject": "IPAS",
    "gradeLevel": "Kelas IV Inklusi",
    "totalStudents": 30,
    "schoolContext": "Sekolah tidak memiliki proyektor, halaman sekolah kecil dengan tanaman pot. Terdapat Siswa A (low vision/penglihatan terbatas) dan Siswa D (hambatan pendengaran ringan/butuh tatap muka & artikulasi jelas).",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "Siswa A (butuh spesimen asli berakar/daun taktil), Siswa D (butuh kartu istilah visual & posisi duduk dekat guru), 8 siswa belum paham fungsi xilem/akar."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "16 siswa: paham bentuk fisik daun dan bunga tetapi belum mengaitkan struktur dengan fungsinya."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "6 siswa: siap menginvestigasi adaptasi bentuk daun terhadap fotosintesis."
        }
    ],
    "challenge": "Bagaimana guru memanfaatkan lingkungan sekitar secara taktil dan multisensori untuk mengakomodasi seluruh siswa?",
    "options": [
        {
            "code": "A",
            "title": "Eksplorasi Spesimen Tumbuhan Riil Multisensori Taktil dengan Kartu Istilah Huruf Besar",
            "score": 4.9,
            "category": "Sangat Sesuai",
            "description": "Guru membawa spesimen tumbuhan asli (daun berduri, halus, basah, berakar serabut & tunggang). Siswa A meraba tekstur dan membaui spesimen; Siswa D duduk di depan menghadap guru dengan kartu istilah visual berlabel jelas. Diskusi kelompok saling melengkapi pengamatan rabaan dan visual.",
            "feedback": "Sangat optimal (Skor 4.9/5). Pemanfaatan media konkret alami mengatasi ketiadaan proyektor sekaligus menjadi media taktil ideal bagi siswa low vision."
        },
        {
            "code": "B",
            "title": "Membacakan Buku Teks Secara Dikte Tanpa Menghadirkan Tanaman Asli",
            "score": 1.5,
            "category": "Kurang Sesuai",
            "description": "Guru mendiktekan fungsi akar dan daun secara lisan berulang-ulang di depan kelas.",
            "feedback": "Sangat tidak sesuai (Skor 1.5/5). Metode ceramah murni menyulitkan siswa hambatan pendengaran dan abstrak bagi seluruh siswa."
        },
        {
            "code": "C",
            "title": "Menugaskan Siswa Membeli Tanaman Sendiri Tanpa Panduan Pengamatan",
            "score": 2.0,
            "category": "Kurang Sesuai",
            "description": "Siswa diminta membawa tanaman hias mahal dari rumah masing-masing tanpa ada lembar kerja pemandu.",
            "feedback": "Kurang sesuai (Skor 2.0/5). Membebani orang tua secara ekonomi tanpa jaminan kegiatan belajar yang terstruktur."
        }
    ]
},
  {
    "id": "sim-ink-4",
    "title": "Gerak Lokomotor & Keseimbangan di Lapangan Terbuka",
    "subject": "PJOK",
    "gradeLevel": "Kelas V Inklusi",
    "totalStudents": 30,
    "schoolContext": "Praktik berjalan di atas garis lurus, melompat rintangan, dan keseimbangan satu kaki. Siswa S memiliki hemiparesis ringan (kelemahan pada satu sisi tubuh) dan 5 siswa memiliki kebugaran fisik rendah.",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "Siswa S (butuh penyesuaian rintangan rendah & pegangan stabil), 5 siswa kebugaran rendah butuh interval istirahat."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "18 siswa: mampu melompat dan menjaga keseimbangan dengan kecepatan standar."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "6 siswa mahir: lincah dan membutuhkan variasi rute halang rintang dinamis."
        }
    ],
    "challenge": "Bagaimana merancang sirkuit aktivitas fisik yang aman, inklusif, dan menantang bagi seluruh tingkat mobilitas?",
    "options": [
        {
            "code": "A",
            "title": "Sirkuit Berjenjang 3 Jalur dengan Variasi Ketinggian dan Pilihan Dukungan Keseimbangan",
            "score": 4.8,
            "category": "Sangat Sesuai",
            "description": "Jalur 1 (Aksesibel): garis lebar di lantai dengan balok titian rendah bersebelahan tiang pegangan (Siswa S & penguatan). Jalur 2: rintangan kerucut sedang. Jalur 3: kombinasi lompat zig-zag berirama (mahir). Siswa saling mencatat capaian pribadi tanpa kompetisi menjatuhkan.",
            "feedback": "Sangat sesuai (Skor 4.8/5). Menghindari eksklusi (Siswa S tidak hanya menjadi penonton di pinggir lapangan), melainkan aktif bergerak sesuai kapasitas biomekanik tubuhnya."
        },
        {
            "code": "B",
            "title": "Meminta Siswa S Menjadi Wasit Pencatat Waktu Saja",
            "score": 2.0,
            "category": "Kurang Sesuai",
            "description": "Siswa S duduk di bangku wasit memegang stopwatch sementara teman-temannya berlatih fisik.",
            "feedback": "Kurang tepat (Skor 2.0/5). Menafikan hak gerak fisik anak berkebutuhan khusus dalam pembelajaran PJOK."
        },
        {
            "code": "C",
            "title": "Menyeragamkan Ketinggian Lompatan 50 cm untuk Seluruh Siswa Tanpa Terkecuali",
            "score": 1.0,
            "category": "Kurang Sesuai",
            "description": "Seluruh siswa wajib melewati rintangan tinggi yang sama demi kedisiplinan.",
            "feedback": "Berbahaya (Skor 1.0/5). Berisiko tinggi mencederai siswa dengan keterbatasan gerak dan merusak motivasi intrinsik berolahraga."
        }
    ]
},
  {
    "id": "sim-ink-5",
    "title": "Musyawarah Inklusif Tata Tertib Kelas Bersama",
    "subject": "Pendidikan Pancasila",
    "gradeLevel": "Kelas VI Inklusi",
    "totalStudents": 30,
    "schoolContext": "Menyepakati kesepakatan kelas yang ramah bagi semua. Siswa N sangat cemas bicara di depan umum, Siswa D sering absen, dan Siswa P sangat pendiam.",
    "studentBreakdown": [
        {
            "group": "Perlu Bimbingan & Akomodasi Khusus",
            "count": 10,
            "description": "Siswa N, D, P butuh media penyampaian gagasan non-verbal (kartu harapan, papan tempel post-it anonim)."
        },
        {
            "group": "Cakap / Berkembang",
            "count": 14,
            "description": "19 siswa: mampu berdiskusi sopan dalam kelompok kecil tetapi belum peka kebutuhan teman ABK."
        },
        {
            "group": "Mahir & Pengayaan",
            "count": 6,
            "description": "8 siswa vokal: aktif memberi masukan tata tertib namun cenderung berfokus pada aturan disiplin sanksi."
        }
    ],
    "challenge": "Bagaimana memastikan kesepakatan kelas mencerminkan suara seluruh siswa termasuk yang pendiam dan cemas?",
    "options": [
        {
            "code": "A",
            "title": "Musyawarah Silent Conversation (Papan Suara Post-It) Dilanjutkan Sidang Pleno Terbimbing",
            "score": 4.9,
            "category": "Sangat Sesuai",
            "description": "Setiap siswa menuliskan harapan kelas pada kartu warna-warni secara hening tanpa rasa takut dihakimi (Siswa N, D, P berani menyuarakan isi hati). Kartu dikelompokkan bersama di papan plano, lalu dibahas bersama dengan peran perwakilan bergilir yang inklusif.",
            "feedback": "Sangat optimal (Skor 4.9/5). Pendekatan Silent Conversation meruntuhkan hambatan kecemasan sosial dan memberikan ruang demokratis yang setara bagi setiap anak."
        },
        {
            "code": "B",
            "title": "Menunjuk Hanya Siswa yang Duduk di Depan untuk Berbicara Menggunakan Mikrofon",
            "score": 2.0,
            "category": "Kurang Sesuai",
            "description": "Guru hanya menunjuk siswa yang vokal untuk mewakili seluruh isi kesepakatan kelas.",
            "feedback": "Kurang bijak (Skor 2.0/5). Membungkam siswa yang memiliki kecemasan sosial dan membatasi keragaman perspektif kelas."
        },
        {
            "code": "C",
            "title": "Guru Menuliskan Tata Tertib Sepihak dan Meminta Siswa Menandatangani",
            "score": 1.0,
            "category": "Kurang Sesuai",
            "description": "Guru membuat seluruh peraturan di rumah, menempelnya di dinding, dan menghukum yang melanggar.",
            "feedback": "Tidak mendidik (Skor 1.0/5). Tidak melatih keterampilan musyawarah, kepemilikan komitmen bersama, maupun empati kelas inklusif."
        }
    ]
}
];

// 3. TAHAP 5: BANK EVALUASI BERTINGKAT DUA KATEGORI RESMI SBM (Halaman 16-62)
export const SBM_EVALUATION_DATA = sbmJson;
