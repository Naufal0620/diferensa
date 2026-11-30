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
];

// 3. TAHAP 5: BANK EVALUASI BERTINGKAT DUA KATEGORI RESMI SBM (Halaman 16-62)
export const SBM_EVALUATION_DATA = sbmJson;
