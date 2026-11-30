import type {
  EvaluationTopicId,
  InclusiveAccommodationOption,
  InclusiveNeedGuide,
  TieredQuestion,
} from '../types/diferensa';

export interface FormatOptionDetail {
  id: string;
  label: string;
  summary: string;
  sdExample: string;
}

export const KONTEN_FORMAT_OPTIONS: FormatOptionDetail[] = [
  {
    id: 'teks',
    label: 'Materi berupa teks atau bacaan',
    summary:
      'Teks bacaan disusun bertingkat (kalimat pendek berilustrasi hingga bacaan pengayaan) dengan kosakata yang akrab bagi peserta didik.',
    sdExample: 'Fase A (Kelas 2) Bahasa Indonesia: Fabel dalam 3 versi panjang paragraf.',
  },
  {
    id: 'gambar',
    label: 'Materi berupa gambar dan infografis',
    summary:
      'Diagram alur berwarna, kartu gambar berseri, dan peta visual membantu siswa menangkap inti konsep dalam sekali pandang.',
    sdExample: 'Fase B (Kelas 4) IPAS: Poster tahapan metamorfosis kupu-kupu berlabel jelas.',
  },
  {
    id: 'video',
    label: 'Materi berupa video pembelajaran',
    summary:
      'Video animasi atau demonstrasi berdurasi 2–4 menit dilengkapi teks penjelas agar siswa dapat memutar ulang bagian penting.',
    sdExample: 'Fase C (Kelas 5) Matematika: Video singkat pembuktian volume kubus satuan.',
  },
  {
    id: 'audio',
    label: 'Materi berupa audio atau penjelasan suara',
    summary:
      'Rekaman suara guru yang ramah anak, lagu pengingat konsep, atau cerita lisan bagi siswa dengan kekuatan auditori dan pembaca pemula.',
    sdExample: 'Fase A (Kelas 1): Rekaman cerita suku kata yang dapat diputar di pojok dengar.',
  },
  {
    id: 'kompleksitas',
    label: 'Materi dengan tingkat kompleksitas yang dapat disesuaikan',
    summary:
      'Materi inti yang sama dikemas dalam tingkat tantangan bertahap: konsep dasar konkret, latihan terstruktur, hingga pengayaan analitis.',
    sdExample: 'Fase B (Kelas 3) Matematika: Soal penjumlahan dengan balok satuan hingga soal cerita.',
  },
];

export const PROSES_ACTIVITY_OPTIONS: FormatOptionDetail[] = [
  {
    id: 'individu',
    label: 'Belajar secara individu',
    summary:
      'Siswa berlatih mandiri sesuai tempo masing-masing menggunakan lembar panduan langkah demi langkah atau kartu tantangan pribadi.',
    sdExample: 'Membaca senyap teks berjenjang selama 10 menit sesuai pilihan kartu level.',
  },
  {
    id: 'kelompok',
    label: 'Belajar secara berkelompok',
    summary:
      'Kelompok kecil dinamis (3–4 siswa) saling membantu memahami konsep dengan pembagian peran jelas seperti pembaca, pencatat, dan penyaji.',
    sdExample: 'Kelompok eksplorasi sifat magnet menggunakan benda sekitar kelas.',
  },
  {
    id: 'diskusi',
    label: 'Diskusi dan tanya jawab',
    summary:
      'Diskusi berpasangan (Think-Pair-Share) atau tanya jawab terbimbing agar siswa berani mengemukakan alasan dengan bahasanya sendiri.',
    sdExample: 'Berpasangan mendiskusikan mengapa pecahan 1/2 dan 2/4 bernilai sama.',
  },
  {
    id: 'eksperimen',
    label: 'Praktik atau eksperimen sederhana',
    summary:
      'Aktivitas menyentuh dan mencoba langsung benda konkret untuk membuktikan konsep sains maupun matematika secara nyata.',
    sdExample: 'Percobaan perubahan wujud es batu dan pengamatan dengan kaca pembesar.',
  },
  {
    id: 'permainan',
    label: 'Permainan edukatif',
    summary:
      'Kartu pencocokan konsep, ular tangga berhitung, atau kuis papan kelompok yang membuat peserta didik antusias tanpa merasa tertekan.',
    sdExample: 'Permainan kartu domino pecahan senilai atau tebak kata baku.',
  },
  {
    id: 'media-interaktif',
    label: 'Kegiatan menggunakan media interaktif',
    summary:
      'Memanfaatkan simulasi digital, papan geser interaktif, atau kuis visual di tablet kelas secara bergilir pada stasiun belajar.',
    sdExample: 'Stasiun tablet untuk menyusun simulasi rantai makanan sawah.',
  },
];

export const PRODUK_OUTPUT_OPTIONS: FormatOptionDetail[] = [
  {
    id: 'poster',
    label: 'Poster atau gambar',
    summary:
      'Karya visual berisi ringkasan gagasan pokok, ilustrasi berlabel, dan alur konsep menggunakan kertas gambar atau kanvas mini.',
    sdExample: 'Poster kampanye hemat air bersih di lingkungan sekolah.',
  },
  {
    id: 'presentasi',
    label: 'Presentasi sederhana',
    summary:
      'Penjelasan lisan 2–3 menit di depan kelompok kecil atau kelas menggunakan kartu pengingat atau papan kecil.',
    sdExample: 'Presentasi berpasangan tentang keberagaman rumah adat Nusantara.',
  },
  {
    id: 'peta-konsep',
    label: 'Peta konsep',
    summary:
      'Diagram cabang berwarna yang menghubungkan ide utama, sub-topik, dan contoh nyata secara logis.',
    sdExample: 'Peta konsep bagian tumbuhan beserta fungsinya untuk kelas 4.',
  },
  {
    id: 'maket',
    label: 'Maket atau model sederhana',
    summary:
      'Model 3 dimensi dari bahan ramah anak (kardus bekas, plastisin, stik es krim) untuk memperagakan struktur atau proses.',
    sdExample: 'Maket tata surya sederhana atau model rumah ramah lingkungan.',
  },
  {
    id: 'laporan',
    label: 'Laporan tertulis',
    summary:
      'Tulisan terstruktur dengan templat panduan kalimat (untuk kelompok bimbingan) hingga paragraf analitis mandiri.',
    sdExample: 'Laporan hasil pengamatan pertumbuhan kecambah selama 5 hari.',
  },
  {
    id: 'video-audio',
    label: 'Video atau rekaman penjelasan',
    summary:
      'Rekaman suara atau video pendek 1–2 menit saat siswa memperagakan atau menceritakan kembali konsep yang dipahami.',
    sdExample: 'Rekaman penjelasan cara menghitung keliling meja kelas dengan penggaris.',
  },
];

export const INCLUSIVE_PILLARS: {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
}[] = [
  {
    id: 'pengertian',
    title: '1. Pengertian Pembelajaran Inklusif',
    summary:
      'Pembelajaran inklusif memastikan setiap anak—termasuk anak berkebutuhan khusus maupun anak dengan kecepatan belajar berbeda—belajar bersama dalam satu lingkungan kelas yang ramah, setara, dan bermartabat tanpa diskriminasi.',
    highlights: [
      'Menghargai setiap anak sebagai bagian utuh dari komunitas kelas.',
      'Menghilangkan hambatan akses belajar, bukan memisahkan siswa.',
    ],
  },
  {
    id: 'prinsip',
    title: '2. Prinsip Pembelajaran Inklusif',
    summary:
      'Setiap siswa berhak memperoleh tujuan pembelajaran bermakna dengan dukungan akomodasi yang layak, ekspektasi positif, serta kolaborasi hangat antara guru, teman sebaya, dan orang tua.',
    highlights: [
      'Kesetaraan akses dan partisipasi aktif untuk semua murid.',
      'Fleksibilitas cara penyampaian dan cara menunjukkan pemahaman.',
    ],
  },
  {
    id: 'keberagaman',
    title: '3. Mengenali Keberagaman Kebutuhan Belajar',
    summary:
      'Kebutuhan belajar peserta didik sangat luas: perbedaan penglihatan, pendengaran, mobilitas fisik, kesulitan memproses teks bacaan, hingga kebutuhan pengaturan fokus dan emosi selama aktivitas kelas.',
    highlights: [
      'Amati cara siswa merespons instruksi visual, suara, maupun gerak.',
      'Fokus pada kekuatan yang dimiliki anak, bukan kekurangannya.',
    ],
  },
  {
    id: 'strategi',
    title: '4. Strategi Mengajar yang Inklusif',
    summary:
      'Terapkan prinsip Universal Design for Learning (UDL): beri banyak cara menyajikan informasi, banyak cara berlatih bersama teman sebaya, dan banyak cara menunjukkan hasil belajar.',
    highlights: [
      'Gunakan instruksi singkat bertahap (1 langkah per instruksi).',
      'Budayakan sistem teman pendamping (buddy system) yang saling menghargai.',
    ],
  },
  {
    id: 'penyesuaian',
    title: '5. Penyesuaian Materi, Aktivitas, Media & Evaluasi',
    summary:
      'Penyesuaian (akomodasi) dilakukan pada format teks/audio, tata letak meja kelas, alat bantu visual atau taktil, serta variasi bentuk evaluasi tanpa menurunkan esensi kompetensi inti.',
    highlights: [
      'Perbesar huruf bacaan, tambah keterangan gambar, atau beri subtitle video.',
      'Sediakan waktu fleksibel dan pilihan menjawab lisan, gambar, atau tulisan.',
    ],
  },
  {
    id: 'contoh-sd',
    title: '6. Contoh Penerapan Nyata di Pendidikan Dasar & Menengah',
    summary:
      'Dalam pelajaran IPAS Kelas 4 tentang Panca Indera, guru memutar video bersubtitle, menyediakan kartu timbul/gambar kontras tinggi, mengatur lorong kursi roda yang lega, dan memberi pilihan jawaban lisan atau kartu tempel.',
    highlights: [
      'Semua anak duduk dalam kelompok meja yang sama dan saling berkontribusi.',
      'Evaluasi mengukur konsep yang sama dengan cara respons yang ramah bagi tiap anak.',
    ],
  },
];

export const INCLUSIVE_NEED_GUIDES: InclusiveNeedGuide[] = [
  {
    id: 'penglihatan',
    title: 'Siswa dengan Hambatan Penglihatan',
    shortDesc: 'Membutuhkan akses non-visual, ukuran huruf besar, kontras tinggi, atau media taktil.',
    classroomExample:
      'Siswa low vision atau tunanetra di kelas 3 tetap mengikuti pelajaran bangun datar bersama kelompoknya.',
    materialAdjustment:
      'Sediakan lembar kerja berhuruf besar (minimal 18pt) dengan kontras tinggi atau deskripsi audio yang jelas.',
    activityAdjustment:
      'Gunakan benda konkret bertekstur (balok kayu, kertas timbul) dan deskripsikan secara lisan setiap tulisan di papan tulis.',
    mediaAdjustment:
      'Audio penjelasan guru, kartu timbul/Braille, serta posisi duduk dekat pencahayaan optimal tanpa silau.',
    evaluationAdjustment:
      'Izinkan siswa menjawab soal secara lisan, rekaman audio, atau peragaan benda konkret tanpa batas waktu kaku.',
  },
  {
    id: 'pendengaran',
    title: 'Siswa dengan Hambatan Pendengaran',
    shortDesc: 'Membutuhkan dukungan visual kuat, teks tertulis jelas, dan posisi tatap muka guru.',
    classroomExample:
      'Siswa pengguna alat bantu dengar di kelas 4 aktif mengikuti diskusi kelompok IPA.',
    materialAdjustment:
      'Lengkapi setiap penjelasan lisan dengan ringkasan poin tertulis dan gambar berlabel jelas.',
    activityAdjustment:
      'Guru berbicara menghadap siswa dengan artikulasi jelas (tidak membelakangi saat menulis) serta memberi isyarat visual saat ganti kegiatan.',
    mediaAdjustment:
      'Video pembelajaran wajib memiliki subtitle/teks keterangan, kartu langkah bergambar, dan papan kata kunci.',
    evaluationAdjustment:
      'Berikan soal tertulis sederhana dengan contoh visual atau pilihan mencocokkan gambar dan tulisan.',
  },
  {
    id: 'mobilitas',
    title: 'Siswa dengan Hambatan Mobilitas',
    shortDesc: 'Membutuhkan ruang gerak aman, akses meja terjangkau, dan adaptasi tugas motorik.',
    classroomExample:
      'Siswa pengguna kursi roda di kelas 5 berpartisipasi penuh dalam kegiatan stasiun belajar.',
    materialAdjustment:
      'Materi disiapkan dalam format ringkas yang mudah diletakkan di meja ergonomis atau perangkat tablet.',
    activityAdjustment:
      'Atur jarak antarmeja minimal 90 cm agar kursi roda leluasa, atau bawa bahan stasiun belajar ke meja kelompok siswa.',
    mediaAdjustment:
      'Papan jepit kertas, alat tulis pegangan besar, atau media digital sentuh yang tidak menuntut perpindahan fisik terus-menerus.',
    evaluationAdjustment:
      'Fokus menilai pemahaman konsep melalui pilihan jawaban klik, lisan, atau kerja kolaboratif tanpa menghukum keterbatasan gerak.',
  },
  {
    id: 'membaca',
    title: 'Kesulitan Membaca & Memahami Informasi',
    shortDesc: 'Membutuhkan kalimat pendek, spasi lega, ikon penanda, serta bantuan audio.',
    classroomExample:
      'Siswa dengan ciri disleksia atau keterlambatan literasi di kelas 3 mengerjakan soal cerita.',
    materialAdjustment:
      'Pecah paragraf panjang menjadi poin pendek bernomor, gunakan font tanpa kait yang bersih dan spasi baris 1.6.',
    activityAdjustment:
      'Bacakan instruksi tugas perlahan bersama-sama sebelum kelompok mulai bekerja.',
    mediaAdjustment:
      'Kombinasikan teks pendek dengan audio pendamping dan penggaris penanda baris baca.',
    evaluationAdjustment:
      'Berikan waktu pengerjaan lebih fleksibel, opsi mendengarkan soal via audio, serta pilihan menjawab lisan atau gambar.',
  },
  {
    id: 'konsentrasi',
    title: 'Bantuan Konsentrasi & Pengaturan Belajar',
    shortDesc: 'Membutuhkan instruksi bertahap, target pendek terukur, dan jeda aktivitas terstruktur.',
    classroomExample:
      'Siswa yang mudah teralihkan fokusnya di kelas 2 tetap tuntas menyelesaikan 3 bagian tugas.',
    materialAdjustment:
      'Sajikan tugas dalam kartu-kartu mini (1 soal/tugas per kartu) agar tidak terasa menumpuk sekaligus.',
    activityAdjustment:
      'Berikan instruksi satu per satu, gunakan pengatur waktu visual, dan sediakan tugas bergerak positif (seperti membagikan kartu).',
    mediaAdjustment:
      'Checklist langkah belajar yang bisa dicentang anak setiap selesai 1 langkah kecil.',
    evaluationAdjustment:
      'Izinkan jeda singkat antarbagian evaluasi, waktu fleksibel, serta tempat duduk tenang jauh dari sumber gangguan.',
  },
];

