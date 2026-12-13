/** Auto-sinkronisasi cadangan file:// dari data/questions/bab1-15.json */
(function () {
  window.TurunanApp = window.TurunanApp || {};
  window.TurunanApp.fallbackQuestions = {
    1: {
  "chapterId": 1,
  "chapterTitle": "Bab 1: Pengantar Turunan",
  "questions": [
    {
      "id": "b1-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Hitung nilai limit berikut: $\\lim_{x \\to 4} (2x + 3)$.",
      "options": ["$8$", "$10$", "$11$", "$14$"],
      "answerIndex": 2,
      "hints": [
        "Fungsi $2x + 3$ adalah fungsi linear yang mulus (kontinu), sehingga tidak ada pembagian nol.",
        "Langsung substitusikan $x = 4$ ke dalam $2x + 3$."
      ],
      "explanation": "Karena $2x + 3$ merupakan fungsi polinomial, kita cukup menyubstitusi $x = 4$ secara langsung: $$\\lim_{x \\to 4} (2x + 3) = 2(4) + 3 = 8 + 3 = 11.$$"
    },
    {
      "id": "b1-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Diketahui $f(x) = 3x + 2$. Laju perubahan rata-rata fungsi $f$ dari $x = 1$ sampai $x = 5$ adalah...",
      "options": ["$2$", "$3$", "$4$", "$12$"],
      "answerIndex": 1,
      "hints": [
        "Gunakan rumus laju perubahan rata-rata: $\\frac{f(5) - f(1)}{5 - 1}$.",
        "Hitung $f(1) = 3(1) + 2 = 5$ dan $f(5) = 3(5) + 2 = 17$."
      ],
      "explanation": "Kita hitung $f(1) = 5$ dan $f(5) = 17$, maka: $$\\text{Laju rata-rata} = \\frac{f(5) - f(1)}{5 - 1} = \\frac{17 - 5}{4} = \\frac{12}{4} = 3.$$"
    },
    {
      "id": "b1-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Sebuah mobil menempuh jarak $s(t) = 4t^2$ meter ($t$ dalam detik). Berapakah kecepatan rata-rata mobil (dalam m/s) dari $t = 2$ detik sampai $t = 4$ detik? <em>(Tulis angkanya saja)</em>",
      "acceptedAnswers": ["24"],
      "displayAnswer": "$24\\text{ m/s}$",
      "placeholder": "Contoh: 20",
      "hints": [
        "Kecepatan rata-rata adalah $\\frac{s(4) - s(2)}{4 - 2}$.",
        "Hitung $s(2) = 4(2)^2 = 16$ dan $s(4) = 4(4)^2 = 64$, lalu bagi selisihnya dengan $2$."
      ],
      "explanation": "$$s(2) = 4(4) = 16, \\quad s(4) = 4(16) = 64.$$ Maka kecepatan rata-ratanya: $$\\bar{v} = \\frac{64 - 16}{4 - 2} = \\frac{48}{2} = 24\\text{ m/s}.$$"
    },
    {
      "id": "b1-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Secara geometri, nilai $\\dfrac{f(x_0 + h) - f(x_0)}{h}$ untuk $h \\neq 0$ menyatakan...",
      "options": [
        "Tinggi grafik pada titik $x_0$",
        "Kemiringan garis sekan yang memotong kurva di $x_0$ dan $x_0 + h$",
        "Luas daerah di bawah kurva dari $x_0$ sampai $x_0 + h$",
        "Titik potong kurva terhadap sumbu-$y$"
      ],
      "answerIndex": 1,
      "hints": [
        "Bentuk $\\frac{y_2 - y_1}{x_2 - x_1}$ adalah rumus gradien (kemiringan) garis lurus yang melalui dua titik.",
        "Garis yang memotong kurva di dua titik berbeda disebut garis sekan."
      ],
      "explanation": "Nilai $\\frac{f(x_0 + h) - f(x_0)}{(x_0 + h) - x_0} = \\frac{\\Delta y}{\\Delta x}$ merupakan kemiringan (gradien) garis sekan yang menghubungkan titik $(x_0, f(x_0))$ dan $(x_0 + h, f(x_0 + h))$."
    },
    {
      "id": "b1-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Tentukan nilai limit berikut: $\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$.",
      "options": ["$0$", "$2$", "$4$", "Tidak ada"],
      "answerIndex": 2,
      "hints": [
        "Substitusi langsung menghasilkan $\\frac{0}{0}$, jadi faktorkan pembilangnya terlebih dahulu.",
        "Ingat selisih dua kuadrat: $x^2 - 4 = (x - 2)(x + 2)$."
      ],
      "explanation": "$$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 2 + 2 = 4.$$"
    },
    {
      "id": "b1-q6",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Kemiringan garis sekan kurva $f(x) = x^2$ yang melalui titik $x = 1$ dan $x = 3$ adalah...",
      "options": ["$2$", "$3$", "$4$", "$8$"],
      "answerIndex": 2,
      "hints": [
        "Tentukan koordinat kedua titik: $(1, f(1))$ dan $(3, f(3))$.",
        "Hitung $\\frac{f(3) - f(1)}{3 - 1} = \\frac{3^2 - 1^2}{2}$."
      ],
      "explanation": "Dengan $f(1) = 1$ dan $f(3) = 9$, kemiringan garis sekannya adalah: $$m_{\\text{sekan}} = \\frac{9 - 1}{3 - 1} = \\frac{8}{2} = 4.$$"
    },
    {
      "id": "b1-q7",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Hitunglah nilai limit berikut: $$\\lim_{h \\to 0} \\frac{(3 + h)^2 - 9}{h}$$",
      "acceptedAnswers": ["6"],
      "displayAnswer": "$6$",
      "placeholder": "Tulis angka hasil limit",
      "hints": [
        "Jabarkan $(3 + h)^2 = 9 + 6h + h^2$.",
        "Kurangkan $9$, lalu faktorkan $h$ dan coret dengan penyebut sebelum memasukkan $h = 0$."
      ],
      "explanation": "$$\\lim_{h \\to 0} \\frac{(9 + 6h + h^2) - 9}{h} = \\lim_{h \\to 0} \\frac{6h + h^2}{h} = \\lim_{h \\to 0} (6 + h) = 6.$$"
    },
    {
      "id": "b1-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Jika kemiringan garis singgung kurva $y = f(x)$ di titik $x = 2$ bernilai $-3$, maka tepat di titik $x = 2$ kurva sedang...",
      "options": [
        "Naik dari kiri ke kanan",
        "Turun dari kiri ke kanan",
        "Mendatar sejajar sumbu-$x$",
        "Tegak lurus sumbu-$x$"
      ],
      "answerIndex": 1,
      "hints": [
        "Ingat arti tanda gradien garis lurus: positif berarti naik, nol berarti mendatar, negatif berarti turun."
      ],
      "explanation": "Kemiringan (gradien) bernilai negatif ($-3 < 0$) menunjukkan bahwa garis singgung condong ke bawah dari kiri ke kanan, artinya kurva sedang <strong>turun</strong> di titik tersebut."
    },
    {
      "id": "b1-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Diketahui $f(x) = x^2 - 2x$. Nilai kemiringan garis singgung di $x = 3$, yaitu $\\lim_{h \\to 0} \\dfrac{f(3 + h) - f(3)}{h}$, adalah...",
      "options": ["$2$", "$3$", "$4$", "$6$"],
      "answerIndex": 2,
      "hints": [
        "Hitung $f(3) = 3^2 - 2(3) = 3$ dan $f(3 + h) = (3 + h)^2 - 2(3 + h)$.",
        "Sederhanakan $f(3 + h) - f(3) = 4h + h^2$, lalu bagi dengan $h$ dan ambil $h \\to 0$."
      ],
      "explanation": "$$f(3) = 3, \\quad f(3 + h) = (9 + 6h + h^2) - (6 + 2h) = 3 + 4h + h^2.$$ Maka: $$\\lim_{h \\to 0} \\frac{(3 + 4h + h^2) - 3}{h} = \\lim_{h \\to 0} (4 + h) = 4.$$"
    },
    {
      "id": "b1-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Hitunglah nilai limit berikut: $$\\lim_{x \\to 5} \\frac{x^2 - 3x - 10}{x - 5}$$",
      "acceptedAnswers": ["7"],
      "displayAnswer": "$7$",
      "placeholder": "Tulis angka hasil limit",
      "hints": [
        "Cek substitusi $x = 5$: hasilnya $\\frac{25 - 15 - 10}{0} = \\frac{0}{0}$, sehingga perlu pemfaktoran.",
        "Faktorkan $x^2 - 3x - 10 = (x - 5)(x + 2)$."
      ],
      "explanation": "$$\\lim_{x \\to 5} \\frac{(x - 5)(x + 2)}{x - 5} = \\lim_{x \\to 5} (x + 2) = 5 + 2 = 7.$$"
    }
  ]
}
,
    2: {
  "chapterId": 2,
  "chapterTitle": "Bab 2: Definisi Turunan (dari Limit)",
  "questions": [
    {
      "id": "b2-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Rumus definisi turunan pertama $f'(x)$ menggunakan limit yang benar adalah...",
      "options": [
        "$\\lim_{h \\to 0} \\dfrac{f(x + h) + f(x)}{h}$",
        "$\\lim_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}$",
        "$\\lim_{h \\to 0} \\dfrac{f(x) - f(h)}{x - h}$",
        "$\\lim_{x \\to 0} \\dfrac{f(x + h) - f(x)}{x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunan adalah limit dari selisih nilai fungsi dibagi perubahan $h$ saat $h$ mendekati $0$."
      ],
      "explanation": "Definisi formal turunan pertama fungsi $f$ di $x$ adalah $$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}.$$"
    },
    {
      "id": "b2-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f(x) = 7$ untuk setiap $x$, maka nilai $f(x + h) - f(x)$ adalah...",
      "options": ["$h$", "$7h$", "$7$", "$0$"],
      "answerIndex": 3,
      "hints": [
        "Fungsi konstan selalu menghasilkan nilai $7$ berapa pun inputnya, jadi $f(x + h) = 7$ juga."
      ],
      "explanation": "Karena $f(x + h) = 7$ dan $f(x) = 7$, maka $f(x + h) - f(x) = 7 - 7 = 0$. Akibatnya $f'(x) = \\lim_{h \\to 0} \\frac{0}{h} = 0$."
    },
    {
      "id": "b2-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Dengan menggunakan definisi limit, tentukan turunan $f'(x)$ dari $f(x) = 4x + 9$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$4$",
      "placeholder": "Tulis hasil f'(x)",
      "hints": [
        "Tulis $f(x + h) = 4(x + h) + 9 = 4x + 4h + 9$.",
        "Kurangkan dengan $f(x) = 4x + 9$, lalu bagi dengan $h$."
      ],
      "explanation": "$$f'(x) = \\lim_{h \\to 0} \\frac{(4x + 4h + 9) - (4x + 9)}{h} = \\lim_{h \\to 0} \\frac{4h}{h} = 4.$$"
    },
    {
      "id": "b2-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f(x) = x^2$, maka bentuk penjabaran $f(x + h)$ yang benar adalah...",
      "options": [
        "$x^2 + h$",
        "$x^2 + h^2$",
        "$x^2 + 2xh + h^2$",
        "$2x + 2h$"
      ],
      "answerIndex": 2,
      "hints": [
        "Ganti $x$ dengan $(x + h)$, sehingga diperoleh $(x + h)^2 = (x + h)(x + h)$."
      ],
      "explanation": "$f(x + h) = (x + h)^2 = x^2 + 2xh + h^2$. Hati-hati, jangan melupakan suku tengah $2xh$!"
    },
    {
      "id": "b2-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Untuk $f(x) = x^2 + 3x$, hasil penyederhanaan $\\dfrac{f(x + h) - f(x)}{h}$ (sebelum mengambil $h \\to 0$) adalah...",
      "options": [
        "$2x + 3$",
        "$2x + h + 3$",
        "$x^2 + 2xh + 3$",
        "$2x + h^2 + 3$"
      ],
      "answerIndex": 1,
      "hints": [
        "Hitung $f(x + h) = (x^2 + 2xh + h^2) + (3x + 3h)$.",
        "Kurangkan $x^2 + 3x$ sehingga tersisa $2xh + h^2 + 3h$, lalu bagi semua suku dengan $h$."
      ],
      "explanation": "$$\\frac{f(x+h) - f(x)}{h} = \\frac{(x^2 + 2xh + h^2 + 3x + 3h) - (x^2 + 3x)}{h} = \\frac{h(2x + h + 3)}{h} = 2x + h + 3.$$"
    },
    {
      "id": "b2-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Gunakan definisi limit untuk menentukan $f'(x)$ dari $f(x) = 3x^2$. <em>(Contoh penulisan: 6x)</em>",
      "acceptedAnswers": ["6x", "6*x"],
      "displayAnswer": "$6x$",
      "placeholder": "Contoh: 6x",
      "hints": [
        "Jabarkan $f(x + h) = 3(x + h)^2 = 3x^2 + 6xh + 3h^2$.",
        "Hitung $\\lim_{h \\to 0} \\frac{6xh + 3h^2}{h} = \\lim_{h \\to 0} (6x + 3h)$."
      ],
      "explanation": "$$f'(x) = \\lim_{h \\to 0} \\frac{3(x + h)^2 - 3x^2}{h} = \\lim_{h \\to 0} \\frac{6xh + 3h^2}{h} = \\lim_{h \\to 0} (6x + 3h) = 6x.$$"
    },
    {
      "id": "b2-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Diketahui $\\lim_{h \\to 0} \\dfrac{f(2 + h) - f(2)}{h} = -5$. Pernyataan yang tepat adalah...",
      "options": [
        "$f(2) = -5$",
        "$f'(2) = -5$",
        "$f'(-5) = 2$",
        "$f(0) = -5$"
      ],
      "answerIndex": 1,
      "hints": [
        "Bandingkan dengan rumus definisi $f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$."
      ],
      "explanation": "Bentuk limit tersebut adalah definisi langsung dari turunan fungsi $f$ pada titik $a = 2$, yaitu $f'(2) = -5$."
    },
    {
      "id": "b2-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Dengan definisi limit, turunan pertama dari $f(x) = x^2 - 4x + 1$ adalah...",
      "options": [
        "$2x - 4$",
        "$2x + 4$",
        "$x - 4$",
        "$2x - 3$"
      ],
      "answerIndex": 0,
      "hints": [
        "Cari $f(x + h) = (x^2 + 2xh + h^2) - 4x - 4h + 1$.",
        "Kurangkan $f(x)$ hingga tersisa $2xh + h^2 - 4h$, lalu bagi $h$ dan ambil $h \\to 0$."
      ],
      "explanation": "$$f'(x) = \\lim_{h \\to 0} \\frac{(x^2 + 2xh + h^2 - 4x - 4h + 1) - (x^2 - 4x + 1)}{h} = \\lim_{h \\to 0} (2x + h - 4) = 2x - 4.$$"
    },
    {
      "id": "b2-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Dengan definisi limit, turunan pertama dari $f(x) = \\dfrac{2}{x}$ ($x \\neq 0$) adalah...",
      "options": [
        "$\\dfrac{2}{x^2}$",
        "$-\\dfrac{2}{x^2}$",
        "$-\\dfrac{1}{2x^2}$",
        "$-\\dfrac{2}{x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Samakan penyebut $\\frac{2}{x + h} - \\frac{2}{x} = \\frac{2x - 2(x + h)}{x(x + h)}$.",
        "Sederhanakan pembilang menjadi $-2h$, bagi dengan $h$, lalu masukkan $h = 0$."
      ],
      "explanation": "$$f'(x) = \\lim_{h \\to 0} \\frac{\\frac{2}{x+h} - \\frac{2}{x}}{h} = \\lim_{h \\to 0} \\frac{-2h}{h \\cdot x(x+h)} = \\lim_{h \\to 0} \\frac{-2}{x(x+h)} = -\\frac{2}{x^2}.$$"
    },
    {
      "id": "b2-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = \\sqrt{x}$ ($x > 0$). Dengan merasionalkan pembilang pada definisi limit, hitung nilai $f'(9)$. <em>(Tulis sebagai pecahan, mis. 1/4)</em>",
      "acceptedAnswers": ["1/6"],
      "displayAnswer": "$\\dfrac{1}{6}$",
      "placeholder": "Contoh: 1/6",
      "hints": [
        "Kalikan $\\frac{\\sqrt{x+h} - \\sqrt{x}}{h}$ dengan sekawannya $\\frac{\\sqrt{x+h} + \\sqrt{x}}{\\sqrt{x+h} + \\sqrt{x}}$.",
        "Kamu akan mendapat $f'(x) = \\frac{1}{2\\sqrt{x}}$, lalu substitusikan $x = 9$."
      ],
      "explanation": "$$f'(x) = \\lim_{h \\to 0} \\frac{\\sqrt{x+h} - \\sqrt{x}}{h} \\cdot \\frac{\\sqrt{x+h} + \\sqrt{x}}{\\sqrt{x+h} + \\sqrt{x}} = \\lim_{h \\to 0} \\frac{1}{\\sqrt{x+h} + \\sqrt{x}} = \\frac{1}{2\\sqrt{x}}.$$ Untuk $x = 9$: $$f'(9) = \\frac{1}{2\\sqrt{9}} = \\frac{1}{6}.$$"
    }
  ]
}
,
    3: {
  "chapterId": 3,
  "chapterTitle": "Bab 3: Aturan Dasar Turunan",
  "questions": [
    {
      "id": "b3-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari fungsi konstanta $f(x) = 2025$ adalah...",
      "options": ["$2025$", "$2025x$", "$1$", "$0$"],
      "answerIndex": 3,
      "hints": [
        "Ingat aturan konstanta: bilangan tetap tidak berubah terhadap $x$, sehingga laju perubahannya nol."
      ],
      "explanation": "Menurut aturan konstanta, $\\frac{d}{dx}(c) = 0$ untuk setiap bilangan tetap $c$. Jadi $f'(x) = 0$."
    },
    {
      "id": "b3-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = x^6$ adalah...",
      "options": ["$6x^5$", "$5x^6$", "$6x^7$", "$x^5$"],
      "answerIndex": 0,
      "hints": [
        "Gunakan aturan pangkat: $\\frac{d}{dx}(x^n) = nx^{n-1}$ dengan $n = 6$."
      ],
      "explanation": "Dengan aturan pangkat: $$f'(x) = 6x^{6-1} = 6x^5.$$"
    },
    {
      "id": "b3-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Tentukan turunan pertama dari $f(x) = 4x^3$. <em>(Gunakan tanda ^ untuk pangkat, mis. 12x^2)</em>",
      "acceptedAnswers": ["12x^2", "12*x^2"],
      "displayAnswer": "$12x^2$",
      "placeholder": "Contoh: 12x^2",
      "hints": [
        "Kalikan koefisien $4$ dengan pangkat $3$, lalu kurangi pangkat $3$ dengan $1$."
      ],
      "explanation": "$$f'(x) = 4 \\cdot 3x^{3-1} = 12x^2.$$"
    },
    {
      "id": "b3-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f(x) = 5x^2 - 3x + 8$, maka $f'(x)$ adalah...",
      "options": ["$10x - 3 + 8$", "$10x - 3$", "$5x - 3$", "$10x + 3$"],
      "answerIndex": 1,
      "hints": [
        "Turunkan suku demi suku: $(5x^2)' = 10x$, $(-3x)' = -3$, dan $(8)' = 0$."
      ],
      "explanation": "$$f'(x) = 5(2x) - 3(1) + 0 = 10x - 3.$$"
    },
    {
      "id": "b3-q5",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Tentukan $f'(x)$ jika $f(x) = 2x^4 - 6x^2 + x - 5$.",
      "acceptedAnswers": ["8x^3 - 12x + 1", "8*x^3-12*x+1"],
      "displayAnswer": "$8x^3 - 12x + 1$",
      "placeholder": "Contoh: 8x^3 - 12x + 1",
      "hints": [
        "Turunkan satu per satu: $(2x^4)'$, $(-6x^2)'$, $(x)'$, dan $(-5)'$.",
        "Ingat bahwa turunan dari $x$ adalah $1$, dan turunan dari $-5$ adalah $0$."
      ],
      "explanation": "$$f'(x) = 2(4x^3) - 6(2x) + 1 - 0 = 8x^3 - 12x + 1.$$"
    },
    {
      "id": "b3-q6",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Diketahui $f(x) = \\dfrac{1}{3}x^3 - \\dfrac{1}{2}x^2 + 4x$. Maka $f'(x)$ adalah...",
      "options": [
        "$x^2 - x + 4$",
        "$3x^2 - 2x + 4$",
        "$\\dfrac{1}{3}x^2 - \\dfrac{1}{2}x + 4$",
        "$x^2 + x + 4$"
      ],
      "answerIndex": 0,
      "hints": [
        "Kalikan koefisien pecahan dengan pangkatnya: $\\frac{1}{3} \\cdot 3 = 1$ dan $\\frac{1}{2} \\cdot 2 = 1$."
      ],
      "explanation": "$$f'(x) = \\frac{1}{3}(3x^2) - \\frac{1}{2}(2x) + 4(1) = x^2 - x + 4.$$"
    },
    {
      "id": "b3-q7",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $g(x) = 3x^3 - 2x^2 + 5x - 1$. Hitunglah nilai $g'(2)$.",
      "acceptedAnswers": ["33"],
      "displayAnswer": "$33$",
      "placeholder": "Tulis angka hasil g'(2)",
      "hints": [
        "Cari dulu fungsi turunannya: $g'(x) = 9x^2 - 4x + 5$.",
        "Substitusikan $x = 2$ ke $g'(x)$: $9(2)^2 - 4(2) + 5$."
      ],
      "explanation": "$$g'(x) = 9x^2 - 4x + 5.$$ Maka: $$g'(2) = 9(4) - 4(2) + 5 = 36 - 8 + 5 = 33.$$"
    },
    {
      "id": "b3-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Jika $y = -2x^5 + 10x^2 - 7$, maka nilai $\\dfrac{dy}{dx}$ pada $x = -1$ adalah...",
      "options": ["$-30$", "$-10$", "$10$", "$30$"],
      "answerIndex": 0,
      "hints": [
        "Tentukan $\\frac{dy}{dx} = -10x^4 + 20x$.",
        "Ingat $(-1)^4 = +1$ (pangkat genap hasilnya positif), sedangkan $20(-1) = -20$."
      ],
      "explanation": "$$\\frac{dy}{dx} = -10x^4 + 20x.$$ Untuk $x = -1$: $$-10(-1)^4 + 20(-1) = -10(1) - 20 = -30.$$"
    },
    {
      "id": "b3-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Diketahui $f(x) = ax^3 + bx^2 - 4x + 1$. Jika $f'(1) = 5$ dan $f'(2) = 20$, maka nilai $a$ dan $b$ berturut-turut adalah...",
      "options": [
        "$a = 1$ dan $b = 3$",
        "$a = 2$ dan $b = 1$",
        "$a = 3$ dan $b = 1$",
        "$a = 1$ dan $b = 2$"
      ],
      "answerIndex": 0,
      "hints": [
        "Turunkan dulu: $f'(x) = 3ax^2 + 2bx - 4$.",
        "Dari $f'(1) = 5$ didapat $3a + 2b = 9$; dari $f'(2) = 20$ didapat $12a + 4b = 24$ (atau $6a + 2b = 12$). Eliminasi $b$!"
      ],
      "explanation": "Turunannya $f'(x) = 3ax^2 + 2bx - 4$.<br/>• $f'(1) = 3a + 2b - 4 = 5 \\Rightarrow 3a + 2b = 9$<br/>• $f'(2) = 12a + 4b - 4 = 20 \\Rightarrow 6a + 2b = 12$<br/>Kurangkan keduanya: $3a = 3 \\Rightarrow a = 1$. Substitusi ke $3(1) + 2b = 9 \\Rightarrow b = 3$."
    },
    {
      "id": "b3-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = x^3 - 6x^2 + 9x + 2$. Misalkan $x_1$ dan $x_2$ adalah dua nilai $x$ yang memenuhi $f'(x) = 0$. Hitunglah $x_1 + x_2$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$4$",
      "placeholder": "Tulis angka hasil x1 + x2",
      "hints": [
        "Cari $f'(x) = 3x^2 - 12x + 9$, lalu buat sama dengan $0$.",
        "Bagi persamaan dengan $3$: $x^2 - 4x + 3 = 0$, faktorkan menjadi $(x - 1)(x - 3) = 0$."
      ],
      "explanation": "$$f'(x) = 3x^2 - 12x + 9 = 0 \\iff 3(x - 1)(x - 3) = 0.$$ Diperoleh $x_1 = 1$ dan $x_2 = 3$, sehingga $x_1 + x_2 = 1 + 3 = 4$."
    }
  ]
}
,
    4: {
  "chapterId": 4,
  "chapterTitle": "Bab 4: Turunan Fungsi Aljabar",
  "questions": [
    {
      "id": "b4-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Bentuk pangkat yang setara dengan $f(x) = \\dfrac{5}{x^3}$ adalah...",
      "options": ["$5x^3$", "$5x^{-3}$", "$\\dfrac{1}{5}x^{-3}$", "$5^{-3}x$"],
      "answerIndex": 1,
      "hints": [
        "Ingat sifat eksponen: $\\frac{1}{x^n} = x^{-n}$. Koefisien $5$ tetap di pembilang."
      ],
      "explanation": "Karena $\\frac{1}{x^3} = x^{-3}$, maka $\\frac{5}{x^3} = 5 \\cdot \\frac{1}{x^3} = 5x^{-3}$."
    },
    {
      "id": "b4-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = 4\\sqrt{x}$ ($x > 0$) adalah...",
      "options": [
        "$\\dfrac{2}{\\sqrt{x}}$",
        "$\\dfrac{4}{\\sqrt{x}}$",
        "$2\\sqrt{x}$",
        "$\\dfrac{1}{2\\sqrt{x}}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Ubah $\\sqrt{x} = x^{1/2}$ terlebih dahulu.",
        "Turunkan $4x^{1/2}$ dengan aturan pangkat: $4 \\cdot \\frac{1}{2} x^{-1/2}$."
      ],
      "explanation": "$$f(x) = 4x^{1/2} \\implies f'(x) = 4 \\cdot \\frac{1}{2}x^{-1/2} = 2x^{-1/2} = \\frac{2}{\\sqrt{x}}.$$"
    },
    {
      "id": "b4-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Tentukan turunan pertama dari $f(x) = x^{-4}$. <em>(Boleh ditulis -4/x^5 atau -4x^-5)</em>",
      "acceptedAnswers": ["-4/x^5", "-4x^-5", "-4*x^-5"],
      "displayAnswer": "$-\\dfrac{4}{x^5}$ atau $-4x^{-5}$",
      "placeholder": "Contoh: -4/x^5",
      "hints": [
        "Gunakan aturan pangkat dengan $n = -4$.",
        "Hati-hati saat mengurangi pangkat: $-4 - 1 = -5$ (bukan $-3$)."
      ],
      "explanation": "$$f'(x) = -4x^{-4-1} = -4x^{-5} = -\\frac{4}{x^5}.$$"
    },
    {
      "id": "b4-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\dfrac{3}{x^2}$ adalah...",
      "options": [
        "$-\\dfrac{6}{x^3}$",
        "$\\dfrac{6}{x^3}$",
        "$-\\dfrac{6}{x}$",
        "$-\\dfrac{3}{2x}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Tulis ulang sebagai $f(x) = 3x^{-2}$.",
        "Turunkan menjadi $3(-2)x^{-2-1} = -6x^{-3}$."
      ],
      "explanation": "$$f(x) = 3x^{-2} \\implies f'(x) = -6x^{-3} = -\\frac{6}{x^3}.$$"
    },
    {
      "id": "b4-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\sqrt[3]{x^4}$ adalah...",
      "options": [
        "$\\dfrac{3}{4}\\sqrt[3]{x}$",
        "$\\dfrac{4}{3}\\sqrt[3]{x}$",
        "$\\dfrac{4}{3}\\sqrt[4]{x^3}$",
        "$4\\sqrt[3]{x^3}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Ubah bentuk akar ke pangkat pecahan: $\\sqrt[3]{x^4} = x^{4/3}$.",
        "Hitung $\\frac{4}{3} - 1 = \\frac{4}{3} - \\frac{3}{3} = \\frac{1}{3}$."
      ],
      "explanation": "$$f(x) = x^{4/3} \\implies f'(x) = \\frac{4}{3}x^{\\frac{4}{3} - 1} = \\frac{4}{3}x^{1/3} = \\frac{4}{3}\\sqrt[3]{x}.$$"
    },
    {
      "id": "b4-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $f(x) = 8\\sqrt{x} - \\dfrac{16}{x}$. Hitunglah nilai $f'(4)$.",
      "acceptedAnswers": ["3"],
      "displayAnswer": "$3$",
      "placeholder": "Tulis angka hasil f'(4)",
      "hints": [
        "Ubah ke pangkat: $f(x) = 8x^{1/2} - 16x^{-1}$.",
        "Turunannya $f'(x) = 4x^{-1/2} + 16x^{-2} = \\frac{4}{\\sqrt{x}} + \\frac{16}{x^2}$, lalu masukkan $x = 4$."
      ],
      "explanation": "$$f'(x) = 8\\left(\\frac{1}{2}x^{-1/2}\\right) - 16(-1)x^{-2} = \\frac{4}{\\sqrt{x}} + \\frac{16}{x^2}.$$ Untuk $x = 4$: $$f'(4) = \\frac{4}{2} + \\frac{16}{16} = 2 + 1 = 3.$$"
    },
    {
      "id": "b4-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\dfrac{x^4 - 3x^2 + 2x}{x}$ ($x \\neq 0$) adalah...",
      "options": [
        "$3x^2 - 3$",
        "$4x^3 - 6x + 2$",
        "$3x^2 - 3 + 2$",
        "$3x^2 - 6x$"
      ],
      "answerIndex": 0,
      "hints": [
        "Bagi dulu setiap suku pembilang dengan $x$ sebelum menurunkan.",
        "Diperoleh $f(x) = x^3 - 3x + 2$, lalu turunkan dengan aturan dasar."
      ],
      "explanation": "Sederhanakan dulu: $$f(x) = \\frac{x^4}{x} - \\frac{3x^2}{x} + \\frac{2x}{x} = x^3 - 3x + 2.$$ Maka $f'(x) = 3x^2 - 3$."
    },
    {
      "id": "b4-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $y = (x - 3)(2x + 1)$ adalah...",
      "options": ["$4x - 5$", "$4x + 5$", "$2x - 5$", "$2$"],
      "answerIndex": 0,
      "hints": [
        "Jabarkan perkalian kurung terlebih dahulu menggunakan sifat distributif.",
        "$(x - 3)(2x + 1) = 2x^2 + x - 6x - 3 = 2x^2 - 5x - 3$."
      ],
      "explanation": "Jabarkan terlebih dahulu: $y = 2x^2 - 5x - 3$. Lalu turunkan suku demi suku: $$y' = 4x - 5.$$"
    },
    {
      "id": "b4-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\dfrac{x + 4}{\\sqrt{x}}$ ($x > 0$) adalah...",
      "options": [
        "$\\dfrac{1}{2\\sqrt{x}} + \\dfrac{2}{x\\sqrt{x}}$",
        "$\\dfrac{1}{2\\sqrt{x}} - \\dfrac{2}{x\\sqrt{x}}$",
        "$\\dfrac{1}{2\\sqrt{x}} - \\dfrac{4}{x\\sqrt{x}}$",
        "$\\sqrt{x} - \\dfrac{2}{\\sqrt{x}}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Pecah menjadi dua suku: $f(x) = \\frac{x}{x^{1/2}} + \\frac{4}{x^{1/2}} = x^{1/2} + 4x^{-1/2}$.",
        "Turunkan: $\\frac{1}{2}x^{-1/2} + 4(-\\frac{1}{2})x^{-3/2} = \\frac{1}{2}x^{-1/2} - 2x^{-3/2}$."
      ],
      "explanation": "$$f(x) = x^{1/2} + 4x^{-1/2} \\implies f'(x) = \\frac{1}{2}x^{-1/2} - 2x^{-3/2} = \\frac{1}{2\\sqrt{x}} - \\frac{2}{x\\sqrt{x}}.$$"
    },
    {
      "id": "b4-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = 2x^2\\sqrt{x} - \\dfrac{6}{\\sqrt{x}}$ ($x > 0$). Hitunglah nilai $f'(1)$.",
      "acceptedAnswers": ["8"],
      "displayAnswer": "$8$",
      "placeholder": "Tulis angka hasil f'(1)",
      "hints": [
        "Ubah ke bentuk pangkat: $x^2\\sqrt{x} = x^{2 + 1/2} = x^{5/2}$ dan $\\frac{1}{\\sqrt{x}} = x^{-1/2}$.",
        "Turunkan $f(x) = 2x^{5/2} - 6x^{-1/2}$ menjadi $f'(x) = 5x^{3/2} + 3x^{-3/2}$, lalu masukkan $x = 1$."
      ],
      "explanation": "$$f(x) = 2x^{5/2} - 6x^{-1/2} \\implies f'(x) = 2\\left(\\frac{5}{2}x^{3/2}\\right) - 6\\left(-\\frac{1}{2}x^{-3/2}\\right) = 5x^{3/2} + 3x^{-3/2}.$$ Maka $f'(1) = 5(1) + 3(1) = 8$."
    }
  ]
}
,
    5: {
  "chapterId": 5,
  "chapterTitle": "Bab 5: Aturan Hasil Kali & Hasil Bagi",
  "questions": [
    {
      "id": "b5-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f(x) = u(x) \\cdot v(x)$, maka rumus aturan hasil kali yang benar adalah...",
      "options": [
        "$f'(x) = u' \\cdot v'$",
        "$f'(x) = u'v + uv'$",
        "$f'(x) = u'v - uv'$",
        "$f'(x) = \\dfrac{u'v + uv'}{v^2}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Aturan hasil kali menjumlahkan dua bagian: turunkan yang pertama (yang kedua tetap) DITAMBAH yang pertama tetap (turunkan yang kedua)."
      ],
      "explanation": "Aturan hasil kali menyatakan bahwa $(u \\cdot v)' = u'v + uv'$."
    },
    {
      "id": "b5-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f(x) = \\dfrac{u(x)}{v(x)}$ dengan $v(x) \\neq 0$, maka rumus aturan hasil bagi yang benar adalah...",
      "options": [
        "$\\dfrac{u'}{v'}$",
        "$\\dfrac{u'v + uv'}{v^2}$",
        "$\\dfrac{u'v - uv'}{v^2}$",
        "$\\dfrac{uv' - u'v}{v^2}$"
      ],
      "answerIndex": 2,
      "hints": [
        "Pembilang menggunakan tanda kurang (-) dan selalu diawali dengan turunan pembilang ($u'$) dikali penyebut ($v$)."
      ],
      "explanation": "Aturan hasil bagi adalah $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$."
    },
    {
      "id": "b5-q3",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = (x + 1)(x^2 + 2)$ adalah...",
      "options": [
        "$2x$",
        "$3x^2 + 2x + 2$",
        "$3x^2 + 2x$",
        "$2x^2 + 2x + 2$"
      ],
      "answerIndex": 1,
      "hints": [
        "Misalkan $u = x + 1 \\Rightarrow u' = 1$, dan $v = x^2 + 2 \\Rightarrow v' = 2x$.",
        "Hitung $u'v + uv' = 1(x^2 + 2) + (x + 1)(2x)$."
      ],
      "explanation": "Dengan $u = x + 1, u' = 1, v = x^2 + 2, v' = 2x$: $$f'(x) = 1(x^2 + 2) + (x + 1)(2x) = x^2 + 2 + 2x^2 + 2x = 3x^2 + 2x + 2.$$"
    },
    {
      "id": "b5-q4",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Diketahui $u(2) = 3$, $u'(2) = 4$, $v(2) = 5$, dan $v'(2) = -1$. Jika $f(x) = u(x) \\cdot v(x)$, hitunglah nilai $f'(2)$.",
      "acceptedAnswers": ["17"],
      "displayAnswer": "$17$",
      "placeholder": "Tulis angka hasil f'(2)",
      "hints": [
        "Gunakan $f'(2) = u'(2)v(2) + u(2)v'(2)$.",
        "Hitung $4(5) + 3(-1)$."
      ],
      "explanation": "$$f'(2) = u'(2)v(2) + u(2)v'(2) = (4)(5) + (3)(-1) = 20 - 3 = 17.$$"
    },
    {
      "id": "b5-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\dfrac{2x + 1}{x - 3}$ ($x \\neq 3$) adalah...",
      "options": [
        "$\\dfrac{-7}{(x - 3)^2}$",
        "$\\dfrac{7}{(x - 3)^2}$",
        "$\\dfrac{-5}{(x - 3)^2}$",
        "$\\dfrac{4x - 5}{(x - 3)^2}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Misalkan $u = 2x + 1 \\Rightarrow u' = 2$, dan $v = x - 3 \\Rightarrow v' = 1$.",
        "Hitung pembilang: $2(x - 3) - (2x + 1)(1) = 2x - 6 - 2x - 1$."
      ],
      "explanation": "$$f'(x) = \\frac{2(x - 3) - (2x + 1)(1)}{(x - 3)^2} = \\frac{2x - 6 - 2x - 1}{(x - 3)^2} = \\frac{-7}{(x - 3)^2}.$$"
    },
    {
      "id": "b5-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Tentukan $f'(x)$ dari $f(x) = (3x - 2)(x^2 + 1)$ dalam bentuk polinomial paling sederhana.",
      "acceptedAnswers": ["9x^2 - 4x + 3", "9*x^2-4*x+3"],
      "displayAnswer": "$9x^2 - 4x + 3$",
      "placeholder": "Contoh: 9x^2 - 4x + 3",
      "hints": [
        "Misalkan $u = 3x - 2 \\Rightarrow u' = 3$ dan $v = x^2 + 1 \\Rightarrow v' = 2x$.",
        "Jabarkan $3(x^2 + 1) + (3x - 2)(2x) = 3x^2 + 3 + 6x^2 - 4x$."
      ],
      "explanation": "$$f'(x) = 3(x^2 + 1) + (3x - 2)(2x) = 3x^2 + 3 + 6x^2 - 4x = 9x^2 - 4x + 3.$$"
    },
    {
      "id": "b5-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\dfrac{x^2}{x + 1}$ ($x \\neq -1$) adalah...",
      "options": [
        "$\\dfrac{x^2 + 2x}{(x + 1)^2}$",
        "$\\dfrac{3x^2 + 2x}{(x + 1)^2}$",
        "$\\dfrac{2x}{(x + 1)^2}$",
        "$\\dfrac{x^2 - 2x}{(x + 1)^2}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Ambil $u = x^2 \\Rightarrow u' = 2x$, dan $v = x + 1 \\Rightarrow v' = 1$.",
        "Hitung pembilang: $2x(x + 1) - x^2(1) = 2x^2 + 2x - x^2$."
      ],
      "explanation": "$$f'(x) = \\frac{2x(x + 1) - x^2(1)}{(x + 1)^2} = \\frac{2x^2 + 2x - x^2}{(x + 1)^2} = \\frac{x^2 + 2x}{(x + 1)^2}.$$"
    },
    {
      "id": "b5-q8",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $u(1) = 4$, $u'(1) = 2$, $v(1) = 2$, dan $v'(1) = -2$. Jika $g(x) = \\dfrac{u(x)}{v(x)}$, hitunglah nilai $g'(1)$.",
      "acceptedAnswers": ["3"],
      "displayAnswer": "$3$",
      "placeholder": "Tulis angka hasil g'(1)",
      "hints": [
        "Gunakan $g'(1) = \\frac{u'(1)v(1) - u(1)v'(1)}{[v(1)]^2}$.",
        "Hitung $\\frac{2(2) - 4(-2)}{2^2} = \\frac{4 + 8}{4}$."
      ],
      "explanation": "$$g'(1) = \\frac{(2)(2) - (4)(-2)}{2^2} = \\frac{4 - (-8)}{4} = \\frac{12}{4} = 3.$$"
    },
    {
      "id": "b5-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\dfrac{x^2 - 3}{x^2 + 1}$ adalah...",
      "options": [
        "$\\dfrac{8x}{(x^2 + 1)^2}$",
        "$\\dfrac{-4x}{(x^2 + 1)^2}$",
        "$\\dfrac{4x^3 + 8x}{(x^2 + 1)^2}$",
        "$\\dfrac{8x}{x^2 + 1}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Ambil $u = x^2 - 3 \\Rightarrow u' = 2x$, dan $v = x^2 + 1 \\Rightarrow v' = 2x$.",
        "Perhatikan bahwa pada pembilang, $2x(x^2 + 1) - (x^2 - 3)(2x)$, suku $2x^3$ akan saling habis!"
      ],
      "explanation": "$$f'(x) = \\frac{2x(x^2 + 1) - (x^2 - 3)(2x)}{(x^2 + 1)^2} = \\frac{2x^3 + 2x - 2x^3 + 6x}{(x^2 + 1)^2} = \\frac{8x}{(x^2 + 1)^2}.$$"
    },
    {
      "id": "b5-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = \\dfrac{x^2 + 5x}{x + 2}$. Hitunglah nilai $f'(0)$. <em>(Boleh ditulis pecahan seperti 5/2 atau desimal 2.5)</em>",
      "acceptedAnswers": ["5/2", "2.5"],
      "displayAnswer": "$\\dfrac{5}{2} = 2{,}5$",
      "placeholder": "Contoh: 5/2 atau 2.5",
      "hints": [
        "Misalkan $u = x^2 + 5x \\Rightarrow u' = 2x + 5$, dan $v = x + 2 \\Rightarrow v' = 1$.",
        "Substitusikan $x = 0$: $u(0) = 0, u'(0) = 5, v(0) = 2, v'(0) = 1$, lalu masukkan ke $\\frac{u'(0)v(0) - u(0)v'(0)}{[v(0)]^2}$."
      ],
      "explanation": "Dengan $u(0) = 0, u'(0) = 5, v(0) = 2, v'(0) = 1$: $$f'(0) = \\frac{5(2) - 0(1)}{2^2} = \\frac{10}{4} = \\frac{5}{2} = 2{,}5.$$"
    }
  ]
}
,
    6: {
  "chapterId": 6,
  "chapterTitle": "Bab 6: Aturan Rantai (Fungsi Komposisi)",
  "questions": [
    {
      "id": "b6-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $h(x) = f(g(x))$, maka rumus aturan rantai untuk $h'(x)$ yang benar adalah...",
      "options": [
        "$f'(x) \\cdot g'(x)$",
        "$f'(g(x)) \\cdot g'(x)$",
        "$f'(g(x)) + g'(x)$",
        "$f(g'(x))$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan fungsi luarnya terlebih dahulu dengan isi tetap $g(x)$, lalu kalikan dengan turunan fungsi dalam $g'(x)$."
      ],
      "explanation": "Aturan rantai menyatakan $\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)$."
    },
    {
      "id": "b6-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = (2x + 5)^4$ adalah...",
      "options": [
        "$4(2x + 5)^3$",
        "$8(2x + 5)^3$",
        "$4(2)^3$",
        "$8(2x + 5)^4$"
      ],
      "answerIndex": 1,
      "hints": [
        "Ambil $u = 2x + 5 \\Rightarrow u' = 2$.",
        "Gunakan $4u^3 \\cdot u' = 4(2x + 5)^3 \\cdot 2$."
      ],
      "explanation": "Dengan aturan rantai: $$f'(x) = 4(2x + 5)^3 \\cdot \\frac{d}{dx}(2x + 5) = 4(2x + 5)^3 \\cdot 2 = 8(2x + 5)^3.$$"
    },
    {
      "id": "b6-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Diketahui $f(x) = (3x - 1)^3$. Hitunglah nilai $f'(1)$.",
      "acceptedAnswers": ["36"],
      "displayAnswer": "$36$",
      "placeholder": "Tulis angka hasil f'(1)",
      "hints": [
        "Cari dulu $f'(x) = 3(3x - 1)^2 \\cdot 3 = 9(3x - 1)^2$.",
        "Substitusikan $x = 1$: $9(3(1) - 1)^2 = 9(2)^2$."
      ],
      "explanation": "$$f'(x) = 3(3x - 1)^2 \\cdot 3 = 9(3x - 1)^2.$$ Maka $f'(1) = 9(3 - 1)^2 = 9(4) = 36$."
    },
    {
      "id": "b6-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = (x^2 + 1)^3$ adalah...",
      "options": [
        "$3(x^2 + 1)^2$",
        "$6x(x^2 + 1)^2$",
        "$3x(x^2 + 1)^2$",
        "$6x^2(x^2 + 1)^2$"
      ],
      "answerIndex": 1,
      "hints": [
        "Fungsi dalam $u = x^2 + 1$ memiliki turunan $u' = 2x$.",
        "Hitung $3(x^2 + 1)^2 \\cdot (2x)$."
      ],
      "explanation": "$$f'(x) = 3(x^2 + 1)^2 \\cdot (2x) = 6x(x^2 + 1)^2.$$"
    },
    {
      "id": "b6-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\sqrt{4x + 1}$ ($4x + 1 > 0$) adalah...",
      "options": [
        "$\\dfrac{1}{2\\sqrt{4x + 1}}$",
        "$\\dfrac{2}{\\sqrt{4x + 1}}$",
        "$\\dfrac{4}{\\sqrt{4x + 1}}$",
        "$2\\sqrt{4x + 1}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Gunakan rumus cepat $\\frac{d}{dx}(\\sqrt{u}) = \\frac{u'}{2\\sqrt{u}}$ dengan $u = 4x + 1$.",
        "Karena $u' = 4$, maka $\\frac{4}{2\\sqrt{4x + 1}} = \\frac{2}{\\sqrt{4x + 1}}$."
      ],
      "explanation": "Dengan $u = 4x + 1 \\Rightarrow u' = 4$: $$f'(x) = \\frac{u'}{2\\sqrt{u}} = \\frac{4}{2\\sqrt{4x + 1}} = \\frac{2}{\\sqrt{4x + 1}}.$$"
    },
    {
      "id": "b6-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $f(x) = (x^2 - 3x + 4)^4$. Hitunglah nilai $f'(2)$.",
      "acceptedAnswers": ["32"],
      "displayAnswer": "$32$",
      "placeholder": "Tulis angka hasil f'(2)",
      "hints": [
        "Turunkan dengan aturan rantai: $f'(x) = 4(x^2 - 3x + 4)^3 \\cdot (2x - 3)$.",
        "Di $x = 2$: $x^2 - 3x + 4 = 4 - 6 + 4 = 2$ dan $2x - 3 = 1$, sehingga $4(2)^3(1)$."
      ],
      "explanation": "$$f'(x) = 4(x^2 - 3x + 4)^3(2x - 3).$$ Untuk $x = 2$: $$f'(2) = 4(4 - 6 + 4)^3(4 - 3) = 4(2)^3(1) = 4(8) = 32.$$"
    },
    {
      "id": "b6-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $y = \\dfrac{1}{(5x - 2)^2}$ adalah...",
      "options": [
        "$-\\dfrac{10}{(5x - 2)^3}$",
        "$\\dfrac{10}{(5x - 2)^3}$",
        "$-\\dfrac{2}{(5x - 2)^3}$",
        "$-\\dfrac{10}{(5x - 2)}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Tulis ulang sebagai $y = (5x - 2)^{-2}$.",
        "Turunkan menjadi $-2(5x - 2)^{-3} \\cdot 5$."
      ],
      "explanation": "$$y = (5x - 2)^{-2} \\implies y' = -2(5x - 2)^{-3} \\cdot 5 = -\\frac{10}{(5x - 2)^3}.$$"
    },
    {
      "id": "b6-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Diketahui $h(x) = f(g(x))$ dengan $g(2) = 5$, $g'(2) = 3$, dan $f'(5) = -4$. Nilai $h'(2)$ adalah...",
      "options": ["$-20$", "$-12$", "$12$", "$-1$"],
      "answerIndex": 1,
      "hints": [
        "Gunakan $h'(2) = f'(g(2)) \\cdot g'(2)$.",
        "Substitusikan $g(2) = 5$, lalu hitung $f'(5) \\cdot g'(2)$."
      ],
      "explanation": "$$h'(2) = f'(g(2)) \\cdot g'(2) = f'(5) \\cdot 3 = (-4)(3) = -12.$$"
    },
    {
      "id": "b6-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\sqrt{x^3 - 2x + 5}$ adalah...",
      "options": [
        "$\\dfrac{3x^2 - 2}{\\sqrt{x^3 - 2x + 5}}$",
        "$\\dfrac{3x^2 - 2}{2\\sqrt{x^3 - 2x + 5}}$",
        "$\\dfrac{3x^2}{2\\sqrt{x^3 - 2x + 5}}$",
        "$\\dfrac{1}{2\\sqrt{3x^2 - 2}}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Ambil $u = x^3 - 2x + 5 \\Rightarrow u' = 3x^2 - 2$.",
        "Masukkan ke rumus $\\frac{u'}{2\\sqrt{u}}$."
      ],
      "explanation": "Dengan $u = x^3 - 2x + 5$ dan $u' = 3x^2 - 2$: $$f'(x) = \\frac{3x^2 - 2}{2\\sqrt{x^3 - 2x + 5}}.$$"
    },
    {
      "id": "b6-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = (2x - 1)^3(x + 2)$. Hitunglah nilai $f'(1)$.",
      "acceptedAnswers": ["19"],
      "displayAnswer": "$19$",
      "placeholder": "Tulis angka hasil f'(1)",
      "hints": [
        "Gabungkan aturan hasil kali dan aturan rantai: ambil $u = (2x - 1)^3$ dan $v = x + 2$.",
        "Hitung $u' = 6(2x - 1)^2$ dan $v' = 1$. Pada $x = 1$: $u(1) = 1, u'(1) = 6, v(1) = 3, v'(1) = 1$."
      ],
      "explanation": "Dengan $u = (2x - 1)^3 \\Rightarrow u' = 6(2x - 1)^2$ dan $v = x + 2 \\Rightarrow v' = 1$: pada $x = 1$, $u(1) = 1, u'(1) = 6, v(1) = 3, v'(1) = 1$. Maka: $$f'(1) = u'(1)v(1) + u(1)v'(1) = 6(3) + 1(1) = 19.$$"
    }
  ]
}
,
    7: {
  "chapterId": 7,
  "chapterTitle": "Bab 7: Turunan Fungsi Trigonometri",
  "questions": [
    {
      "id": "b7-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\cos x$ adalah...",
      "options": ["$\\sin x$", "$-\\sin x$", "$\\sec^2 x$", "$-\\cos x$"],
      "answerIndex": 1,
      "hints": [
        "Ingat aturan 'Co = Minus': fungsi berawalan co- memiliki turunan bertanda negatif."
      ],
      "explanation": "Turunan dasar fungsi kosinus adalah $\\frac{d}{dx}(\\cos x) = -\\sin x$."
    },
    {
      "id": "b7-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = 4\\sin x + 3\\cos x$ adalah...",
      "options": [
        "$4\\cos x + 3\\sin x$",
        "$4\\cos x - 3\\sin x$",
        "$-4\\cos x - 3\\sin x$",
        "$4\\sin x - 3\\cos x$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan tiap suku: $(\\sin x)' = \\cos x$ dan $(\\cos x)' = -\\sin x$."
      ],
      "explanation": "$$f'(x) = 4(\\cos x) + 3(-\\sin x) = 4\\cos x - 3\\sin x.$$"
    },
    {
      "id": "b7-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Diketahui $f(x) = \\sin(5x)$. Hitunglah nilai $f'(0)$.",
      "acceptedAnswers": ["5"],
      "displayAnswer": "$5$",
      "placeholder": "Tulis angka hasil f'(0)",
      "hints": [
        "Gunakan aturan rantai: $f'(x) = 5\\cos(5x)$.",
        "Substitusikan $x = 0$ dan ingat bahwa $\\cos(0) = 1$."
      ],
      "explanation": "$$f'(x) = 5\\cos(5x) \\implies f'(0) = 5\\cos(0) = 5(1) = 5.$$"
    },
    {
      "id": "b7-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\tan x$ adalah...",
      "options": ["$\\sec x$", "$\\sec^2 x$", "$-\\csc^2 x$", "$\\cot x$"],
      "answerIndex": 1,
      "hints": [
        "Turunan $\\tan x = \\frac{\\sin x}{\\cos x}$ menghasilkan $\\frac{1}{\\cos^2 x}$."
      ],
      "explanation": "Dengan aturan hasil bagi pada $\\frac{\\sin x}{\\cos x}$, diperoleh $\\frac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\frac{1}{\\cos^2 x} = \\sec^2 x$."
    },
    {
      "id": "b7-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\cos(3x - 2)$ adalah...",
      "options": [
        "$3\\sin(3x - 2)$",
        "$-3\\sin(3x - 2)$",
        "$-\\sin(3x - 2)$",
        "$-3\\cos(3x - 2)$"
      ],
      "answerIndex": 1,
      "hints": [
        "Sudutnya $u = 3x - 2$ dengan $u' = 3$.",
        "Terapkan $(\\cos u)' = -\\sin(u) \\cdot u'$."
      ],
      "explanation": "$$f'(x) = -\\sin(3x - 2) \\cdot 3 = -3\\sin(3x - 2).$$"
    },
    {
      "id": "b7-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $f(x) = 2\\sin x + \\tan x$. Hitunglah nilai $f'(0)$.",
      "acceptedAnswers": ["3"],
      "displayAnswer": "$3$",
      "placeholder": "Tulis angka hasil f'(0)",
      "hints": [
        "Cari turunannya: $f'(x) = 2\\cos x + \\sec^2 x$.",
        "Pada $x = 0$: $\\cos(0) = 1$ dan $\\sec(0) = \\frac{1}{\\cos 0} = 1$."
      ],
      "explanation": "$$f'(x) = 2\\cos x + \\sec^2 x.$$ Maka $f'(0) = 2(1) + 1^2 = 3$."
    },
    {
      "id": "b7-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\sin^2 x$ adalah...",
      "options": [
        "$\\cos^2 x$",
        "$2\\sin x$",
        "$2\\sin x \\cos x$",
        "$-2\\sin x \\cos x$"
      ],
      "answerIndex": 2,
      "hints": [
        "Tulis $\\sin^2 x = (\\sin x)^2$ lalu terapkan aturan rantai.",
        "Turunkan pangkat $2$ dulu menjadi $2(\\sin x)^1$, lalu kalikan turunan $\\sin x$ yaitu $\\cos x$."
      ],
      "explanation": "$$f'(x) = 2(\\sin x)^1 \\cdot \\frac{d}{dx}(\\sin x) = 2\\sin x \\cos x \\quad (= \\sin 2x).$$"
    },
    {
      "id": "b7-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = x \\sin x$ adalah...",
      "options": [
        "$\\cos x$",
        "$\\sin x + x\\cos x$",
        "$\\sin x - x\\cos x$",
        "$x\\cos x$"
      ],
      "answerIndex": 1,
      "hints": [
        "Gunakan aturan hasil kali dengan $u = x$ ($u' = 1$) dan $v = \\sin x$ ($v' = \\cos x$)."
      ],
      "explanation": "$$f'(x) = (1)(\\sin x) + (x)(\\cos x) = \\sin x + x\\cos x.$$"
    },
    {
      "id": "b7-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\cos(x^2 + 1)$ adalah...",
      "options": [
        "$-\\sin(2x)$",
        "$2x\\sin(x^2 + 1)$",
        "$-2x\\sin(x^2 + 1)$",
        "$-2x\\cos(x^2 + 1)$"
      ],
      "answerIndex": 2,
      "hints": [
        "Sudutnya adalah $u = x^2 + 1$, sehingga $u' = 2x$.",
        "Masukkan ke rumus $(\\cos u)' = -\\sin(u) \\cdot u'$."
      ],
      "explanation": "$$f'(x) = -\\sin(x^2 + 1) \\cdot (2x) = -2x\\sin(x^2 + 1).$$"
    },
    {
      "id": "b7-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = \\dfrac{\\sin x}{1 + \\cos x}$. Hitunglah nilai $f'(0)$. <em>(Boleh ditulis pecahan seperti 1/2 atau desimal 0.5)</em>",
      "acceptedAnswers": ["1/2", "0.5"],
      "displayAnswer": "$\\dfrac{1}{2} = 0{,}5$",
      "placeholder": "Contoh: 1/2 atau 0.5",
      "hints": [
        "Gunakan aturan hasil bagi: $u = \\sin x \\Rightarrow u' = \\cos x$, dan $v = 1 + \\cos x \\Rightarrow v' = -\\sin x$.",
        "Di $x = 0$: $u(0) = 0, u'(0) = 1, v(0) = 2, v'(0) = 0$, lalu hitung $\\frac{u'(0)v(0) - u(0)v'(0)}{[v(0)]^2}$."
      ],
      "explanation": "Dengan aturan hasil bagi: $$f'(x) = \\frac{\\cos x(1 + \\cos x) - \\sin x(-\\sin x)}{(1 + \\cos x)^2} = \\frac{\\cos x + 1}{(1 + \\cos x)^2} = \\frac{1}{1 + \\cos x}.$$ Untuk $x = 0$: $$f'(0) = \\frac{1}{1 + \\cos 0} = \\frac{1}{2} = 0{,}5.$$"
    }
  ]
}
,
    8: {
  "chapterId": 8,
  "chapterTitle": "Bab 8: Turunan Eksponen & Logaritma",
  "questions": [
    {
      "id": "b8-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = e^x$ adalah...",
      "options": ["$x e^{x-1}$", "$e^x$", "$\\ln x$", "$\\dfrac{e^x}{x}$"],
      "answerIndex": 1,
      "hints": [
        "Keistimewaan bilangan Euler $e$ adalah fungsi $e^x$ sama dengan turunannya sendiri!"
      ],
      "explanation": "Turunan fungsi eksponen natural adalah $\\frac{d}{dx}(e^x) = e^x$."
    },
    {
      "id": "b8-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\ln x$ ($x > 0$) adalah...",
      "options": ["$e^x$", "$\\dfrac{1}{x}$", "$\\dfrac{1}{\\ln x}$", "$-\\dfrac{1}{x^2}$"],
      "answerIndex": 1,
      "hints": [
        "Ingat rumus dasar turunan logaritma natural."
      ],
      "explanation": "Untuk $x > 0$, $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$."
    },
    {
      "id": "b8-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Diketahui $f(x) = e^{4x}$. Hitunglah nilai $f'(0)$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$4$",
      "placeholder": "Tulis angka hasil f'(0)",
      "hints": [
        "Gunakan aturan rantai: $f'(x) = 4e^{4x}$.",
        "Substitusikan $x = 0$ dan ingat bahwa $e^0 = 1$."
      ],
      "explanation": "$$f'(x) = e^{4x} \\cdot 4 = 4e^{4x} \\implies f'(0) = 4e^0 = 4(1) = 4.$$"
    },
    {
      "id": "b8-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = 3^x$ adalah...",
      "options": [
        "$x \\cdot 3^{x-1}$",
        "$3^x$",
        "$3^x \\ln 3$",
        "$\\dfrac{3^x}{\\ln 3}$"
      ],
      "answerIndex": 2,
      "hints": [
        "Gunakan rumus eksponen basis umum: $\\frac{d}{dx}(a^x) = a^x \\ln a$ dengan $a = 3$."
      ],
      "explanation": "Dengan $a = 3$, diperoleh $f'(x) = 3^x \\ln 3$."
    },
    {
      "id": "b8-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\ln(5x + 2)$ ($5x + 2 > 0$) adalah...",
      "options": [
        "$\\dfrac{1}{5x + 2}$",
        "$\\dfrac{5}{5x + 2}$",
        "$\\dfrac{5x + 2}{5}$",
        "$\\dfrac{5}{x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Gunakan rumus $(\\ln u)' = \\frac{u'}{u}$ dengan $u = 5x + 2$."
      ],
      "explanation": "Dengan $u = 5x + 2 \\Rightarrow u' = 5$: $$f'(x) = \\frac{u'}{u} = \\frac{5}{5x + 2}.$$"
    },
    {
      "id": "b8-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $f(x) = 6\\ln(x) + 2x$ ($x > 0$). Hitunglah nilai $f'(3)$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$4$",
      "placeholder": "Tulis angka hasil f'(3)",
      "hints": [
        "Turunkan suku demi suku: $f'(x) = \\frac{6}{x} + 2$.",
        "Substitusikan $x = 3$."
      ],
      "explanation": "$$f'(x) = \\frac{6}{x} + 2 \\implies f'(3) = \\frac{6}{3} + 2 = 2 + 2 = 4.$$"
    },
    {
      "id": "b8-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = x \\cdot e^x$ adalah...",
      "options": [
        "$e^x$",
        "$x e^x$",
        "$(x + 1)e^x$",
        "$(x - 1)e^x$"
      ],
      "answerIndex": 2,
      "hints": [
        "Gunakan aturan hasil kali dengan $u = x$ ($u' = 1$) dan $v = e^x$ ($v' = e^x$).",
        "Faktorkan $e^x$ dari $e^x + x e^x$."
      ],
      "explanation": "$$f'(x) = 1 \\cdot e^x + x \\cdot e^x = (x + 1)e^x.$$"
    },
    {
      "id": "b8-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = e^{x^2 + 3x}$ adalah...",
      "options": [
        "$e^{2x + 3}$",
        "$(2x + 3)e^{x^2 + 3x}$",
        "$(x^2 + 3x)e^{x^2 + 3x - 1}$",
        "$2x e^{x^2 + 3x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Ambil pangkatnya $u = x^2 + 3x \\Rightarrow u' = 2x + 3$.",
        "Terapkan $(e^u)' = u' \\cdot e^u$."
      ],
      "explanation": "$$f'(x) = e^{x^2 + 3x} \\cdot (2x + 3) = (2x + 3)e^{x^2 + 3x}.$$"
    },
    {
      "id": "b8-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Turunan pertama dari $f(x) = \\ln(x^3 + 1)$ ($x > -1$) adalah...",
      "options": [
        "$\\dfrac{1}{x^3 + 1}$",
        "$\\dfrac{3x^2}{x^3 + 1}$",
        "$\\dfrac{3x^2}{x^3}$",
        "$3x^2 \\ln(x^3 + 1)$"
      ],
      "answerIndex": 1,
      "hints": [
        "Gunakan $(\\ln u)' = \\frac{u'}{u}$ dengan $u = x^3 + 1$ dan $u' = 3x^2$."
      ],
      "explanation": "$$f'(x) = \\frac{(x^3 + 1)'}{x^3 + 1} = \\frac{3x^2}{x^3 + 1}.$$"
    },
    {
      "id": "b8-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = x^2 \\ln(x) + 3e^{x - 1}$ ($x > 0$). Hitunglah nilai $f'(1)$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$4$",
      "placeholder": "Tulis angka hasil f'(1)",
      "hints": [
        "Untuk $x^2 \\ln(x)$ pakai aturan hasil kali: $2x \\ln(x) + x^2 \\cdot \\frac{1}{x} = 2x \\ln(x) + x$.",
        "Tambahkan turunan $3e^{x-1}$ yaitu $3e^{x-1}$, lalu masukkan $x = 1$ (ingat $\\ln 1 = 0$ dan $e^0 = 1$)."
      ],
      "explanation": "$$f'(x) = 2x\\ln(x) + x + 3e^{x - 1}.$$ Substitusi $x = 1$: $$f'(1) = 2(1)(0) + 1 + 3e^0 = 0 + 1 + 3 = 4.$$"
    }
  ]
}
,
    9: {
  "chapterId": 9,
  "chapterTitle": "Bab 9: Turunan Tingkat Tinggi",
  "questions": [
    {
      "id": "b9-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Notasi Leibniz yang tepat untuk menyatakan turunan kedua fungsi $y$ terhadap $x$ adalah...",
      "options": [
        "$\\left(\\dfrac{dy}{dx}\\right)^2$",
        "$\\dfrac{d^2 y}{dx^2}$",
        "$\\dfrac{dy^2}{dx^2}$",
        "$\\dfrac{d^2 y}{d^2 x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunan kedua berasal dari $\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)$ sehingga pangkat $2$ berada di $d$ pada pembilang dan di $x$ pada penyebut."
      ],
      "explanation": "Notasi Leibniz untuk turunan kedua adalah $\\frac{d^2y}{dx^2}$ (dibaca: d kuadrat y per dx kuadrat)."
    },
    {
      "id": "b9-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f(x) = x^4$, maka turunan keduanya $f''(x)$ adalah...",
      "options": ["$4x^3$", "$12x^2$", "$24x$", "$12x^3$"],
      "answerIndex": 1,
      "hints": [
        "Cari $f'(x) = 4x^3$ dulu, lalu turunkan sekali lagi."
      ],
      "explanation": "$$f'(x) = 4x^3 \\implies f''(x) = 4(3x^2) = 12x^2.$$"
    },
    {
      "id": "b9-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Diketahui $f(x) = 2x^3 - 5x^2 + 4x - 1$. Hitunglah nilai $f''(2)$.",
      "acceptedAnswers": ["14"],
      "displayAnswer": "$14$",
      "placeholder": "Tulis angka hasil f''(2)",
      "hints": [
        "Hitung $f'(x) = 6x^2 - 10x + 4$, lalu $f''(x) = 12x - 10$.",
        "Substitusikan $x = 2$ ke $f''(x)$."
      ],
      "explanation": "$$f'(x) = 6x^2 - 10x + 4 \\implies f''(x) = 12x - 10.$$ Maka $f''(2) = 12(2) - 10 = 14$."
    },
    {
      "id": "b9-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Turunan ketiga dari $f(x) = x^3 + 7x^2 - 9x + 5$ adalah...",
      "options": ["$6x + 14$", "$6$", "$3$", "$0$"],
      "answerIndex": 1,
      "hints": [
        "Turunkan berturut-turut 3 kali: $f'(x) = 3x^2 + 14x - 9$, lalu $f''(x) = 6x + 14$."
      ],
      "explanation": "$$f'(x) = 3x^2 + 14x - 9, \\quad f''(x) = 6x + 14, \\quad f'''(x) = 6.$$"
    },
    {
      "id": "b9-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Jika $f(x) = 5x^2 - 8x + 100$, maka nilai turunan ketiga $f'''(x)$ adalah...",
      "options": ["$10$", "$5$", "$0$", "$-8$"],
      "answerIndex": 2,
      "hints": [
        "Polinomial berderajat $2$ jika diturunkan lebih dari $2$ kali hasilnya selalu nol."
      ],
      "explanation": "$$f'(x) = 10x - 8, \\quad f''(x) = 10, \\quad f'''(x) = 0.$$"
    },
    {
      "id": "b9-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Posisi sebuah partikel dinyatakan oleh $s(t) = t^3 - 3t^2 + 5t$ meter ($t$ dalam detik). Berapakah percepatan partikel (dalam $\\text{m/s}^2$) pada saat $t = 4$ detik? <em>(Tulis angkanya saja)</em>",
      "acceptedAnswers": ["18"],
      "displayAnswer": "$18\\text{ m/s}^2$",
      "placeholder": "Contoh: 18",
      "hints": [
        "Percepatan adalah turunan kedua dari posisi: $a(t) = s''(t)$.",
        "Hitung $v(t) = 3t^2 - 6t + 5$, lalu $a(t) = 6t - 6$, dan masukkan $t = 4$."
      ],
      "explanation": "$$v(t) = s'(t) = 3t^2 - 6t + 5 \\implies a(t) = s''(t) = 6t - 6.$$ Pada $t = 4$: $$a(4) = 6(4) - 6 = 18\\text{ m/s}^2.$$"
    },
    {
      "id": "b9-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan kedua dari $f(x) = \\cos(3x)$ adalah...",
      "options": [
        "$-3\\sin(3x)$",
        "$9\\cos(3x)$",
        "$-9\\cos(3x)$",
        "$-9\\sin(3x)$"
      ],
      "answerIndex": 2,
      "hints": [
        "Turunan pertama: $f'(x) = -3\\sin(3x)$.",
        "Turunkan sekali lagi memakai aturan rantai: $-3 \\cdot (\\cos(3x)) \\cdot 3$."
      ],
      "explanation": "$$f'(x) = -3\\sin(3x) \\implies f''(x) = -3 \\cdot 3\\cos(3x) = -9\\cos(3x).$$"
    },
    {
      "id": "b9-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Turunan kedua dari $f(x) = \\dfrac{1}{x}$ ($x \\neq 0$) adalah...",
      "options": [
        "$-\\dfrac{1}{x^2}$",
        "$\\dfrac{2}{x^3}$",
        "$-\\dfrac{2}{x^3}$",
        "$\\dfrac{1}{x^3}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Tulis $f(x) = x^{-1}$, sehingga $f'(x) = -x^{-2}$.",
        "Turunkan lagi: $(-1)(-2)x^{-3} = +2x^{-3}$."
      ],
      "explanation": "$$f(x) = x^{-1} \\implies f'(x) = -x^{-2} \\implies f''(x) = 2x^{-3} = \\frac{2}{x^3}.$$"
    },
    {
      "id": "b9-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Jika $f(x) = e^{2x}$, maka turunan keempat $f^{(4)}(x)$ adalah...",
      "options": [
        "$8e^{2x}$",
        "$16e^{2x}$",
        "$2e^{2x}$",
        "$32e^{2x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Setiap kali $e^{2x}$ diturunkan, muncul faktor pengali $2$ baru.",
        "Untuk turunan ke-4, koefisiennya adalah $2^4 = 16$."
      ],
      "explanation": "$$f'(x) = 2e^{2x}, \\quad f''(x) = 4e^{2x}, \\quad f'''(x) = 8e^{2x}, \\quad f^{(4)}(x) = 16e^{2x}.$$"
    },
    {
      "id": "b9-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = \\ln(x)$ ($x > 0$). Hitunglah nilai $f''\\left(\\dfrac{1}{2}\\right)$.",
      "acceptedAnswers": ["-4"],
      "displayAnswer": "$-4$",
      "placeholder": "Tulis angka hasil",
      "hints": [
        "Cari $f'(x) = \\frac{1}{x} = x^{-1}$, lalu turunkan lagi menjadi $f''(x) = -x^{-2} = -\\frac{1}{x^2}$.",
        "Substitusikan $x = \\frac{1}{2}$: $-\\frac{1}{(1/2)^2} = -\\frac{1}{1/4}$."
      ],
      "explanation": "$$f'(x) = x^{-1} \\implies f''(x) = -x^{-2} = -\\frac{1}{x^2}.$$ Maka $f''\\left(\\frac{1}{2}\\right) = -\\frac{1}{1/4} = -4$."
    }
  ]
}
,
    10: {
  "chapterId": 10,
  "chapterTitle": "Bab 10: Turunan Implisit",
  "questions": [
    {
      "id": "b10-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Pada diferensiasi implisit terhadap $x$, hasil dari $\\dfrac{d}{dx}(y^3)$ adalah...",
      "options": [
        "$3y^2$",
        "$3y^2 \\dfrac{dy}{dx}$",
        "$y^3 \\dfrac{dy}{dx}$",
        "$3x^2 \\dfrac{dy}{dx}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Karena $y$ adalah fungsi dari $x$, gunakan aturan rantai: turunkan terhadap $y$ lalu kalikan $\\frac{dy}{dx}$."
      ],
      "explanation": "Menurut aturan rantai, $\\frac{d}{dx}(y^3) = 3y^2 \\frac{dy}{dx}$."
    },
    {
      "id": "b10-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Diketahui persamaan lingkaran $x^2 + y^2 = 16$. Hasil $\\dfrac{dy}{dx}$ adalah...",
      "options": [
        "$\\dfrac{x}{y}$",
        "$-\\dfrac{x}{y}$",
        "$-\\dfrac{y}{x}$",
        "$\\dfrac{16 - 2x}{2y}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan kedua ruas terhadap $x$: $2x + 2y\\frac{dy}{dx} = 0$ (turunan $16$ adalah $0$)."
      ],
      "explanation": "$$2x + 2y\\frac{dy}{dx} = 0 \\implies 2y\\frac{dy}{dx} = -2x \\implies \\frac{dy}{dx} = -\\frac{x}{y}.$$"
    },
    {
      "id": "b10-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Pada kurva $x^2 + y^2 = 25$, hitunglah nilai $\\dfrac{dy}{dx}$ di titik $(4, -3)$. <em>(Tulis sebagai pecahan, mis. 4/3)</em>",
      "acceptedAnswers": ["4/3"],
      "displayAnswer": "$\\dfrac{4}{3}$",
      "placeholder": "Contoh: 4/3",
      "hints": [
        "Dari $2x + 2y\\frac{dy}{dx} = 0$, diperoleh $\\frac{dy}{dx} = -\\frac{x}{y}$.",
        "Substitusikan $x = 4$ dan $y = -3$ dengan teliti pada tanda minus ganda."
      ],
      "explanation": "$$\\frac{dy}{dx} = -\\frac{x}{y} = -\\frac{4}{-3} = \\frac{4}{3}.$$"
    },
    {
      "id": "b10-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Pada diferensiasi implisit terhadap $x$, hasil dari $\\dfrac{d}{dx}(xy)$ menggunakan aturan hasil kali adalah...",
      "options": [
        "$\\dfrac{dy}{dx}$",
        "$y + x\\dfrac{dy}{dx}$",
        "$x + y\\dfrac{dy}{dx}$",
        "$y\\dfrac{dy}{dx}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Ambil $u = x$ ($u' = 1$) dan $v = y$ ($v' = \\frac{dy}{dx}$), lalu masukkan ke $u'v + uv'$."
      ],
      "explanation": "$$\\frac{d}{dx}(xy) = (1)(y) + (x)\\frac{dy}{dx} = y + x\\frac{dy}{dx}.$$"
    },
    {
      "id": "b10-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Diketahui $2x^2 - y^2 = 7$. Maka $\\dfrac{dy}{dx}$ adalah...",
      "options": [
        "$-\\dfrac{2x}{y}$",
        "$\\dfrac{2x}{y}$",
        "$\\dfrac{4x}{y}$",
        "$\\dfrac{y}{2x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan kedua ruas: $4x - 2y\\frac{dy}{dx} = 0$.",
        "Pindahkan $2y\\frac{dy}{dx}$ ke kanan, lalu bagi kedua ruas dengan $2y$."
      ],
      "explanation": "$$4x - 2y\\frac{dy}{dx} = 0 \\implies 2y\\frac{dy}{dx} = 4x \\implies \\frac{dy}{dx} = \\frac{4x}{2y} = \\frac{2x}{y}.$$"
    },
    {
      "id": "b10-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui kurva $x^3 + y^2 = 12$. Hitunglah nilai $\\dfrac{dy}{dx}$ di titik $(2, 2)$.",
      "acceptedAnswers": ["-3"],
      "displayAnswer": "$-3$",
      "placeholder": "Tulis angka hasil dy/dx",
      "hints": [
        "Turunkan kedua ruas: $3x^2 + 2y\\frac{dy}{dx} = 0$.",
        "Substitusikan $x = 2$ dan $y = 2$: $3(4) + 2(2)\\frac{dy}{dx} = 0 \\Rightarrow 12 + 4\\frac{dy}{dx} = 0$."
      ],
      "explanation": "$$3x^2 + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{3x^2}{2y}.$$ Di $(2, 2)$: $$\\frac{dy}{dx} = -\\frac{3(2)^2}{2(2)} = -\\frac{12}{4} = -3.$$"
    },
    {
      "id": "b10-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Diketahui $xy = 12$ ($x \\neq 0$). Dengan turunan implisit, nilai $\\dfrac{dy}{dx}$ adalah...",
      "options": [
        "$\\dfrac{y}{x}$",
        "$-\\dfrac{y}{x}$",
        "$-\\dfrac{x}{y}$",
        "$\\dfrac{12}{x}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan $xy = 12$ menjadi $y + x\\frac{dy}{dx} = 0$."
      ],
      "explanation": "$$y + x\\frac{dy}{dx} = 0 \\implies x\\frac{dy}{dx} = -y \\implies \\frac{dy}{dx} = -\\frac{y}{x}.$$"
    },
    {
      "id": "b10-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Diketahui $x^2 + 2xy + y^3 = 5$. Hasil $\\dfrac{dy}{dx}$ adalah...",
      "options": [
        "$-\\dfrac{2x + 2y}{2x + 3y^2}$",
        "$\\dfrac{2x + 2y}{2x + 3y^2}$",
        "$-\\dfrac{2x + y}{2x + 3y^2}$",
        "$-\\dfrac{2x}{2x + 3y^2}$"
      ],
      "answerIndex": 0,
      "hints": [
        "Turunkan $2xy$ memakai aturan hasil kali: $2y + 2x\\frac{dy}{dx}$.",
        "Kelompokkan semua suku yang memuat $\\frac{dy}{dx}$: $(2x + 3y^2)\\frac{dy}{dx} = -(2x + 2y)$."
      ],
      "explanation": "$$2x + 2y + 2x\\frac{dy}{dx} + 3y^2\\frac{dy}{dx} = 0 \\implies (2x + 3y^2)\\frac{dy}{dx} = -(2x + 2y) \\implies \\frac{dy}{dx} = -\\frac{2x + 2y}{2x + 3y^2}.$$"
    },
    {
      "id": "b10-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Diketahui $\\sin(y) + x^2 = 4$. Maka $\\dfrac{dy}{dx}$ adalah...",
      "options": [
        "$\\dfrac{2x}{\\cos y}$",
        "$-\\dfrac{2x}{\\cos y}$",
        "$-\\dfrac{2x}{\\sin y}$",
        "$-2x\\cos y$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan $\\sin(y)$ terhadap $x$ menjadi $\\cos(y)\\frac{dy}{dx}$, dan turunkan $x^2$ menjadi $2x$."
      ],
      "explanation": "$$\\cos(y)\\frac{dy}{dx} + 2x = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{\\cos y}.$$"
    },
    {
      "id": "b10-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui kurva $x^2y + y^2 = 6$. Hitunglah nilai $\\dfrac{dy}{dx}$ di titik $(1, 2)$. <em>(Boleh ditulis pecahan -4/5 atau desimal -0.8)</em>",
      "acceptedAnswers": ["-4/5", "-0.8"],
      "displayAnswer": "$-\\dfrac{4}{5} = -0{,}8$",
      "placeholder": "Contoh: -4/5 atau -0.8",
      "hints": [
        "Turunkan $x^2y$ dengan aturan hasil kali: $2xy + x^2\\frac{dy}{dx}$.",
        "Diperoleh $2xy + (x^2 + 2y)\\frac{dy}{dx} = 0$, lalu masukkan $x = 1$ dan $y = 2$."
      ],
      "explanation": "$$2xy + x^2\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{-2xy}{x^2 + 2y}.$$ Di titik $(1, 2)$: $$\\frac{dy}{dx} = \\frac{-2(1)(2)}{1^2 + 2(2)} = -\\frac{4}{5} = -0{,}8.$$"
    }
  ]
}
,
    11: {
  "chapterId": 11,
  "chapterTitle": "Bab 11: Garis Singgung & Garis Normal",
  "questions": [
    {
      "id": "b11-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Gradien garis singgung kurva $y = x^2 + 3x$ di titik berabsis $x = 2$ adalah...",
      "options": ["$4$", "$5$", "$7$", "$10$"],
      "answerIndex": 2,
      "hints": [
        "Cari $y' = 2x + 3$, lalu substitusikan $x = 2$."
      ],
      "explanation": "$$y' = 2x + 3 \\implies m_s = y'(2) = 2(2) + 3 = 7.$$"
    },
    {
      "id": "b11-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika gradien garis singgung kurva di suatu titik adalah $m_s = 3$, maka gradien garis normal di titik tersebut adalah...",
      "options": ["$3$", "$-3$", "$\\dfrac{1}{3}$", "$-\\dfrac{1}{3}$"],
      "answerIndex": 3,
      "hints": [
        "Garis normal tegak lurus terhadap garis singgung, sehingga $m_s \\cdot m_n = -1$."
      ],
      "explanation": "Karena saling tegak lurus: $$m_n = -\\frac{1}{m_s} = -\\frac{1}{3}.$$"
    },
    {
      "id": "b11-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Tentukan gradien garis singgung kurva $f(x) = x^3 - 2x + 5$ di titik berabsis $x = 2$.",
      "acceptedAnswers": ["10"],
      "displayAnswer": "$10$",
      "placeholder": "Tulis angka gradien",
      "hints": [
        "Turunkan $f(x)$ menjadi $f'(x) = 3x^2 - 2$.",
        "Substitusikan $x = 2$: $3(2)^2 - 2$."
      ],
      "explanation": "$$f'(x) = 3x^2 - 2 \\implies m_s = f'(2) = 3(4) - 2 = 10.$$"
    },
    {
      "id": "b11-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Persamaan garis singgung kurva $y = x^2$ di titik $(1, 1)$ adalah...",
      "options": ["$y = 2x - 1$", "$y = 2x + 1$", "$y = x$", "$y = 2x$"],
      "answerIndex": 0,
      "hints": [
        "Gradien $m_s = y'(1) = 2(1) = 2$.",
        "Gunakan $y - 1 = 2(x - 1)$."
      ],
      "explanation": "Dengan $m_s = 2$ dan titik $(1, 1)$: $$y - 1 = 2(x - 1) \\implies y = 2x - 1.$$"
    },
    {
      "id": "b11-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Persamaan garis singgung kurva $y = x^2 - 4x + 6$ di titik $(3, 3)$ adalah...",
      "options": ["$y = 2x - 3$", "$y = 2x + 3$", "$y = 6x - 15$", "$y = -2x + 9$"],
      "answerIndex": 0,
      "hints": [
        "Cari $y' = 2x - 4$, maka $m_s = 2(3) - 4 = 2$.",
        "Masukkan ke $y - 3 = 2(x - 3)$."
      ],
      "explanation": "$$m_s = 2(3) - 4 = 2 \\implies y - 3 = 2(x - 3) \\implies y = 2x - 3.$$"
    },
    {
      "id": "b11-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui kurva $y = x^2 + 1$. Persamaan garis normal di titik $(1, 2)$ dapat ditulis $y = -\\dfrac{1}{2}x + c$. Tentukan nilai $c$. <em>(Boleh ditulis 5/2 atau 2.5)</em>",
      "acceptedAnswers": ["5/2", "2.5"],
      "displayAnswer": "$\\dfrac{5}{2} = 2{,}5$",
      "placeholder": "Contoh: 5/2 atau 2.5",
      "hints": [
        "Garis normal melalui $(1, 2)$ dengan $m_n = -\\frac{1}{2}$.",
        "Susun $y - 2 = -\\frac{1}{2}(x - 1) \\Rightarrow y = -\\frac{1}{2}x + \\frac{1}{2} + 2$."
      ],
      "explanation": "Dengan $m_s = 2(1) = 2 \\Rightarrow m_n = -\\frac{1}{2}$: $$y - 2 = -\\frac{1}{2}(x - 1) \\implies y = -\\frac{1}{2}x + \\frac{5}{2}.$$ Jadi $c = \\frac{5}{2} = 2{,}5$."
    },
    {
      "id": "b11-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Persamaan garis singgung kurva $y = \\sqrt{x}$ di titik $(4, 2)$ adalah...",
      "options": [
        "$y = \\dfrac{1}{4}x + 1$",
        "$y = \\dfrac{1}{4}x + 2$",
        "$y = \\dfrac{1}{2}x$",
        "$y = 4x - 14$"
      ],
      "answerIndex": 0,
      "hints": [
        "Turunan $y = \\sqrt{x}$ adalah $y' = \\frac{1}{2\\sqrt{x}}$.",
        "Di $x = 4$, $m_s = \\frac{1}{2\\sqrt{4}} = \\frac{1}{4}$, lalu gunakan $y - 2 = \\frac{1}{4}(x - 4)$."
      ],
      "explanation": "$$m_s = \\frac{1}{2\\sqrt{4}} = \\frac{1}{4} \\implies y - 2 = \\frac{1}{4}(x - 4) \\implies y = \\frac{1}{4}x + 1.$$"
    },
    {
      "id": "b11-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Garis singgung kurva $y = x^2 - 6x + 10$ akan sejajar sumbu-$x$ (mendatar) pada titik...",
      "options": ["$(3, 1)$", "$(3, 0)$", "$(6, 10)$", "$(-3, 37)$"],
      "answerIndex": 0,
      "hints": [
        "Sejajar sumbu-$x$ berarti gradien $m_s = 0$, sehingga $y' = 0$.",
        "Dari $2x - 6 = 0$ diperoleh $x = 3$, lalu cari $y(3)$."
      ],
      "explanation": "$$y' = 2x - 6 = 0 \\implies x = 3.$$ Substitusi ke kurva: $y = 3^2 - 6(3) + 10 = 1$, sehingga titiknya $(3, 1)$."
    },
    {
      "id": "b11-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Persamaan garis singgung kurva $y = x^3 - 3x^2 + 4$ yang sejajar garis $9x - y + 2 = 0$ pada titik dengan $x > 0$ adalah...",
      "options": [
        "$y = 9x - 23$",
        "$y = 9x - 14$",
        "$y = 9x + 23$",
        "$y = 9x - 31$"
      ],
      "answerIndex": 0,
      "hints": [
        "Garis $9x - y + 2 = 0 \\iff y = 9x + 2$, sehingga $m_s = 9$.",
        "Selesaikan $y' = 3x^2 - 6x = 9 \\Rightarrow (x - 3)(x + 1) = 0$. Ambil $x = 3$, cari $y(3) = 4$."
      ],
      "explanation": "$$3x^2 - 6x = 9 \\iff x^2 - 2x - 3 = 0 \\iff (x - 3)(x + 1) = 0.$$ Untuk $x > 0$, $x = 3$ dan $y(3) = 27 - 27 + 4 = 4$. Maka $y - 4 = 9(x - 3) \\implies y = 9x - 23$."
    },
    {
      "id": "b11-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Garis singgung kurva $y = x^2 - 2x + 3$ tegak lurus dengan garis $x + 4y - 8 = 0$. Tentukan absis ($x$) titik singgungnya!",
      "acceptedAnswers": ["3"],
      "displayAnswer": "$x = 3$",
      "placeholder": "Tulis angka x",
      "hints": [
        "Ubah $x + 4y - 8 = 0$ menjadi $y = -\\frac{1}{4}x + 2$ sehingga $m_1 = -\\frac{1}{4}$.",
        "Karena tegak lurus, $m_s = 4$. Selesaikan $y' = 2x - 2 = 4$."
      ],
      "explanation": "Gradien garis pembanding $m_1 = -\\frac{1}{4}$, maka $m_s = -\\frac{1}{-1/4} = 4$. Selesaikan $2x - 2 = 4 \\implies x = 3$."
    }
  ]
}
,
    12: {
  "chapterId": 12,
  "chapterTitle": "Bab 12: Fungsi Naik, Turun & Titik Stasioner",
  "questions": [
    {
      "id": "b12-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Suatu fungsi terdiferensialkan $f(x)$ dikatakan naik pada suatu interval apabila pada interval tersebut...",
      "options": ["$f(x) > 0$", "$f'(x) > 0$", "$f'(x) < 0$", "$f'(x) = 0$"],
      "answerIndex": 1,
      "hints": [
        "Arah naik/turun ditentukan oleh tanda kemiringan garis singgung $f'(x)$."
      ],
      "explanation": "Jika $f'(x) > 0$ pada suatu interval, kemiringan kurva positif sehingga $f(x)$ naik pada interval tersebut."
    },
    {
      "id": "b12-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Syarat terjadinya titik stasioner fungsi terdiferensialkan $f(x)$ di $x = c$ adalah...",
      "options": ["$f(c) = 0$", "$f'(c) = 0$", "$f''(c) = 0$", "$f'(c) = 1$"],
      "answerIndex": 1,
      "hints": [
        "Stasioner artinya 'diam/mendatar' — gradien garis singgungnya bernilai nol."
      ],
      "explanation": "Titik stasioner terjadi saat garis singgung mendatar, yaitu $f'(c) = 0$."
    },
    {
      "id": "b12-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Tentukan nilai $x$ yang merupakan titik stasioner dari fungsi $f(x) = x^2 - 8x + 10$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$x = 4$",
      "placeholder": "Tulis angka x",
      "hints": [
        "Turunkan $f(x)$ menjadi $f'(x) = 2x - 8$, lalu buat sama dengan $0$."
      ],
      "explanation": "$$f'(x) = 2x - 8 = 0 \\implies 2x = 8 \\implies x = 4.$$"
    },
    {
      "id": "b12-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Fungsi $f(x) = -x^2 + 4x + 1$ naik pada interval...",
      "options": ["$x > 2$", "$x < 2$", "$x > -2$", "$x < -2$"],
      "answerIndex": 1,
      "hints": [
        "Syarat naik: $f'(x) = -2x + 4 > 0$.",
        "Pindahkan $-2x$ ke kanan: $4 > 2x \\Rightarrow x < 2$."
      ],
      "explanation": "$$f'(x) = -2x + 4 > 0 \\iff 2x < 4 \\iff x < 2.$$"
    },
    {
      "id": "b12-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Fungsi $f(x) = x^3 - 3x^2 - 9x + 2$ turun pada interval...",
      "options": [
        "$-1 < x < 3$",
        "$x < -1$ atau $x > 3$",
        "$-3 < x < 1$",
        "$x > 3$"
      ],
      "answerIndex": 0,
      "hints": [
        "Faktorkan $f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$.",
        "Uji $x = 0$: $f'(0) = -9 < 0$, jadi selang antara $-1$ dan $3$ bertanda negatif (turun)."
      ],
      "explanation": "$$f'(x) = 3(x + 1)(x - 3) < 0 \\iff -1 < x < 3.$$"
    },
    {
      "id": "b12-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Diketahui $f(x) = x^3 - 6x^2 + 5$. Misalkan $x_1 < x_2$ adalah dua absis titik stasioner fungsi $f$. Hitunglah $x_2 - x_1$.",
      "acceptedAnswers": ["4"],
      "displayAnswer": "$4$",
      "placeholder": "Tulis angka hasil",
      "hints": [
        "Cari $f'(x) = 3x^2 - 12x = 3x(x - 4) = 0$.",
        "Diperoleh $x_1 = 0$ dan $x_2 = 4$."
      ],
      "explanation": "$$f'(x) = 3x(x - 4) = 0 \\implies x_1 = 0, \\; x_2 = 4.$$ Maka $x_2 - x_1 = 4 - 0 = 4$."
    },
    {
      "id": "b12-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Fungsi $f(x) = x^3 - 12x + 1$ naik pada interval...",
      "options": [
        "$-2 < x < 2$",
        "$x < -2$ atau $x > 2$",
        "$x > 2$ saja",
        "$x < -4$ atau $x > 4$"
      ],
      "answerIndex": 1,
      "hints": [
        "Faktorkan $f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2) > 0$."
      ],
      "explanation": "$$f'(x) = 3(x - 2)(x + 2) > 0 \\iff x < -2 \\text{ atau } x > 2.$$"
    },
    {
      "id": "b12-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Koordinat titik balik minimum dari $f(x) = x^2 - 10x + 21$ adalah...",
      "options": ["$(5, -4)$", "$(5, 4)$", "$(-5, 96)$", "$(10, 21)$"],
      "answerIndex": 0,
      "hints": [
        "Dari $f'(x) = 2x - 10 = 0$ didapat $x = 5$.",
        "Substitusikan $x = 5$ ke fungsi asal $f(x)$."
      ],
      "explanation": "$$f'(x) = 2x - 10 = 0 \\implies x = 5, \\quad f(5) = 25 - 50 + 21 = -4.$$ Jadi titik balik minimumnya $(5, -4)$."
    },
    {
      "id": "b12-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Perhatikan fungsi $f(x) = x^3 + 3x^2 + 3x + 5$. Pernyataan yang benar tentang perilaku fungsi ini adalah...",
      "options": [
        "Memiliki satu titik balik maksimum dan satu titik balik minimum",
        "Tidak pernah turun; titik $(-1, 4)$ adalah titik belok horizontal",
        "Selalu turun untuk semua $x$",
        "Turun pada $x < -1$ dan naik pada $x > -1$"
      ],
      "answerIndex": 1,
      "hints": [
        "Cari $f'(x) = 3x^2 + 6x + 3$ lalu faktorkan menjadi kuadrat sempurna $3(x + 1)^2$.",
        "Karena $3(x + 1)^2 \\ge 0$ untuk semua $x$, tanda $f'$ tidak pernah negatif!"
      ],
      "explanation": "$$f'(x) = 3x^2 + 6x + 3 = 3(x + 1)^2 \\ge 0.$$ Karena tanda $f'$ tidak berubah di sekitar $x = -1$ ($+ \\to +$), fungsi tidak pernah turun dan $(-1, 4)$ merupakan titik belok horizontal."
    },
    {
      "id": "b12-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Diketahui $f(x) = 2x^3 - 9x^2 + 12x - 3$. Tentukan nilai ordinat ($y$) pada titik balik maksimumnya!",
      "acceptedAnswers": ["2"],
      "displayAnswer": "$2$",
      "placeholder": "Tulis angka y maksimum",
      "hints": [
        "Cari $f'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2) = 0 \\Rightarrow x = 1$ atau $x = 2$.",
        "Tanda $f'$ adalah $(+ \\text{ di } x < 1)$, $(- \\text{ di } 1 < x < 2)$, $(+ \\text{ di } x > 2)$, sehingga balik maksimum terjadi di $x = 1$. Hitung $f(1)$!"
      ],
      "explanation": "$$f'(x) = 6(x - 1)(x - 2) = 0 \\implies x = 1 \\;(\\text{balik maksimum}), \\; x = 2 \\;(\\text{balik minimum}).$$ Maka $y_{\\text{maks}} = f(1) = 2(1) - 9(1) + 12(1) - 3 = 2$."
    }
  ]
}
,
    13: {
  "chapterId": 13,
  "chapterTitle": "Bab 13: Nilai Maksimum & Minimum",
  "questions": [
    {
      "id": "b13-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Menurut Uji Turunan Kedua, jika $f'(c) = 0$ dan $f''(c) < 0$, maka di $x = c$ fungsi mencapai...",
      "options": [
        "Nilai minimum lokal",
        "Nilai maksimum lokal",
        "Titik belok",
        "Tidak dapat ditentukan"
      ],
      "answerIndex": 1,
      "hints": [
        "$f''(c) < 0$ berarti kurva cekung ke bawah (seperti kubah/payung), sehingga titik stasionernya berada di puncak."
      ],
      "explanation": "Ketika $f'(c) = 0$ dan $f''(c) < 0$, kurva cekung ke bawah di sekitar $c$ sehingga $(c, f(c))$ adalah titik <strong>maksimum lokal</strong>."
    },
    {
      "id": "b13-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Nilai minimum dari fungsi $f(x) = x^2 - 6x + 14$ adalah...",
      "options": ["$3$", "$5$", "$8$", "$14$"],
      "answerIndex": 1,
      "hints": [
        "Selesaikan $f'(x) = 2x - 6 = 0 \\Rightarrow x = 3$, lalu hitung $f(3)$."
      ],
      "explanation": "$$f'(x) = 2x - 6 = 0 \\implies x = 3.$$ Karena $f''(x) = 2 > 0$, nilai minimumnya adalah $f(3) = 9 - 18 + 14 = 5$."
    },
    {
      "id": "b13-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Tentukan nilai maksimum dari fungsi $f(x) = -2x^2 + 12x - 7$.",
      "acceptedAnswers": ["11"],
      "displayAnswer": "$11$",
      "placeholder": "Tulis angka nilai maksimum",
      "hints": [
        "Cari titik stasioner: $f'(x) = -4x + 12 = 0 \\Rightarrow x = 3$.",
        "Substitusikan $x = 3$ ke fungsi asal $f(x)$."
      ],
      "explanation": "$$f'(x) = -4x + 12 = 0 \\implies x = 3; \\quad f''(x) = -4 < 0 \\;(\\text{maksimum}).$$ Nilainya $f(3) = -2(9) + 36 - 7 = 11$."
    },
    {
      "id": "b13-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jika $f'(c) = 0$ dan $f''(c) > 0$, maka di $x = c$ fungsi mencapai...",
      "options": [
        "Nilai minimum lokal",
        "Nilai maksimum lokal",
        "Asimtot tegak",
        "Titik potong sumbu-$y$"
      ],
      "answerIndex": 0,
      "hints": [
        "$f''(c) > 0$ berarti kurva cekung ke atas (berbentuk U), sehingga titik stasionernya di dasar lembah."
      ],
      "explanation": "Menurut Uji Turunan Kedua, $f'(c) = 0$ dan $f''(c) > 0$ menjamin terjadinya <strong>minimum lokal</strong> di $x = c$."
    },
    {
      "id": "b13-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Nilai maksimum lokal dari $f(x) = x^3 - 3x + 5$ adalah...",
      "options": ["$3$", "$5$", "$7$", "$9$"],
      "answerIndex": 2,
      "hints": [
        "Dari $f'(x) = 3x^2 - 3 = 0$ diperoleh $x = -1$ dan $x = 1$.",
        "Uji $f''(x) = 6x$: di $x = -1$, $f''(-1) = -6 < 0$ (maksimum lokal). Hitung $f(-1)$!"
      ],
      "explanation": "$$f'(x) = 3(x^2 - 1) = 0 \\implies x = \\pm 1.$$ Karena $f''(-1) = -6 < 0$, maksimum lokal terjadi di $x = -1$ dengan nilai $f(-1) = -1 + 3 + 5 = 7$."
    },
    {
      "id": "b13-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Tentukan nilai minimum lokal dari fungsi $f(x) = x^3 - 3x^2 + 6$.",
      "acceptedAnswers": ["2"],
      "displayAnswer": "$2$",
      "placeholder": "Tulis angka minimum lokal",
      "hints": [
        "Selesaikan $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \\Rightarrow x = 0$ atau $x = 2$.",
        "Cek $f''(x) = 6x - 6$: di $x = 2$, $f''(2) = 6 > 0$ (minimum). Hitung $f(2)$."
      ],
      "explanation": "$$f'(x) = 3x(x - 2) = 0 \\implies x = 0, \\; x = 2.$$ Karena $f''(2) = 6 > 0$, nilai minimum lokalnya adalah $f(2) = 8 - 12 + 6 = 2$."
    },
    {
      "id": "b13-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Nilai maksimum mutlak fungsi $f(x) = x^2 - 4x + 3$ pada interval tertutup $[0, 5]$ adalah...",
      "options": ["$-1$", "$3$", "$5$", "$8$"],
      "answerIndex": 3,
      "hints": [
        "Titik kritis di $(0, 5)$ adalah $x = 2$.",
        "Bandingkan nilai $f(0)$, $f(2)$, dan $f(5)$ untuk mencari yang paling besar!"
      ],
      "explanation": "Evaluasi semua kandidat: $f(0) = 3$, $f(2) = -1$, dan $f(5) = 25 - 20 + 3 = 8$. Jadi nilai maksimum mutlaknya adalah $8$ (tercapai di ujung kanan $x = 5$)."
    },
    {
      "id": "b13-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Nilai minimum mutlak dari $f(x) = x^3 - 3x$ pada interval tertutup $[0, 2]$ adalah...",
      "options": ["$-2$", "$0$", "$2$", "$-4$"],
      "answerIndex": 0,
      "hints": [
        "Titik kritis yang masuk $[0, 2]$ hanyalah $x = 1$ (karena $x = -1$ di luar interval).",
        "Bandingkan $f(0)$, $f(1)$, dan $f(2)$."
      ],
      "explanation": "Titik kritis dalam $[0, 2]$ adalah $x = 1$. Evaluasi: $f(0) = 0$, $f(1) = 1 - 3 = -2$, $f(2) = 8 - 6 = 2$. Nilai minimum mutlak adalah $-2$."
    },
    {
      "id": "b13-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Untuk $x > 0$, nilai minimum dari $f(x) = x + \\dfrac{9}{x}$ adalah...",
      "options": ["$3$", "$6$", "$9$", "$10$"],
      "answerIndex": 1,
      "hints": [
        "Turunkan: $f'(x) = 1 - \\frac{9}{x^2} = 0 \\Rightarrow x^2 = 9 \\Rightarrow x = 3$ (ambil $x > 0$).",
        "Cek $f''(3) = \\frac{18}{3^3} > 0$ (minimum), lalu hitung $f(3)$."
      ],
      "explanation": "$$f'(x) = 1 - \\frac{9}{x^2} = 0 \\implies x = 3 \\;(x > 0).$$ Karena $f''(x) = \\frac{18}{x^3} > 0$, nilai minimumnya $f(3) = 3 + \\frac{9}{3} = 6$."
    },
    {
      "id": "b13-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Tentukan nilai maksimum mutlak dari $f(x) = 2x^3 - 3x^2 - 12x + 5$ pada interval tertutup $[-2, 3]$.",
      "acceptedAnswers": ["12"],
      "displayAnswer": "$12$",
      "placeholder": "Tulis angka maksimum mutlak",
      "hints": [
        "Cari titik kritis: $f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0 \\Rightarrow x = -1$ dan $x = 2$.",
        "Bandingkan empat nilai: $f(-2), f(-1), f(2),$ dan $f(3)$."
      ],
      "explanation": "Kandidat di $[-2, 3]$ adalah $x = -2, -1, 2, 3$: $$f(-2) = 1, \\quad f(-1) = 12, \\quad f(2) = -15, \\quad f(3) = -4.$$ Jadi maksimum mutlaknya adalah $12$."
    }
  ]
}
,
    14: {
  "chapterId": 14,
  "chapterTitle": "Bab 14: Kecekungan & Titik Belok",
  "questions": [
    {
      "id": "b14-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Suatu kurva $y = f(x)$ dikatakan cekung ke atas pada suatu interval apabila pada interval tersebut...",
      "options": ["$f'(x) > 0$", "$f''(x) > 0$", "$f''(x) < 0$", "$f''(x) = 0$"],
      "answerIndex": 1,
      "hints": [
        "Kecekungan kurva ditentukan oleh tanda turunan kedua $f''(x)$."
      ],
      "explanation": "Jika $f''(x) > 0$ pada suatu interval, maka kurva <strong>cekung ke atas</strong> pada interval tersebut."
    },
    {
      "id": "b14-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Syarat utama suatu titik $(c, f(c))$ pada kurva kontinu disebut titik belok adalah...",
      "options": [
        "$f'(c) = 0$",
        "Tanda $f''(x)$ berubah saat melewati $x = c$",
        "$f(c) = 0$",
        "$f''(c) > 0$ di kedua sisi $x = c$"
      ],
      "answerIndex": 1,
      "hints": [
        "Titik belok adalah titik tempat arah kecekungan kurva benar-benar berubah (dari atas ke bawah atau sebaliknya)."
      ],
      "explanation": "Suatu titik adalah titik belok jika dan hanya jika terjadi perubahan tanda kecekungan ($f''(x)$ berubah tanda dari $+$ ke $-$ atau $-$ ke $+$) saat melewati $x = c$."
    },
    {
      "id": "b14-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Tentukan absis ($x$) titik belok dari kurva $f(x) = x^3 - 9x^2 + 12x + 1$.",
      "acceptedAnswers": ["3"],
      "displayAnswer": "$x = 3$",
      "placeholder": "Tulis angka x",
      "hints": [
        "Cari $f'(x) = 3x^2 - 18x + 12$, lalu $f''(x) = 6x - 18$.",
        "Selesaikan $6x - 18 = 0$."
      ],
      "explanation": "$$f''(x) = 6x - 18 = 0 \\implies x = 3.$$ Tanda $f''$ berubah dari $-$ ($x < 3$) menjadi $+$ ($x > 3$), sehingga absis titik beloknya $x = 3$."
    },
    {
      "id": "b14-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Kurva $f(x) = x^3 - 3x^2 + 2$ cekung ke atas pada interval...",
      "options": ["$x > 1$", "$x < 1$", "$x > 2$", "$x < 0$"],
      "answerIndex": 0,
      "hints": [
        "Syarat cekung ke atas: $f''(x) > 0$.",
        "Hitung $f''(x) = 6x - 6 > 0$."
      ],
      "explanation": "$$f'(x) = 3x^2 - 6x \\implies f''(x) = 6x - 6 > 0 \\iff x > 1.$$"
    },
    {
      "id": "b14-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Kurva $f(x) = -x^3 + 6x^2 - 5x + 1$ cekung ke bawah pada interval...",
      "options": ["$x < 2$", "$x > 2$", "$x < -2$", "$x > 4$"],
      "answerIndex": 1,
      "hints": [
        "Hitung $f'(x) = -3x^2 + 12x - 5$ lalu $f''(x) = -6x + 12$.",
        "Selesaikan $-6x + 12 < 0$ dengan hati-hati pada tanda negatif!"
      ],
      "explanation": "$$f''(x) = -6x + 12 < 0 \\iff 12 < 6x \\iff x > 2.$$"
    },
    {
      "id": "b14-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Tentukan nilai ordinat ($y$) titik belok dari kurva $f(x) = x^3 - 3x^2 + 4$.",
      "acceptedAnswers": ["2"],
      "displayAnswer": "$y = 2$",
      "placeholder": "Tulis angka y",
      "hints": [
        "Cari absis titik belok dari $f''(x) = 6x - 6 = 0 \\Rightarrow x = 1$.",
        "Substitusikan $x = 1$ ke fungsi asal $f(x)$."
      ],
      "explanation": "$$f''(x) = 6x - 6 = 0 \\implies x = 1.$$ Maka $y = f(1) = 1 - 3 + 4 = 2$ (titik beloknya $(1, 2)$)."
    },
    {
      "id": "b14-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Koordinat titik belok kurva $f(x) = x^3 + 6x^2 + 9x + 5$ adalah...",
      "options": ["$(-2, 3)$", "$(2, 55)$", "$(-2, 5)$", "$(-1, 1)$"],
      "answerIndex": 0,
      "hints": [
        "Selesaikan $f''(x) = 6x + 12 = 0 \\Rightarrow x = -2$.",
        "Hitung $f(-2) = (-2)^3 + 6(-2)^2 + 9(-2) + 5$."
      ],
      "explanation": "$$f''(x) = 6x + 12 = 0 \\implies x = -2.$$ Lalu $f(-2) = -8 + 24 - 18 + 5 = 3$, jadi titik beloknya $(-2, 3)$."
    },
    {
      "id": "b14-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Di antara fungsi berikut, manakah yang <strong>selalu cekung ke atas</strong> untuk setiap bilangan real $x$?",
      "options": [
        "$f(x) = x^3$",
        "$f(x) = -x^2 + 5x$",
        "$f(x) = x^2 + 4x - 1$",
        "$f(x) = \\sin x$"
      ],
      "answerIndex": 2,
      "hints": [
        "Cek fungsi mana yang turunan keduanya $f''(x)$ selalu bernilai positif untuk semua $x$."
      ],
      "explanation": "Untuk $f(x) = x^2 + 4x - 1$, turunan keduanya $f''(x) = 2 > 0$ untuk semua $x \\in \\mathbb{R}$, sehingga selalu cekung ke atas."
    },
    {
      "id": "b14-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Banyaknya titik belok yang dimiliki kurva $f(x) = x^4 - 12x^2 + 7$ adalah...",
      "options": ["$0$", "$1$", "$2$", "$3$"],
      "answerIndex": 2,
      "hints": [
        "Hitung $f''(x) = 12x^2 - 24 = 12(x^2 - 2)$.",
        "Akar-akar $f''(x) = 0$ adalah $x = -\\sqrt{2}$ dan $x = \\sqrt{2}$, dan tanda $f''$ berubah di kedua titik tersebut."
      ],
      "explanation": "$$f''(x) = 12(x - \\sqrt{2})(x + \\sqrt{2}) = 0 \\implies x = \\pm\\sqrt{2}.$$ Tanda $f''$ adalah $(+, -, +)$, sehingga terdapat <strong>2</strong> titik belok."
    },
    {
      "id": "b14-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Kurva $f(x) = x^4 - 4x^3 + 10$ cekung ke bawah pada interval $(a, b)$. Hitunglah nilai $a + b$.",
      "acceptedAnswers": ["2"],
      "displayAnswer": "$2$",
      "placeholder": "Tulis angka a + b",
      "hints": [
        "Cari $f'(x) = 4x^3 - 12x^2$, lalu $f''(x) = 12x^2 - 24x = 12x(x - 2)$.",
        "Cekung ke bawah artinya $12x(x - 2) < 0$, yaitu $0 < x < 2$."
      ],
      "explanation": "$$f''(x) = 12x(x - 2) < 0 \\iff 0 < x < 2.$$ Diperoleh $a = 0$ dan $b = 2$, sehingga $a + b = 2$."
    }
  ]
}
,
    15: {
  "chapterId": 15,
  "chapterTitle": "Bab 15: Penerapan Turunan (Optimasi & Laju)",
  "questions": [
    {
      "id": "b15-q1",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Jarak tempuh benda dinyatakan oleh $s(t) = 3t^2 + 4t$ meter ($t$ dalam detik). Kecepatan benda pada saat $t = 5$ detik adalah...",
      "options": ["$19\\text{ m/s}$", "$30\\text{ m/s}$", "$34\\text{ m/s}$", "$95\\text{ m/s}$"],
      "answerIndex": 2,
      "hints": [
        "Kecepatan adalah turunan pertama dari posisi: $v(t) = s'(t) = 6t + 4$."
      ],
      "explanation": "$$v(t) = s'(t) = 6t + 4 \\implies v(5) = 6(5) + 4 = 34\\text{ m/s}.$$"
    },
    {
      "id": "b15-q2",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Dua bilangan positif berjumlah $20$. Hasil kali maksimum kedua bilangan tersebut adalah...",
      "options": ["$64$", "$96$", "$100$", "$120$"],
      "answerIndex": 2,
      "hints": [
        "Jika bilangan pertama $x$, bilangan kedua $20 - x$. Fungsi hasil kali $P(x) = x(20 - x) = 20x - x^2$.",
        "Cari $P'(x) = 20 - 2x = 0 \\Rightarrow x = 10$."
      ],
      "explanation": "$$P(x) = 20x - x^2 \\implies P'(x) = 20 - 2x = 0 \\implies x = 10.$$ Hasil kali maksimumnya $10 \\times 10 = 100$."
    },
    {
      "id": "b15-q3",
      "difficulty": "mudah",
      "type": "short",
      "prompt": "Kawat sepanjang $60\\text{ m}$ dibentuk menjadi pagar persegi panjang. Berapakah luas maksimum (dalam $\\text{m}^2$) yang dapat dipagari? <em>(Tulis angkanya saja)</em>",
      "acceptedAnswers": ["225"],
      "displayAnswer": "$225\\text{ m}^2$",
      "placeholder": "Contoh: 225",
      "hints": [
        "Keliling $2p + 2l = 60 \\Rightarrow l = 30 - p$, sehingga $L(p) = 30p - p^2$.",
        "Dari $L'(p) = 30 - 2p = 0$ diperoleh $p = 15$ dan $l = 15$."
      ],
      "explanation": "$$L(p) = 30p - p^2 \\implies L'(p) = 30 - 2p = 0 \\implies p = 15\\text{ m}, \\; l = 15\\text{ m}.$$ Luas maksimumnya $15 \\times 15 = 225\\text{ m}^2$."
    },
    {
      "id": "b15-q4",
      "difficulty": "mudah",
      "type": "mcq",
      "prompt": "Ketinggian bola yang dilempar ke atas adalah $h(t) = 20t - 5t^2$ meter ($t$ dalam detik). Ketinggian maksimum yang dicapai bola adalah...",
      "options": ["$15\\text{ m}$", "$20\\text{ m}$", "$25\\text{ m}$", "$40\\text{ m}$"],
      "answerIndex": 1,
      "hints": [
        "Tinggi maksimum terjadi saat kecepatan vertikal nol: $h'(t) = 20 - 10t = 0$.",
        "Diperoleh $t = 2$ detik, lalu hitung $h(2)$."
      ],
      "explanation": "$$h'(t) = 20 - 10t = 0 \\implies t = 2\\text{ detik}.$$ Tinggi maksimum: $h(2) = 20(2) - 5(4) = 20\\text{ m}$."
    },
    {
      "id": "b15-q5",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Biaya total memproduksi $x$ unit barang adalah $C(x) = 2x^2 - 40x + 300$ (juta rupiah). Jumlah produksi $x$ agar biaya total minimum adalah...",
      "options": ["$8$ unit", "$10$ unit", "$20$ unit", "$100$ unit"],
      "answerIndex": 1,
      "hints": [
        "Selesaikan $C'(x) = 4x - 40 = 0$ dan cek $C''(x) = 4 > 0$ (minimum)."
      ],
      "explanation": "$$C'(x) = 4x - 40 = 0 \\implies x = 10\\text{ unit}.$$ Karena $C''(x) = 4 > 0$, biaya total minimum saat $x = 10$."
    },
    {
      "id": "b15-q6",
      "difficulty": "sedang",
      "type": "short",
      "prompt": "Keuntungan suatu usaha dari menjual $x$ produk adalah $P(x) = -x^2 + 50x - 200$ (ribu rupiah). Berapa unit produk yang harus dijual agar keuntungan maksimum?",
      "acceptedAnswers": ["25"],
      "displayAnswer": "$25$ unit",
      "placeholder": "Tulis angka unit",
      "hints": [
        "Selesaikan $P'(x) = -2x + 50 = 0$."
      ],
      "explanation": "$$P'(x) = -2x + 50 = 0 \\implies x = 25\\text{ unit}.$$ Karena $P''(x) = -2 < 0$, tercapai keuntungan maksimum pada $25$ unit."
    },
    {
      "id": "b15-q7",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Jari-jari sebuah riak air berbentuk lingkaran bertambah dengan laju tetap $\\dfrac{dr}{dt} = 3\\text{ cm/detik}$. Laju pertambahan luas lingkaran ($L = \\pi r^2$) saat $r = 4\\text{ cm}$ adalah...",
      "options": [
        "$12\\pi\\text{ cm}^2/\\text{detik}$",
        "$24\\pi\\text{ cm}^2/\\text{detik}$",
        "$36\\pi\\text{ cm}^2/\\text{detik}$",
        "$48\\pi\\text{ cm}^2/\\text{detik}$"
      ],
      "answerIndex": 1,
      "hints": [
        "Turunkan $L = \\pi r^2$ terhadap $t$: $\\frac{dL}{dt} = 2\\pi r \\frac{dr}{dt}$.",
        "Substitusikan $r = 4$ dan $\\frac{dr}{dt} = 3$."
      ],
      "explanation": "$$\\frac{dL}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(4)(3) = 24\\pi\\text{ cm}^2/\\text{detik}.$$"
    },
    {
      "id": "b15-q8",
      "difficulty": "sedang",
      "type": "mcq",
      "prompt": "Sebuah benda bergerak lurus dengan posisi $s(t) = t^3 - 9t^2 + 24t$ meter ($t \\ge 0$). Benda berhenti sesaat ($v(t) = 0$) pada detik ke-...",
      "options": [
        "$t = 2$ dan $t = 4$",
        "$t = 3$ dan $t = 6$",
        "$t = 2$ dan $t = 6$",
        "$t = 1$ dan $t = 4$"
      ],
      "answerIndex": 0,
      "hints": [
        "Cari $v(t) = s'(t) = 3t^2 - 18t + 24 = 0$.",
        "Bagi kedua ruas dengan $3$: $t^2 - 6t + 8 = 0$, lalu faktorkan."
      ],
      "explanation": "$$v(t) = 3t^2 - 18t + 24 = 3(t - 2)(t - 4) = 0 \\implies t = 2 \\text{ detik dan } t = 4 \\text{ detik}.$$"
    },
    {
      "id": "b15-q9",
      "difficulty": "sulit",
      "type": "mcq",
      "prompt": "Sebuah kotak tanpa tutup beralas persegi dibuat dari karton seluas $108\\text{ cm}^2$. Volume maksimum kotak tersebut adalah...",
      "options": [
        "$72\\text{ cm}^3$",
        "$96\\text{ cm}^3$",
        "$108\\text{ cm}^3$",
        "$144\\text{ cm}^3$"
      ],
      "answerIndex": 2,
      "hints": [
        "Misalkan sisi alas $x$ dan tinggi $h$: luas karton $x^2 + 4xh = 108 \\Rightarrow h = \\frac{108 - x^2}{4x}$.",
        "Volume $V(x) = x^2 h = 27x - \\frac{1}{4}x^3$. Selesaikan $V'(x) = 27 - \\frac{3}{4}x^2 = 0 \\Rightarrow x = 6$."
      ],
      "explanation": "$$V(x) = 27x - \\frac{1}{4}x^3 \\implies V'(x) = 27 - \\frac{3}{4}x^2 = 0 \\implies x^2 = 36 \\implies x = 6\\text{ cm}.$$ Maka $h = \\frac{108 - 36}{24} = 3\\text{ cm}$, sehingga $V_{\\max} = 6^2 \\times 3 = 108\\text{ cm}^3$."
    },
    {
      "id": "b15-q10",
      "difficulty": "sulit",
      "type": "short",
      "prompt": "Panjang sisi sebuah kubus bertambah dengan laju tetap $\\dfrac{ds}{dt} = 2\\text{ cm/detik}$. Berapakah laju pertambahan volume kubus ($V = s^3$) dalam $\\text{cm}^3/\\text{detik}$ saat panjang sisinya $s = 5\\text{ cm}$? <em>(Tulis angkanya saja)</em>",
      "acceptedAnswers": ["150"],
      "displayAnswer": "$150\\text{ cm}^3/\\text{detik}$",
      "placeholder": "Contoh: 150",
      "hints": [
        "Turunkan $V = s^3$ terhadap $t$: $\\frac{dV}{dt} = 3s^2 \\frac{ds}{dt}$.",
        "Substitusikan $s = 5$ dan $\\frac{ds}{dt} = 2$."
      ],
      "explanation": "$$\\frac{dV}{dt} = 3s^2 \\frac{ds}{dt} = 3(5)^2(2) = 3(25)(2) = 150\\text{ cm}^3/\\text{detik}.$$"
    }
  ]
}

  };
})();