# TurunanKu — Aplikasi Web Interaktif Belajar Turunan (Diferensial)

Aplikasi web mandiri berbahasa Indonesia untuk membantu siswa SMA kelas XI/XII, SMK, maupun mahasiswa tingkat awal mempelajari materi **Turunan (Diferensial)** dari dasar sampai penerapan.

## Fitur & Materi Lengkap (15 Bab — Selesai Penuh)
- **Kerangka Aplikasi Lengkap**: Beranda, navigasi sidebar 15 bab, mode gelap/terang, penyimpanan progres di `localStorage`, papan progres + deteksi topik lemah, rangkuman rumus (cheat sheet) 1 halaman siap cetak/PDF.
- **Materi Bab 1–15 Lengkap** (masing-masing dengan tujuan belajar, penjelasan konsep, kotak Rumus Penting/Tips/Kesalahan Umum, visualisasi tersemat, dan 3 contoh soal langkah demi langkah — total **45 contoh soal bertahap**):
  1. Pengantar Turunan
  2. Definisi Turunan (dari Limit)
  3. Aturan Dasar Turunan
  4. Turunan Fungsi Aljabar
  5. Aturan Hasil Kali & Hasil Bagi
  6. Aturan Rantai (Fungsi Komposisi)
  7. Turunan Fungsi Trigonometri
  8. Turunan Eksponen & Logaritma
  9. Turunan Tingkat Tinggi
  10. Turunan Implisit
  11. Persamaan Garis Singgung & Garis Normal
  12. Fungsi Naik, Turun, Titik Stasioner & Titik Balik
  13. Nilai Maksimum & Minimum (Uji Turunan Pertama & Kedua)
  14. Kecekungan & Titik Belok
  15. Penerapan Turunan (Optimasi Luas/Volume/Biaya/Keuntungan, Kecepatan–Percepatan, Laju yang Berkaitan)
- **Bank Soal JSON Terpisah** (`data/questions/bab1.json` s.d. `bab15.json`): 10 soal per bab (**total 150 soal**), tingkat Mudah/Sedang/Sulit, pilihan ganda & isian singkat, petunjuk bertahap, soal acak, dan pembahasan lengkap.
- **Visualisasi Interaktif Canvas**: garis singgung dengan slider/drag $x_0$, garis sekan mendekati garis singgung saat $h \to 0$ (dengan animasi), grafik $f(x)$ dan $f'(x)$ berdampingan, serta penanda titik maksimum, minimum, dan titik belok.
- **Kalkulator Turunan Simbolik** (`math.js`): hasil $f'(x)$, $f''(x)$, langkah penyelesaian ringkas, evaluasi di titik $x_0$, dan grafik.
- **Kuis Akhir Bab** (6 soal, 8 menit) & **Ujian Akhir** (30 soal acak mencakup seluruh Bab 1–15, 40 menit).

## Cara Menjalankan di Komputer Lokal

### Opsi 1 — Langsung Buka File (Paling Cepat)
Cukup klik dua kali file `index.html` untuk membukanya di Chrome/Edge/Firefox.

### Opsi 2 — Menjalankan Server Lokal (Direkomendasikan agar file JSON dibaca langsung via `fetch`)
- **Windows PowerShell (tanpa perlu install apa pun):**
  ```powershell
  .\serve.ps1
  ```
  Lalu buka `http://localhost:8080` di browser.
- **Atau dengan VS Code Live Server:** klik kanan `index.html` → *Open with Live Server*.
- **Atau jika memiliki Python / Node.js:**
  ```bash
  python -m http.server 8080
  # atau
  npx serve .
  ```

## Cara Men-deploy (Gratis, Tanpa Backend)
Karena aplikasi ini berupa file statis (HTML/CSS/JS/JSON murni), kamu bisa langsung men-deploy foldernya ke:
- **Vercel**: tarik & lepas folder di dashboard Vercel atau jalankan `npx vercel`.
- **Netlify Drop**: buka [app.netlify.com/drop](https://app.netlify.com/drop) lalu seret folder `belajar-turunan`.
- **GitHub Pages**: unggah ke repositori GitHub → *Settings* → *Pages* → pilih branch `main` folder root (`/`).

## Menambah atau Mengedit Soal
Edit langsung file JSON di folder `data/questions/bab1.json` sampai `bab5.json`. Setiap soal memiliki format yang jelas (`id`, `difficulty`, `type`, `prompt`, `options`/`acceptedAnswers`, `hints`, `explanation`).
