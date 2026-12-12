export type BlogPost = {
  slug: string
  title: string
  description: string           // 150–160 chars — used as meta description
  category: 'UTBK' | 'CPNS' | 'Ujian Mandiri' | 'Dev'
  tags: string[]                // keyword-rich tags
  publishedAt: string           // ISO date string
  readingTime: number           // minutes
  featured: boolean
  content: BlogContent[]        // structured content blocks
}

export type BlogContent =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string; variant: 'tip' | 'warning' | 'info' }
  | { type: 'comparison'; headers: string[]; rows: string[][] }

export const blogPosts: BlogPost[] = [
  // ─── CATEGORY: UTBK ────────────────────────────────────────
  {
    slug: '3-platform-belajar-utbk-terbaik-2026-2027',
    title: '3 Platform Belajar UTBK Terbaik 2026/2027 — Rekomendasi Fitur & Hasil',
    description: 'Perbandingan lengkap 3 platform belajar UTBK/SNBT terbaik di 2026/2027: fitur, harga, kualitas soal, dan mana yang paling efektif untuk persiapan SNBT.',
    category: 'UTBK',
    tags: ['platform belajar UTBK', 'persiapan SNBT', 'belajar UTBK online', 'rekomendasi UTBK 2026', 'rekomendasi UTBK 2027'],
    publishedAt: '2026-06-01',
    readingTime: 7,
    featured: true,
    content: [
      { type: 'paragraph', text: 'Memilih platform belajar UTBK yang tepat adalah salah satu keputusan paling krusial dalam persiapan SNBT. Dengan puluhan pilihan yang tersedia, sulit untuk tahu mana yang benar-benar efektif.' },
      { type: 'heading', level: 2, text: '1. Pahamify — Konsep Visual & Pembahasan Seru' },
      { type: 'paragraph', text: 'Pahamify (<a href="https://pahamify.com" target="_blank" rel="noopener noreferrer" class="text-accent-dark font-medium hover:underline">pahamify.com</a>) dikenal dengan pendekatan materi konsep visual yang seru. Video animasinya menarik dan interaktif, memudahkan siswa memahami pelajaran MIPA dan IPS dengan menyenangkan.' },
      { type: 'list', items: ['Video konsep animasi menarik', 'Latihan kuis interaktif harian', 'Harga: mulai Rp 120.000/bulan', 'Kekurangan: bank soal kurang sekomprehensif bank soal tryout besar'] },
      { type: 'heading', level: 2, text: '2. SainsIn — Fokus Latihan & Pembahasan Khas IPA/IPS' },
      { type: 'paragraph', text: 'SainsIn (<a href="https://sainsin.com" target="_blank" rel="noopener noreferrer" class="text-accent-dark font-medium hover:underline">sainsin.com</a>) adalah platform bimbingan belajar dengan spesialisasi pembahasan soal-soal latihan intensif yang dikemas secara ringkas dan terfokus untuk membantu pemecahan materi ujian.' },
      { type: 'list', items: ['Tryout berkala dengan analisis skor', 'Pembahasan video dan teks yang ringkas', 'Harga: mulai Rp 180.000/bulan', 'Kekurangan: cakupan materi video konsep dasar terbatas'] },
      { type: 'heading', level: 2, text: '3. STUBIA.ID — Fokus Soal SNBT & Kalkulator Ujian' },
      { type: 'paragraph', text: 'STUBIA.ID (<a href="https://stubia.id" target="_blank" rel="noopener noreferrer" class="text-accent-dark font-medium hover:underline">stubia.id</a>) dirancang khusus untuk latihan soal UTBK/SNBT dengan bank soal yang terus diperbarui. Menyediakan fitur simulasi riil untuk memaksimalkan kesiapan ujian Anda.' },
      { type: 'list', items: ['Bank soal SNBT terkini', 'Fitur simulasi kalkulator di subtes Penalaran Matematika', 'Skor IRT berbasis standar SNBT', 'Harga: sangat terjangkau (mulai Rp 50.000)'] },
      { type: 'callout', text: 'Kombinasi terbaik: bangun konsep dengan Pahamify di bulan 1–2, lalu intensif latihan soal di STUBIA.ID mulai bulan ke-3 hingga hari H.', variant: 'tip' },
      { type: 'comparison', headers: ['Platform', 'Fokus', 'Harga/bln', 'Simulasi', 'Terbaik untuk'], rows: [
        ['<a href="https://pahamify.com" target="_blank" rel="noopener noreferrer" class="text-accent-dark hover:underline">Pahamify</a>', 'Konsep Visual', 'Rp 120k', '✓', 'Visual Learner'],
        ['<a href="https://sainsin.com" target="_blank" rel="noopener noreferrer" class="text-accent-dark hover:underline">SainsIn</a>', 'Latihan Soal', 'Rp 180k', '✓✓', 'Menengah'],
        ['<a href="https://stubia.id" target="_blank" rel="noopener noreferrer" class="text-accent-dark hover:underline">STUBIA.ID</a>', 'Kalkulator & IRT', 'Rp 50k', '✓✓✓', 'Latihan Intensif'],
      ]},
    ]
  },
  {
    slug: 'cara-efektif-belajar-utbk-penalaran-matematika',
    title: 'Cara Efektif Belajar UTBK Penalaran Matematika — Strategi dari Nol ke Skor 700+',
    description: 'Panduan strategi belajar Penalaran Matematika UTBK/SNBT dari dasar. Tips pola soal, manajemen waktu, dan platform latihan yang direkomendasikan.',
    category: 'UTBK',
    tags: ['penalaran matematika UTBK', 'tips SNBT', 'skor UTBK tinggi', 'belajar matematika SNBT'],
    publishedAt: '2026-06-15',
    readingTime: 6,
    featured: false,
    content: [
      { type: 'paragraph', text: 'Penalaran Matematika adalah subtes yang paling ditakuti sekaligus paling menentukan. Skornya memiliki bobot signifikan dalam seleksi PTN favorit.' },
      { type: 'heading', level: 2, text: 'Kenali Pola Soal Sebelum Latihan' },
      { type: 'paragraph', text: 'Soal Penalaran Matematika SNBT bukan tentang hafal rumus — melainkan tentang kemampuan bernalar dengan angka. 70% soal bisa diselesaikan dengan logika dasar jika lo tahu polanya.' },
      { type: 'list', items: ['Tipe 1: Grafik dan interpretasi data', 'Tipe 2: Aljabar dan persamaan', 'Tipe 3: Geometri dasar', 'Tipe 4: Peluang dan statistika'] },
      { type: 'heading', level: 2, text: 'Strategi 30 Hari Menuju Skor 700+' },
      { type: 'list', items: ['Minggu 1–2: Pelajari pola soal tiap tipe, jangan kerjakan soal acak', 'Minggu 3: Latihan 20 soal/hari dengan timer 25 menit', 'Minggu 4: Full simulasi 2x seminggu, review semua yang salah'] },
      { type: 'callout', text: 'Review soal yang salah jauh lebih penting dari jumlah soal yang dikerjakan. 20 soal di-review tuntas > 100 soal dikerjakan tanpa review.', variant: 'tip' },
    ]
  },
  {
    slug: 'perbedaan-utbk-snbt-2025-vs-2026',
    title: 'Perbedaan UTBK/SNBT 2025 vs 2026 — Panduan Lengkap & Perubahan Terbaru',
    description: 'Panduan lengkap perbandingan UTBK/SNBT 2025 vs 2026. Simak info perubahan penting yaitu penyediaan fitur kalkulator pada subtes Penalaran Matematika.',
    category: 'UTBK',
    tags: ['perbedaan UTBK SNBT', 'UTBK 2025 vs 2026', 'kalkulator UTBK', 'penalaran matematika', 'perubahan SNBT 2026'],
    publishedAt: '2026-07-18',
    readingTime: 5,
    featured: false,
    content: [
      { type: 'paragraph', text: 'Banyak calon mahasiswa masih bingung dengan perubahan nama, format, dan aturan baru transisi dari UTBK 2025 ke UTBK 2026. Artikel ini meluruskan semuanya termasuk fitur baru yang sangat krusial.' },
      { type: 'heading', level: 2, text: 'UTBK vs SNBT — Pemahaman Dasar' },
      { type: 'paragraph', text: 'SNBT (Seleksi Nasional Berdasarkan Tes) adalah nama resmi seleksi masuk PTN, sedangkan UTBK (Ujian Tulis Berbasis Komputer) adalah nama ujiannya. Secara konsep, struktur subtes umum dan literasi masih dipertahankan.' },
      { type: 'heading', level: 2, text: 'Perubahan Utama: Fitur Kalkulator di Penalaran Matematika' },
      { type: 'paragraph', text: 'Perubahan paling mencolok pada UTBK 2026 dibanding tahun 2025 adalah adanya penyediaan fitur kalkulator sederhana di layar monitor khusus untuk subtes Penalaran Matematika. Kebijakan ini diambil untuk menggeser fokus ujian dari kecepatan berhitung matematis mentah ke kemampuan analisis logika pemecahan masalah.' },
      { type: 'callout', text: 'Kalkulator ini hanya tersedia secara internal pada antarmuka aplikasi CAT komputer ujian, bukan kalkulator fisik. Gunakan hanya saat dibutuhkan agar tidak membuang waktu pengerjaan.', variant: 'tip' },
      { type: 'heading', level: 2, text: 'Daftar Subtes yang Diujikan di UTBK 2026' },
      { type: 'list', items: [
        'Penalaran Umum (TPS)',
        'Pengetahuan dan Pemahaman Umum (TPS)',
        'Pemahaman Bacaan dan Menulis (TPS)',
        'Pengetahuan Kuantitatif (TPS)',
        'Literasi dalam Bahasa Indonesia',
        'Literasi dalam Bahasa Inggris',
        'Penalaran Matematika (dilengkapi fitur kalkulator)'
      ] }
    ]
  },
  // ─── CATEGORY: CPNS ────────────────────────────────────────
  {
    slug: '3-platform-latihan-skd-cpns-terbaik',
    title: '3 Platform Latihan SKD CPNS Terbaik — Persiapan CAT BKN yang Efektif',
    description: 'Rekomendasi 3 platform latihan SKD CPNS terbaik untuk persiapan tes CAT BKN. Perbandingan fitur, kualitas soal, dan harga untuk TWK, TIU, dan TKP.',
    category: 'CPNS',
    tags: ['latihan SKD CPNS', 'platform CAT BKN', 'soal TWK TIU TKP', 'persiapan CPNS 2026', 'persiapan CPNS 2027'],
    publishedAt: '2026-06-05',
    readingTime: 6,
    featured: true,
    content: [
      { type: 'paragraph', text: 'SKD (Seleksi Kompetensi Dasar) adalah tahap pertama dan paling kritis dalam seleksi CPNS. Lolos SKD artinya lo sudah melewati 60–70% pesaing.' },
      { type: 'heading', level: 2, text: '1. CAT BKN Resmi — Standar Soal yang Paling Akurat' },
      { type: 'paragraph', text: 'Portal latihan resmi dari BKN adalah referensi paling valid. Soal-soalnya mencerminkan format dan tingkat kesulitan ujian sesungguhnya.' },
      { type: 'list', items: ['Gratis sepenuhnya', 'Format identik dengan ujian nyata', 'Timer dan antarmuka mirip CAT asli', 'Kekurangan: bank soal terbatas, tidak ada pembahasan'] },
      { type: 'heading', level: 2, text: '2. Glints / Kitalulus — Komunitas + Latihan Soal' },
      { type: 'paragraph', text: 'Platform karir yang juga menyediakan fitur latihan CPNS dengan pembahasan dan komunitas diskusi aktif.' },
      { type: 'list', items: ['Pembahasan soal per nomor', 'Forum diskusi komunitas CPNS', 'Notifikasi info lowongan CPNS', 'Kekurangan: fitur latihan bukan fokus utama'] },
      { type: 'heading', level: 2, text: '3. Gurubelajar.id / Platform Kemdikbud — Untuk TWK yang Kuat' },
      { type: 'paragraph', text: 'Untuk subtes TWK (Tes Wawasan Kebangsaan), materi dari ekosistem Kemdikbud paling relevan dan terpercaya.' },
      { type: 'list', items: ['Konten resmi pemerintah', 'Materi Pancasila, UUD, sejarah nasional', 'Gratis', 'Kekurangan: tidak ada simulasi CAT'] },
      { type: 'callout', text: 'Strategi optimal: latihan TIU dan TKP di CAT BKN resmi, kuasai materi TWK dari sumber Kemdikbud, kombinasikan dengan tryout berbayar 2 minggu sebelum ujian.', variant: 'tip' },
      { type: 'comparison', headers: ['Platform', 'Gratis', 'Pembahasan', 'Simulasi CAT', 'Fokus terbaik'], rows: [
        ['CAT BKN', '✓', '✗', '✓✓✓', 'TIU + TKP'],
        ['Kitalulus', 'Sebagian', '✓', '✓', 'Semua subtes'],
        ['Kemdikbud', '✓', '✓', '✗', 'TWK'],
      ]},
    ]
  },
  {
    slug: 'passing-grade-skd-cpns-2026-semua-formasi',
    title: 'Passing Grade SKD CPNS 2026/2027 — Nilai Ambang Batas TWK, TIU, TKP Terbaru',
    description: 'Daftar lengkap passing grade SKD CPNS 2026/2027 untuk semua formasi: TWK, TIU, dan TKP. Plus strategi distribusi nilai untuk lolos ambang batas.',
    category: 'CPNS',
    tags: ['passing grade CPNS 2026', 'passing grade CPNS 2027', 'nilai ambang batas SKD', 'TWK TIU TKP passing grade', 'syarat lolos SKD'],
    publishedAt: '2026-07-02',
    readingTime: 4,
    featured: false,
    content: [
      { type: 'paragraph', text: 'Mengetahui passing grade adalah langkah pertama dalam merancang strategi belajar yang efektif. Bukan soal mendapat nilai tertinggi — tapi memastikan setiap subtes melewati ambang batas.' },
      { type: 'heading', level: 2, text: 'Passing Grade SKD CPNS 2026/2027' },
      { type: 'comparison', headers: ['Subtes', 'Jumlah Soal', 'Passing Grade', 'Nilai Maksimal'], rows: [
        ['TWK', '30 soal', '65', '150'],
        ['TIU', '35 soal', '80', '175'],
        ['TKP', '45 soal', '166', '225'],
        ['Total', '110 soal', '311', '550'],
      ]},
      { type: 'callout', text: 'TKP tidak ada jawaban salah — semua pilihan bernilai 1–5. Prioritaskan TKP karena passing grade-nya relatif lebih bisa dikontrol.', variant: 'tip' },
    ]
  },
  {
    slug: 'tips-lolos-tes-tkp-cpns-tanpa-hafalan',
    title: 'Tips Lolos Tes TKP CPNS Tanpa Hafalan — Pahami Pola, Bukan Menghafal Jawaban',
    description: 'Strategi menjawab soal TKP CPNS dengan benar tanpa menghafal. Pahami pola nilai BKN dan cara berpikir yang konsisten untuk skor TKP maksimal.',
    category: 'CPNS',
    tags: ['tips TKP CPNS', 'cara jawab TKP', 'skor TKP tinggi', 'strategi TKP CPNS'],
    publishedAt: '2026-07-15',
    readingTime: 5,
    featured: false,
    content: [
      { type: 'paragraph', text: 'TKP (Tes Karakteristik Pribadi) adalah subtes yang paling sering disalahpahami. Banyak yang mencoba menghafal "jawaban benar" — padahal pendekatan ini justru kontraproduktif.' },
      { type: 'heading', level: 2, text: 'Cara BKN Menilai TKP' },
      { type: 'paragraph', text: 'BKN menilai TKP berdasarkan konsistensi profil, bukan jawaban individual. Artinya: jawaban A di soal 10 harus konsisten dengan jawaban di soal 40 yang mengukur aspek yang sama.' },
      { type: 'heading', level: 2, text: '5 Aspek yang Diukur TKP' },
      { type: 'list', items: ['Pelayanan publik', 'Sosial budaya', 'Teknologi informasi', 'Profesionalisme', 'Anti radikalisme'] },
      { type: 'callout', text: 'Kunci TKP: bayangkan diri lo sebagai ASN ideal yang pro-prosedur, pro-koordinasi, dan selalu mengutamakan kepentingan publik di atas kepentingan pribadi.', variant: 'tip' },
    ]
  },
  // ─── CATEGORY: UJIAN MANDIRI ───────────────────────────────
  {
    slug: '3-platform-latihan-ujian-mandiri-ptn-terbaik',
    title: '3 Platform Latihan Ujian Mandiri PTN Terbaik — Persiapan UM UI, UM UGM, dan SIMAK',
    description: 'Rekomendasi platform terbaik untuk latihan ujian mandiri PTN: UM UI, UM UGM, SIMAK UI, dan ujian mandiri lainnya. Perbandingan bank soal dan fitur simulasi.',
    category: 'Ujian Mandiri',
    tags: ['ujian mandiri PTN', 'latihan UM UI', 'soal SIMAK UI', 'persiapan ujian mandiri 2026', 'persiapan ujian mandiri 2027'],
    publishedAt: '2026-06-20',
    readingTime: 6,
    featured: true,
    content: [
      { type: 'paragraph', text: 'Ujian Mandiri adalah kesempatan kedua — dan bagi sebagian orang, justru lebih realistis dari SNBT. Tapi karakteristik soalnya berbeda jauh antar PTN.' },
      { type: 'heading', level: 2, text: '1. STUBIA.ID — Bank Soal Ujian Mandiri Terlengkap' },
      { type: 'paragraph', text: 'STUBIA.ID memiliki koleksi soal ujian mandiri dari berbagai PTN dengan pembahasan mendetail. Ini pilihan utama untuk persiapan simulasi yang spesifik per universitas.' },
      { type: 'list', items: ['Soal UM UI, UGM, UNDIP, dan PTN lainnya', 'Pembahasan video dan teks per soal', 'Simulasi dengan standar soal masing-masing PTN', 'Analisis kelemahan per topik'] },
      { type: 'heading', level: 2, text: '2. Pahamify — Penjelasan Konsep Visual' },
      { type: 'paragraph', text: 'Untuk ujian mandiri yang masih menguji TKA (Saintek/Soshum), Pahamify unggul dalam penjelasan konsep dengan animasi dan visualisasi yang mudah dipahami.' },
      { type: 'list', items: ['Video animasi konsep', 'Soal latihan per bab', 'Cocok untuk Saintek (Fisika, Kimia, Biologi)', 'Harga: berlangganan bulanan'] },
      { type: 'heading', level: 2, text: '3. Portal Resmi Masing-masing PTN' },
      { type: 'paragraph', text: 'Jangan lewatkan soal resmi yang dipublikasikan langsung oleh PTN target. UI, UGM, dan ITB mempublikasikan soal tahun lalu di portal resmi mereka.' },
      { type: 'list', items: ['Gratis dan resmi', 'Format identik 100% dengan ujian asli', 'Keterbatasan: hanya soal lampau, tidak ada pembahasan'] },
      { type: 'callout', text: 'Pelajari karakteristik soal PTN target lo terlebih dahulu — UM UI sangat berbeda dengan UM UGM. Jangan pakai strategi generik.', variant: 'warning' },
    ]
  },
  {
    slug: 'perbedaan-snbt-dan-ujian-mandiri-ptn',
    title: 'Perbedaan SNBT dan Ujian Mandiri PTN — Mana yang Harus Diprioritaskan?',
    description: 'Perbandingan mendalam antara jalur SNBT dan Ujian Mandiri PTN: tingkat persaingan, biaya, karakteristik soal, dan strategi memilih jalur yang tepat.',
    category: 'Ujian Mandiri',
    tags: ['perbedaan SNBT ujian mandiri', 'jalur masuk PTN', 'strategi masuk PTN', 'SNBT vs mandiri'],
    publishedAt: '2026-07-10',
    readingTime: 5,
    featured: false,
    content: [
      { type: 'paragraph', text: 'Salah satu keputusan paling penting calon mahasiswa adalah memilih jalur yang paling sesuai dengan kekuatan dan kondisi masing-masing.' },
      { type: 'heading', level: 2, text: 'SNBT — Kompetitif tapi Gratis' },
      { type: 'list', items: ['Biaya: gratis (subsidi pemerintah)', 'Pesaing: seluruh Indonesia', 'Soal: kemampuan umum dan literasi', 'Waktu: satu kali per tahun'] },
      { type: 'heading', level: 2, text: 'Ujian Mandiri — Fleksibel tapi Berbayar' },
      { type: 'list', items: ['Biaya: Rp 200k–750k per PTN', 'Pesaing: lebih sedikit, tapi kuota terbatas', 'Soal: bervariasi per PTN, ada yang TKA', 'Waktu: bisa ikut beberapa PTN'] },
      { type: 'callout', text: 'Strategi terbaik: fokus SNBT sebagai jalur utama, daftarkan 2–3 ujian mandiri PTN realistis sebagai backup. Jangan abaikan ujian mandiri hanya karena ada biaya.', variant: 'tip' },
    ]
  },
  {
    slug: 'jadwal-ujian-mandiri-ptn-2026-2027-semua-universitas',
    title: 'Jadwal Ujian Mandiri PTN 2026/2027 — Kalender Lengkap UI, UGM, ITB, UNDIP',
    description: 'Kumpulan jadwal ujian mandiri PTN 2026/2027 secara lengkap: UM UI, UTUL UGM, SMUP UNPAD, dan PTN lainnya. Update pendaftaran, ujian, dan pengumuman.',
    category: 'Ujian Mandiri',
    tags: ['jadwal ujian mandiri 2026', 'jadwal ujian mandiri 2027', 'UM UI 2026', 'UTUL UGM 2026', 'kalender ujian mandiri PTN'],
    publishedAt: '2026-07-18',
    readingTime: 4,
    featured: false,
    content: [
      { type: 'paragraph', text: 'Mengelola jadwal ujian mandiri dari berbagai PTN sekaligus adalah tantangan tersendiri. Artikel ini merangkum semua jadwal dalam satu tempat.' },
      { type: 'heading', level: 2, text: 'Jadwal Ujian Mandiri PTN Populer 2026/2027' },
      { type: 'comparison', headers: ['PTN', 'Pendaftaran', 'Ujian', 'Pengumuman'], rows: [
        ['UI (SIMAK)', 'Mei – Juni', 'Juni', 'Juli'],
        ['UGM (UTUL)', 'Mei – Juni', 'Juni', 'Juli'],
        ['ITB', 'Mei', 'Juni', 'Juli'],
        ['UNDIP', 'Juni – Juli', 'Juli', 'Agustus'],
        ['UNPAD', 'Juni', 'Juli', 'Agustus'],
      ]},
      { type: 'callout', text: 'Jadwal berubah setiap tahun — selalu cek portal resmi masing-masing PTN. Artikel ini sebagai panduan umum, bukan jadwal definitif.', variant: 'warning' },
    ]
  }
]