export const INCLUSIVE_ACCOMMODATIONS: InclusiveAccommodationOption[] = [
  {
    id: 'acc-font',
    label: 'Teks mudah dibaca & ukuran huruf diperbesar',
    description: 'Menggunakan kalimat pendek, kontras tinggi, spasi lega, dan opsi perbesar huruf.',
  },
  {
    id: 'acc-audio',
    label: 'Audio untuk membantu memahami materi',
    description: 'Menyediakan pemutar narasi suara untuk membacakan materi dan soal secara jelas.',
  },
  {
    id: 'acc-subtitle',
    label: 'Video yang dilengkapi teks atau subtitle',
    description: 'Setiap video pembelajaran disertai takarir teks agar ramah bagi hambatan dengar.',
  },
  {
    id: 'acc-visual-label',
    label: 'Gambar dengan keterangan yang jelas',
    description: 'Menambahkan label singkat dan deskripsi alt yang mudah dimengerti pada ilustrasi.',
  },
  {
    id: 'acc-step-instruction',
    label: 'Instruksi sederhana dan bertahap',
    description: 'Memecah tugas kompleks menjadi Langkah 1, Langkah 2, Langkah 3 yang ringkas.',
  },
  {
    id: 'acc-flex-time',
    label: 'Waktu pengerjaan yang fleksibel',
    description: 'Menghilangkan tekanan hitung mundur agar siswa bekerja sesuai tempo masing-masing.',
  },
  {
    id: 'acc-eval-choice',
    label: 'Pilihan cara menjawab evaluasi',
    description: 'Siswa dapat memilih menjawab via pilihan klik, rekaman/lisan, atau penjelasan singkat.',
  },
];

export const EVALUATION_TOPICS: {
  id: EvaluationTopicId;
  title: string;
  shortDesc: string;
  targetRoute: 'diferensiasi-konten' | 'diferensiasi-proses' | 'diferensiasi-produk' | 'pembelajaran-inklusif' | 'materi-pembelajaran';
}[] = [
  {
    id: 'diferensiasi-konten',
    title: 'Kategori 1: Pembelajaran Berdiferensiasi',
    shortDesc: 'Evaluasi bertingkat pemahaman esensi pilar Konten, Proses, dan Produk.',
    targetRoute: 'materi-pembelajaran',
  },
  {
    id: 'pembelajaran-inklusif',
    title: 'Kategori 2: Pembelajaran Berdiferensiasi dalam Kelas Inklusif',
    shortDesc: 'Evaluasi bertingkat adaptasi aksesibilitas, akomodasi sensori, motorik & neurodivergen.',
    targetRoute: 'pembelajaran-inklusif',
  },
];

export const LEVEL_METADATA: Record<
  1 | 2 | 3,
  {
    title: string;
    indicatorLabel: string;
    description: string;
  }
> = {
  1: {
    title: 'Level 1 – Dasar',
    indicatorLabel: 'Pemahaman Dasar',
    description:
      'Mengukur pemahaman konsep dasar melalui pilihan ganda, benar atau salah, serta mencocokkan gambar dan konsep.',
  },
  2: {
    title: 'Level 2 – Menengah',
    indicatorLabel: 'Penerapan Konsep',
    description:
      'Mengukur kemampuan menerapkan konsep pada contoh kasus nyata di ruang ruang kelas sehari-hari.',
  },
  3: {
    title: 'Level 3 – Lanjutan',
    indicatorLabel: 'Analisis dan Pemecahan Masalah',
    description:
      'Mengukur analisis strategi dan pemecahan masalah pada situasi kelas baru beserta alasan pedagogisnya.',
  },
};

