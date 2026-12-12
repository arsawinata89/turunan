/** Auto-sinkronisasi cadangan file:// dari data/questions/bab1-5.json */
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

  };
})();