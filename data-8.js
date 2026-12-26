window.GRADE_UNITS = window.GRADE_UNITS || {};
window.GRADE_UNITS['8'] = [
  {
    "id": "8-kok-carp-bol",
    "code": "KONU 1",
    "area": "Kareköklü İfadeler",
    "shortTitle": "Karekökte Çarpma & Bölme",
    "title": "Kareköklü İfadelerde Çarpma ve Bölme İşlemleri",
    "outcome": "Kareköklü ifadelerde çarpma ve bölme işlemlerini yapar",
    "accent": "#0284c7",
    "summary": [
      "Kareköklü ifadeleri çarparken kök dışındaki katsayılar kendi aralarında, kök içindeki sayılar kendi aralarında çarpılır: a√x · b√y = (a·b)√(x·y).",
      "Bölme işleminde katsayılar birbirine, kök içindeki sayılar birbirine bölünür: a√x ÷ b√y = (a/b)√(x/y).",
      "İşlem sonucunda kök içinde tam kare çarpan oluşursa mutlaka a√b biçiminde kök dışına çıkarılır!"
    ],
    "formula": "a√x · b√y = ab√(xy)   |   a√x ÷ b√y = (a/b)√(x/y)",
    "rules": [
      "Aynı iki kareköklü ifadenin çarpımı kök içindeki sayıya eşittir: √a · √a = a.",
      "Büyük sayıları çarpmadan önce a√b hâline getirmek işlem hatasını önler.",
      "Alan = Kısa × Uzun ve Kenar = Alan ÷ Bilinen Kenar sorularında kareköklü çarpma/bölme sık çıkar."
    ],
    "notes": [
      "LGS kısayolu: √18 · √8 yaparken 144 bulup 12 diyebilirsin ya da 3√2 · 2√2 = 6·2 = 12!"
    ],
    "workedExample": {
      "problem": "Kısa kenarı 2√6 cm, uzun kenarı 3√10 cm olan dikdörtgenin alanı kaç cm² dir?",
      "steps": [
        "Alan = 2√6 · 3√10 = 6√60.",
        "60 = 4 × 15 olduğundan 6 · 2√15 = 12√15 cm²."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"16\" y=\"18\" width=\"165\" height=\"68\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"98\" y=\"47\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#0369a1\">a√x · b√y = ab√(xy)</text>\n  <text x=\"98\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0c4a6e\">Örn: 2√3 · 4√6 = 8√18 = 24√2</text>\n  <rect x=\"198\" y=\"18\" width=\"166\" height=\"68\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"281\" y=\"47\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#0f766e\">a√x ÷ b√y = (a/b)√(x/y)</text>\n  <text x=\"281\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#134e4a\">Örn: 12√20 ÷ 3√5 = 4√4 = 8</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "3√5 · 2√10 işleminin sonucu aşağıdakilerden hangisidir?",
        "options": [
          "6√15",
          "30√2",
          "15√2",
          "30√5"
        ],
        "answer": 1,
        "hint": "6√50 → 50 = 25 × 2!",
        "explanation": "3√5 · 2√10 = 6√50 = 6 · 5√2 = 30√2.",
        "svg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"16\" y=\"18\" width=\"165\" height=\"68\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"98\" y=\"47\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#0369a1\">a√x · b√y = ab√(xy)</text>\n  <text x=\"98\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0c4a6e\">Örn: 2√3 · 4√6 = 8√18 = 24√2</text>\n  <rect x=\"198\" y=\"18\" width=\"166\" height=\"68\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"281\" y=\"47\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#0f766e\">a√x ÷ b√y = (a/b)√(x/y)</text>\n  <text x=\"281\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#134e4a\">Örn: 12√20 ÷ 3√5 = 4√4 = 8</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "12√24 ÷ 4√6 işleminin sonucu kaçtır?",
        "options": [
          "3",
          "6",
          "12",
          "3√6"
        ],
        "answer": 1,
        "hint": "(12÷4) · √(24÷6) = 3√4!",
        "explanation": "3√4 = 3 × 2 = 6."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Alanı 24√6 cm² olan bir dikdörtgenin kısa kenarı 3√2 cm olduğuna göre uzun kenarı kaç cm’dir?",
        "options": [
          "8√3 cm",
          "8√2 cm",
          "6√3 cm",
          "12√3 cm"
        ],
        "answer": 0,
        "hint": "Uzun kenar = 24√6 ÷ 3√2!",
        "explanation": "(24÷3)√(6÷2) = 8√3 cm."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "(√18 · √12) ÷ √24 işleminin sonucu kaçtır?",
        "options": [
          "3",
          "3√2",
          "6",
          "9"
        ],
        "answer": 0,
        "hint": "√(18 × 12 ÷ 24) = √9!",
        "explanation": "18×12 = 216; 216÷24 = 9 → √9 = 3."
      }
    ]
  },
  {
    "id": "8-kok-top-cikar",
    "code": "KONU 2",
    "area": "Kareköklü İfadeler",
    "shortTitle": "Karekökte Toplama & Çıkarma",
    "title": "Kareköklü İfadelerde Toplama ve Çıkarma İşlemleri",
    "outcome": "Kareköklü ifadelerde toplama ve çıkarma işlemlerini yapar",
    "accent": "#059669",
    "summary": [
      "Kareköklü ifadelerde toplama ve çıkarma yapılabilmesi için kök içindeki sayıların BİREBİR EŞİT olması gerekir.",
      "Kök içleri eşitse katsayılar toplanır veya çıkarılır, ortak kök aynen yazılır: x√a ± y√a = (x ± y)√a.",
      "Kök içleri farklı görünüyorsa önce her terim a√b biçimine çevrilerek ortak kök aranır!"
    ],
    "formula": "x√a + y√a = (x + y)√a   |   √a + √b ≠ √(a + b)",
    "rules": [
      "Katsayısı yazılmayan √a ifadesinin katsayısı gizli 1’dir (3√2 + √2 = 4√2).",
      "Kök içleri sadeleştirildikten sonra hâlâ farklıysa (örn: 2√3 + 5√2) öylece bırakılır.",
      "Çokgen çevre sorularında kenar uzunluklarını önce a√b yapıp topla."
    ],
    "notes": [
      "En tehlikeli LGS tuzağı: √16 + √9 işlemini √25 = 5 sanmak! Doğrusu: 4 + 3 = 7’dir!"
    ],
    "workedExample": {
      "problem": "√75 + √48 − √12 işleminin sonucu kaçtır?",
      "steps": [
        "√75 = 5√3, √48 = 4√3, √12 = 2√3.",
        "(5 + 4 − 2)√3 = 7√3."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"20\" y=\"16\" width=\"340\" height=\"44\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"44\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#166534\">√12 + √27 = 2√3 + 3√3 = 5√3</text>\n  <text x=\"190\" y=\"84\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">DİKKAT: √a + √b ≠ √(a + b)  (Kök içleri eşitlenmeden toplanmaz!)</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "√75 + √27 − √48 işleminin sonucu aşağıdakilerden hangisidir?",
        "options": [
          "2√3",
          "3√3",
          "4√3",
          "6√3"
        ],
        "answer": 2,
        "hint": "5√3 + 3√3 − 4√3!",
        "explanation": "(5 + 3 − 4)√3 = 4√3.",
        "svg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"20\" y=\"16\" width=\"340\" height=\"44\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"44\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#166534\">√12 + √27 = 2√3 + 3√3 = 5√3</text>\n  <text x=\"190\" y=\"84\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">DİKKAT: √a + √b ≠ √(a + b)  (Kök içleri eşitlenmeden toplanmaz!)</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Kenar uzunlukları √20 cm ve √45 cm olan dikdörtgenin ÇEVRE uzunluğu kaç cm’dir?",
        "options": [
          "5√5 cm",
          "10√5 cm",
          "12√5 cm",
          "15√5 cm"
        ],
        "answer": 1,
        "hint": "√20 = 2√5, √45 = 3√5 → Çevre = 2·(2√5 + 3√5)!",
        "explanation": "2 × 5√5 = 10√5 cm."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "√32 + √50 − √8 işleminin sonucu kaçtır?",
        "options": [
          "6√2",
          "7√2",
          "8√2",
          "9√2"
        ],
        "answer": 1,
        "hint": "4√2 + 5√2 − 2√2!",
        "explanation": "(4 + 5 − 2)√2 = 7√2."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir telin uzunluğu √180 cm’dir. Bu telden √20 cm’lik 2 parça kesilirse geriye kaç cm tel kalır?",
        "options": [
          "2√5 cm",
          "3√5 cm",
          "4√5 cm",
          "6√5 cm"
        ],
        "answer": 0,
        "hint": "√180 = 6√5; 2×√20 = 2×2√5 = 4√5!",
        "explanation": "6√5 − 4√5 = 2√5 cm."
      }
    ]
  },
  {
    "id": "8-ondalik-kok",
    "code": "KONU 3",
    "area": "Kareköklü İfadeler",
    "shortTitle": "Ondalık İfadelerin Karekökü",
    "title": "Ondalık İfadelerin Kareköklerini Belirleme",
    "outcome": "Ondalık ifadelerin kareköklerini belirler",
    "accent": "#0d9488",
    "summary": [
      "Ondalık bir ifadenin karekökünü bulmak için sayıyı paydası 100 veya 10.000 olan kesre çevirir, sonra pay ve paydanın ayrı ayrı karekökünü alırız.",
      "Örneğin √0,81 = √(81/100) = 9/10 = 0,9 ve √1,69 = √(169/100) = 13/10 = 1,3’tür.",
      "Kısa yol: Virgülden sonra 2 basamak varsa kök dışına 1 basamak, 4 basamak varsa 2 basamak olarak çıkar!"
    ],
    "formula": "√(a,bc) = √(abc / 100) = √(abc) / 10",
    "rules": [
      "Tam kareleri 20² = 400’e kadar ezbere bilmek (121, 144, 169, 196, 225, 256, 289, 324, 361) büyük hız kazandırır.",
      "Virgülden sonra tek basamak varsa (örn: √0,4 = √(4/10)) tam ondalık olarak çıkmaz!"
    ],
    "notes": [
      "Klasik LGS tuzağı: √0,4 = 0,2 YANLIŞTIR! Çünkü 0,2 × 0,2 = 0,04’tür (√0,04 = 0,2)."
    ],
    "workedExample": {
      "problem": "√0,36 + √1,21 − √0,09 işleminin sonucu kaçtır?",
      "steps": [
        "√0,36 = 0,6 | √1,21 = 1,1 | √0,09 = 0,3.",
        "0,6 + 1,1 − 0,3 = 1,4."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"24\" y=\"18\" width=\"332\" height=\"46\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0369a1\">√1,44 = √(144 / 100) = 12 / 10 = 1,2</text>\n  <text x=\"190\" y=\"86\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Virgülden sonra 2 basamak → kök dışında 1 basamak (√0,09 = 0,3)</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "(√0,64 + √0,04) ÷ √0,25 işleminin sonucu kaçtır?",
        "options": [
          "1,6",
          "2",
          "2,4",
          "3,2"
        ],
        "answer": 1,
        "hint": "(0,8 + 0,2) ÷ 0,5 = 1 ÷ 0,5!",
        "explanation": "1 ÷ 0,5 = 2.",
        "svg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"24\" y=\"18\" width=\"332\" height=\"46\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0369a1\">√1,44 = √(144 / 100) = 12 / 10 = 1,2</text>\n  <text x=\"190\" y=\"86\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Virgülden sonra 2 basamak → kök dışında 1 basamak (√0,09 = 0,3)</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "√1,96 − √0,49 işleminin sonucu kaçtır?",
        "options": [
          "0,7",
          "0,9",
          "1,1",
          "1,3"
        ],
        "answer": 0,
        "hint": "1,4 − 0,7!",
        "explanation": "1,4 − 0,7 = 0,7."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Alanı 2,25 m² olan kare biçimindeki bir pencerenin çevresi kaç metredir?",
        "options": [
          "4,5 m",
          "6 m",
          "7,5 m",
          "9 m"
        ],
        "answer": 1,
        "hint": "Bir kenar = √2,25 = 1,5 m. Çevre = 4 × 1,5!",
        "explanation": "4 × 1,5 = 6 m."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "√0,0016 + √0,16 işleminin sonucu kaçtır?",
        "options": [
          "0,44",
          "0,56",
          "0,8",
          "0,08"
        ],
        "answer": 0,
        "hint": "√(16/10000) = 4/100 = 0,04; √0,16 = 0,4!",
        "explanation": "0,04 + 0,4 = 0,44."
      }
    ]
  },
  {
    "id": "8-cebir",
    "code": "KONU 4",
    "area": "Cebirsel İfadeler ve Özdeşlikler",
    "shortTitle": "Basit Cebirsel İfadeler",
    "title": "Basit Cebirsel İfadeleri Anlama ve Farklı Biçimlerde Yazma",
    "outcome": "Basit cebirsel ifadeleri anlar ve farklı biçimlerde yazar",
    "accent": "#7c3aed",
    "summary": [
      "En az bir değişken (harf) ve işlem içeren ifadelere cebirsel ifade denir. Artı (+) ve eksi (−) işaretleriyle ayrılan her parçaya TERİM, değişken içermeyen terime SABİT TERİM denir.",
      "Bir terimdeki sayısal çarpana KATSAYI denir. Katsayı ve sabit terim mutlaka önündeki (+ veya −) işaretiyle birlikte alınır!",
      "Benzer terimler (aynı değişkenin aynı kuvvetini içerenler) toplanır/çıkarılır; çarpma ve dağılma özelliğiyle cebirsel ifadeler farklı eşdeğer biçimlerde yazılabilir."
    ],
    "formula": "3x² − 5x + 7  →  Terim: 3 | Katsayılar: 3, −5, 7 | Sabit: +7",
    "rules": [
      "Katsayılar toplamını bulmanın pratik yolu: Değişken yerine 1 yaz!",
      "Çarpmada: (2x)·(3x) = 6x², a·(b + c) = ab + ac.",
      "Örn: 4x + 8 ifadesi 4·(x + 2) veya 2·(2x + 4) biçiminde de yazılabilir."
    ],
    "notes": [
      "Sabit terim de bir katsayıdır! 'Katsayılar toplamı' sorulurken sabit terimi toplamayı sakın unutma."
    ],
    "workedExample": {
      "problem": "5x² − 4x + 9 cebirsel ifadesinin terim sayısı, sabit terimi ve katsayılar toplamı kaçtır?",
      "steps": [
        "Terimler: 5x², −4x, +9 → 3 terimli.",
        "Sabit terim: +9. Katsayılar toplamı = 5 + (−4) + 9 = 10."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"30\" y=\"28\" width=\"120\" height=\"58\" rx=\"4\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/>\n  <text x=\"90\" y=\"62\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#5b21b6\">x · a = ax</text>\n  <rect x=\"150\" y=\"28\" width=\"90\" height=\"58\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"195\" y=\"62\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#92400e\">a · b = ab</text>\n  <text x=\"90\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#7c3aed\">x</text>\n  <text x=\"195\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#d97706\">b</text>\n  <text x=\"19\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">a</text>\n  <text x=\"312\" y=\"54\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#0f172a\">a·(x + b)</text>\n  <text x=\"312\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#0284c7\">= ax + ab</text>\n  <text x=\"190\" y=\"108\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">Terim, katsayı, değişken ve sabit terimi işaretiyle birlikte oku!</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "3x² − 7x + 2y − 5 cebirsel ifadesinin KATSAYILAR TOPLAMI ile SABİT TERİMİNİN toplamı kaçtır?",
        "options": [
          "−12",
          "−7",
          "−2",
          "2"
        ],
        "answer": 0,
        "hint": "Katsayılar toplamı = 3 − 7 + 2 − 5 = −7. Sabit terim = −5!",
        "explanation": "−7 + (−5) = −12.",
        "svg": "<svg viewBox=\"0 0 380 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"30\" y=\"28\" width=\"120\" height=\"58\" rx=\"4\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/>\n  <text x=\"90\" y=\"62\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#5b21b6\">x · a = ax</text>\n  <rect x=\"150\" y=\"28\" width=\"90\" height=\"58\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"195\" y=\"62\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#92400e\">a · b = ab</text>\n  <text x=\"90\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#7c3aed\">x</text>\n  <text x=\"195\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#d97706\">b</text>\n  <text x=\"19\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">a</text>\n  <text x=\"312\" y=\"54\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#0f172a\">a·(x + b)</text>\n  <text x=\"312\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#0284c7\">= ax + ab</text>\n  <text x=\"190\" y=\"108\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">Terim, katsayı, değişken ve sabit terimi işaretiyle birlikte oku!</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "3·(2x − 5) + 4·(x + 2) ifadesinin en sade biçimi hangisidir?",
        "options": [
          "10x − 7",
          "10x − 13",
          "10x + 7",
          "6x − 7"
        ],
        "answer": 0,
        "hint": "6x − 15 + 4x + 8!",
        "explanation": "10x − 7."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Kısa kenarı (x + 2) cm, uzun kenarı (3x − 1) cm olan dikdörtgenin çevre uzunluğunu veren cebirsel ifade hangisidir?",
        "options": [
          "4x + 1",
          "8x + 2",
          "8x + 6",
          "3x² + 5x − 2"
        ],
        "answer": 1,
        "hint": "2 · [(x + 2) + (3x − 1)] = 2 · (4x + 1)!",
        "explanation": "8x + 2."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "6x² + 12x cebirsel ifadesi aşağıdakilerden hangisiyle eşdeğer DEĞİLDİR?",
        "options": [
          "6x·(x + 2)",
          "3x·(2x + 4)",
          "2x·(3x + 6)",
          "6·(x² + 12x)"
        ],
        "answer": 3,
        "hint": "6·(x² + 12x) açıldığında 6x² + 72x eder!",
        "explanation": "6·(x² + 12x) = 6x² + 72x olduğundan eşdeğer değildir."
      }
    ]
  },
  {
    "id": "8-grafik-yorum",
    "code": "KONU 5",
    "area": "Veri Analizi",
    "shortTitle": "Çoklu Çizgi & Sütun Grafikleri",
    "title": "En Fazla Üç Veri Grubuna Ait Çizgi ve Sütun Grafiklerini Yorumlama",
    "outcome": "En fazla üç veri grubuna ait çizgi ve sütun grafiklerini yorumlar",
    "accent": "#0284c7",
    "summary": [
      "İki veya üç veri grubunu (örneğin 3 farklı uçağın aylık uçuş saatleri) aynı eksende karşılaştırırken renk anahtarına (lejanta) dikkat ederiz.",
      "Çizgi grafiğinde çizginin yukarı doğru dikliği artış hızını, yatay kalması değişim olmadığını (sabitliği) gösterir.",
      "Sütun grafiğinde gruplar arası fark, toplam ve ortalama değerler doğrudan sütun yüksekliklerinden hesaplanır."
    ],
    "formula": "Artış Oranı = (Artış Miktarı ÷ İlk Değer) × 100",
    "rules": [
      "İki çizginin kesiştiği noktada iki grubun değerleri birbirine eşittir.",
      "Eksendeki birimlere dikkat et (örneğin '×1000 kişi' veya 'ton' yazabilir!)."
    ],
    "notes": [
      "Grafik okurken her sütunun değerini küçükçe üzerine not etmek (karalama tahtasında) işlem hatasını sıfırlar."
    ],
    "workedExample": {
      "problem": "A uçağı Ocak’ta 40, Şubat’ta 60; B uçağı Ocak’ta 50, Şubat’ta 65 sefer yaptıysa hangi uçağın artış miktarı fazladır?",
      "steps": [
        "A’nın artışı = 60 − 40 = 20 sefer.",
        "B’nin artışı = 65 − 50 = 15 sefer → A daha fazla artmıştır."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"36\" y1=\"98\" x2=\"215\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"36\" y1=\"20\" x2=\"36\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <polyline points=\"50,82 105,54 160,64 205,28\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n  <polyline points=\"50,70 105,66 160,42 205,46\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <circle cx=\"300\" cy=\"60\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <path d=\"M300,60 L300,22 A38,38 0 0,1 338,60 Z\" fill=\"#f59e0b\"/>\n  <path d=\"M300,60 L338,60 A38,38 0 0,1 300,98 Z\" fill=\"#10b981\"/>\n  <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Merkez Açı = (Parça/Bütün)×360°</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Üç okulun (A, B, C) aylık kitap okuma çizgi grafiğinde A’nın çizgisi 40→70, B’nin çizgisi 60→80, C’nin çizgisi 50→50 olarak ilerlemiştir. En büyük artış miktarı hangi okuldadır?",
        "options": [
          "A okulu (+30)",
          "B okulu (+20)",
          "C okulu (0)",
          "A ve B eşit"
        ],
        "answer": 0,
        "hint": "Son değer − İlk değer farklarını karşılaştır!",
        "explanation": "A: +30, B: +20, C: 0 → A okulu.",
        "svg": "<svg viewBox=\"0 0 380 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"36\" y1=\"98\" x2=\"215\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"36\" y1=\"20\" x2=\"36\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <polyline points=\"50,82 105,54 160,64 205,28\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n  <polyline points=\"50,70 105,66 160,42 205,46\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <circle cx=\"300\" cy=\"60\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <path d=\"M300,60 L300,22 A38,38 0 0,1 338,60 Z\" fill=\"#f59e0b\"/>\n  <path d=\"M300,60 L338,60 A38,38 0 0,1 300,98 Z\" fill=\"#10b981\"/>\n  <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Merkez Açı = (Parça/Bütün)×360°</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir sütun grafiğinde 3 takımın puanları 36, 48 ve 60 olarak verilmiştir. Bu üç takımın puan ortalaması kaçtır?",
        "options": [
          "44",
          "48",
          "50",
          "52"
        ],
        "answer": 1,
        "hint": "(36 + 48 + 60) ÷ 3!",
        "explanation": "144 ÷ 3 = 48."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "İki şirketin (X ve Y) gelir-gider sütun grafiğinde X’in geliri 85, gideri 50; Y’nin geliri 110, gideri 80 bin TL’dir. Hangi şirketin kârı kaç bin TL daha fazladır?",
        "options": [
          "X şirketi 5 bin TL fazla",
          "Y şirketi 5 bin TL fazla",
          "İkisinin kârı eşittir",
          "Y şirketi 25 bin TL fazla"
        ],
        "answer": 0,
        "hint": "Kâr = Gelir − Gider! X = 35, Y = 30.",
        "explanation": "X kârı = 35, Y kârı = 30 → X şirketi 5 bin TL fazla."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Üç veri grubuna ait çizgi grafiğinde iki çizginin aynı noktada kesişmesi ne anlama gelir?",
        "options": [
          "O anda iki grubun değerleri eşittir",
          "Veri kaybolmuştur",
          "Toplamları sıfırdır",
          "Biri diğerinin iki katıdır"
        ],
        "answer": 0,
        "hint": "Aynı x değerinde aynı y değerine sahiptirler.",
        "explanation": "Kesişim noktasında iki grubun değerleri eşittir."
      }
    ]
  },
  {
    "id": "8-grafik-donusum",
    "code": "KONU 6",
    "area": "Veri Analizi",
    "shortTitle": "Grafik Gösterimleri & Dönüşümler",
    "title": "Sütun, Daire ve Çizgi Grafiği Arasında Uygun Dönüşümler",
    "outcome": "Verileri sütun, daire veya çizgi grafiği ile gösterir ve bu gösterimler arasında uygun olan dönüşümleri yapar",
    "accent": "#d97706",
    "summary": [
      "Her veri türü için en uygun grafik vardır: Parçaların bütün içindeki oranı → DAİRE grafiği; farklı kategorilerin miktar karşılaştırması → SÜTUN grafiği; zamanla değişim → ÇİZGİ grafiği.",
      "Sütun grafiğinden daire grafiğine geçerken doğru orantı kurulur: Tüm verilerin toplamı 360°’ye karşılık gelir.",
      "Merkez Açı = (İlgili Veri × 360°) ÷ Toplam Veri."
    ],
    "formula": "Merkez Açı / 360° = Parça / Bütün = Yüzde / 100",
    "rules": [
      "Pratik açılar: 90° = 1/4 (%25), 180° = 1/2 (%50), 72° = 1/5 (%20), 36° = 1/10 (%10), 120° = 1/3.",
      "Tüm daire dilimlerinin merkez açıları toplamı daima 360°’dir."
    ],
    "notes": [
      "LGS altın kuralı: Toplam veri 360’ın böleni veya katıysa hemen oran kur! Örn: Toplam 72 kişi ise 1 kişi = 360÷72 = 5°’dir!"
    ],
    "workedExample": {
      "problem": "Bir hangarda 20 jet, 16 kargo ve 36 eğitim uçağı vardır. Daire grafiğinde kargo uçaklarının merkez açısı kaç derecedir?",
      "steps": [
        "Toplam uçak = 20 + 16 + 36 = 72 uçak.",
        "360° ÷ 72 = 5° (her uçak 5°). Kargo = 16 × 5° = 80°."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"36\" y1=\"98\" x2=\"215\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"36\" y1=\"20\" x2=\"36\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <polyline points=\"50,82 105,54 160,64 205,28\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n  <polyline points=\"50,70 105,66 160,42 205,46\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <circle cx=\"300\" cy=\"60\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <path d=\"M300,60 L300,22 A38,38 0 0,1 338,60 Z\" fill=\"#f59e0b\"/>\n  <path d=\"M300,60 L338,60 A38,38 0 0,1 300,98 Z\" fill=\"#10b981\"/>\n  <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Merkez Açı = (Parça/Bütün)×360°</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Bir okulda 180 öğrenciden 45’i A, 60’ı B, geri kalanı C kulübündedir. Daire grafiğinde C kulübünün merkez açısı kaç derecedir?",
        "options": [
          "120°",
          "135°",
          "150°",
          "165°"
        ],
        "answer": 2,
        "hint": "C = 180 − 105 = 75 kişi. 180 kişi = 360° ise 1 kişi = 2°!",
        "explanation": "75 × 2° = 150°.",
        "svg": "<svg viewBox=\"0 0 380 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"36\" y1=\"98\" x2=\"215\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"36\" y1=\"20\" x2=\"36\" y2=\"98\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <polyline points=\"50,82 105,54 160,64 205,28\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n  <polyline points=\"50,70 105,66 160,42 205,46\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <circle cx=\"300\" cy=\"60\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <path d=\"M300,60 L300,22 A38,38 0 0,1 338,60 Z\" fill=\"#f59e0b\"/>\n  <path d=\"M300,60 L338,60 A38,38 0 0,1 300,98 Z\" fill=\"#10b981\"/>\n  <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Merkez Açı = (Parça/Bütün)×360°</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Bir daire grafiğinde 72°’lik dilim 24 yolcuyu gösterdiğine göre toplam yolcu sayısı kaçtır?",
        "options": [
          "96",
          "108",
          "120",
          "144"
        ],
        "answer": 2,
        "hint": "360° ÷ 72° = 5 kat! 24 × 5!",
        "explanation": "24 × 5 = 120 yolcu."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir bütünü oluşturan 4 farklı harcama kaleminin bütün içindeki PAYLARINI göstermek için en uygun grafik hangisidir?",
        "options": [
          "Çizgi grafiği",
          "Daire grafiği",
          "Nokta grafiği",
          "Sayı doğrusu"
        ],
        "answer": 1,
        "hint": "Parça-bütün oranı en iyi daire grafiğinde görülür.",
        "explanation": "Daire grafiği."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir daire grafiğinde A dilimi 108°, B dilimi 144° ve kalan kısım C dilimidir. Bu veriler sütun grafiğine aktarılırken toplam 100 ürün varsa C’nin sütun yüksekliği kaç olur?",
        "options": [
          "25",
          "30",
          "32",
          "36"
        ],
        "answer": 1,
        "hint": "C açısı = 360 − 252 = 108°. 108/360 = 3/10 → 100’ün 3/10’u!",
        "explanation": "C = 108° → (108 ÷ 360) × 100 = 30 ürün."
      }
    ]
  },
  {
    "id": "8-olasi-durum",
    "code": "KONU 7",
    "area": "Basit Olayların Olma Olasılığı",
    "shortTitle": "Olası Durumları Belirleme",
    "title": "Bir Olaya Ait Olası Durumları Belirleme",
    "outcome": "Bir olaya ait olası durumları belirler",
    "accent": "#059669",
    "summary": [
      "Bir deneyde elde edilebilecek her bir sonuca ÇIKTI, tüm çıktıların kümesine OLASI DURUMLAR (örnek uzay) denir.",
      "Örneğin bir zar atıldığında olası durumlar {1, 2, 3, 4, 5, 6} olup 6 tanedir; 'asal sayı gelmesi' olayının çıktıları ise {2, 3, 5} olup 3 tanedir.",
      "Özdeş nesnelerle yapılan çekimlerde her nesne (aynı renkte olsa bile) ayrı bir olası durum sayılır!"
    ],
    "formula": "Olası Durum Sayısı = İstenen Şartı Sağlayan Tüm Çıktıların Adedi",
    "rules": [
      "1 asal sayı değildir! En küçük asal sayı 2’dir.",
      "Kelime harf kartı sorularında tekrar eden her harf ayrı bir karttır (örneğin 'MATEMATİK' 9 karttır!)."
    ],
    "notes": [
      "Dikkat: 'KARTAL' kelimesinin harfleri eş kartlara yazılıp torbaya atılırsa 5 değil 6 olası durum vardır (iki tane A kartı ayrı ayrı sayılır!)."
    ],
    "workedExample": {
      "problem": "1’den 20’ye kadar numaralanmış eş toplardan rastgele çekilenin 3’ün katı olması olayına ait kaç olası durum vardır?",
      "steps": [
        "3’ün katları: 3, 6, 9, 12, 15, 18.",
        "Toplam 6 olası durum vardır."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 118\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"118\" rx=\"12\" fill=\"#f8fafc\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n  <line x1=\"84\" y1=\"20\" x2=\"84\" y2=\"96\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"58\" x2=\"122\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"57\" y1=\"31\" x2=\"111\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"111\" y1=\"31\" x2=\"57\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <text x=\"250\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\">P(A) = İstenen / Tüm</text>\n  <text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#7c3aed\">Eşit şanslı n çıktı → her biri 1/n</text>\n  <text x=\"250\" y=\"88\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#475569\">P(A) + P(A’) = 1  (Olma + Olmama = 1)</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "'İSTANBUL' kelimesinin her harfi eş kartlara yazılıp torbaya atılıyor. Rastgele bir kart çekilmesi deneyinde toplam kaç olası durum vardır?",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "answer": 2,
        "hint": "Kelimedeki toplam harf sayısını say!",
        "explanation": "İ-S-T-A-N-B-U-L → 8 olası durum.",
        "svg": "<svg viewBox=\"0 0 380 118\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"118\" rx=\"12\" fill=\"#f8fafc\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n  <line x1=\"84\" y1=\"20\" x2=\"84\" y2=\"96\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"58\" x2=\"122\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"57\" y1=\"31\" x2=\"111\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"111\" y1=\"31\" x2=\"57\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <text x=\"250\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\">P(A) = İstenen / Tüm</text>\n  <text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#7c3aed\">Eşit şanslı n çıktı → her biri 1/n</text>\n  <text x=\"250\" y=\"88\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#475569\">P(A) + P(A’) = 1  (Olma + Olmama = 1)</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "1’den 30’a kadar (30 dâhil) numaralanmış kartlardan seçilenin TAM KARE sayı olması olayının kaç olası durumu vardır?",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "answer": 1,
        "hint": "1², 2², 3², 4², 5²!",
        "explanation": "1, 4, 9, 16, 25 → 5 olası durum."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "İki basamaklı kaç tane tam kare doğal sayı vardır?",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "answer": 1,
        "hint": "4²=16’dan 9²=81’e kadar say!",
        "explanation": "16, 25, 36, 49, 64, 81 → 6 tane."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "1’den 15’e kadar kartlardan seçilen sayının 15’in pozitif tam sayı böleni olması olayına ait kaç olası durum vardır?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 2,
        "hint": "15’i kalansız bölen sayıları yaz: 1, 3, 5, 15!",
        "explanation": "1, 3, 5 ve 15 → 4 olası durum."
      }
    ]
  },
  {
    "id": "8-olasilik-kars",
    "code": "KONU 8",
    "area": "Basit Olayların Olma Olasılığı",
    "shortTitle": "Olasılıkları Karşılaştırma",
    "title": "Daha Fazla, Eşit ve Daha Az Olasılıklı Olayları Ayırt Etme",
    "outcome": "Daha fazla, eşit, daha az olasılıklı olayları ayırt eder, örnek verir",
    "accent": "#e11d48",
    "summary": [
      "Aynı deneydeki iki olaydan hangisinin çıktı sayısı daha çoksa o olay DAHA FAZLA OLASILIKLI, hangisinin çıktı sayısı daha azsa o olay DAHA AZ OLASILIKLIDIR.",
      "Çıktı sayıları eşit olan olaylara EŞİT OLASILIKLI olaylar denir.",
      "Örneğin bir zar atıldığında tek sayı gelmesi (1,3,5) ile çift sayı gelmesi (2,4,6) eşit olasılıklıdır."
    ],
    "formula": "s(A) > s(B) ⇒ A daha fazla olasılıklı  |  s(A) = s(B) ⇒ Eşit olasılıklı",
    "rules": [
      "Tahmin yürütmeden önce her olayın eleman sayısını tek tek listele.",
      "Bir torbada renk sayıları eşitlendiğinde çekilme olasılıkları da eşitlenir."
    ],
    "notes": [
      "LGS’de sık sorulur: 'En az kaç top eklenirse veya çıkarılırsa tüm renkler eşit olasılıklı olur?'"
    ],
    "workedExample": {
      "problem": "Bir torbada 5 mavi, 8 kırmızı, 5 yeşil bilye vardır. Hangi iki renk eşit, hangisi daha fazla olasılıklıdır?",
      "steps": [
        "Mavi (5) ve Yeşil (5) → Eşit olasılıklı.",
        "Kırmızı (8) → Daha fazla olasılıklı."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 118\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"118\" rx=\"12\" fill=\"#f8fafc\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n  <line x1=\"84\" y1=\"20\" x2=\"84\" y2=\"96\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"58\" x2=\"122\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"57\" y1=\"31\" x2=\"111\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"111\" y1=\"31\" x2=\"57\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <text x=\"250\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\">P(A) = İstenen / Tüm</text>\n  <text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#7c3aed\">Eşit şanslı n çıktı → her biri 1/n</text>\n  <text x=\"250\" y=\"88\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#475569\">P(A) + P(A’) = 1  (Olma + Olmama = 1)</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "1’den 10’a kadar numaralı kartlardan rastgele biri çekiliyor. Aşağıdaki olaylardan hangisi diğerlerine göre DAHA FAZLA olasılıklıdır?",
        "options": [
          "Asal sayı gelmesi",
          "3’ün katı gelmesi",
          "Çift sayı gelmesi",
          "Tam kare sayı gelmesi"
        ],
        "answer": 2,
        "hint": "Asal: 4, 3’ün katı: 3, Çift: 5, Tam kare: 3!",
        "explanation": "Çift sayılar (2,4,6,8,10) 5 tane olduğu için en fazla olasılıklıdır."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir kutuda 9 sarı, 6 mavi ve 4 kırmızı top vardır. Kutudan EN AZ kaç top çıkarılırsa kalan tüm renklerin çekilme olasılıkları EŞİT olur?",
        "options": [
          "5",
          "7",
          "9",
          "12"
        ],
        "answer": 1,
        "hint": "Hepsini en az olan 4’e eşitle: (9−4) + (6−4)!",
        "explanation": "5 sarı + 2 mavi = 7 top çıkarılırsa hepsi 4’er adet olur."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "'MATEMATİK' kelimesinin harflerinden rastgele biri seçildiğinde hangi harf çiftinin seçilme olasılıkları EŞİTTİR?",
        "options": [
          "M ve A",
          "M ve E",
          "A ve İ",
          "T ve K"
        ],
        "answer": 0,
        "hint": "M:2, A:2, T:2, E:1, İ:1, K:1!",
        "explanation": "M (2) ve A (2) eşit olasılıklıdır."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir zar atıldığında '4’ten büyük gelmesi' olayı ile 'asal gelmesi' olayı karşılaştırıldığında hangisi DAHA AZ olasılıklıdır?",
        "options": [
          "4’ten büyük gelmesi (5, 6)",
          "Asal gelmesi (2, 3, 5)",
          "Eşit olasılıklıdır",
          "Karşılaştırılamaz"
        ],
        "answer": 0,
        "hint": "2 eleman < 3 eleman!",
        "explanation": "4’ten büyük (2 çıktı) < Asal (3 çıktı) olduğundan daha az olasılıklıdır."
      }
    ]
  },
  {
    "id": "8-olasilik-hesap",
    "code": "KONU 9",
    "area": "Basit Olayların Olma Olasılığı",
    "shortTitle": "Basit Olay Olasılığı Hesaplama",
    "title": "Basit Bir Olayın Olma Olasılığını Hesaplama",
    "outcome": "Basit bir olayın olma olasılığını hesaplar",
    "accent": "#7c3aed",
    "summary": [
      "Eşit şanslı çıktılara sahip bir deneyde A olayının olma olasılığı: P(A) = İstenen Olası Durum Sayısı ÷ Tüm Olası Durumların Sayısı.",
      "Bir olayın olma olasılığı ile OLMAMA olasılığının toplamı daima 1’dir: P(A) + P(A’) = 1.",
      "Bulunan olasılık kesri daima en sade hâline getirilir."
    ],
    "formula": "P(A) = s(A) / s(E)   |   P(A’) = 1 − P(A)",
    "rules": [
      "İmkânsız olay: P = 0; Kesin olay: P = 1.",
      "Tersinden soru: Olasılık 1/4 ve toplam 24 bilye varsa istenen bilye sayısı = 24 × (1/4) = 6’dır."
    ],
    "notes": [
      "LGS soru kalıbı: 'Kırmızı OLMA olasılığı 3/8 ise kırmızı OLMAMA olasılığı 1 − 3/8 = 5/8’dir!'"
    ],
    "workedExample": {
      "problem": "24 kişilik bir sınıfta 10 kız, 14 erkek öğrenci vardır. Rastgele seçilen bir öğrencinin erkek olma olasılığı nedir?",
      "steps": [
        "İstenen = 14, Tüm = 24 → 14/24.",
        "2 ile sadeleştir → 7/12."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 118\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"118\" rx=\"12\" fill=\"#f8fafc\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n  <line x1=\"84\" y1=\"20\" x2=\"84\" y2=\"96\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"58\" x2=\"122\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"57\" y1=\"31\" x2=\"111\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"111\" y1=\"31\" x2=\"57\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <text x=\"250\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\">P(A) = İstenen / Tüm</text>\n  <text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#7c3aed\">Eşit şanslı n çıktı → her biri 1/n</text>\n  <text x=\"250\" y=\"88\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#475569\">P(A) + P(A’) = 1  (Olma + Olmama = 1)</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Bir torbada yalnız mavi ve beyaz olmak üzere 30 top vardır. Çekilen topun mavi olma olasılığı 2/5 olduğuna göre torbada kaç BEYAZ top vardır?",
        "options": [
          "12",
          "15",
          "18",
          "20"
        ],
        "answer": 2,
        "hint": "Mavi = 30 × 2/5 = 12 → Beyaz = 30 − 12!",
        "explanation": "Mavi 12, Beyaz = 30 − 12 = 18 top.",
        "svg": "<svg viewBox=\"0 0 380 118\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"118\" rx=\"12\" fill=\"#f8fafc\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n  <line x1=\"84\" y1=\"20\" x2=\"84\" y2=\"96\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"58\" x2=\"122\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"57\" y1=\"31\" x2=\"111\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"111\" y1=\"31\" x2=\"57\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <text x=\"250\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\">P(A) = İstenen / Tüm</text>\n  <text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#7c3aed\">Eşit şanslı n çıktı → her biri 1/n</text>\n  <text x=\"250\" y=\"88\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#475569\">P(A) + P(A’) = 1  (Olma + Olmama = 1)</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "1’den 20’ye kadar (20 dâhil) numaralı kartlardan rastgele seçilen bir kartın 20’nin pozitif tam sayı çarpanı olma olasılığı kaçtır?",
        "options": [
          "1/5",
          "3/10",
          "7/20",
          "2/5"
        ],
        "answer": 1,
        "hint": "20’nin çarpanları: 1, 2, 4, 5, 10, 20 (6 adet). 6/20!",
        "explanation": "6/20 = 3/10."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir olayın olma olasılığı 5/13 olduğuna göre OLMAMA olasılığı kaçtır?",
        "options": [
          "5/13",
          "7/13",
          "8/13",
          "1"
        ],
        "answer": 2,
        "hint": "1 − 5/13!",
        "explanation": "13/13 − 5/13 = 8/13."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir kutuda 6 kırmızı, 8 mavi ve x tane sarı bilye vardır. Kutudan rastgele çekilen bilyenin sarı olma olasılığı 1/3 olduğuna göre x kaçtır?",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "answer": 1,
        "hint": "x / (14 + x) = 1/3 → 3x = 14 + x → 2x = 14!",
        "explanation": "2x = 14 → x = 7 sarı bilye."
      }
    ]
  },
  {
    "id": "8-dogal-carpan",
    "code": "KONU 10",
    "area": "Kareköklü İfadeler",
    "shortTitle": "Doğal Sayı Yapan Çarpanlar",
    "title": "Kareköklü İfadeyi Doğal Sayı Yapan Çarpanlar",
    "outcome": "Kareköklü bir ifade ile çarpıldığında, sonucu bir doğal sayı yapan çarpanlara örnek verir",
    "accent": "#0284c7",
    "summary": [
      "Kareköklü bir ifadeyi doğal sayı yapmak için önce ifadeyi en sade a√b biçimine getiririz.",
      "a√b ifadesini doğal sayı yapan sayılar, kök içinde aynı √b çarpanını barındıran tüm k√b ifadeleridir (k doğal sayı).",
      "Örneğin √18 = 3√2 ifadesi √2, 2√2 (=√8), 3√2 (=√18), 5√2 (=√50) ile çarpıldığında sonuç daima doğal sayı olur!"
    ],
    "formula": "a√b · (k√b) = a · k · b ∈ ℕ",
    "rules": [
      "Soru kökündeki sayıyı mutlaka önce a√b biçiminde sadeleştir.",
      "Seçeneklerdeki sayıları da a√b yap; kök içleri birebir aynı olanlar sonucu doğal sayı yapar!"
    ],
    "notes": [
      "√48 = 4√3 ile √27 = 3√3 çarpılınca kök içleri ikisi de √3 olduğu için 4·3·3 = 36 (doğal sayı) olur!"
    ],
    "workedExample": {
      "problem": "√72 sayısı aşağıdakilerden hangisiyle çarpılırsa sonuç doğal sayı olur: √12, √18, √20?",
      "steps": [
        "√72 = 6√2. Seçenekler: √12=2√3, √18=3√2, √20=2√5.",
        "Kök içi √2 olan √18 ile çarpılınca 6√2 · 3√2 = 36 (doğal sayı) olur."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"16\" y=\"18\" width=\"165\" height=\"68\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"98\" y=\"47\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#0369a1\">a√x · b√y = ab√(xy)</text>\n  <text x=\"98\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0c4a6e\">Örn: 2√3 · 4√6 = 8√18 = 24√2</text>\n  <rect x=\"198\" y=\"18\" width=\"166\" height=\"68\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"281\" y=\"47\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#0f766e\">a√x ÷ b√y = (a/b)√(x/y)</text>\n  <text x=\"281\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#134e4a\">Örn: 12√20 ÷ 3√5 = 4√4 = 8</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "√75 sayısı aşağıdakilerden hangisi ile çarpıldığında sonuç bir DOĞAL SAYI olur?",
        "options": [
          "√18",
          "√20",
          "√27",
          "√32"
        ],
        "answer": 2,
        "hint": "√75 = 5√3. Seçeneklerden hangisinin kök içi √3?",
        "explanation": "√27 = 3√3 olduğundan 5√3 · 3√3 = 45 ∈ ℕ."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "√45 ifadesini bir doğal sayı yapan en küçük pozitif kareköklü sayı hangisidir?",
        "options": [
          "√3",
          "√5",
          "√6",
          "√9"
        ],
        "answer": 1,
        "hint": "√45 = 3√5!",
        "explanation": "3√5 · √5 = 15 → En küçük çarpan √5."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "√24 sayısı aşağıdakilerden hangisiyle çarpılırsa sonuç doğal sayı OLMAZ?",
        "options": [
          "√6",
          "√54",
          "√96",
          "√48"
        ],
        "answer": 3,
        "hint": "√24 = 2√6. √6, √54=3√6, √96=4√6 hep √6’lı; √48 = ?",
        "explanation": "√48 = 4√3 olduğundan 2√6 · 4√3 = 8√18 = 24√2 (doğal sayı değil!)."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "2√8 · √A çarpımının sonucu bir doğal sayı olduğuna göre A iki basamaklı EN KÜÇÜK doğal sayı kaç olabilir?",
        "options": [
          "12",
          "16",
          "18",
          "20"
        ],
        "answer": 2,
        "hint": "2√8 = 4√2 → √A sayısı k√2 biçiminde olmalı! k=3 için 3√2 = √18!",
        "explanation": "3√2 = √18 → İki basamaklı en küçük A = 18."
      }
    ]
  },
  {
    "id": "8-gercek-sayilar",
    "code": "KONU 11",
    "area": "Kareköklü İfadeler",
    "shortTitle": "Gerçek, Rasyonel & İrrasyonel",
    "title": "Gerçek Sayıları Tanıma, Rasyonel ve İrrasyonel Sayılarla İlişkilendirme",
    "outcome": "Gerçek sayıları tanır, rasyonel ve irrasyonel sayılarla ilişkilendirir",
    "accent": "#7c3aed",
    "summary": [
      "a ve b tam sayı (b ≠ 0) olmak üzere a/b şeklinde yazılabilen tüm sayılar RASYONEL SAYILAR (ℚ) kümesini oluşturur: Tüm doğal sayılar, tam sayılar, kesirler, sonlu ondalıklar ve DEVİRLİ ondalıklar rasyoneldir.",
      "a/b biçiminde YAZILAMAYAN, virgülden sonrası düzensiz ve sonsuza kadar devam eden sayılar İRRASYONEL SAYILAR (I) kümesidir: π (pi) sayısı ve kök dışına tam çıkamayan √2, √3, √10 gibi sayılar irrasyoneldir.",
      "Rasyonel sayılar ile İrrasyonel sayıların birleşimi GERÇEK (REEL) SAYILAR (ℝ) kümesini oluşturur."
    ],
    "formula": "ℝ = ℚ ∪ I   |   ℚ ∩ I = ∅  (Bir sayı hem rasyonel hem irrasyonel olamaz!)",
    "rules": [
      "Devirli ondalık sayılar (örn: 0,7̄ = 7/9) kesinlikle RASYONELDİR!",
      "Kök içindeki sayı tam kare ise (√36 = 6, √0,25 = 0,5) sonuç RASYONELDİR!",
      "Bir tam sayı aynı zamanda rasyonel ve gerçek sayıdır (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ)."
    ],
    "notes": [
      "LGS’de en sevilen tuzak: √49, √1,44 veya 2,3̄’ü irrasyonel sanmak! Hepsi rasyoneldir."
    ],
    "workedExample": {
      "problem": "√16, √18, 0,4̄ ve π sayılarından hangileri rasyonel, hangileri irrasyoneldir?",
      "steps": [
        "Rasyonel: √16 = 4 ve 0,4̄ = 4/9.",
        "İrrasyonel: √18 = 3√2 ve π."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 130\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"130\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"14\" y=\"14\" width=\"352\" height=\"102\" rx=\"14\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#5b21b6\">GERÇEK SAYILAR (ℝ = ℚ ∪ I)</text>\n  <rect x=\"26\" y=\"40\" width=\"188\" height=\"66\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"120\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">RASYONEL (ℚ)</text>\n  <text x=\"120\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0c4a6e\">−3, 0, 5, 2/7, 0,4, 0,3̄, √25</text>\n  <rect x=\"224\" y=\"40\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"289\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#b45309\">İRRASYONEL (I)</text>\n  <text x=\"289\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#78350f\">π, √2, √3, √10</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Aşağıdaki sayılardan hangisi İRRASYONEL bir sayıdır?",
        "options": [
          "√64",
          "√1,69",
          "0,555... (devirli)",
          "√24"
        ],
        "answer": 3,
        "hint": "Hangisi a/b kesri olarak yazılamaz?",
        "explanation": "√64=8, √1,69=1,3, 0,5̄=5/9 rasyoneldir; √24=2√6 irrasyoneldir.",
        "svg": "<svg viewBox=\"0 0 380 130\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"130\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"14\" y=\"14\" width=\"352\" height=\"102\" rx=\"14\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#5b21b6\">GERÇEK SAYILAR (ℝ = ℚ ∪ I)</text>\n  <rect x=\"26\" y=\"40\" width=\"188\" height=\"66\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"120\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">RASYONEL (ℚ)</text>\n  <text x=\"120\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0c4a6e\">−3, 0, 5, 2/7, 0,4, 0,3̄, √25</text>\n  <rect x=\"224\" y=\"40\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"289\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#b45309\">İRRASYONEL (I)</text>\n  <text x=\"289\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#78350f\">π, √2, √3, √10</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Aşağıdaki ifadelerden hangisi YANLIŞTIR?",
        "options": [
          "Her tam sayı bir rasyonel sayıdır.",
          "Her rasyonel sayı bir gerçek sayıdır.",
          "Pi (π) sayısı rasyonel bir sayıdır.",
          "Devirli ondalık sayılar rasyoneldir."
        ],
        "answer": 2,
        "hint": "π = 3,1415926... düzensiz sonsuz gider!",
        "explanation": "π irrasyonel bir sayıdır; rasyonel değildir."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "√1,21 — π — −7 — √50 — 2,6̄ sayılarından kaç tanesi RASYONEL sayıdır?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 1,
        "hint": "√1,21=1,1 | −7 | 2,6̄ rasyonel; π ve √50 irrasyonel!",
        "explanation": "Toplam 3 tanesi rasyoneldir."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir gerçek sayı hem tam sayı hem doğal sayı DEĞİLSE ama rasyonel ise aşağıdakilerden hangisi olabilir?",
        "options": [
          "√12",
          "−5",
          "3/4",
          "π"
        ],
        "answer": 2,
        "hint": "Tam sayı ve doğal sayı olmayacak, ama rasyonel olacak!",
        "explanation": "−5 tam sayıdır; √12 ve π irrasyoneldir; 3/4 rasyoneldir ama tam sayı değildir."
      }
    ]
  },
  {
    "id": "8-es-sans",
    "code": "KONU 12",
    "area": "Basit Olayların Olma Olasılığı",
    "shortTitle": "Eşit Şans & 1/n Olasılığı",
    "title": "Eşit Şansa Sahip Olaylarda Her Çıktının 1/n Olasılığı",
    "outcome": "Eşit şansa sahip olan olaylarda her bir çıktının olasılık değerinin eşit olduğunu ve bu değerin 1/n olduğunu açıklar",
    "accent": "#0d9488",
    "summary": [
      "Özdeş şartlarda gerçekleşen ve her bir çıktının gelme şansı aynı olan olaylara EŞİT ŞANSLI OLAYLAR denir.",
      "Toplam n tane eşit şanslı çıktı varsa her bir çıktının tek başına gelme olasılığı tam olarak 1/n’dir.",
      "Tüm çıktıların olasılıklarının toplamı daima n × (1/n) = 1 eder."
    ],
    "formula": "n Eşit Şanslı Çıktı ⇒ Her Bir Çıktının Olasılığı = 1 / n",
    "rules": [
      "Hilesiz madeni parada 2 çıktı → her biri 1/2.",
      "Hilesiz zarda 6 çıktı → her biri 1/6.",
      "Çark dilimlerinin açıları eşit değilse eşit şanslı OLMAZ!"
    ],
    "notes": [
      "Bir sınıfta 28 öğrenci eşit şansla kura çekiyorsa herhangi bir öğrencinin seçilme olasılığı 1/28’dir."
    ],
    "workedExample": {
      "problem": "12 eşit bölmeli bir çark çevrildiğinde okun 7 numaralı bölmeye gelme olasılığı nedir?",
      "steps": [
        "12 eşit şanslı çıktı vardır.",
        "Her bir bölmenin olasılığı 1/12’dir."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 118\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"118\" rx=\"12\" fill=\"#f8fafc\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"38\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n  <line x1=\"84\" y1=\"20\" x2=\"84\" y2=\"96\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"58\" x2=\"122\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"57\" y1=\"31\" x2=\"111\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <line x1=\"111\" y1=\"31\" x2=\"57\" y2=\"85\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n  <text x=\"250\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\">P(A) = İstenen / Tüm</text>\n  <text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#7c3aed\">Eşit şanslı n çıktı → her biri 1/n</text>\n  <text x=\"250\" y=\"88\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#475569\">P(A) + P(A’) = 1  (Olma + Olmama = 1)</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Eşit şansa sahip 15 çıktılı bir deneyde her bir çıktının tek başına gerçekleşme olasılığı kaçtır?",
        "options": [
          "1/15",
          "1/14",
          "15",
          "1"
        ],
        "answer": 0,
        "hint": "n = 15 → 1/n!",
        "explanation": "Her bir çıktının olasılığı 1/15’tir."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "24 kişilik bir sınıftan kura ile bir başkan seçilecektir. Sınıftaki Ege’nin başkan seçilme olasılığı 1/n olduğuna göre n kaçtır?",
        "options": [
          "12",
          "23",
          "24",
          "25"
        ],
        "answer": 2,
        "hint": "Tüm eşit şanslı çıktı sayısı sınıf mevcududur!",
        "explanation": "n = 24 → Olasılık 1/24."
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "Bir çark 4 dilime bölünmüştür; dilimlerin merkez açıları 60°, 90°, 90° ve 120°’dir. Bu çarkta her dilimin gelme olasılığı 1/4 müdür?",
        "options": [
          "Evet, çünkü 4 dilim vardır",
          "Hayır, çünkü dilimler eşit açılı (eşit şanslı) değildir",
          "Evet, çünkü toplam 360°’dir",
          "Bilinmez"
        ],
        "answer": 1,
        "hint": "1/n kuralı YALNIZCA eşit şanslı çıktılarda geçerlidir!",
        "explanation": "Dilimler eşit açılı olmadığı için eşit şanslı değildir; 1/4 olmaz."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Eşit şanslı n çıktısı olan bir deneyde tüm çıktıların olasılıklarının toplamı aşağıdakilerden hangisidir?",
        "options": [
          "1/n",
          "n",
          "1",
          "0"
        ],
        "answer": 2,
        "hint": "n tane (1/n)’in toplamı = n/n!",
        "explanation": "Toplam daima 1’dir."
      }
    ]
  },
  {
    "id": "8-hangi-iki-sayi",
    "code": "KONU 13",
    "area": "Kareköklü İfadeler",
    "shortTitle": "Kareköklü Sayının Aralığı",
    "title": "Tam Kare Olmayan Kareköklü Sayının Hangi İki Doğal Sayı Arasında Olduğunu Belirleme",
    "outcome": "Tam kare olmayan kareköklü bir sayının hangi iki doğal sayı arasında olduğunu belirler",
    "accent": "#d97706",
    "summary": [
      "Tam kare olmayan bir √n sayısının hangi iki ardışık doğal sayı arasında olduğunu bulmak için n sayısına en yakın küçük ve büyük tam kareleri buluruz.",
      "Örneğin √40 için: 36 < 40 < 49 olduğundan √36 < √40 < √49 → 6 < √40 < 7 bulunur.",
      "Hangisine daha yakın olduğunu bulmak için farka bakarız: 40 − 36 = 4 ve 49 − 40 = 9 olduğundan √40 sayısı 6’ya daha yakındır!"
    ],
    "formula": "k² < n < (k+1)²   ⇒   k < √n < k + 1",
    "rules": [
      "a√b biçimindeki bir sayının aralığını bulmak için önce dışarıdaki a’yı içeri al: a√b = √(a²·b)!",
      "Örn: 3√5 = √45 → √36 < √45 < √49 → 6 ile 7 arasındadır (7’ye daha yakın)."
    ],
    "notes": [
      "LGS altın ipucu: a√b şeklindeki sayıyı kıyaslarken veya aralığını bulurken ASLA dışarıda katsayı bırakma, mutlaka içeri al!"
    ],
    "workedExample": {
      "problem": "4√3 sayısı hangi iki ardışık doğal sayı arasındadır ve hangisine daha yakındır?",
      "steps": [
        "4√3 = √(16×3) = √48.",
        "√36 < √48 < √49 → 6 ile 7 arasındadır; 48, 49’a çok yakın olduğu için 7’ye daha yakındır."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"28\" y1=\"54\" x2=\"352\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n  <circle cx=\"70\" cy=\"54\" r=\"5\" fill=\"#0284c7\"/><text x=\"70\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">√36 = 6</text>\n  <circle cx=\"168\" cy=\"54\" r=\"6\" fill=\"#dc2626\"/><text x=\"168\" y=\"82\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#dc2626\">√40 (6’ya yakın)</text>\n  <circle cx=\"310\" cy=\"54\" r=\"5\" fill=\"#059669\"/><text x=\"310\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">√49 = 7</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "3√7 sayısı hangi iki ardışık doğal sayı arasındadır?",
        "options": [
          "6 ile 7",
          "7 ile 8",
          "8 ile 9",
          "9 ile 10"
        ],
        "answer": 1,
        "hint": "3’ü içeri al: √(9×7) = √63!",
        "explanation": "√49 < √63 < √64 → 7 ile 8 arasındadır.",
        "svg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"28\" y1=\"54\" x2=\"352\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n  <circle cx=\"70\" cy=\"54\" r=\"5\" fill=\"#0284c7\"/><text x=\"70\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">√36 = 6</text>\n  <circle cx=\"168\" cy=\"54\" r=\"6\" fill=\"#dc2626\"/><text x=\"168\" y=\"82\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#dc2626\">√40 (6’ya yakın)</text>\n  <circle cx=\"310\" cy=\"54\" r=\"5\" fill=\"#059669\"/><text x=\"310\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">√49 = 7</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "LGS Tarzı",
        "prompt": "√115 sayısına en yakın doğal sayı aşağıdakilerden hangisidir?",
        "options": [
          "10",
          "11",
          "12",
          "9"
        ],
        "answer": 1,
        "hint": "100 < 115 < 121. 115, 100’e (15 fark) mı 121’e (6 fark) mı daha yakın?",
        "explanation": "121 − 115 = 6 < 15 olduğundan 11’e daha yakındır."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Sayı doğrusunda 8 ile 9 arasında olup 8’e daha yakın olan kareköklü sayı hangisidir?",
        "options": [
          "√62",
          "√68",
          "√78",
          "√82"
        ],
        "answer": 1,
        "hint": "64 ile 81 arasında ve 64’e yakın olanı seç!",
        "explanation": "68 − 64 = 4 < 81 − 68 = 13 → √68."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "√18 ile √85 sayıları arasında kaç tane DOĞAL SAYI vardır?",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "answer": 1,
        "hint": "√18 ≈ 4,2 ve √85 ≈ 9,2. Aradaki doğal sayılar: 5, 6, 7, 8, 9!",
        "explanation": "5, 6, 7, 8 ve 9 → Toplam 5 doğal sayı vardır."
      }
    ]
  }
];
