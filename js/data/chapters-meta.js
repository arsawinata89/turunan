/**
 * js/data/chapters-meta.js
 * Daftar lengkap 15 bab materi Turunan (Diferensial) dari dasar sampai penerapan.
 * Tahap 1: Bab 1–5 aktif penuh; Bab 6–15 disiapkan untuk tahap berikutnya.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  window.TurunanApp.chaptersMeta = [
    {
      id: 1,
      title: 'Pengantar Turunan',
      shortDesc: 'Konsep limit singkat, laju perubahan rata-rata vs sesaat, dan kemiringan garis singgung.',
      stage: 1,
      ready: true,
      level: 'Dasar'
    },
    {
      id: 2,
      title: 'Definisi Turunan (dari Limit)',
      shortDesc: 'Menurunkan fungsi menggunakan rumus limit f\'(x) = lim h→0 [f(x+h) − f(x)] / h.',
      stage: 1,
      ready: true,
      level: 'Dasar'
    },
    {
      id: 3,
      title: 'Aturan Dasar Turunan',
      shortDesc: 'Aturan konstanta, aturan pangkat, kelipatan konstanta, serta aturan jumlah dan selisih.',
      stage: 1,
      ready: true,
      level: 'Dasar'
    },
    {
      id: 4,
      title: 'Turunan Fungsi Aljabar',
      shortDesc: 'Mengubah dan menurunkan polinomial, bentuk akar, serta bentuk pecahan aljabar.',
      stage: 1,
      ready: true,
      level: 'Dasar–Menengah'
    },
    {
      id: 5,
      title: 'Aturan Hasil Kali & Hasil Bagi',
      shortDesc: 'Menurunkan perkalian u·v dan pembagian u/v dua fungsi secara sistematis.',
      stage: 1,
      ready: true,
      level: 'Menengah'
    },
    {
      id: 6,
      title: 'Aturan Rantai (Fungsi Komposisi)',
      shortDesc: 'Menurunkan fungsi bersusun f(g(x)) dengan metode lapisan luar–dalam.',
      stage: 2,
      ready: false,
      level: 'Menengah'
    },
    {
      id: 7,
      title: 'Turunan Fungsi Trigonometri',
      shortDesc: 'Turunan sin x, cos x, tan x, cot x, sec x, csc x beserta kombinasinya.',
      stage: 2,
      ready: false,
      level: 'Menengah'
    },
    {
      id: 8,
      title: 'Turunan Eksponen & Logaritma',
      shortDesc: 'Turunan e^x, a^x, ln x, dan logaritma basis a.',
      stage: 2,
      ready: false,
      level: 'Menengah'
    },
    {
      id: 9,
      title: 'Turunan Tingkat Tinggi',
      shortDesc: 'Turunan kedua, ketiga, hingga turunan ke-n beserta makna fisisnya.',
      stage: 2,
      ready: false,
      level: 'Menengah'
    },
    {
      id: 10,
      title: 'Turunan Implisit',
      shortDesc: 'Mencari dy/dx pada persamaan yang tidak memisahkan y secara eksplisit.',
      stage: 2,
      ready: false,
      level: 'Lanjut'
    },
    {
      id: 11,
      title: 'Garis Singgung & Garis Normal',
      shortDesc: 'Menentukan gradien serta persamaan garis singgung dan garis tegak lurus kurva.',
      stage: 3,
      ready: false,
      level: 'Penerapan'
    },
    {
      id: 12,
      title: 'Fungsi Naik, Turun & Titik Stasioner',
      shortDesc: 'Menentukan interval naik/turun, titik stasioner, dan jenis titik balik.',
      stage: 3,
      ready: false,
      level: 'Penerapan'
    },
    {
      id: 13,
      title: 'Nilai Maksimum & Minimum',
      shortDesc: 'Mencari ekstrem lokal dan global dengan uji turunan pertama dan kedua.',
      stage: 3,
      ready: false,
      level: 'Penerapan'
    },
    {
      id: 14,
      title: 'Kecekungan & Titik Belok',
      shortDesc: 'Menganalisis kurva cekung ke atas, cekung ke bawah, dan titik belok.',
      stage: 3,
      ready: false,
      level: 'Penerapan'
    },
    {
      id: 15,
      title: 'Penerapan Turunan (Optimasi & Laju)',
      shortDesc: 'Optimasi luas, volume, biaya, keuntungan, kecepatan–percepatan, dan laju terkait.',
      stage: 3,
      ready: false,
      level: 'Penerapan'
    }
  ];
})();