export const TIERED_EVALUATION_QUESTIONS: TieredQuestion[] = [
  {
    "id": "pem-lvl1-1",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Ibu Sari mengajar IPAS kelas V dengan materi ekosistem. Berdasarkan asesmen awal, beberapa siswa lebih mudah memahami materi melalui gambar dan diagram, sebagian lainnya terbantu dengan bacaan singkat, sedangkan siswa yang sudah memahami konsep dasar membutuhkan sumber informasi yang lebih mendalam. Ibu Sari selama ini hanya menggunakan satu buku teks sebagai sumber belajar seluruh siswa. Rancangan pembelajaran manakah yang paling tepat diterapkan Ibu Sari?",
    "scenarioContext": "Diferensiasi Konten",
    "options": [
      "Memberikan buku teks yang sama kepada seluruh siswa, kemudian meminta siswa yang lebih cepat memahami materi membaca bab tambahan, sedangkan siswa yang belum memahami materi diminta mengulang bacaan yang sama.",
      "Memberikan materi ekosistem dengan tingkat kesulitan yang berbeda dan tujuan pembelajaran yang berbeda pula. Siswa yang dianggap kurang mampu cukup mengenali nama makhluk hidup, sementara siswa yang lebih mampu diminta menganalisis hubungan antarmakhluk hidup.",
      "Menyediakan beberapa sumber belajar berupa diagram ekosistem, teks penjelasan, gambar rantai makanan, dan bacaan pengayaan. Seluruh siswa mempelajari konsep ekosistem yang sama, tetapi dapat mengakses informasi melalui sumber yang sesuai dengan kebutuhan belajarnya.",
      "Membebaskan setiap siswa memilih topik yang ingin dipelajari, misalnya hewan, tumbuhan, atau lingkungan, tanpa mengarahkan seluruh materi pada kompetensi dan tujuan pembelajaran yang telah ditetapkan."
    ],
    "correctIndex": 2,
    "explanation": "Diferensiasi konten dapat dilakukan dengan menyediakan berbagai sumber dan cara mengakses materi. Penyesuaian tersebut tidak harus mengubah tujuan pembelajaran atau memisahkan kompetensi siswa berdasarkan kemampuan.",
    "stepHint": "Fokus: Diferensiasi Konten"
  },
  {
    "id": "pem-lvl1-2",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pak Andi mengajar Matematika kelas IV pada materi pecahan. Hasil asesmen menunjukkan bahwa beberapa siswa masih kesulitan membandingkan nilai pecahan, sebagian sudah mampu mengerjakan soal dengan bantuan, sedangkan siswa lainnya dapat menyelesaikan soal secara mandiri. Pak Andi ingin mengatur aktivitas pembelajaran agar seluruh siswa dapat memahami perbandingan pecahan. Rancangan pembelajaran manakah yang paling tepat diterapkan Pak Andi?",
    "scenarioContext": "Diferensiasi Proses",
    "options": [
      "Membuat aktivitas yang sepenuhnya berbeda untuk setiap siswa. Pak Andi menyiapkan satu jenis permainan, satu lembar kerja, dan satu bentuk pendampingan khusus untuk masing- masing anak agar tidak ada siswa yang memperoleh aktivitas sama.",
      "Membagi siswa ke dalam kelompok belajar berdasarkan kebutuhan saat ini. Siswa yang belum memahami konsep menggunakan potongan kertas pecahan dengan pendampingan guru, siswa yang mulai memahami mengerjakan latihan perbandingan dengan panduan, sedangkan siswa yang sudah menguasai konsep menyelesaikan soal pemecahan masalah. Pengelompokan dapat diubah berdasarkan perkembangan siswa.",
      "Membentuk kelompok berdasarkan hasil asesmen awal dan mempertahankan kelompok tersebut selama satu semester agar guru lebih mudah menentukan aktivitas pembelajaran tanpa perlu melakukan penilaian ulang.",
      "Memberikan lembar kerja dengan soal dan tingkat kesulitan yang sama kepada seluruh siswa, kemudian memberikan waktu tambahan kepada siswa yang belum selesai tanpa mengubah bentuk aktivitas maupun bantuan pembelajaran."
    ],
    "correctIndex": 1,
    "explanation": "Diferensiasi proses berhubungan dengan penyesuaian aktivitas, pendampingan, dan cara siswa mempelajari materi. Guru tidak harus membuat aktivitas individual untuk setiap siswa. Penyesuaian dapat dilakukan melalui beberapa bentuk aktivitas dan pengelompokan fleksibel.",
    "stepHint": "Fokus: Diferensiasi Proses"
  },
  {
    "id": "pem-lvl1-3",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Ibu Nisa mengajar Bahasa Indonesia kelas IV dengan materi teks deskripsi. Hasil pengamatan menunjukkan bahwa beberapa siswa lebih mudah memahami materi melalui contoh teks yang disertai gambar, sedangkan siswa lainnya lebih nyaman membaca teks penjelasan secara langsung. Ibu Nisa ingin memastikan seluruh siswa memahami ciri-ciri teks deskripsi. Strategi pembelajaran manakah yang paling tepat diterapkan?",
    "scenarioContext": "Mengidentifikasi Diferensiasi Konten",
    "options": [
      "Memberikan teks yang berbeda kepada setiap siswa dengan tujuan pembelajaran yang berbeda sesuai kemampuan masing-masing.",
      "Meminta seluruh siswa membaca satu teks yang sama tanpa menyediakan media pendukung agar pembelajaran berjalan seragam.",
      "Menyediakan contoh teks deskripsi dengan gambar pendukung dan teks bacaan lainnya, tetapi tetap mengarahkan seluruh siswa untuk memahami tujuan pembelajaran yang sama.",
      "Membebaskan siswa mempelajari jenis teks apa pun yang mereka sukai tanpa mengarahkan kegiatan pada materi teks deskripsi."
    ],
    "correctIndex": 2,
    "explanation": "Diferensiasi konten memberikan variasi materi atau sumber informasi agar peserta didik dapat mengakses pembelajaran sesuai kebutuhannya. Tujuan pembelajaran tetap mengarah pada kompetensi yang sama.",
    "stepHint": "Fokus: Mengidentifikasi Diferensiasi Konten"
  },
  {
    "id": "pem-lvl1-4",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pak Rudi mengajar Matematika kelas III dengan materi perkalian. Setelah memberikan latihan awal, ia menemukan bahwa beberapa siswa masih membutuhkan benda konkret untuk memahami perkalian, sebagian lainnya sudah dapat menggunakan gambar, sedangkan siswa yang lain mampu menyelesaikan soal secara langsung. Strategi pembelajaran manakah yang paling sesuai?",
    "scenarioContext": "Mengidentifikasi Diferensiasi Proses",
    "options": [
      "Memberikan kegiatan menggunakan benda konkret kepada siswa yang membutuhkan, latihan berbasis gambar kepada siswa yang mulai memahami, dan soal pemecahan masalah kepada siswa yang sudah menguasai konsep.",
      "Memberikan seluruh siswa soal perkalian dengan jumlah dan tingkat kesulitan yang sama tanpa memperhatikan hasil asesmen awal.",
      "Meminta siswa yang belum memahami perkalian untuk mengamati teman yang sudah mampu menyelesaikan soal.",
      "Membagi siswa menjadi kelompok berdasarkan nilai awal dan mempertahankan kelompok tersebut sampai akhir semester."
    ],
    "correctIndex": 0,
    "explanation": "Diferensiasi proses dilakukan dengan menyesuaikan aktivitas, strategi, dan tingkat pendampingan berdasarkan kebutuhan peserta didik. Guru dapat menggunakan aktivitas yang berbeda agar setiap siswa memperoleh kesempatan memahami materi.",
    "stepHint": "Fokus: Mengidentifikasi Diferensiasi Proses"
  },
  {
    "id": "pem-lvl1-5",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pada pembelajaran IPAS kelas V, guru meminta siswa menunjukkan pemahaman mengenai proses daur air. Sebagian siswa senang menggambar, sebagian lebih nyaman menulis, dan siswa lainnya mampu menjelaskan materi melalui presentasi. Apa yang sebaiknya dilakukan guru?",
    "scenarioContext": "Mengidentifikasi Diferensiasi Produk",
    "options": [
      "Meminta seluruh siswa membuat gambar daur air karena gambar merupakan media yang mudah dinilai.",
      "Membebaskan siswa membuat produk apa pun tanpa menetapkan kriteria penilaian.",
      "Menentukan bentuk produk berdasarkan anggapan guru mengenai kemampuan masing- masing siswa.",
      "Memberikan pilihan kepada siswa untuk membuat diagram, laporan singkat, atau presentasi tentang daur air dengan menggunakan kriteria penilaian yang mengukur pemahaman konsep yang sama."
    ],
    "correctIndex": 3,
    "explanation": "Diferensiasi produk memberikan kesempatan kepada peserta didik untuk menunjukkan pemahaman melalui bentuk hasil belajar yang beragam. Meskipun produknya berbeda, kriteria penilaian tetap harus sesuai dengan tujuan pembelajaran.",
    "stepHint": "Fokus: Mengidentifikasi Diferensiasi Produk"
  },
  {
    "id": "pem-lvl1-6",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Sebelum memulai pembelajaran tentang pecahan, Bu Rara ingin mengetahui kemampuan awal siswa. Ia perlu mengetahui siapa yang sudah memahami konsep pecahan dan siapa yang masih membutuhkan bantuan. Kegiatan manakah yang paling tepat dilakukan Bu Rara?",
    "scenarioContext": "Asesmen Diagnostik",
    "options": [
      "Langsung memberikan materi pecahan dengan tingkat kesulitan tinggi agar kemampuan siswa terlihat.",
      "Memberikan asesmen awal berupa pertanyaan sederhana atau aktivitas mengidentifikasi pecahan untuk mengetahui kesiapan belajar siswa.",
      "Menentukan kemampuan siswa berdasarkan nilai rapor semester sebelumnya saja.",
      "Meminta siswa yang memperoleh nilai rendah untuk mengulang seluruh materi tanpa melakukan pemeriksaan pemahaman terlebih dahulu."
    ],
    "correctIndex": 1,
    "explanation": "Asesmen diagnostik membantu guru mengenali kesiapan, pengetahuan awal, dan kebutuhan belajar peserta didik sebelum merancang pembelajaran berdiferensiasi.",
    "stepHint": "Fokus: Asesmen Diagnostik"
  },
  {
    "id": "pem-lvl1-7",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran membaca, Pak Dimas membagi siswa menjadi beberapa kelompok berdasarkan hasil asesmen. Setelah beberapa pertemuan, beberapa siswa menunjukkan perkembangan yang cukup baik, sedangkan sebagian lainnya masih membutuhkan pendampingan. Apa tindakan yang paling tepat dilakukan Pak Dimas?",
    "scenarioContext": "Pengelompokan Fleksibel",
    "options": [
      "Mempertahankan seluruh kelompok karena pembagian awal sudah didasarkan pada hasil asesmen.",
      "Memindahkan seluruh siswa ke kelompok yang sama agar tidak terjadi perbedaan perlakuan.",
      "Mengevaluasi perkembangan siswa dan menyesuaikan kembali kelompok berdasarkan kebutuhan belajar terbaru.",
      "Mengeluarkan siswa yang belum berkembang dari kegiatan kelompok agar pembelajaran tidak terhambat."
    ],
    "correctIndex": 2,
    "explanation": "Pengelompokan dalam pembelajaran berdiferensiasi bersifat fleksibel. Kelompok dapat berubah sesuai perkembangan dan kebutuhan peserta didik, bukan menjadi label kemampuan yang permanen.",
    "stepHint": "Fokus: Pengelompokan Fleksibel"
  },
  {
    "id": "pem-lvl1-8",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Ibu Sinta meminta siswa kelas IV mempelajari materi sumber energi. Ia ingin memberikan kebebasan kepada siswa untuk memilih kegiatan belajar, tetapi tetap memastikan seluruh siswa mencapai tujuan pembelajaran. Tindakan manakah yang paling tepat?",
    "scenarioContext": "Pilihan Belajar yang Terarah",
    "options": [
      "Memberikan beberapa pilihan aktivitas, seperti membaca teks, mengamati gambar, atau menyimak video, yang semuanya berkaitan dengan tujuan pembelajaran tentang sumber energi.",
      "Membebaskan siswa memilih kegiatan apa pun tanpa menghubungkannya dengan materi yang sedang dipelajari.",
      "Meminta siswa yang memiliki nilai tinggi memilih materi sendiri, sementara siswa lainnya mengikuti penjelasan guru.",
      "Memberikan aktivitas yang berbeda dengan tujuan pembelajaran yang berbeda kepada setiap kelompok."
    ],
    "correctIndex": 0,
    "explanation": "Pilihan dalam pembelajaran berdiferensiasi tetap harus terarah. Guru memberikan ruang bagi peserta didik untuk belajar melalui cara yang bervariasi tanpa menghilangkan tujuan pembelajaran.",
    "stepHint": "Fokus: Pilihan Belajar yang Terarah"
  },
  {
    "id": "pem-lvl1-9",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Seorang guru mengetahui bahwa beberapa siswa senang menggunakan gambar, beberapa lebih nyaman membaca, dan siswa lainnya senang berdiskusi. Guru kemudian menyimpulkan bahwa setiap siswa hanya boleh belajar melalui satu cara tersebut. Bagaimana sebaiknya guru menyikapi kondisi tersebut?",
    "scenarioContext": "Memahami Kebutuhan Belajar Peserta Didik",
    "options": [
      "Menetapkan satu gaya belajar untuk setiap siswa dan mempertahankannya selama proses pembelajaran.",
      "Meminta siswa mengikuti cara belajar yang paling disukai guru agar pembelajaran lebih mudah dikelola.",
      "Mengelompokkan siswa secara permanen berdasarkan kebiasaan belajar yang terlihat.",
      "Menggunakan informasi mengenai ketertarikan dan kebutuhan siswa sebagai salah satu pertimbangan dalam menyediakan variasi kegiatan belajar, tanpa membatasi siswa pada satu cara belajar saja."
    ],
    "correctIndex": 3,
    "explanation": "Guru perlu mengenali kebutuhan dan preferensi belajar siswa, tetapi tidak seharusnya memberikan label bahwa seorang siswa hanya mampu belajar melalui satu gaya tertentu. Variasi pengalaman belajar tetap penting diberikan.",
    "stepHint": "Fokus: Memahami Kebutuhan Belajar Peserta Didik"
  },
  {
    "id": "pem-lvl1-10",
    "topicId": "diferensiasi-konten",
    "level": 1,
    "kind": "mcq",
    "prompt": "Di kelas Pak Bayu, terdapat siswa yang dapat mengerjakan latihan secara mandiri dan siswa yang masih membutuhkan petunjuk tambahan. Pak Bayu beranggapan bahwa memberikan bantuan yang berbeda kepada siswa merupakan bentuk ketidakadilan. Pernyataan manakah yang paling tepat mengenai kondisi tersebut?",
    "scenarioContext": "Prinsip Keadilan dalam Pembelajaran",
    "options": [
      "Semua siswa harus memperoleh bantuan yang sama agar tidak ada perbedaan perlakuan.",
      "Setiap siswa dapat memperoleh bentuk bantuan yang berbeda sesuai kebutuhannya agar memiliki kesempatan yang adil dalam mencapai tujuan pembelajaran",
      "Siswa yang membutuhkan bantuan sebaiknya diberikan tugas lebih sedikit tanpa memperhatikan tujuan pembelajaran.",
      "Guru sebaiknya hanya memberikan perhatian kepada siswa yang mengalami kesulitan agar mereka dapat mengejar teman-temannya."
    ],
    "correctIndex": 1,
    "explanation": "Keadilan dalam pembelajaran tidak selalu berarti memberikan perlakuan yang sama. Guru dapat memberikan dukungan yang berbeda sesuai kebutuhan agar setiap peserta didik memperoleh kesempatan belajar yang bermakna.",
    "stepHint": "Fokus: Prinsip Keadilan dalam Pembelajaran"
  },
  {
    "id": "pem-lvl2-11",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Ibu Maya mengajar IPAS kelas V dengan materi energi dan pemanfaatannya dalam kehidupan sehari-hari. Pada akhir pembelajaran, siswa diminta menjelaskan contoh penggunaan energi dan cara menghematnya. Ibu Maya mengetahui bahwa sebagian siswa lebih nyaman menyampaikan pemahaman melalui tulisan, sebagian senang membuat gambar, sedangkan lainnya lebih percaya diri menjelaskan secara lisan. Rancangan pembelajaran manakah yang paling tepat diterapkan Ibu Maya?",
    "scenarioContext": "Diferensiasi Produk",
    "options": [
      "Meminta seluruh siswa membuat poster tentang penghematan energi karena penggunaan satu bentuk tugas akan mempermudah guru memberikan penilaian dengan standar yang sama.",
      "Membebaskan siswa menghasilkan karya apa pun sesuai keinginan, baik berupa puisi, gambar, permainan, maupun cerita, tanpa menetapkan kriteria penilaian yang berkaitan dengan tujuan pembelajaran.",
      "Menentukan produk berdasarkan anggapan mengenai gaya belajar setiap siswa, misalnya siswa visual wajib membuat gambar, siswa auditori wajib melakukan presentasi, dan siswa kinestetik wajib membuat karya tiga dimensi.",
      "Memberikan pilihan kepada siswa untuk membuat poster, menyusun laporan singkat, atau melakukan presentasi mengenai pemanfaatan energi. Seluruh pilihan tetap mengukur pemahaman tentang jenis energi, contoh pemanfaatannya, dan upaya penghematan energi dengan rubrik penilaian yang sama."
    ],
    "correctIndex": 3,
    "explanation": "Diferensiasi produk memberikan pilihan cara siswa menunjukkan pemahamannya. Perbedaan bentuk hasil belajar tidak berarti perbedaan kompetensi atau tujuan pembelajaran yang dinilai.",
    "stepHint": "Fokus: Diferensiasi Produk"
  },
  {
    "id": "pem-lvl2-12",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Budi mengajar Bahasa Indonesia kelas III pada materi memahami isi bacaan. Berdasarkan asesmen, ditemukan siswa dengan kemampuan memahami informasi tersurat, siswa yang masih membutuhkan bimbingan menemukan informasi penting, dan siswa yang sudah mampu menyimpulkan isi bacaan. Selama ini Pak Budi membagi siswa berdasarkan hasil tes awal dan mempertahankan kelompok yang sama sepanjang semester. Rancangan pengelolaan pembelajaran manakah yang paling tepat diterapkan Pak Budi?",
    "scenarioContext": "Pengelompokan Fleksibel",
    "options": [
      "Membentuk kelompok belajar sementara berdasarkan kebutuhan keterampilan membaca yang sedang dipelajari. Siswa yang membutuhkan bantuan berlatih menemukan informasi penting dengan panduan pertanyaan, sedangkan siswa yang lebih siap berlatih menyimpulkan isi bacaan. Setelah pembelajaran, guru menggunakan hasil latihan untuk mengevaluasi dan mengatur kembali kelompok.",
      "Menetapkan kelompok berdasarkan nilai tes awal dan memberikan tugas yang sama kepada setiap anggota kelompok selama satu semester agar guru dapat mempertahankan pembagian kemampuan secara konsisten.",
      "Mengubah kelompok secara acak setiap pertemuan tanpa mempertimbangkan hasil asesmen maupun kemampuan yang sedang dikembangkan karena pengelompokan acak dianggap cukup memberikan pengalaman belajar yang beragam.",
      "Memisahkan siswa dengan kemampuan membaca rendah dalam satu kelompok khusus dan memberikan seluruh pendampingan kepada kelompok tersebut, sedangkan kelompok siswa yang lebih mampu dibiarkan belajar mandiri sepanjang pembelajaran."
    ],
    "correctIndex": 0,
    "explanation": "Pengelompokan sebaiknya bersifat fleksibel dan berdasarkan kebutuhan belajar yang sedang dihadapi. Kemampuan awal tidak boleh menjadi label permanen. Guru perlu memantau perkembangan dan menyesuaikan kelompok berdasarkan hasil asesmen berikutnya.",
    "stepHint": "Fokus: Pengelompokan Fleksibel"
  },
  {
    "id": "pem-lvl2-13",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Fajar mengajarkan materi keberagaman budaya Indonesia kepada siswa kelas V. Berdasarkan pengamatan, beberapa siswa tertarik pada tarian daerah, sebagian tertarik pada rumah adat, sedangkan siswa lainnya lebih menyukai makanan tradisional. Pak Fajar ingin memanfaatkan ketertarikan tersebut dalam pembelajaran. Strategi manakah yang paling tepat?",
    "scenarioContext": "Diferensiasi Berdasarkan Minat",
    "options": [
      "Membentuk kelompok berdasarkan minat dan memberikan tujuan pembelajaran yang sepenuhnya berbeda kepada setiap kelompok.",
      "Memberikan pilihan topik sesuai minat siswa, tetapi seluruh kegiatan tetap mengarahkan mereka memahami keberagaman budaya Indonesia melalui kompetensi yang sama.",
      "Meminta seluruh siswa mempelajari tarian daerah karena dianggap paling menarik untuk dibahas.",
      "Membebaskan siswa mempelajari budaya daerah yang disukai tanpa meminta mereka menghubungkannya dengan materi keberagaman budaya."
    ],
    "correctIndex": 1,
    "explanation": "Diferensiasi berdasarkan minat dapat meningkatkan keterlibatan peserta didik. Guru dapat menggunakan ketertarikan siswa sebagai pintu masuk pembelajaran, tetapi tetap menjaga ketercapaian tujuan pembelajaran.",
    "stepHint": "Fokus: Diferensiasi Berdasarkan Minat"
  },
  {
    "id": "pem-lvl2-14",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Ibu Dewi sedang mengajarkan materi pecahan. Ketika melakukan pemeriksaan pemahaman di tengah pembelajaran, ia menemukan bahwa sebagian siswa masih belum memahami konsep penyebut, sedangkan siswa lainnya sudah mampu menyelesaikan soal cerita. Apa yang sebaiknya dilakukan Ibu Dewi?",
    "scenarioContext": "Penggunaan Asesmen Formatif",
    "options": [
      "Melanjutkan pembelajaran sesuai rencana awal karena perubahan aktivitas dapat mengganggu waktu pembelajaran.",
      "Menghentikan seluruh kegiatan dan mengulang materi dari awal untuk semua siswa.",
      "Memberikan soal tambahan yang sama kepada seluruh siswa agar kemampuan mereka dapat dibandingkan.",
      "Menyesuaikan kegiatan pembelajaran dengan memberikan pendampingan kepada siswa yang belum memahami konsep dan tantangan lanjutan kepada siswa yang sudah menguasainya."
    ],
    "correctIndex": 3,
    "explanation": "Asesmen formatif digunakan untuk memantau perkembangan peserta didik selama proses pembelajaran. Hasilnya dapat menjadi dasar bagi guru untuk menyesuaikan aktivitas dan pendampingan.",
    "stepHint": "Fokus: Penggunaan Asesmen Formatif"
  },
  {
    "id": "pem-lvl2-15",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Arman mengajar materi perubahan wujud benda. Dalam satu kelas, terdapat siswa yang masih membutuhkan pengamatan langsung, siswa yang sudah mampu menjelaskan melalui gambar, dan siswa yang mampu menganalisis peristiwa perubahan wujud dalam kehidupan sehari-hari. Rancangan aktivitas manakah yang paling tepat?",
    "scenarioContext": "Penerapan Diferensiasi Proses melalui Aktivitas Belajar",
    "options": [
      "Menugaskan siswa yang belum memahami materi untuk membaca buku berulang kali, sedangkan siswa lainnya bebas melakukan kegiatan.",
      "Memberikan seluruh siswa kegiatan percobaan yang sama tanpa pendampingan karena materi perubahan wujud dapat dipahami melalui pengamatan.",
      "Menyediakan beberapa aktivitas, seperti percobaan sederhana dengan bimbingan, pengamatan gambar dan diagram, serta analisis kasus. Guru memantau hasil kegiatan untuk menentukan pendampingan berikutnya.",
      "Membuat kelompok berdasarkan nilai tertinggi dan terendah tanpa melakukan pemeriksaan terhadap kebutuhan belajar setiap siswa."
    ],
    "correctIndex": 2,
    "explanation": "Diferensiasi proses dapat dilakukan melalui variasi aktivitas, tingkat bimbingan, dan tantangan. Guru perlu menyesuaikan proses pembelajaran berdasarkan kesiapan peserta didik.",
    "stepHint": "Fokus: Penerapan Diferensiasi Proses melalui Aktivitas Belajar"
  },
  {
    "id": "pem-lvl2-16",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran Matematika, Bu Mira menemukan beberapa siswa sudah menguasai materi luas bangun datar sebelum pembelajaran selesai. Namun, ia tetap memberikan latihan dengan tingkat kesulitan yang sama seperti siswa lainnya. Tindakan manakah yang lebih tepat?",
    "scenarioContext": "Memberikan Tantangan bagi Peserta Didik yang Sudah Menguasai Materi",
    "options": [
      "Memberikan kegiatan pengayaan berupa soal pemecahan masalah yang membutuhkan penerapan konsep luas bangun datar dalam situasi berbeda.",
      "Meminta siswa yang sudah memahami materi mengerjakan seluruh soal tambahan dari buku tanpa tujuan yang jelas.",
      "Meminta siswa tersebut membantu mengerjakan seluruh tugas teman-temannya.",
      "Menghentikan kegiatan belajar siswa tersebut karena sudah mencapai tujuan pembelajaran."
    ],
    "correctIndex": 0,
    "explanation": "Peserta didik yang sudah menguasai materi tetap membutuhkan tantangan belajar. Pengayaan sebaiknya memperdalam atau memperluas pemahaman, bukan sekadar menambah jumlah pekerjaan.",
    "stepHint": "Fokus: Memberikan Tantangan bagi Peserta Didik yang Sudah Menguasai Materi"
  },
  {
    "id": "pem-lvl2-17",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Ibu Rani memberikan pilihan produk akhir pada pembelajaran ekosistem. Siswa dapat membuat poster, laporan tertulis, atau presentasi. Namun, ia masih merasa kesulitan menentukan cara menilai produk yang berbeda tersebut. Apa yang sebaiknya dilakukan Ibu Rani?",
    "scenarioContext": "Konsistensi Kriteria Penilaian Produk",
    "options": [
      "Menilai produk berdasarkan tingkat kerumitan pembuatannya tanpa memperhatikan isi materi.",
      "Menggunakan rubrik yang memiliki indikator kompetensi sama, seperti ketepatan konsep, kelengkapan informasi, dan kemampuan menjelaskan hubungan dalam ekosistem.",
      "Memberikan nilai tertinggi kepada produk yang menggunakan media paling menarik.",
      "Menentukan standar penilaian yang berbeda sepenuhnya untuk setiap bentuk produk tanpa menghubungkannya dengan tujuan pembelajaran."
    ],
    "correctIndex": 1,
    "explanation": "Walaupun bentuk produk berbeda, penilaian tetap perlu mengacu pada tujuan pembelajaran dan kompetensi yang sama. Rubrik membantu menjaga konsistensi penilaian.",
    "stepHint": "Fokus: Konsistensi Kriteria Penilaian Produk"
  },
  {
    "id": "pem-lvl2-18",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Ilham mengajar Bahasa Indonesia dengan materi menemukan gagasan pokok. Hasil asesmen menunjukkan bahwa sebagian siswa sudah mampu menemukan gagasan pokok secara mandiri, sebagian masih membutuhkan pertanyaan panduan, dan beberapa siswa perlu contoh langsung. Strategi yang paling tepat adalah ...",
    "scenarioContext": "Menyesuaikan Pembelajaran Berdasarkan Kesiapan Belajar",
    "options": [
      "Memberikan materi yang berbeda untuk setiap kelompok tanpa tujuan pembelajaran yang sama.",
      "Meminta seluruh siswa menggunakan satu cara pengerjaan agar guru tidak perlu menyiapkan aktivitas tambahan.",
      "Memberikan tugas yang paling sulit kepada siswa dengan nilai tinggi dan tugas yang paling mudah kepada siswa dengan nilai rendah sepanjang semester.",
      "Menyesuaikan tingkat bantuan dan tantangan berdasarkan kesiapan belajar siswa serta melakukan pemeriksaan pemahaman secara berkala."
    ],
    "correctIndex": 3,
    "explanation": "Kesiapan belajar dapat menjadi dasar guru dalam menentukan tingkat bantuan dan tantangan. Pengelompokan maupun pemberian tugas perlu dievaluasi secara berkala berdasarkan perkembangan siswa.",
    "stepHint": "Fokus: Menyesuaikan Pembelajaran Berdasarkan Kesiapan Belajar"
  },
  {
    "id": "pem-lvl2-19",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Setelah menerapkan pembelajaran berdiferensiasi, Pak Joko ingin mengetahui apakah strategi yang digunakan sudah membantu siswa memahami materi. Ia memiliki hasil pekerjaan siswa, catatan pengamatan, dan hasil asesmen formatif. Langkah evaluasi manakah yang paling tepat?",
    "scenarioContext": "Mengevaluasi Keberhasilan Diferensiasi",
    "options": [
      "Menilai keberhasilan pembelajaran hanya berdasarkan jumlah siswa yang menyelesaikan tugas lebih cepat.",
      "Membandingkan seluruh produk siswa dan menentukan siswa terbaik berdasarkan tampilan hasil pekerjaannya.",
      "Menganalisis perkembangan pemahaman setiap siswa berdasarkan tujuan pembelajaran, hasil pekerjaan, dan asesmen, kemudian menentukan perbaikan pembelajaran.",
      "Menganggap pembelajaran berhasil apabila seluruh siswa menyukai kegiatan yang diberikan."
    ],
    "correctIndex": 2,
    "explanation": "Keberhasilan pembelajaran berdiferensiasi perlu dilihat dari perkembangan dan ketercapaian tujuan belajar peserta didik. Hasil asesmen dan pengamatan menjadi dasar untuk menentukan tindak lanjut.",
    "stepHint": "Fokus: Mengevaluasi Keberhasilan Diferensiasi"
  },
  {
    "id": "pem-lvl2-20",
    "topicId": "diferensiasi-konten",
    "level": 2,
    "kind": "mcq",
    "prompt": "Sebuah sekolah memiliki fasilitas pembelajaran digital yang terbatas. Dalam satu kelas, guru menemukan perbedaan kebutuhan belajar siswa. Beberapa siswa membutuhkan gambar, sebagian membutuhkan penjelasan tertulis, dan sebagian lainnya membutuhkan contoh konkret. Apa yang sebaiknya dilakukan guru?",
    "scenarioContext": "Penerapan Diferensiasi dalam Keterbatasan Sarana",
    "options": [
      "Memanfaatkan media sederhana yang tersedia, seperti gambar cetak, benda di sekitar kelas, teks bacaan, dan diskusi kelompok untuk menyediakan variasi akses belajar.",
      "Menunda pembelajaran berdiferensiasi sampai sekolah memiliki fasilitas digital yang lengkap.",
      "Menggunakan satu metode ceramah karena keterbatasan fasilitas membuat diferensiasi tidak dapat diterapkan.",
      "Meminta seluruh siswa membawa perangkat digital masing-masing meskipun tidak semua siswa memilikinya."
    ],
    "correctIndex": 0,
    "explanation": "Pembelajaran berdiferensiasi tidak selalu membutuhkan teknologi atau fasilitas mahal. Guru dapat memanfaatkan sumber belajar sederhana dan lingkungan sekitar untuk menyesuaikan pembelajaran.",
    "stepHint": "Fokus: Penerapan Diferensiasi dalam Keterbatasan Sarana"
  },
  {
    "id": "pem-lvl3-21",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Ibu Rina mengajar IPAS kelas VI dengan materi pelestarian lingkungan. Hasil asesmen diagnostik menunjukkan bahwa sebagian siswa belum mampu mengidentifikasi penyebab pencemaran lingkungan, sebagian sudah dapat menjelaskan dampaknya, sedangkan siswa lainnya mampu menganalisis hubungan antara aktivitas manusia dan kerusakan lingkungan. Ibu Rina ingin merancang pembelajaran yang memberikan kesempatan kepada seluruh siswa mencapai tujuan pembelajaran melalui kegiatan yang sesuai dengan kesiapan masing-masing. Rancangan pembelajaran manakah yang paling tepat diterapkan Ibu Rina?",
    "scenarioContext": "Studi Kasus",
    "options": [
      "Memberikan materi dengan tingkat kesulitan berbeda kepada setiap kelompok, menetapkan kompetensi akhir yang berbeda, dan menggunakan bentuk penilaian yang berbeda tanpa menghubungkan seluruh kegiatan pada tujuan pembelajaran yang sama.",
      "Memberikan materi, aktivitas, serta tugas yang sama kepada seluruh siswa karena penggunaan hasil asesmen diagnostik dapat mempersulit penyusunan perencanaan pembelajaran dan pengelolaan kelas.",
      "Menetapkan tujuan pembelajaran mengenai pelestarian lingkungan yang sama, menyediakan teks dan infografis sesuai kebutuhan akses materi, mengatur kegiatan melalui diskusi terbimbing dan analisis kasus berdasarkan kesiapan siswa, serta memberikan pilihan poster, laporan, atau presentasi dengan rubrik penilaian yang mengukur kompetensi yang sama. Hasil asesmen formatif digunakan untuk menyesuaikan pendampingan berikutnya.",
      "Membuat rancangan pembelajaran individual yang sepenuhnya berbeda bagi setiap siswa, mulai dari tujuan, materi, aktivitas, produk, hingga penilaian, sehingga seluruh kebutuhan dapat dipenuhi secara terpisah."
    ],
    "correctIndex": 2,
    "explanation": "Rancangan ini menghubungkan hasil asesmen dengan penyesuaian konten, proses, dan produk. Guru tetap mengarahkan pembelajaran pada tujuan yang telah ditentukan, memberikan dukungan sesuai kebutuhan, dan menggunakan hasil asesmen formatif untuk memperbaiki kegiatan selanjutnya.",
    "stepHint": "Fokus: Studi Kasus"
  },
  {
    "id": "pem-lvl3-22",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Seorang guru akan mengajarkan materi tentang pelestarian lingkungan. Hasil asesmen diagnostik menunjukkan bahwa sebagian peserta didik belum mampu mengidentifikasi penyebab pencemaran, sebagian sudah dapat menjelaskan dampaknya, sedangkan peserta didik lainnya mampu menganalisis hubungan antara aktivitas manusia dan kerusakan lingkungan. Guru ingin menyusun pembelajaran yang dapat mengakomodasi perbedaan kebutuhan tersebut. Rancangan pembelajaran manakah yang paling tepat?",
    "scenarioContext": "Perencanaan Terpadu Diferensiasi Konten, Proses, dan Produk",
    "options": [
      "Memberikan materi dan tujuan pembelajaran yang berbeda untuk setiap kelompok serta menggunakan standar penilaian yang tidak sama karena kemampuan awal peserta didik berbeda.",
      "Memberikan materi, aktivitas, dan tugas yang sama kepada seluruh peserta didik karena pembelajaran berdiferensiasi dianggap terlalu sulit diterapkan dalam kelas.",
      "Menetapkan tujuan pembelajaran yang jelas, menyediakan sumber belajar yang bervariasi sesuai kebutuhan akses informasi, mengatur aktivitas dan pendampingan berdasarkan kesiapan peserta didik, serta memberikan pilihan produk dengan rubrik yang mengukur kompetensi yang sama. Guru juga menggunakan asesmen formatif untuk menyesuaikan pembelajaran berikutnya.",
      "Membuat rancangan pembelajaran yang sepenuhnya berbeda bagi setiap peserta didik, mulai dari tujuan, materi, aktivitas, hingga penilaian, tanpa menghubungkan seluruh kegiatan dengan tujuan pembelajaran bersama."
    ],
    "correctIndex": 2,
    "explanation": "Pembelajaran berdiferensiasi perlu dirancang secara terpadu melalui tiga pilar utama, yaitu konten, proses, dan produk. Guru menggunakan asesmen untuk mengenali kebutuhan peserta didik, memberikan penyesuaian yang relevan, dan tetap mengarahkan pembelajaran pada tujuan yang telah ditetapkan. Asesmen formatif juga digunakan untuk melihat perkembangan dan menentukan tindak lanjut.",
    "stepHint": "Fokus: Perencanaan Terpadu Diferensiasi Konten, Proses, dan Produk"
  },
  {
    "id": "pem-lvl3-23",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Ibu Lestari akan mengajarkan materi perubahan lingkungan kepada siswa kelas VI. Hasil asesmen diagnostik menunjukkan tiga kondisi berbeda. Sebagian siswa belum memahami penyebab perubahan lingkungan, sebagian sudah dapat menjelaskan dampaknya, sedangkan siswa lainnya mampu menganalisis solusi untuk mengatasi permasalahan lingkungan.Ibu Lestari ingin menyusun pembelajaran yang mencakup diferensiasi konten, proses, dan produk. Rancangan manakah yang paling tepat?",
    "scenarioContext": "Analisis Perencanaan Pembelajaran Berdiferensiasi",
    "options": [
      "Memberikan tujuan pembelajaran yang berbeda kepada setiap kelompok, kemudian menggunakan penilaian yang tidak saling berhubungan.",
      "Memberikan satu jenis materi dan aktivitas kepada seluruh siswa agar guru dapat menjaga keseragaman kegiatan.",
      "Menyediakan sumber informasi yang bervariasi, mengatur aktivitas berdasarkan kesiapan siswa, memberikan pilihan produk, dan menggunakan rubrik yang mengukur pemahaman tentang perubahan lingkungan berdasarkan tujuan pembelajaran yang sama.",
      "Membuat pembelajaran individual sepenuhnya berbeda untuk setiap siswa, termasuk menentukan kompetensi akhir yang berbeda tanpa mempertimbangkan tujuan pembelajaran kelas."
    ],
    "correctIndex": 2,
    "explanation": "Pembelajaran berdiferensiasi perlu menghubungkan hasil asesmen dengan penyesuaian konten, proses, dan produk. Perbedaan kegiatan tetap diarahkan pada tujuan pembelajaran yang telah ditetapkan.",
    "stepHint": "Fokus: Analisis Perencanaan Pembelajaran Berdiferensiasi"
  },
  {
    "id": "pem-lvl3-24",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Pak Adi menerapkan pembelajaran berdiferensiasi pada materi keliling dan luas bangun datar. Pada awal pembelajaran, ia membagi siswa ke dalam tiga kelompok berdasarkan kesiapan belajar. Setelah beberapa kegiatan, hasil asesmen formatif menunjukkan bahwa beberapa siswa dari kelompok yang awalnya membutuhkan bantuan sudah mampu mengerjakan soal secara mandiri. Sebaliknya, beberapa siswa yang awalnya sudah menguasai konsep mulai mengalami kesulitan ketika mengerjakan soal cerita. Tindakan terbaik yang perlu dilakukan Pak Adi adalah...",
    "scenarioContext": "Menyesuaikan Pembelajaran Berdasarkan Perkembangan Siswa",
    "options": [
      "Mengatur ulang kelompok dan bentuk pendampingan berdasarkan hasil asesmen terbaru serta memberikan kesempatan kepada siswa untuk memperoleh tantangan atau bantuan sesuai kebutuhan saat ini.",
      "Mempertahankan kelompok awal agar siswa tidak mengalami perubahan pola belajar.",
      "Memindahkan seluruh siswa yang berhasil ke kelompok paling tinggi tanpa memeriksa pemahaman mereka terhadap materi berikutnya.",
      "Mengulang seluruh materi dari awal karena hasil asesmen menunjukkan kemampuan siswa tidak sama."
    ],
    "correctIndex": 0,
    "explanation": "Kebutuhan belajar peserta didik dapat berubah seiring perkembangan pembelajaran. Guru perlu menggunakan asesmen secara berkelanjutan dan menyesuaikan kelompok, aktivitas, serta pendampingan.",
    "stepHint": "Fokus: Menyesuaikan Pembelajaran Berdasarkan Perkembangan Siswa"
  },
  {
    "id": "pem-lvl3-25",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran IPAS tentang rantai makanan, beberapa siswa telah menguasai materi lebih cepat dibandingkan teman-temannya. Mereka mulai kehilangan ketertarikan karena aktivitas yang diberikan terlalu mudah. Guru ingin tetap memberikan pembelajaran yang bermakna tanpa mengabaikan siswa lainnya. Strategi manakah yang paling tepat?",
    "scenarioContext": "Mengembangkan Pembelajaran bagi Siswa dengan Kesiapan Tinggi",
    "options": [
      "Meminta siswa tersebut menjadi asisten guru sepanjang pembelajaran agar tidak merasa bosan.",
      "Memberikan tugas yang sama dengan jumlah lebih banyak agar mereka tetap sibuk.",
      "Meminta siswa mengulang seluruh materi dari awal untuk memperkuat pemahaman.",
      "Memberikan kegiatan pengayaan berupa analisis dampak perubahan populasi salah satu organisme terhadap keseimbangan ekosistem dan meminta siswa menyampaikan alasan berdasarkan konsep yang dipelajari."
    ],
    "correctIndex": 3,
    "explanation": "Diferensiasi juga perlu memperhatikan peserta didik dengan kesiapan belajar tinggi. Mereka dapat diberikan tantangan yang mendorong pemikiran lebih mendalam, bukan hanya tambahan pekerjaan yang bersifat repetitif.",
    "stepHint": "Fokus: Mengembangkan Pembelajaran bagi Siswa dengan Kesiapan Tinggi"
  },
  {
    "id": "pem-lvl3-26",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Pada pembelajaran tentang teks narasi, Pak Surya memperoleh hasil asesmen awal berupa nilai tes tertulis, pengamatan aktivitas membaca, dan wawancara singkat. Hasilnya menunjukkan beberapa siswa memiliki nilai tes yang baik, tetapi masih kesulitan menjelaskan isi cerita secara lisan. Sementara itu, terdapat siswa dengan nilai tes sedang yang mampu menyampaikan pemahamannya melalui diskusi. Apa keputusan pembelajaran yang paling tepat?",
    "scenarioContext": "Menganalisis Hasil Asesmen untuk Menentukan Strategi",
    "options": [
      "Menggunakan nilai tes tertulis sebagai satu-satunya dasar pengelompokan karena hasil tersebut lebih mudah dibandingkan.",
      "Menggabungkan informasi dari berbagai hasil asesmen untuk mengenali kebutuhan siswa secara lebih menyeluruh, kemudian merancang aktivitas dan pendampingan yang sesuai.Menempatkan siswa dengan kemampuan berbicara baik ke kelompok tinggi dan siswa lainnya ke kelompok rendah.",
      "Memberikan materi yang sama kepada seluruh siswa karena hasil asesmen yang berbeda menunjukkan bahwa kemampuan mereka sulit dipetakan.",
      "Memberikan materi yang sama kepada seluruh siswa karena hasil asesmen yang berbeda menunjukkan bahwa kemampuan mereka sulit dipetakan."
    ],
    "correctIndex": 1,
    "explanation": "Guru sebaiknya tidak menentukan kebutuhan belajar hanya berdasarkan satu jenis asesmen. Informasi dari tes, observasi, dan komunikasi dengan siswa dapat memberikan gambaran yang lebih menyeluruh.",
    "stepHint": "Fokus: Menganalisis Hasil Asesmen untuk Menentukan Strategi"
  },
  {
    "id": "pem-lvl3-27",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Ibu Fitri memberikan tugas akhir tentang pelestarian lingkungan. Siswa dapat membuat poster, laporan, atau video presentasi. Ketika menilai hasilnya, Ibu Fitri memberikan nilai lebih tinggi kepada siswa yang membuat video karena dianggap membutuhkan keterampilan lebih kompleks dibandingkan poster. Apa yang sebaiknya dilakukan Ibu Fitri?",
    "scenarioContext": "Menjaga Validitas Penilaian Produk",
    "options": [
      "Mempertahankan penilaian tersebut karena produk yang lebih sulit dibuat seharusnya memperoleh nilai lebih tinggi.",
      "Memberikan nilai yang sama kepada seluruh siswa tanpa memeriksa isi produk.",
      "Menilai semua produk berdasarkan kompetensi yang ditargetkan, seperti ketepatan informasi, pemahaman masalah lingkungan, dan kelayakan solusi yang disampaikan.",
      "Mengubah seluruh tugas menjadi laporan tertulis agar guru lebih mudah menentukan nilai."
    ],
    "correctIndex": 2,
    "explanation": "Penilaian produk harus mengukur kompetensi yang menjadi tujuan pembelajaran, bukan hanya bentuk, tampilan, atau tingkat kerumitan media yang digunakan.",
    "stepHint": "Fokus: Menjaga Validitas Penilaian Produk"
  },
  {
    "id": "pem-lvl3-28",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Pak Reza mengajar kelas dengan jumlah siswa yang cukup banyak. Ia menemukan bahwa kebutuhan belajar siswa beragam, tetapi waktu pembelajaran dan fasilitas yang dimiliki terbatas. Ia khawatir pembelajaran berdiferensiasi mengharuskannya membuat rencana individual untuk setiap siswa. Tindakan yang paling realistis dan tepat adalah ...",
    "scenarioContext": "Mengatasi Hambatan Pelaksanaan Diferensiasi",
    "options": [
      "Menyusun beberapa variasi aktivitas dan bentuk pendampingan berdasarkan kebutuhan belajar yang ditemukan, menggunakan pengelompokan fleksibel, serta memanfaatkan media yang tersedia.",
      "Menghentikan penerapan pembelajaran berdiferensiasi karena jumlah siswa terlalu banyak.",
      "Membuat satu rencana pembelajaran individual untuk setiap siswa tanpa mempertimbangkan kemampuan pengelolaan kelas.",
      "Memusatkan pembelajaran pada siswa yang paling cepat memahami materi agar target pembelajaran dapat diselesaikan tepat waktu."
    ],
    "correctIndex": 0,
    "explanation": "Pembelajaran berdiferensiasi tidak mengharuskan guru membuat pembelajaran yang sepenuhnya berbeda untuk setiap individu. Guru dapat menggunakan kelompok fleksibel, aktivitas bertingkat, serta sumber belajar sederhana.",
    "stepHint": "Fokus: Mengatasi Hambatan Pelaksanaan Diferensiasi"
  },
  {
    "id": "pem-lvl3-29",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran tentang sistem pencernaan manusia, Ibu Maya telah menyediakan materi berupa bacaan, gambar organ, dan video. Namun, semua siswa masih diminta melakukan aktivitas yang sama dan menghasilkan laporan tertulis yang sama. Berdasarkan hasil asesmen, beberapa siswa membutuhkan pendampingan dalam memahami urutan proses pencernaan, sedangkan siswa lainnya telah mampu menjelaskan fungsi setiap organ. Apa perbaikan yang paling tepat dilakukan Ibu Maya?",
    "scenarioContext": "Mengintegrasikan Tiga Pilar Diferensiasi",
    "options": [
      "Menambahkan lebih banyak sumber bacaan tanpa mengubah aktivitas dan bentuk tugas yang diberikan.",
      "Membuat tujuan pembelajaran berbeda untuk setiap siswa berdasarkan hasil asesmen awal.",
      "Meminta seluruh siswa mengerjakan laporan dengan jumlah halaman yang berbeda berdasarkan kemampuan masing-masing.",
      "Mempertahankan variasi sumber belajar, menyesuaikan aktivitas dan pendampingan berdasarkan kesiapan siswa, serta memberikan pilihan bentuk produk yang tetap mengukur pemahaman sistem pencernaan."
    ],
    "correctIndex": 3,
    "explanation": "Diferensiasi konten saja belum mencakup seluruh aspek pembelajaran berdiferensiasi. Guru juga perlu memperhatikan proses dan produk agar kebutuhan belajar peserta didik dapat diakomodasi secara lebih menyeluruh.",
    "stepHint": "Fokus: Mengintegrasikan Tiga Pilar Diferensiasi"
  },
  {
    "id": "pem-lvl3-30",
    "topicId": "diferensiasi-konten",
    "level": 3,
    "kind": "mcq",
    "prompt": "Setelah satu semester menerapkan pembelajaran berdiferensiasi, Bu Ratna ingin mengevaluasi keberhasilannya. Ia menemukan bahwa keterlibatan siswa meningkat, tetapi beberapa siswa masih belum mencapai tujuan pembelajaran. Sementara itu, sebagian siswa sudah mampu menguasai materi lebih awal. Langkah tindak lanjut manakah yang paling tepat?",
    "scenarioContext": "Mengevaluasi dan Memperbaiki Pembelajaran Berdiferensiasi",
    "options": [
      "Menyimpulkan bahwa pembelajaran sudah berhasil karena sebagian besar siswa terlihat aktif.",
      "Menganalisis hasil asesmen dan perkembangan setiap siswa, mengidentifikasi bagian pembelajaran yang belum efektif, serta memperbaiki konten, proses, dan produk untuk pembelajaran selanjutnya.",
      "Menghentikan pembelajaran berdiferensiasi karena belum seluruh siswa memperoleh hasil yang sama.",
      "Memberikan tugas tambahan kepada seluruh siswa tanpa mempertimbangkan hasil evaluasi sebelumnya."
    ],
    "correctIndex": 1,
    "explanation": "Penerapan diferensiasi memperhatikan kesiapan dan akses belajar.",
    "stepHint": "Fokus: Mengevaluasi dan Memperbaiki Pembelajaran Berdiferensiasi"
  },
  {
    "id": "ink-lvl1-1",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pak Dedi mengajar IPAS kelas IV dengan materi bagian-bagian tumbuhan. Di kelasnya terdapat seorang siswa bernama Rafi (nama samaran) yang memiliki hambatan pendengaran. Berdasarkan profil kebutuhan belajarnya, Rafi lebih mudah memahami penjelasan melalui gambar, tulisan, dan demonstrasi visual. Namun, selama ini Pak Dedi lebih banyak menjelaskan materi secara lisan sambil sesekali menulis poin penting di papan tulis. Rancangan pembelajaran manakah yang paling tepat diterapkan Pak Dedi?",
    "scenarioContext": "Aksesibilitas Pembelajaran",
    "options": [
      "Tetap menggunakan penjelasan lisan sebagai metode utama, kemudian meminta Rafi menyalin catatan teman sebangkunya agar memperoleh informasi yang sama dengan siswa lainnya.",
      "Menyajikan materi melalui gambar bagian tumbuhan yang dilengkapi label dan keterangan tertulis, menggunakan video dengan subtitle, serta demonstrasi langsung. Guru memastikan posisi dan arah wajahnya mudah dilihat Rafi ketika memberikan penjelasan, sekaligus melibatkan Rafi dalam kegiatan pengamatan dan diskusi kelompok dengan dukungan komunikasi yang sesuai.",
      "Memindahkan Rafi ke kelompok khusus dan memberikan lembar kerja berupa kegiatan mewarnai gambar bagian tumbuhan, sedangkan siswa lainnya tetap melakukan pengamatan dan diskusi mengenai fungsi setiap bagian.",
      "Memberikan tugas membaca buku secara mandiri kepada Rafi selama guru menjelaskan materi kepada siswa lainnya, kemudian menilai Rafi hanya berdasarkan kelengkapan gambar yang diwarnainya."
    ],
    "correctIndex": 1,
    "explanation": "Guru perlu menyediakan akses informasi melalui media visual dan tertulis, memastikan komunikasi dapat diakses, serta tetap melibatkan peserta didik dalam kegiatan pembelajaran. Hambatan pendengaran tidak berarti siswa tidak mampu memahami materi atau harus dipisahkan dari kegiatan kelas.",
    "stepHint": "Fokus: Aksesibilitas Pembelajaran"
  },
  {
    "id": "ink-lvl1-2",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Ibu Lina mengajar Matematika kelas III dengan materi bangun datar. Di kelasnya terdapat seorang siswa bernama Fajar (nama samaran) yang memiliki hambatan penglihatan berupa low vision. Berdasarkan profil kebutuhannya, Fajar lebih mudah mengenali bentuk dan perbedaan bangun datar melalui objek berukuran cukup besar, warna dengan kontras yang jelas, serta bentuk yang dapat diraba. Namun, Ibu Lina selama ini menggunakan gambar-gambar kecil pada lembar kerja yang sama untuk seluruh siswa. Rancangan pembelajaran manakah yang paling tepat diterapkan Ibu Lina?",
    "scenarioContext": "Adaptasi Media Pembelajaran",
    "options": [
      "Tetap menggunakan lembar kerja bergambar berukuran kecil seperti siswa lainnya, kemudian meminta teman sebangku Fajar membacakan nama setiap bangun datar yang ditunjukkan guru.",
      "Mengizinkan Fajar hanya mendengarkan penjelasan guru tanpa mengikuti kegiatan identifikasi bangun datar karena kegiatan pengamatan visual dianggap kurang sesuai untuk dirinya.",
      "Meminta Fajar mengerjakan latihan di ruang terpisah menggunakan materi yang berbeda, sedangkan siswa lainnya melakukan kegiatan mengidentifikasi bentuk bangun datar melalui gambar.",
      "Menyediakan gambar bangun datar dengan ukuran lebih besar dan kontras yang jelas, menggunakan model bangun datar yang dapat diraba, menjelaskan karakteristik bentuk secara lisan, serta mengatur posisi belajar Fajar agar dapat mengakses media dengan lebih mudah. Fajar tetap mengikuti kegiatan pengamatan dan pengelompokan bangun datar bersama teman-temannya."
    ],
    "correctIndex": 3,
    "explanation": "Media perlu disesuaikan dengan kemampuan penglihatan peserta didik. Penggunaan bahan berukuran besar, kontras yang jelas, pengalaman taktil, dan penjelasan verbal dapat membantu akses terhadap materi tanpa menghilangkan kesempatan siswa untuk terlibat dalam pembelajaran bersama.",
    "stepHint": "Fokus: Adaptasi Media Pembelajaran"
  },
  {
    "id": "ink-lvl1-3",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Seorang guru mengajarkan materi tentang ekosistem. Setelah melakukan asesmen awal, guru menemukan bahwa peserta didik memiliki kebutuhan yang berbeda dalam mengakses informasi. Sebagian lebih mudah memahami materi melalui gambar dan diagram, sebagian lainnya terbantu dengan bacaan, sedangkan peserta didik yang sudah memahami konsep dasar membutuhkan informasi pengayaan. Selama ini, guru hanya menggunakan satu buku sebagai sumber belajar seluruh peserta didik. Rancangan pembelajaran manakah yang paling tepat diterapkan?",
    "scenarioContext": "Diferensiasi Konten",
    "options": [
      "Memberikan buku yang sama kepada seluruh peserta didik dan meminta mereka mempelajari materi dengan cara yang seragam.",
      "Memberikan materi dan tujuan pembelajaran yang berbeda sepenuhnya berdasarkan kemampuan peserta didik sehingga setiap kelompok memiliki kompetensi akhir yang tidak sama.",
      "Menyediakan beberapa sumber belajar, seperti diagram, teks penjelasan, gambar, dan bacaan pengayaan. Seluruh peserta didik tetap mempelajari konsep dan tujuan pembelajaran yang sama, tetapi dapat mengakses materi melalui sumber yang sesuai dengan kebutuhannya.",
      "Membebaskan peserta didik memilih topik apa pun yang ingin dipelajari tanpa menghubungkannya dengan tujuan pembelajaran."
    ],
    "correctIndex": 2,
    "explanation": "Diferensiasi konten berkaitan dengan penyesuaian materi dan cara peserta didik mengakses informasi. Guru dapat menyediakan sumber belajar yang bervariasi tanpa harus mengubah tujuan pembelajaran. Diferensiasi bukan berarti setiap kelompok harus mempelajari kompetensi yang berbeda.",
    "stepHint": "Fokus: Diferensiasi Konten"
  },
  {
    "id": "ink-lvl1-4",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Dalam suatu pembelajaran, guru menemukan bahwa sebagian peserta didik membutuhkan contoh konkret dan pendampingan bertahap untuk memahami materi. Sebagian lainnya sudah mampu mengerjakan latihan dengan sedikit bantuan, sedangkan peserta didik lainnya dapat menyelesaikan persoalan secara mandiri. Strategi diferensiasi proses manakah yang paling tepat dilakukan guru?",
    "scenarioContext": "Diferensiasi Proses",
    "options": [
      "Memberikan aktivitas dan tingkat pendampingan yang sama kepada seluruh peserta didik agar tidak terjadi perbedaan perlakuan.",
      "Membuat pembelajaran individual yang sepenuhnya berbeda untuk setiap peserta didik sehingga guru harus menyiapkan aktivitas khusus bagi masing-masing orang.",
      "Menyediakan aktivitas dan pendampingan berdasarkan kebutuhan belajar, kemudian melakukan pemeriksaan pemahaman untuk menyesuaikan kembali bantuan atau tantangan yang diberikan.",
      "Membagi peserta didik berdasarkan hasil asesmen awal dan mempertahankan kelompok tersebut selama satu semester agar pembelajaran lebih mudah dikelola."
    ],
    "correctIndex": 2,
    "explanation": "Diferensiasi proses berhubungan dengan penyesuaian aktivitas, strategi, dan pendampingan selama peserta didik mempelajari materi. Guru tidak harus membuat aktivitas yang sepenuhnya berbeda untuk setiap individu. Pengelompokan juga sebaiknya fleksibel dan dapat berubah sesuai perkembangan belajar.",
    "stepHint": "Fokus: Diferensiasi Proses"
  },
  {
    "id": "ink-lvl1-5",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Bu Siska mengajar Bahasa Indonesia kelas IV dengan materi cerita rakyat. Di kelasnya terdapat peserta didik dengan hambatan pendengaran yang membutuhkan dukungan visual untuk memahami informasi. Selama pembelajaran, guru biasanya hanya membacakan cerita secara lisan. Apa yang sebaiknya dilakukan Bu Siska?",
    "scenarioContext": "Akses Informasi bagi Peserta Didik dengan Hambatan Pendengaran",
    "options": [
      "Menyajikan cerita melalui teks tertulis, gambar pendukung, dan video dengan teks terjemahan atau subtitle yang sesuai, serta memastikan instruksi pembelajaran dapat dipahami.",
      "Meminta peserta didik tersebut membaca buku secara mandiri tanpa mengikuti kegiatan kelas.",
      "Mengurangi materi yang diberikan karena peserta didik dengan hambatan pendengaran dianggap sulit memahami cerita.",
      "Meminta teman sebangkunya mengerjakan seluruh tugas dan menjelaskan hasilnya setelah pembelajaran selesai."
    ],
    "correctIndex": 0,
    "explanation": "Guru perlu menyediakan akses informasi yang sesuai dengan kebutuhan komunikasi peserta didik. Dukungan visual dan tertulis dapat membantu peserta didik memahami materi sekaligus tetap berpartisipasi dalam pembelajaran.",
    "stepHint": "Fokus: Akses Informasi bagi Peserta Didik dengan Hambatan Pendengaran"
  },
  {
    "id": "ink-lvl1-6",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pak Anton mengajar Matematika tentang bangun ruang. Terdapat seorang peserta didik dengan hambatan penglihatan yang mengalami kesulitan mengenali gambar bangun ruang berukuran kecil pada buku pelajaran. Media manakah yang paling tepat digunakan?",
    "scenarioContext": "Penyesuaian Media bagi Peserta Didik dengan Hambatan Penglihatan",
    "options": [
      "Memberikan soal yang lebih sedikit tanpa menggunakan media tambahan.",
      "Meminta peserta didik hanya mendengarkan penjelasan guru tanpa mengikuti kegiatan.",
      "Memisahkan peserta didik dari kelompok agar dapat mengerjakan tugas secara mandiri.",
      "Menyediakan model bangun ruang yang dapat diraba, menggunakan ukuran media yang sesuai, dan memberikan penjelasan mengenai karakteristik setiap bangun ruang."
    ],
    "correctIndex": 3,
    "explanation": "Guru dapat menyesuaikan media pembelajaran melalui benda konkret, pengalaman taktil, dan penjelasan verbal agar peserta didik dapat mengakses materi sesuai kebutuhannya.",
    "stepHint": "Fokus: Penyesuaian Media bagi Peserta Didik dengan Hambatan Penglihatan"
  },
  {
    "id": "ink-lvl1-7",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran kelompok, Ibu Wulan menemukan seorang peserta didik autistik yang membutuhkan instruksi jelas dan urutan kegiatan yang terstruktur. Peserta didik tersebut terlihat kebingungan ketika guru langsung mengubah aktivitas tanpa pemberitahuan. Apa tindakan yang sebaiknya dilakukan Ibu Wulan?",
    "scenarioContext": "Penyesuaian Instruksi bagi Peserta Didik Autistik",
    "options": [
      "Meminta peserta didik mengikuti perubahan kegiatan secara spontan agar terbiasa dengan situasi yang tidak terduga.",
      "Memberikan jadwal visual, instruksi secara bertahap, serta pemberitahuan sebelum pergantian kegiatan.",
      "Mengeluarkan peserta didik dari kegiatan kelompok agar pembelajaran berjalan lebih cepat.",
      "Membiarkan teman sekelompoknya mengambil alih seluruh tugas yang diberikan."
    ],
    "correctIndex": 1,
    "explanation": "Peserta didik autistik dapat memiliki kebutuhan yang berbeda-beda. Guru perlu memahami profil kebutuhan individual dan memberikan struktur kegiatan yang sesuai, bukan menerapkan asumsi yang sama kepada semua peserta didik autistik.",
    "stepHint": "Fokus: Penyesuaian Instruksi bagi Peserta Didik Autistik"
  },
  {
    "id": "ink-lvl1-8",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Bu Rika mengajar di kelas yang memiliki seorang peserta didik pengguna kursi roda. Ketika melakukan kegiatan kelompok, meja yang digunakan terlalu tinggi dan beberapa bahan pembelajaran sulit dijangkau oleh peserta didik tersebut. Apa tindakan yang tepat?",
    "scenarioContext": "Aksesibilitas Lingkungan Belajar",
    "options": [
      "Meminta peserta didik mengamati kegiatan dari tempat duduk tanpa ikut terlibat.",
      "Memindahkan peserta didik ke ruangan lain agar kegiatan kelompok tidak terganggu.",
      "Menyesuaikan posisi meja dan bahan pembelajaran agar dapat dijangkau, serta memastikan peserta didik tetap memperoleh peran aktif dalam kelompok.",
      "Mengganti seluruh kegiatan peserta didik dengan tugas tertulis yang lebih mudah."
    ],
    "correctIndex": 2,
    "explanation": "Aksesibilitas lingkungan merupakan bagian penting dalam pembelajaran inklusif. Peserta didik dengan hambatan fisik perlu memperoleh kesempatan untuk terlibat aktif melalui penyesuaian lingkungan dan aktivitas.",
    "stepHint": "Fokus: Aksesibilitas Lingkungan Belajar"
  },
  {
    "id": "ink-lvl1-9",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pak Danu mengajar IPAS dengan materi jenis-jenis hewan. Seorang peserta didik mengalami kesulitan membaca teks yang terlalu padat dan membutuhkan waktu lebih lama untuk memahami informasi tertulis. Guru ingin memastikan peserta didik tetap memahami materi. Strategi yang paling tepat adalah ...",
    "scenarioContext": "Penyesuaian Bahan Bacaan",
    "options": [
      "Menyediakan teks dengan tata letak yang lebih mudah dibaca, membagi informasi menjadi bagian-bagian yang jelas, serta menggunakan gambar pendukung atau bantuan audio sesuai kebutuhan peserta didik.",
      "Mengurangi seluruh isi materi agar peserta didik hanya mempelajari beberapa nama hewan.",
      "Meminta peserta didik mengerjakan tugas lain yang tidak berkaitan dengan materi.",
      "Mengharuskan peserta didik membaca dengan kecepatan yang sama seperti teman-temannya tanpa bantuan tambahan."
    ],
    "correctIndex": 0,
    "explanation": "Penyesuaian bahan bacaan dapat membantu peserta didik mengakses informasi. Guru perlu tetap memperhatikan tujuan pembelajaran agar dukungan yang diberikan tidak menghilangkan kompetensi yang seharusnya dipelajari.",
    "stepHint": "Fokus: Penyesuaian Bahan Bacaan"
  },
  {
    "id": "ink-lvl1-10",
    "topicId": "pembelajaran-inklusif",
    "level": 1,
    "kind": "mcq",
    "prompt": "Pada pembelajaran Seni Budaya, Pak Hadi memberikan tugas membuat karya sederhana secara berkelompok. Terdapat seorang peserta didik dengan kebutuhan khusus yang sering hanya menjadi pengamat karena teman-temannya mengambil alih seluruh pekerjaan. Apa yang sebaiknya dilakukan Pak Hadi?",
    "scenarioContext": "Partisipasi Peserta Didik dalam Kegiatan Kelas",
    "options": [
      "Membiarkan kondisi tersebut karena peserta didik sudah berada dalam kelompok.",
      "Meminta peserta didik mengerjakan tugas secara terpisah agar tidak memperlambat teman- temannya.",
      "Meminta teman kelompok mengerjakan seluruh tugas dan mencantumkan nama peserta didik tersebut pada hasil karya.",
      "Memberikan peran yang bermakna berdasarkan kemampuan dan kebutuhannya, serta memastikan ia terlibat dalam proses pengambilan keputusan dan kegiatan kelompok."
    ],
    "correctIndex": 3,
    "explanation": "Pembelajaran inklusif bukan sekadar menempatkan semua peserta didik dalam satu kelas. Guru juga perlu memastikan setiap peserta didik memiliki kesempatan berpartisipasi secara aktif dan bermakna.",
    "stepHint": "Fokus: Partisipasi Peserta Didik dalam Kegiatan Kelas"
  },
  {
    "id": "ink-lvl2-11",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Arif mengajar IPAS kelas V dengan kegiatan proyek pengelompokan sampah organik dan anorganik. Di kelasnya terdapat seorang siswa bernama Naufal (nama samaran) yang merupakan peserta didik autistik. Berdasarkan profil kebutuhan belajarnya, Naufal lebih nyaman dengan instruksi yang jelas, urutan kegiatan yang dapat diprediksi, dan suasana belajar yang tidak terlalu bising. Ia terkadang mengalami kesulitan ketika kegiatan kelompok berubah secara tiba-tiba dan seluruh siswa berbicara bersamaan. Rancangan pembelajaran manakah yang paling tepat diterapkan Pak Arif?",
    "scenarioContext": "Penyesuaian Aktivitas dan Lingkungan",
    "options": [
      "Menyampaikan urutan kegiatan menggunakan jadwal visual dan instruksi tertulis yang bertahap, memberikan pemberitahuan sebelum pergantian aktivitas, mengatur kegiatan kelompok dengan pembagian peran yang jelas, serta menyediakan alternatif tempat yang lebih tenang ketika diperlukan. Naufal tetap dilibatkan dalam kegiatan kelompok sesuai kenyamanan dan kebutuhan komunikasinya.",
      "Mengeluarkan Naufal dari kegiatan kelompok dan memberikan tugas individu di luar kelas agar ia tidak terganggu oleh aktivitas teman-temannya.",
      "Meminta Naufal mengikuti seluruh kegiatan kelompok secara spontan tanpa pemberitahuan sebelumnya agar terbiasa menghadapi perubahan situasi dan mampu beradaptasi seperti siswa lainnya.",
      "Meminta salah satu siswa mengerjakan seluruh bagian proyek untuk Naufal, sedangkan Naufal cukup mengamati agar tidak mengalami kesulitan ketika kegiatan kelompok berlangsung."
    ],
    "correctIndex": 0,
    "explanation": "Guru perlu menyesuaikan struktur kegiatan, cara memberikan instruksi, transisi aktivitas, dan kondisi lingkungan berdasarkan kebutuhan individual peserta didik. Penyesuaian tersebut tidak berarti mengeluarkan siswa dari kegiatan sosial atau menghilangkan kesempatan berpartisipasi. Peserta didik autistik memiliki karakteristik dan kebutuhan yang beragam. Karena itu, guru perlu menggunakan informasi hasil identifikasi dan asesmen, bukan menganggap semua peserta didik autistik membutuhkan penanganan yang sama.",
    "stepHint": "Fokus: Penyesuaian Aktivitas dan Lingkungan"
  },
  {
    "id": "ink-lvl2-12",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Ibu Tika mengajar Matematika kelas IV dengan materi mengenal nilai uang dan penggunaannya dalam kehidupan sehari-hari. Di kelasnya terdapat seorang siswa bernama Bima (nama samaran) yang memiliki hambatan intelektual. Berdasarkan hasil asesmen dan profil belajarnya, Bima membutuhkan instruksi sederhana secara bertahap, pengulangan, serta penggunaan benda konkret untuk memahami konsep bilangan dan nilai uang. Sementara itu, siswa lainnya sudah mulai mempelajari penyelesaian soal transaksi sederhana. Rancangan pembelajaran manakah yang paling tepat diterapkan Ibu Tika?",
    "scenarioContext": "Penyesuaian Materi dan Pendampingan",
    "options": [
      "Memberikan seluruh soal transaksi yang sama kepada Bima tanpa bantuan tambahan agar ia dapat mengikuti target dan kecepatan belajar teman-temannya.",
      "Memisahkan Bima dari kelompok belajar dan memberinya tugas mewarnai gambar uang, sementara siswa lain mengerjakan kegiatan mengenali nilai uang dan simulasi jual beli.",
      "Menggunakan uang mainan atau benda konkret untuk membantu Bima mengenali nilai uang, memberikan instruksi satu per satu disertai contoh langsung dan pengulangan, serta memberi kesempatan berlatih transaksi sederhana. Bima tetap terlibat dalam kegiatan simulasi jual beli bersama teman-temannya dengan target belajar dan tingkat bantuan yang disusun berdasarkan hasil asesmen individualnya.",
      "Menyerahkan seluruh proses belajar Bima kepada temannya dan hanya menilai Bima berdasarkan kemampuan mengikuti kelompok tanpa memberikan pendampingan atau instruksi khusus."
    ],
    "correctIndex": 2,
    "explanation": "Guru perlu menggunakan media konkret, instruksi bertahap, pengulangan, dan pendampingan yang sesuai dengan kebutuhan peserta didik. Penyesuaian tujuan atau target belajar dapat dilakukan berdasarkan asesmen individual, tetapi peserta didik tetap perlu memperoleh kesempatan berpartisipasi dalam pembelajaran yang bermakna.",
    "stepHint": "Fokus: Penyesuaian Materi dan Pendampingan"
  },
  {
    "id": "ink-lvl2-13",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "sehari-hari. Di kelasnya terdapat peserta didik dengan hambatan intelektual yang membutuhkan instruksi sederhana, pengulangan, dan penggunaan benda konkret untuk memahami konsep. Sementara itu, peserta didik lainnya sudah mulai mempelajari penyelesaian transaksi sederhana. Rancangan pembelajaran manakah yang paling tepat dilakukan guru?",
    "scenarioContext": "Seorang guru mengajarkan materi tentang nilai uang dan penggunaannya dalam kehidupan",
    "options": [
      "Memberikan seluruh soal transaksi dengan tingkat kesulitan yang sama tanpa bantuan tambahan agar peserta didik tersebut dapat mengikuti kecepatan belajar teman-temannya.",
      "Memisahkan peserta didik dari kegiatan kelas dan memberikan tugas mewarnai gambar uang, sementara peserta didik lainnya melakukan simulasi transaksi.",
      "Menggunakan benda konkret seperti uang mainan, memberikan instruksi secara bertahap disertai contoh dan pengulangan, serta menyediakan kesempatan untuk berlatih transaksi sederhana. Peserta didik tetap dilibatkan dalam kegiatan bersama dengan target dan tingkat bantuan yang disesuaikan berdasarkan hasil asesmen individual.",
      "Menyerahkan seluruh proses pembelajaran kepada teman sekelompok dan menilai peserta didik hanya berdasarkan kemampuannya mengikuti kegiatan kelompok."
    ],
    "correctIndex": 2,
    "explanation": "Guru dapat menyesuaikan materi, media, instruksi, dan pendampingan berdasarkan kebutuhan individual. Penggunaan benda konkret, pengulangan, dan langkah pembelajaran yang terstruktur dapat membantu peserta didik memahami materi. Penyesuaian target belajar perlu didasarkan pada asesmen, bukan asumsi bahwa semua peserta didik dengan hambatan intelektual memiliki kemampuan yang sama.",
    "stepHint": "Fokus: Seorang guru mengajarkan materi tentang nilai uang dan penggunaannya dalam kehidupan"
  },
  {
    "id": "ink-lvl2-14",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Seorang guru mengadakan proyek kelompok. Di kelasnya terdapat peserta didik autistik yang membutuhkan instruksi jelas, urutan kegiatan yang dapat diprediksi, dan lingkungan belajar yang tidak terlalu bising. Peserta didik tersebut terkadang mengalami kesulitan ketika kegiatan berubah secara tiba-tiba atau ketika banyak orang berbicara bersamaan. Rancangan pembelajaran manakah yang paling tepat diterapkan?",
    "scenarioContext": "Penyesuaian Aktivitas dan Lingkungan bagi Peserta Didik Autistik",
    "options": [
      "Menyampaikan urutan kegiatan melalui jadwal visual, memberikan instruksi secara bertahap, memberitahukan perubahan kegiatan sebelumnya, membagi peran kelompok dengan jelas, dan menyediakan pilihan tempat yang lebih tenang ketika diperlukan. Peserta didik tetap dilibatkan dalam kegiatan sesuai kebutuhan dan kenyamanannya.",
      "Mengeluarkan peserta didik dari kegiatan kelompok dan memberikan tugas individu di luar kelas agar tidak terganggu oleh aktivitas teman-temannya.",
      "Meminta peserta didik mengikuti seluruh kegiatan secara spontan tanpa pemberitahuan agar terbiasa menghadapi perubahan situasi.",
      "Meminta teman sekelompok mengerjakan seluruh tugas untuk peserta didik tersebut agar kegiatan dapat berlangsung tanpa hambatan."
    ],
    "correctIndex": 0,
    "explanation": "Penerapan diferensiasi memperhatikan kesiapan dan akses belajar.",
    "stepHint": "Fokus: Penyesuaian Aktivitas dan Lingkungan bagi Peserta Didik Autistik"
  },
  {
    "id": "ink-lvl2-15",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Bima mengajar IPAS kelas V dengan kegiatan diskusi mengenai pencemaran air. Di kelasnya terdapat peserta didik dengan hambatan pendengaran yang dapat berkomunikasi melalui tulisan dan dukungan visual. Namun, kegiatan diskusi biasanya berlangsung dengan banyak siswa berbicara secara bersamaan. Strategi manakah yang paling tepat diterapkan?",
    "scenarioContext": "Penyesuaian Komunikasi dalam Aktivitas Kelompok",
    "options": [
      "Mengeluarkan peserta didik tersebut dari diskusi dan memberikan tugas tertulis secara terpisah.",
      "Meminta teman sekelompoknya menyampaikan seluruh pendapat atas nama peserta didik tersebut.",
      "Mengatur diskusi dengan giliran berbicara, menyediakan pertanyaan dan informasi tertulis, menggunakan dukungan komunikasi visual, serta memberikan kesempatan kepada peserta didik untuk menyampaikan pendapatnya.",
      "Meminta peserta didik mengikuti diskusi seperti biasa tanpa penyesuaian karena semua siswa memiliki hak yang sama."
    ],
    "correctIndex": 2,
    "explanation": "Penyesuaian komunikasi diperlukan agar seluruh peserta didik dapat mengikuti kegiatan diskusi. Guru dapat mengatur giliran berbicara dan menyediakan dukungan visual maupun tertulis tanpa menghilangkan kesempatan berpartisipasi.",
    "stepHint": "Fokus: Penyesuaian Komunikasi dalam Aktivitas Kelompok"
  },
  {
    "id": "ink-lvl2-16",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Ibu Sari mengajar Matematika kelas III. Salah satu peserta didik sering kesulitan mempertahankan perhatian ketika guru memberikan instruksi panjang dan kegiatan berlangsung dalam waktu yang lama. Peserta didik tersebut dapat menyelesaikan tugas dengan lebih baik ketika diberikan arahan singkat dan kegiatan yang terstruktur. Apa strategi yang paling tepat?",
    "scenarioContext": "Penyesuaian Aktivitas bagi Peserta Didik dengan Kebutuhan Pengaturan Perhatian",
    "options": [
      "Memberikan hukuman setiap kali peserta didik kehilangan perhatian agar ia terbiasa mengikuti pembelajaran.",
      "Membagi instruksi menjadi langkah-langkah singkat, menggunakan pengingat visual, memberikan jeda aktivitas yang sesuai, dan memantau perkembangan pengerjaan tugas.",
      "Meminta peserta didik mengerjakan seluruh tugas sendiri di luar kelas.",
      "Mengurangi seluruh materi pembelajaran karena peserta didik dianggap tidak mampu mengikuti kegiatan kelas."
    ],
    "correctIndex": 1,
    "explanation": "Guru dapat menyesuaikan instruksi, durasi aktivitas, dan dukungan belajar berdasarkan kebutuhan peserta didik. Penyesuaian tidak berarti menghilangkan kesempatan belajar atau memberikan hukuman atas kesulitan yang dialami.",
    "stepHint": "Fokus: Penyesuaian Aktivitas bagi Peserta Didik dengan Kebutuhan Pengaturan Perhatian"
  },
  {
    "id": "ink-lvl2-17",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Dedi mengajar IPAS dengan materi siklus air. Di kelasnya terdapat peserta didik yang mengalami hambatan dalam menyampaikan jawaban secara lisan, tetapi mampu menunjukkan pemahaman melalui gambar, pilihan simbol, dan tulisan sederhana. Bagaimana sebaiknya Pak Dedi melakukan penilaian?",
    "scenarioContext": "Alternatif Cara Menyampaikan Pemahaman",
    "options": [
      "Memberikan nilai rendah karena peserta didik tidak dapat menjawab pertanyaan secara lisan.",
      "Meminta peserta didik menghafalkan penjelasan agar dapat memberikan jawaban seperti teman-temannya.",
      "Mengganti penilaian dengan tugas mewarnai yang tidak berkaitan dengan tujuan pembelajaran.",
      "Memberikan alternatif cara untuk menunjukkan pemahaman, seperti menyusun gambar urutan siklus air atau menggunakan simbol dan tulisan, selama tetap mengukur kompetensi yang dituju."
    ],
    "correctIndex": 3,
    "explanation": "Guru perlu memperhatikan apakah kemampuan berbicara merupakan kompetensi yang sedang dinilai atau hanya cara untuk menyampaikan jawaban. Apabila tujuan pembelajaran adalah memahami siklus air, peserta didik dapat diberikan alternatif komunikasi yang sesuai.",
    "stepHint": "Fokus: Alternatif Cara Menyampaikan Pemahaman"
  },
  {
    "id": "ink-lvl2-18",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Ibu Rina mengajar materi peta Indonesia. Salah satu peserta didik memiliki hambatan penglihatan dan kesulitan membaca informasi pada peta yang dicetak biasa. Guru ingin peserta didik tersebut tetap memahami letak wilayah dan hubungan antardaerah. Strategi yang paling tepat adalah ...",
    "scenarioContext": "Adaptasi Materi Geografi bagi Peserta Didik dengan Hambatan Penglihatan",
    "options": [
      "Memberikan tugas yang berbeda dan tidak berkaitan dengan materi peta.",
      "Meminta teman sekelompoknya menjelaskan peta tanpa melibatkan peserta didik tersebut dalam kegiatan.",
      "Menggunakan peta timbul atau peta dengan penanda taktil, memberikan deskripsi verbal, serta melibatkan peserta didik dalam kegiatan mengidentifikasi wilayah.",
      "Meminta peserta didik hanya mendengarkan materi tanpa mengikuti kegiatan pengamatan."
    ],
    "correctIndex": 2,
    "explanation": "Guru dapat menggunakan media taktil dan deskripsi verbal sebagai alternatif akses terhadap informasi visual. Peserta didik tetap dapat terlibat dalam kegiatan yang mengarah pada tujuan pembelajaran.",
    "stepHint": "Fokus: Adaptasi Materi Geografi bagi Peserta Didik dengan Hambatan Penglihatan"
  },
  {
    "id": "ink-lvl2-19",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran Bahasa Indonesia, Ibu Yani meminta siswa mempresentasikan hasil pekerjaannya di depan kelas. Salah satu peserta didik terlihat sangat cemas ketika harus berbicara di hadapan banyak orang, tetapi mampu menunjukkan pemahamannya melalui diskusi kelompok kecil. Apa yang sebaiknya dilakukan Ibu Yani?",
    "scenarioContext": "Penyesuaian Lingkungan Psikologis dan Sosial",
    "options": [
      "Memberikan pilihan bentuk penyampaian, misalnya presentasi kelompok kecil atau penjelasan langsung kepada guru, dengan tetap mengukur kompetensi yang menjadi tujuan pembelajaran.",
      "Menghapus seluruh tugas presentasi untuk peserta didik tersebut tanpa mempertimbangkan tujuan pembelajaran.",
      "Memaksa peserta didik melakukan presentasi di depan kelas agar memiliki kemampuan yang sama dengan teman-temannya.",
      "Memberikan nilai berdasarkan keberanian tampil tanpa memperhatikan isi informasi yang disampaikan."
    ],
    "correctIndex": 0,
    "explanation": "Guru dapat mempertimbangkan kebutuhan emosional dan kenyamanan peserta didik. Bentuk partisipasi dapat disesuaikan selama kompetensi yang dinilai tetap diperhatikan.",
    "stepHint": "Fokus: Penyesuaian Lingkungan Psikologis dan Sosial"
  },
  {
    "id": "ink-lvl2-20",
    "topicId": "pembelajaran-inklusif",
    "level": 2,
    "kind": "mcq",
    "prompt": "Pak Hasan telah memberikan penyesuaian pembelajaran kepada seorang peserta didik yang membutuhkan pendampingan khusus. Namun, setelah beberapa pertemuan, peserta didik tersebut masih belum menunjukkan perkembangan yang diharapkan. Apa tindakan yang paling tepat?",
    "scenarioContext": "Evaluasi Penyesuaian Pembelajaran Inklusif",
    "options": [
      "Menghentikan penyesuaian karena strategi yang digunakan belum memberikan hasil.",
      "Meminta peserta didik mengikuti pembelajaran seperti siswa lainnya tanpa bantuan tambahan.",
      "Menyimpulkan bahwa peserta didik tidak mampu mencapai tujuan pembelajaran.",
      "Mengevaluasi efektivitas penyesuaian bersama peserta didik dan pihak terkait, memeriksa hambatan yang masih muncul, serta memperbaiki dukungan berdasarkan kebutuhan aktualnya."
    ],
    "correctIndex": 3,
    "explanation": "Penyesuaian pembelajaran perlu dipantau dan dievaluasi secara berkala. Jika strategi belum efektif, guru perlu mencari penyebab dan menyesuaikan dukungan berdasarkan hasil pengamatan serta informasi dari pihak terkait.",
    "stepHint": "Fokus: Evaluasi Penyesuaian Pembelajaran Inklusif"
  },
  {
    "id": "ink-lvl3-21",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Pak Hendra mengajar IPAS kelas V dengan kegiatan proyek membuat model sederhana siklus air secara berkelompok. Di kelasnya terdapat seorang siswa bernama Beni (nama samaran) yang memiliki hambatan fisik dan menggunakan kursi roda. Berdasarkan profil kebutuhan belajarnya, Beni dapat memahami materi dan menyampaikan gagasannya secara lisan, tetapi mengalami keterbatasan dalam menjangkau alat pada meja yang terlalu tinggi dan melakukan beberapa aktivitas yang memerlukan keterampilan motorik halus. Kegiatan proyek dirancang menggunakan beberapa bahan yang harus dipotong, ditempel, dan disusun oleh siswa. Rancangan pembelajaran manakah yang paling tepat diterapkan Pak Hendra?",
    "scenarioContext": "Aksesibilitas dan Partisipasi",
    "options": [
      "Memindahkan Beni ke kelompok khusus yang hanya bertugas mengamati proses pembuatan model, sementara teman-temannya menyelesaikan seluruh pekerjaan dan menjelaskan hasilnya kepada Beni setelah proyek selesai.",
      "Mengatur lingkungan belajar agar dapat diakses kursi roda, menempatkan bahan pada posisi yang mudah dijangkau, menggunakan alat bantu yang sesuai untuk aktivitas yang sulit dilakukan, dan memberikan peran aktif kepada Beni dalam menentukan susunan model, menjelaskan tahapan siklus air, serta melakukan evaluasi hasil proyek. Penilaian tetap berfokus pada pemahaman konsep siklus air dengan mempertimbangkan cara partisipasi yang aksesibel.",
      "Mengganti seluruh kegiatan pembelajaran Beni dengan tugas tertulis yang jauh lebih sederhana dan tidak berkaitan dengan pembuatan model siklus air karena keterbatasan motorik dianggap membuatnya tidak mampu memahami materi proyek.",
      "Meminta teman sekelompok Beni membantu mengerjakan seluruh bagian proyek atas nama Beni tanpa melibatkan Beni dalam pengambilan keputusan, kemudian memberikan nilai kelompok yang sama kepada seluruh anggota."
    ],
    "correctIndex": 1,
    "explanation": "Hambatan fisik atau motorik tidak otomatis menunjukkan keterbatasan pemahaman terhadap materi. Guru perlu memastikan aksesibilitas lingkungan, alat, dan aktivitas serta memberikan kesempatan kepada peserta didik untuk mengambil peran bermakna. Penilaian harus mengukur kompetensi pembelajaran, bukan semata-mata kemampuan melakukan pekerjaan motorik yang bukan sasaran utama pembelajaran.",
    "stepHint": "Fokus: Aksesibilitas dan Partisipasi"
  },
  {
    "id": "ink-lvl3-22",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Seorang guru mengadakan proyek kelompok untuk membuat model sederhana tentang siklus air. Di kelasnya terdapat peserta didik dengan hambatan fisik yang menggunakan kursi roda. Peserta didik tersebut mampu memahami materi dan menyampaikan gagasannya secara lisan, tetapi mengalami kesulitan menjangkau alat pada meja yang terlalu tinggi dan melakukan beberapa aktivitas yang membutuhkan keterampilan motorik halus. Rancangan pembelajaran manakah yang paling tepat diterapkan guru?",
    "scenarioContext": "Aksesibilitas dan Partisipasi Peserta Didik dengan Hambatan Fisik",
    "options": [
      "Memindahkan peserta didik ke kelompok khusus yang hanya bertugas mengamati proses pembuatan model, sementara teman-temannya menyelesaikan seluruh pekerjaan.",
      "Mengatur lingkungan belajar agar dapat diakses kursi roda, menempatkan bahan pada posisi yang mudah dijangkau, menyediakan alat bantu yang sesuai, dan memberikan peran aktif kepada peserta didik dalam menentukan susunan model, menjelaskan tahapan siklus air, serta mengevaluasi hasil proyek. Penilaian tetap berfokus pada pemahaman konsep dengan mempertimbangkan cara partisipasi yang aksesibel.",
      "Mengganti seluruh kegiatan pembelajaran dengan tugas tertulis yang jauh lebih sederhana dan tidak berkaitan dengan proyek karena keterbatasan motorik dianggap membuat peserta didik tidak mampu memahami materi.",
      "Meminta teman sekelompok mengerjakan seluruh bagian proyek atas nama peserta didik tersebut tanpa melibatkannya dalam pengambilan keputusan, kemudian memberikan nilai kelompok yang sama."
    ],
    "correctIndex": 1,
    "explanation": "Hambatan fisik atau motorik tidak otomatis menunjukkan keterbatasan pemahaman terhadap materi. Guru perlu memastikan aksesibilitas lingkungan, alat, dan aktivitas serta memberi kesempatan kepada peserta didik untuk mengambil peran bermakna. Penilaian seharusnya mengukur kompetensi yang menjadi tujuan pembelajaran, bukan semata- mata kemampuan melakukan aktivitas motorik yang bukan sasaran utama pembelajaran.",
    "stepHint": "Fokus: Aksesibilitas dan Partisipasi Peserta Didik dengan Hambatan Fisik"
  },
  {
    "id": "ink-lvl3-23",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Pak Rahmat mengajar IPAS kelas V dengan materi ekosistem. Di kelasnya terdapat peserta didik dengan hambatan pendengaran, peserta didik dengan low vision, dan peserta didik yang membutuhkan instruksi bertahap serta lingkungan belajar yang lebih terstruktur. Sementara itu, peserta didik lainnya memiliki kesiapan belajar yang beragam. Pak Rahmat ingin merancang pembelajaran yang dapat diikuti seluruh peserta didik tanpa memisahkan mereka dari kegiatan kelas. Rancangan manakah yang paling tepat?",
    "scenarioContext": "Perencanaan Pembelajaran Inklusif secara Terpadu",
    "options": [
      "Memberikan kegiatan yang sama kepada seluruh siswa tanpa penyesuaian agar tidak terjadi perbedaan perlakuan.",
      "Menyediakan bahan ajar visual, tertulis, dan audio yang dapat diakses sesuai kebutuhan, menggunakan media dengan ukuran serta kontras yang sesuai, menyusun instruksi secara bertahap, dan memberikan pilihan aktivitas berdasarkan kesiapan belajar. Seluruh peserta didik tetap diarahkan pada tujuan pembelajaran yang relevan.",
      "Memisahkan seluruh peserta didik berkebutuhan khusus ke dalam kelompok tersendiri dan memberikan materi yang berbeda dari peserta didik lainnya.",
      "Membuat tujuan pembelajaran yang sepenuhnya berbeda untuk setiap peserta didik tanpa mempertimbangkan kompetensi yang sedang dipelajari di kelas."
    ],
    "correctIndex": 1,
    "explanation": "Pembelajaran inklusif perlu dirancang dengan memperhatikan aksesibilitas, partisipasi, dan kebutuhan individual. Guru dapat menggabungkan penyesuaian konten, proses, dan produk agar seluruh peserta didik memperoleh kesempatan belajar yang bermakna.",
    "stepHint": "Fokus: Perencanaan Pembelajaran Inklusif secara Terpadu"
  },
  {
    "id": "ink-lvl3-24",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Ibu Dina mengajar IPAS dengan materi sistem pernapasan manusia. Terdapat seorang peserta didik dengan hambatan fisik yang mengalami kesulitan melakukan aktivitas menulis dalam waktu lama. Namun, peserta didik tersebut mampu memahami materi dan menjelaskan fungsi organ pernapasan secara lisan. Guru ingin melakukan penilaian terhadap pemahaman konsepnya. Tindakan manakah yang paling tepat?",
    "scenarioContext": "Menyesuaikan Penilaian tanpa Menghilangkan Kompetensi",
    "options": [
      "Mengurangi seluruh materi yang harus dipelajari karena peserta didik mengalami hambatan fisik.",
      "Memberikan nilai berdasarkan kemampuan menulis agar standar penilaian seluruh kelas tetap sama.",
      "Memberikan alternatif cara menjawab, seperti penjelasan lisan, rekaman suara, atau penggunaan diagram berlabel, dengan tetap menggunakan kriteria penilaian yang mengukur pemahaman sistem pernapasan.",
      "Meminta teman sekelas mengerjakan penilaian atas nama peserta didik tersebut."
    ],
    "correctIndex": 2,
    "explanation": "Penilaian harus mengukur kompetensi yang menjadi tujuan pembelajaran. Jika kemampuan menulis bukan kompetensi utama yang dinilai, guru dapat menyediakan alternatif cara untuk menunjukkan pemahaman tanpa menghilangkan standar kompetensi.",
    "stepHint": "Fokus: Menyesuaikan Penilaian tanpa Menghilangkan Kompetensi"
  },
  {
    "id": "ink-lvl3-25",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Dalam kegiatan proyek membuat poster kebersihan lingkungan, Pak Tono menemukan bahwa seorang peserta didik dengan kebutuhan dukungan khusus selalu mendapatkan bagian yang paling sederhana. Teman-temannya mengambil keputusan dan menyelesaikan hampir seluruh pekerjaan tanpa meminta pendapatnya. Padahal, peserta didik tersebut mampu memberikan ide dan memahami materi proyek. Apa tindakan terbaik yang harus dilakukan Pak Tono?",
    "scenarioContext": "Mengatasi Hambatan Partisipasi dalam Kerja Kelompok",
    "options": [
      "Membiarkan pembagian tugas tersebut karena kelompok telah menyelesaikan pekerjaan tepat waktu.",
      "Memindahkan peserta didik ke kelompok lain yang seluruh anggotanya memiliki kebutuhan serupa.",
      "Meminta peserta didik mengamati proses kerja agar tidak mengalami kesulitan selama proyek berlangsung.",
      "Membantu kelompok membagi tugas secara lebih adil, memberikan kesempatan kepada peserta didik untuk menyampaikan ide dan mengambil keputusan, serta memastikan peran yang diberikan sesuai dengan kemampuan dan kebutuhannya."
    ],
    "correctIndex": 3,
    "explanation": "Partisipasi dalam pembelajaran inklusif tidak hanya ditandai dengan kehadiran peserta didik di dalam kelompok. Guru perlu memastikan setiap peserta didik memperoleh peran yang bermakna dan kesempatan untuk menyampaikan gagasan.",
    "stepHint": "Fokus: Mengatasi Hambatan Partisipasi dalam Kerja Kelompok"
  },
  {
    "id": "ink-lvl3-26",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Ibu Sari merencanakan kegiatan kunjungan belajar ke taman sekolah untuk mengamati jenis tumbuhan. Di kelasnya terdapat peserta didik pengguna kursi roda dan peserta didik yang membutuhkan instruksi visual secara terstruktur. Lokasi pengamatan memiliki beberapa jalur yang tidak mudah dilalui kursi roda, sedangkan kegiatan dirancang tanpa panduan tertulis. Apa perencanaan yang paling tepat dilakukan Ibu Sari?",
    "scenarioContext": "Menjamin Aksesibilitas dalam Pembelajaran di Luar Kelas",
    "options": [
      "Memastikan jalur pengamatan dapat diakses, menyediakan alternatif area pengamatan yang setara, menyiapkan panduan tertulis atau visual, serta mengatur peran setiap peserta didik dalam kegiatan observasi.",
      "Meminta peserta didik pengguna kursi roda tetap berada di kelas dan mengerjakan tugas dari buku.",
      "Menghapus kegiatan pengamatan dan menggantinya dengan ceramah agar seluruh peserta didik melakukan aktivitas yang sama.",
      "Membiarkan peserta didik memilih untuk tidak mengikuti kegiatan apabila mengalami kesulitan mengakses lokasi."
    ],
    "correctIndex": 0,
    "explanation": "Aksesibilitas perlu dipertimbangkan sejak tahap perencanaan, bukan hanya ketika hambatan muncul. Guru perlu memastikan lingkungan, petunjuk, dan aktivitas dapat diakses seluruh peserta didik melalui penyesuaian yang relevan.",
    "stepHint": "Fokus: Menjamin Aksesibilitas dalam Pembelajaran di Luar Kelas"
  },
  {
    "id": "ink-lvl3-27",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Pak Agus mengajar Bahasa Indonesia. Salah seorang peserta didik memiliki kemampuan memahami isi cerita yang sangat baik, tetapi mengalami kesulitan dalam membaca teks panjang secara mandiri. Guru mengetahui bahwa peserta didik tersebut membutuhkan dukungan untuk mengakses bacaan sekaligus tetap memerlukan tantangan intelektual. Strategi manakah yang paling tepat?",
    "scenarioContext": "Mengakomodasi Kekuatan dan Hambatan Belajar secara Bersamaan",
    "options": [
      "Memberikan cerita yang jauh lebih sederhana karena peserta didik masih mengalami kesulitan membaca.",
      "Menggunakan teks dengan dukungan akses yang sesuai, seperti pembagian paragraf dan bantuan audio jika sesuai dengan tujuan pembelajaran, sekaligus menyediakan pertanyaan analisis yang menantang berdasarkan kemampuan pemahamannya.",
      "Membebaskan peserta didik dari seluruh kegiatan membaca dan menggantinya dengan tugas menggambar.",
      "Meminta peserta didik mengerjakan materi tingkat dasar saja sampai seluruh hambatan membaca dapat diatasi."
    ],
    "correctIndex": 1,
    "explanation": "Guru perlu melihat kekuatan dan kebutuhan peserta didik secara bersamaan. Hambatan dalam mengakses teks tidak selalu menunjukkan bahwa peserta didik membutuhkan materi yang lebih rendah tingkat pemahamannya.",
    "stepHint": "Fokus: Mengakomodasi Kekuatan dan Hambatan Belajar secara Bersamaan"
  },
  {
    "id": "ink-lvl3-28",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Bu Nita mengajar kelas inklusif dan memiliki seorang peserta didik dengan kebutuhan dukungan tertentu. Ia memperoleh informasi dari orang tua, hasil pengamatan di kelas, serta rekomendasi dari tenaga profesional yang mendampingi peserta didik tersebut. Beberapa informasi menunjukkan kebutuhan dukungan yang berbeda dalam kegiatan pembelajaran. Apa langkah yang sebaiknya dilakukan Bu Nita?",
    "scenarioContext": "Kolaborasi dalam Menentukan Penyesuaian Pembelajaran",
    "options": [
      "Menggunakan pendapat orang tua saja karena mereka paling mengenal peserta didik.",
      "Mengikuti seluruh rekomendasi tanpa mempertimbangkan kondisi nyata di kelas.",
      "Mengabaikan informasi dari pihak lain dan menentukan penyesuaian hanya berdasarkan perkiraan pribadi.",
      "Menggabungkan informasi dari berbagai pihak, mengamati kebutuhan peserta didik dalam kegiatan nyata, menyusun penyesuaian yang relevan, dan memantau efektivitasnya secara berkala."
    ],
    "correctIndex": 3,
    "explanation": "Penyesuaian pembelajaran yang tepat membutuhkan pemahaman terhadap kebutuhan individual peserta didik. Kolaborasi dengan orang tua dan pihak terkait dapat membantu guru memperoleh informasi yang lebih lengkap, sedangkan hasil pengamatan kelas menjadi dasar evaluasi pelaksanaan.",
    "stepHint": "Fokus: Kolaborasi dalam Menentukan Penyesuaian Pembelajaran"
  },
  {
    "id": "ink-lvl3-29",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Dalam pembelajaran Seni Budaya, Pak Damar meminta seluruh siswa membuat karya kolase. Seorang peserta didik memiliki hambatan motorik halus sehingga mengalami kesulitan menggunting dan menempel bahan. Namun, ia memahami konsep komposisi warna dan mampu menentukan susunan karya dengan baik. Bagaimana sebaiknya Pak Damar melakukan penilaian?",
    "scenarioContext": "Menentukan Prinsip Penilaian yang Adil di Kelas Inklusif",
    "options": [
      "Memberikan nilai lebih rendah karena peserta didik tidak dapat menyelesaikan seluruh kegiatan dengan cara yang sama seperti teman-temannya.",
      "Mengganti seluruh tujuan pembelajaran peserta didik tersebut tanpa melakukan asesmen terhadap kemampuannya.",
      "Menyediakan alat bantu atau bentuk partisipasi alternatif agar peserta didik dapat menunjukkan pemahaman mengenai komposisi warna dan susunan karya, lalu menilai berdasarkan kompetensi yang memang dituju.",
      "Meminta teman sekelompok menyelesaikan seluruh karya dan memberikan nilai kelompok yang sama tanpa melihat kontribusi peserta didik."
    ],
    "correctIndex": 2,
    "explanation": "Penilaian yang adil mempertimbangkan kompetensi yang menjadi tujuan pembelajaran. Hambatan dalam melakukan aktivitas motorik tidak otomatis menunjukkan bahwa peserta didik tidak memahami konsep yang sedang dipelajari.",
    "stepHint": "Fokus: Menentukan Prinsip Penilaian yang Adil di Kelas Inklusif"
  },
  {
    "id": "ink-lvl3-30",
    "topicId": "pembelajaran-inklusif",
    "level": 3,
    "kind": "mcq",
    "prompt": "Sebuah sekolah telah menerapkan pembelajaran inklusif dengan menempatkan seluruh peserta didik dalam kelas yang sama. Namun, hasil evaluasi menunjukkan bahwa beberapa peserta didik dengan kebutuhan dukungan khusus masih jarang terlibat dalam diskusi, kesulitan mengakses media pembelajaran, dan belum memperoleh kesempatan yang sama dalam kegiatan kelompok. Kesimpulan dan tindak lanjut manakah yang paling tepat?",
    "scenarioContext": "Mengevaluasi Keberhasilan Pembelajaran Inklusif",
    "options": [
      "Sekolah perlu mengevaluasi aksesibilitas, partisipasi, dukungan pembelajaran, dan perkembangan setiap peserta didik, kemudian memperbaiki strategi agar kehadiran di kelas diikuti keterlibatan yang bermakna.",
      "Pembelajaran inklusif sudah berhasil karena seluruh peserta didik telah ditempatkan dalam kelas yang sama.",
      "Peserta didik yang masih mengalami kesulitan sebaiknya dipindahkan ke kelas terpisah agar pembelajaran lebih mudah dikelola.",
      "Sekolah cukup mengevaluasi nilai akhir tanpa perlu memperhatikan proses partisipasi dan akses pembelajaran."
    ],
    "correctIndex": 0,
    "explanation": "Keberhasilan pendidikan inklusif tidak cukup diukur dari keberadaan peserta didik dalam kelas yang sama. Sekolah juga perlu memperhatikan aksesibilitas, keterlibatan, penerimaan, perkembangan, dan kesempatan belajar yang bermakna bagi setiap peserta didik.",
    "stepHint": "Fokus: Mengevaluasi Keberhasilan Pembelajaran Inklusif"
  }
];
