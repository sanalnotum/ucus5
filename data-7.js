window.GRADE_UNITS = window.GRADE_UNITS || {};
window.GRADE_UNITS['7'] = [
  {
    "id": "7-kup-gorunum",
    "code": "KONU 1",
    "area": "Alan, Hacim ve Daire",
    "shortTitle": "Eş Küpler & Görünümler",
    "title": "Eş Küplerle Oluşturulan Yapılar ve Görünümleri",
    "outcome": "Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme",
    "accent": "#0284c7",
    "summary": [
      "Eş küplerle kurulan üç boyutlu bir yapının üstten, önden, sağdan ve soldan görünümleri 2 boyutlu karesel bölgelerle gösterilir.",
      "Üstten görünümdeki her karenin içine yazılan sayı, o sütundaki üst üste dizili küp sayısını (yüksekliğini) gösterir.",
      "Önden bakıldığında her sütunda, o sütundaki EN YÜKSEK kat sayısı kadar kare görülür."
    ],
    "formula": "Toplam Küp = Σ (Üstten Görünüm Kat Sayıları)",
    "rules": [
      "Önden ve arkadan görünümler birbirinin yatay simetriğidir.",
      "Sağdan ve soldan görünümler birbirinin yatay simetriğidir.",
      "Farklı 3B yapılar aynı önden görünüme sahip olabilir; yapıyı kesin belirlemek için üstten kat planı gerekir."
    ],
    "notes": [
      "Üstten görünümde 0 yazan hücrede hiç küp yoktur!",
      "Önden görünümdeki sütun yüksekliği = o sütundaki katların EN BÜYÜĞÜDÜR."
    ],
    "workedExample": {
      "problem": "Üstten görünüm katları 1. satır (3, 1) ve 2. satır (2, 2) olan yapıda toplam kaç küp vardır ve önden görünüm sütun yükseklikleri kaçtır?",
      "steps": [
        "Toplam küp = 3 + 1 + 2 + 2 = 8 küp.",
        "1. sütun yüksekliği = en büyük(3, 2) = 3; 2. sütun = en büyük(1, 2) = 2."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 140\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/>\n  <!-- Top view numbered grid -->\n  <text x=\"95\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">ÜSTTEN GÖRÜNÜM (KATLAR)</text>\n  <rect x=\"45\" y=\"32\" width=\"46\" height=\"40\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"68\" y=\"58\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">3</text>\n  <rect x=\"91\" y=\"32\" width=\"46\" height=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"114\" y=\"58\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">1</text>\n  <rect x=\"45\" y=\"72\" width=\"46\" height=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"68\" y=\"98\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">2</text>\n  <rect x=\"91\" y=\"72\" width=\"46\" height=\"40\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"114\" y=\"98\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">2</text>\n  <!-- Front view -->\n  <text x=\"275\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f766e\">ÖNDEN GÖRÜNÜM</text>\n  <rect x=\"235\" y=\"32\" width=\"32\" height=\"26\" fill=\"#99f6e4\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"235\" y=\"58\" width=\"32\" height=\"26\" fill=\"#99f6e4\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"235\" y=\"84\" width=\"32\" height=\"26\" fill=\"#99f6e4\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"267\" y=\"58\" width=\"32\" height=\"26\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"267\" y=\"84\" width=\"32\" height=\"26\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"132\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">Toplam Küp = 3 + 1 + 2 + 2 = 8  •  Ön sütun yükseklikleri = max(3,2)=3 ve max(1,2)=2</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Üstten görünüm kat planı 1. satır (3, 1, 2) ve 2. satır (1, 4, 0) olan eş küp yapısında toplam kaç birim küp vardır?",
        "options": [
          "9",
          "10",
          "11",
          "12"
        ],
        "answer": 2,
        "hint": "Tüm hücrelerdeki kat sayılarını topla!",
        "explanation": "3 + 1 + 2 + 1 + 4 + 0 = 11 birim küp.",
        "svg": "<svg viewBox=\"0 0 380 140\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/>\n  <!-- Top view numbered grid -->\n  <text x=\"95\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">ÜSTTEN GÖRÜNÜM (KATLAR)</text>\n  <rect x=\"45\" y=\"32\" width=\"46\" height=\"40\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"68\" y=\"58\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">3</text>\n  <rect x=\"91\" y=\"32\" width=\"46\" height=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"114\" y=\"58\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">1</text>\n  <rect x=\"45\" y=\"72\" width=\"46\" height=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"68\" y=\"98\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">2</text>\n  <rect x=\"91\" y=\"72\" width=\"46\" height=\"40\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"114\" y=\"98\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0c4a6e\">2</text>\n  <!-- Front view -->\n  <text x=\"275\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f766e\">ÖNDEN GÖRÜNÜM</text>\n  <rect x=\"235\" y=\"32\" width=\"32\" height=\"26\" fill=\"#99f6e4\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"235\" y=\"58\" width=\"32\" height=\"26\" fill=\"#99f6e4\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"235\" y=\"84\" width=\"32\" height=\"26\" fill=\"#99f6e4\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"267\" y=\"58\" width=\"32\" height=\"26\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <rect x=\"267\" y=\"84\" width=\"32\" height=\"26\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"190\" y=\"132\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">Toplam Küp = 3 + 1 + 2 + 2 = 8  •  Ön sütun yükseklikleri = max(3,2)=3 ve max(1,2)=2</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Yukarıdaki kat planı 1. satır (3, 1) ve 2. satır (2, 2) olan yapıya SAĞDAN bakıldığında sol ve sağ sütunda kaç kare görünür?",
        "options": [
          "3 ve 2",
          "2 ve 3",
          "3 ve 1",
          "2 ve 2"
        ],
        "answer": 1,
        "hint": "Sağdan bakınca 2. satır (2,2 → max=2) solda, 1. satır (3,1 → max=3) sağda görünür!",
        "explanation": "Solda 2. satırın maksimumu (2), sağda 1. satırın maksimumu (3) görünür."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir yapının önden görünümünde 5 kare vardır. Bu yapının arkadan görünümünde kaç kare vardır?",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": 2,
        "hint": "Ön ve arka görünümler birbirinin yansımasıdır, kare sayısı değişmez.",
        "explanation": "Arkadan görünümde de 5 kare vardır."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Tabanı 2×2 olan bir yapının önden görünümünde 2 sütun da 3 katlı, üstten görünümünde 4 kare doludur. Bu yapı EN AZ kaç eş küpten oluşabilir?",
        "options": [
          "6",
          "7",
          "8",
          "12"
        ],
        "answer": 2,
        "hint": "Her 4 hücrede en az 1 küp olmalı ve iki sütunda da birer 3’lü kule bulunmalı: (3,1) ve (1,3) → 3+1+1+3!",
        "explanation": "En az (3,1) ve (1,3) dizilimiyle 3 + 1 + 1 + 3 = 8 küp gerekir."
      }
    ]
  },
  {
    "id": "7-yuzey-alan",
    "code": "KONU 2",
    "area": "Alan, Hacim ve Daire",
    "shortTitle": "Prizma Yüzey Alanı",
    "title": "Dikdörtgenler Prizmasının Yüzey Alanını Yorumlama",
    "outcome": "Dikdörtgenler prizmasının yüzey alanını yorumlayabilme",
    "accent": "#0d9488",
    "summary": [
      "Dikdörtgenler prizmasının karşılıklı 3 çift olmak üzere toplam 6 dikdörtgen yüzü vardır.",
      "Yüzey alanı, bu 6 yüzün alanları toplamına eşittir. Farklı üç ayrıtı a, b, c ise: Yüzey Alanı = 2·(a·b + a·c + b·c).",
      "Üstü açık kutu veya boyanacak oda sorularında 6 yüz yerine yalnızca boyanan/kaplanan yüzler toplanır!"
    ],
    "formula": "Yüzey Alanı = 2 × (a·b + a·c + b·c)   |   Küp Yüzey Alanı = 6 × a²",
    "rules": [
      "Kare prizmada tabanlar kare (2·a²), yan yüzler 4 eş dikdörtgendir (4·a·h).",
      "Prizmanın köşesinden küçük bir küp çıkarıldığında yüzey alanı DEĞİŞMEZ (kaybolan 3 yüzün yerine içte 3 yeni eş yüz açılır!).",
      "Birim daima cm², m² cinsindendir."
    ],
    "notes": [
      "Üstü açık akvaryum veya kapaksız kutu sorularında üst yüzü (a·b) toplamayı unutma!",
      "Çarpmadan önce ikişer ikişer kombinasyon yap: (a·b), (a·c), (b·c) topla ve 2 ile çarp."
    ],
    "workedExample": {
      "problem": "Ayrıtları 4 cm, 5 cm ve 8 cm olan kapalı dikdörtgenler prizmasının yüzey alanı kaç cm² dir?",
      "steps": [
        "Farklı yüzler: 4×5=20, 4×8=32, 5×8=40 cm².",
        "Toplam = 2 × (20 + 32 + 40) = 2 × 92 = 184 cm²."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 360 145\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"360\" height=\"145\" rx=\"12\" fill=\"#f8fafc\"/>\n  <polygon points=\"85,48 215,48 255,24 125,24\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"85,48 215,48 215,112 85,112\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"215,48 255,24 255,88 215,112\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">a (en)</text>\n  <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#0f766e\">b (boy)</text>\n  <text x=\"72\" y=\"84\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#b45309\">c (yük.)</text>\n  <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">6 Yüzey</text>\n  <text x=\"295\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">V = a·b·c</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Ayrıtları 3 cm, 4 cm ve 6 cm olan kapalı bir kargo kutusunun yüzey alanı kaç cm² dir?",
        "options": [
          "72 cm²",
          "96 cm²",
          "108 cm²",
          "144 cm²"
        ],
        "answer": 2,
        "hint": "2 × (3×4 + 3×6 + 4×6)",
        "explanation": "2 × (12 + 18 + 24) = 2 × 54 = 108 cm².",
        "svg": "<svg viewBox=\"0 0 360 145\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"360\" height=\"145\" rx=\"12\" fill=\"#f8fafc\"/>\n  <polygon points=\"85,48 215,48 255,24 125,24\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"85,48 215,48 215,112 85,112\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"215,48 255,24 255,88 215,112\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">a (en)</text>\n  <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#0f766e\">b (boy)</text>\n  <text x=\"72\" y=\"84\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#b45309\">c (yük.)</text>\n  <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">6 Yüzey</text>\n  <text x=\"295\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">V = a·b·c</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Ayrıt uzunlukları 6 cm, 8 cm ve 10 cm olan ÜSTÜ AÇIK bir dikdörtgenler prizması kutusunun dış yüzey alanı kaç cm² dir?",
        "options": [
          "328 cm²",
          "376 cm²",
          "420 cm²",
          "480 cm²"
        ],
        "answer": 0,
        "hint": "Taban (6×8=48) bir kez, yan yüzler ikişer kez alınır!",
        "explanation": "48 + 2×(6×10 + 8×10) = 48 + 2×140 = 328 cm²."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir ayrıtı 6 cm olan tahta küpün bir köşesinden ayrıtı 2 cm olan küçük bir küp kesilip çıkarılıyor. Kalan cismin yüzey alanı nasıl değişir?",
        "options": [
          "24 cm² azalır",
          "12 cm² azalır",
          "8 cm² artar",
          "Değişmez, 216 cm² kalır"
        ],
        "answer": 3,
        "hint": "Köşeden kesilince kaybolan 3 yüzün tam karşısında 3 yeni eş yüz açılır!",
        "explanation": "Köşeden küp çıkarıldığında yüzey alanı değişmez: 6 × 6² = 216 cm²."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Yüzey alanı 294 cm² olan bir küpün bir ayrıt uzunluğu kaç cm’dir?",
        "options": [
          "6 cm",
          "7 cm",
          "8 cm",
          "9 cm"
        ],
        "answer": 1,
        "hint": "294 ÷ 6 = 49 cm² (bir yüzün alanı) → hangi sayının karesi 49?",
        "explanation": "294 ÷ 6 = 49 → a = 7 cm."
      }
    ]
  },
  {
    "id": "7-hacim-baginti",
    "code": "KONU 3",
    "area": "Alan, Hacim ve Daire",
    "shortTitle": "Prizma Hacim Bağıntısı",
    "title": "Dikdörtgenler Prizmasının Hacim Bağıntısını Değerlendirme",
    "outcome": "Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme",
    "accent": "#059669",
    "summary": [
      "Hacim, bir cismin uzayda kapladığı yerdir. Dikdörtgenler prizmasının hacmi üç farklı ayrıtının çarpımına eşittir: V = a × b × c.",
      "Taban alanı (a × b) ile yüksekliğin (c) çarpımı da aynı sonucu verir: V = Taban Alanı × Yükseklik.",
      "Bir prizmanın yalnız bir ayrıtı 2 katına çıkarsa hacim 2 katına, tüm ayrıtları 2 katına çıkarsa hacim 2×2×2 = 8 katına çıkar!"
    ],
    "formula": "V = a × b × c = Taban Alanı × Yükseklik   |   Küp: V = a³",
    "rules": [
      "Hacmi ve taban alanı bilinen prizmanın yüksekliği: h = Hacim ÷ Taban Alanı.",
      "Üç ayrıtın da aynı uzunluk biriminde olması şarttır.",
      "Aynı hacme sahip farklı dikdörtgenler prizmaları oluşturulabilir."
    ],
    "notes": [
      "Hacim sorularında 'tüm ayrıtları 3 katına çıkarsa' → 3×3×3 = 27 katına çıkar!",
      "Kare prizmada taban alanı a²’dir → V = a² × h."
    ],
    "workedExample": {
      "problem": "Hacmi 360 cm³ olan bir prizmanın taban kenarları 5 cm ve 8 cm ise yüksekliği kaç cm’dir?",
      "steps": [
        "Taban alanı = 5 × 8 = 40 cm².",
        "Yükseklik = 360 ÷ 40 = 9 cm."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 360 145\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"360\" height=\"145\" rx=\"12\" fill=\"#f8fafc\"/>\n  <polygon points=\"85,48 215,48 255,24 125,24\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"85,48 215,48 215,112 85,112\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"215,48 255,24 255,88 215,112\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">a (en)</text>\n  <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#0f766e\">b (boy)</text>\n  <text x=\"72\" y=\"84\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#b45309\">c (yük.)</text>\n  <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">6 Yüzey</text>\n  <text x=\"295\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">V = a·b·c</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Taban alanı 45 cm² ve yüksekliği 12 cm olan bir dikdörtgenler prizmasının hacmi kaç cm³ tür?",
        "options": [
          "114 cm³",
          "480 cm³",
          "540 cm³",
          "600 cm³"
        ],
        "answer": 2,
        "hint": "Hacim = Taban Alanı × Yükseklik.",
        "explanation": "45 × 12 = 540 cm³."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir dikdörtgenler prizmasının tüm ayrıt uzunlukları 2 katına çıkarılırsa hacmi kaç katına çıkar?",
        "options": [
          "2 katına",
          "4 katına",
          "6 katına",
          "8 katına"
        ],
        "answer": 3,
        "hint": "(2a)·(2b)·(2c) = ? · a·b·c",
        "explanation": "2 × 2 × 2 = 8 katına çıkar."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Hacmi 512 cm³ olan bir küpün bir ayrıt uzunluğu kaç cm’dir?",
        "options": [
          "6 cm",
          "7 cm",
          "8 cm",
          "9 cm"
        ],
        "answer": 2,
        "hint": "Hangi sayının küpü (a×a×a) 512 eder?",
        "explanation": "8 × 8 × 8 = 512 → a = 8 cm."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Taban ayrıtı 6 cm olan bir kare prizmanın hacmi 432 cm³ ise yüksekliği kaç cm’dir?",
        "options": [
          "10 cm",
          "12 cm",
          "14 cm",
          "16 cm"
        ],
        "answer": 1,
        "hint": "Taban alanı = 6×6 = 36 cm². 432 ÷ 36!",
        "explanation": "432 ÷ 36 = 12 cm."
      }
    ]
  },
  {
    "id": "7-hacim-birim",
    "code": "KONU 4",
    "area": "Alan, Hacim ve Daire",
    "shortTitle": "Hacim Ölçme Birimleri",
    "title": "Hacim Ölçme Birimleri Arasındaki İlişkiler",
    "outcome": "Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme",
    "accent": "#d97706",
    "summary": [
      "Hacim ölçü birimleri biner biner büyür ve biner biner küçülür: 1 m³ = 1.000 dm³ = 1.000.000 cm³.",
      "Sıvı ölçü birimleriyle altın köprü: 1 Litre (L) = 1 dm³ ve 1 Mililitre (mL) = 1 cm³’tür!",
      "Bu sayede cm³ cinsinden hesaplanan bir akvaryumun kaç litre su aldığını bulmak için 1.000’e böleriz."
    ],
    "formula": "1 m³ = 1.000 dm³ = 1.000 L   |   1 dm³ = 1.000 cm³ = 1.000 mL",
    "rules": [
      "Aşağı inerken her adımda ×1.000 (virgül 3 basamak sağa).",
      "Yukarı çıkarken her adımda ÷1.000 (virgül 3 basamak sola).",
      "1 cm³ = 1 mL eşitliğini sıvı problemlerinde sık kullan."
    ],
    "notes": [
      "Uzunlukta ×10, alanda ×100, HACİMDE ×1.000 çarpanını sakın karıştırma!",
      "0,04 m³ = 0,04 × 1000 = 40 dm³ = 40 L."
    ],
    "workedExample": {
      "problem": "2,5 m³ + 400 dm³ toplamı kaç LİTREDİR?",
      "steps": [
        "2,5 m³ = 2.500 dm³ = 2.500 L.",
        "400 dm³ = 400 L → Toplam = 2.900 L."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"20\" y=\"28\" width=\"90\" height=\"40\" rx=\"8\" fill=\"#0284c7\"/><text x=\"65\" y=\"54\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#fff\">m³</text>\n  <text x=\"128\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\">×1000</text><text x=\"128\" y=\"61\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#64748b\">⇄</text>\n  <rect x=\"146\" y=\"28\" width=\"94\" height=\"40\" rx=\"8\" fill=\"#0d9488\"/><text x=\"193\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#fff\">dm³ = L</text>\n  <text x=\"258\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f766e\">×1000</text><text x=\"258\" y=\"61\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#64748b\">⇄</text>\n  <rect x=\"276\" y=\"28\" width=\"86\" height=\"40\" rx=\"8\" fill=\"#d97706\"/><text x=\"319\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#fff\">cm³=mL</text>\n  <text x=\"190\" y=\"94\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#334155\">1 m³ = 1.000 dm³ (Litre) = 1.000.000 cm³</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "7.500 cm³ kaç dm³ (Litre) eder?",
        "options": [
          "750 L",
          "75 L",
          "7,5 L",
          "0,75 L"
        ],
        "answer": 2,
        "hint": "cm³’ten dm³’e çıkarken 1.000’e böl!",
        "explanation": "7.500 ÷ 1.000 = 7,5 dm³ = 7,5 L.",
        "svg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"20\" y=\"28\" width=\"90\" height=\"40\" rx=\"8\" fill=\"#0284c7\"/><text x=\"65\" y=\"54\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#fff\">m³</text>\n  <text x=\"128\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\">×1000</text><text x=\"128\" y=\"61\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#64748b\">⇄</text>\n  <rect x=\"146\" y=\"28\" width=\"94\" height=\"40\" rx=\"8\" fill=\"#0d9488\"/><text x=\"193\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#fff\">dm³ = L</text>\n  <text x=\"258\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f766e\">×1000</text><text x=\"258\" y=\"61\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#64748b\">⇄</text>\n  <rect x=\"276\" y=\"28\" width=\"86\" height=\"40\" rx=\"8\" fill=\"#d97706\"/><text x=\"319\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#fff\">cm³=mL</text>\n  <text x=\"190\" y=\"94\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#334155\">1 m³ = 1.000 dm³ (Litre) = 1.000.000 cm³</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "0,35 m³ su alan bir tankta kaç LİTRE su vardır?",
        "options": [
          "35 L",
          "350 L",
          "3.500 L",
          "35.000 L"
        ],
        "answer": 1,
        "hint": "1 m³ = 1.000 L → 0,35 × 1.000!",
        "explanation": "0,35 × 1.000 = 350 L."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "1,2 dm³ + 800 cm³ işleminin sonucu kaç LİTREDİR?",
        "options": [
          "2 L",
          "2,8 L",
          "9,2 L",
          "20 L"
        ],
        "answer": 0,
        "hint": "800 cm³ = 0,8 dm³ → 1,2 + 0,8!",
        "explanation": "1,2 + 0,8 = 2 dm³ = 2 L."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "0,004 m³ hacmindeki bir ilaç şişesi 20 mL’lik (20 cm³) kaç ölçeğe bölünebilir?",
        "options": [
          "20",
          "100",
          "200",
          "400"
        ],
        "answer": 2,
        "hint": "0,004 m³ = 4 dm³ = 4.000 cm³. 4.000 ÷ 20!",
        "explanation": "4.000 ÷ 20 = 200 ölçek."
      }
    ]
  },
  {
    "id": "7-hacim-prob",
    "code": "KONU 5",
    "area": "Alan, Hacim ve Daire",
    "shortTitle": "Prizma Alan & Hacim Problemleri",
    "title": "Günlük Hayatta Prizmaların Yüzey Alanı ve Hacmi Problemleri",
    "outcome": "Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme",
    "accent": "#e11d48",
    "summary": [
      "Gerçek yaşam problemlerinde prizmanın ne kadar su aldığı, boya maliyeti veya içine taş atılınca suyun kaç cm yükseldiği hesaplanır.",
      "Bir kaba konulan suyun yüksekliği = Su Hacmi ÷ Kabın Taban Alanı.",
      "Bir cismi tamamen su dolu kaba atarsak taşan suyun hacmi o cismin hacmine eşittir; taşmıyorsa su yükselmesi = Cisim Hacmi ÷ Taban Alanı."
    ],
    "formula": "Yükselme (Δh) = Eklenen Hacim ÷ Taban Alanı",
    "rules": [
      "Soru 'kaç litre su alır?' derse önce cm³ bulup 1.000’e böl (veya ayrıtları dm’ye çevir!).",
      "Boya/kaplama maliyetinde = Yüzey Alanı × Birim Fiyat.",
      "Küp şeklindeki parçalarla doldurmada her ayrıta kaç parça sığdığını ayrı ayrı kontrol et."
    ],
    "notes": [
      "İpucu: Ayrıtlar 20 cm, 30 cm, 40 cm ise hemen dm’ye çevir: 2 dm × 3 dm × 4 dm = 24 dm³ = 24 L! İşlem 10 kat hızlanır."
    ],
    "workedExample": {
      "problem": "Ayrıtları 20 cm, 30 cm ve 50 cm olan bir akvaryumun %80’i su ile doludur. Akvaryumda kaç litre su vardır?",
      "steps": [
        "Ayrıtlar dm cinsinden: 2 dm, 3 dm, 5 dm → Toplam hacim = 2×3×5 = 30 L.",
        "%80’i = 30 × 80 ÷ 100 = 24 L."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 360 145\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"360\" height=\"145\" rx=\"12\" fill=\"#f8fafc\"/>\n  <polygon points=\"85,48 215,48 255,24 125,24\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"85,48 215,48 215,112 85,112\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"215,48 255,24 255,88 215,112\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">a (en)</text>\n  <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#0f766e\">b (boy)</text>\n  <text x=\"72\" y=\"84\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#b45309\">c (yük.)</text>\n  <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">6 Yüzey</text>\n  <text x=\"295\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">V = a·b·c</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Ayrıtları 20 cm, 40 cm ve 50 cm olan yakıt tankının %75’i doludur. Tankta kaç LİTRE yakıt vardır?",
        "options": [
          "25 L",
          "30 L",
          "35 L",
          "40 L"
        ],
        "answer": 1,
        "hint": "2×4×5 = 40 L tam hacim. %75’i = 3/4’ü!",
        "explanation": "40 × 3 ÷ 4 = 30 L."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Taban ayrıtları 15 cm ve 20 cm olan dikdörtgenler prizması şeklindeki kapta bir miktar su vardır. Kaba 900 cm³ su eklendiğinde su seviyesi kaç cm yükselir?",
        "options": [
          "2 cm",
          "3 cm",
          "4 cm",
          "5 cm"
        ],
        "answer": 1,
        "hint": "Taban alanı = 15×20 = 300 cm². 900 ÷ 300!",
        "explanation": "Δh = 900 ÷ 300 = 3 cm."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Boyutları 12 cm, 18 cm ve 24 cm olan bir kolinin içine ayrıtı 6 cm olan küp kutulardan en fazla kaç tane yerleştirilebilir?",
        "options": [
          "18",
          "20",
          "24",
          "36"
        ],
        "answer": 2,
        "hint": "Her ayrıtı 6’ya böl ve çarp: (12÷6) × (18÷6) × (24÷6)!",
        "explanation": "2 × 3 × 4 = 24 küp kutu."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Üstü açık, tabanı 4 m × 5 m ve yüksekliği 2 m olan bir havuzun iç yüzeyi (taban + 4 duvar) metrekaresi 100 TL’den fayans kaplanacaktır. Toplam maliyet kaç TL’dir?",
        "options": [
          "3.600 TL",
          "5.600 TL",
          "7.600 TL",
          "9.600 TL"
        ],
        "answer": 1,
        "hint": "Taban=20 m², duvarlar=2×(4×2 + 5×2)=36 m² → Toplam 56 m²!",
        "explanation": "56 m² × 100 TL = 5.600 TL."
      }
    ]
  },
  {
    "id": "7-veri-surekli",
    "code": "KONU 6",
    "area": "Veri Analizi ve Grafikler",
    "shortTitle": "Sürekli Veri & Karar Verme",
    "title": "Kategorik veya Nicel (Sürekli) Veri ile Çalışma",
    "outcome": "Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme",
    "accent": "#7c3aed",
    "summary": [
      "Ölçülerek elde edilen ve iki değer arasında sonsuz ara değer (ondalık) alabilen verilere SÜREKLİ NİCEL VERİ denir (boy uzunluğu, hava sıcaklığı, uçuş süresi, ağırlık).",
      "Sürekli veriler çok fazla farklı değer içerebildiğinden eşit genişlikte aralıklara (örneğin 10–20, 20–30, 30–40) gruplanarak sütun/histogram veya çizgi grafiğiyle incelenir.",
      "Veri dağılımına bakarak en yoğun aralığı, değişim eğilimini ve açıklığı yorumlayıp karar veririz."
    ],
    "formula": "Açıklık = En Büyük − En Küçük   |   Sürekli Veri → Aralık Gruplaması",
    "rules": [
      "Sayma ile bulunan tam sayılar (kardeş sayısı, gol sayısı) kesikli; ölçme ile bulunanlar (boy, kütle, süre) süreklidir.",
      "Gruplama yaparken aralık genişlikleri eşit seçilmelidir.",
      "Zaman içindeki değişimleri (sıcaklık, hız) göstermek için en uygun grafik çizgi grafiğidir."
    ],
    "notes": [
      "Soru 'Hangisi sürekli veridir?' dediğinde cetvel, terazi, termometre veya kronometre ile ölçülen şıkkı ara!"
    ],
    "workedExample": {
      "problem": "Bir pistte ölçülen 6 uçuş süresi (dk): 42,5 — 48,0 — 51,2 — 44,8 — 55,5 — 49,0. Veri türü ve açıklığı nedir?",
      "steps": [
        "Süre ölçüldüğü ve ondalık alabildiği için SÜREKLİ nicel veridir.",
        "Açıklık = 55,5 − 42,5 = 13 dk."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 370 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"370\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"40\" y1=\"90\" x2=\"340\" y2=\"90\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <rect x=\"52\" y=\"52\" width=\"66\" height=\"38\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"118\" y=\"26\" width=\"66\" height=\"64\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"184\" y=\"38\" width=\"66\" height=\"52\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"250\" y=\"64\" width=\"66\" height=\"26\" fill=\"#0ea5e9\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <text x=\"85\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">10-20</text>\n  <text x=\"151\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">20-30</text>\n  <text x=\"217\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">30-40</text>\n  <text x=\"283\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">40-50</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Aşağıdaki veri toplama konularından hangisi SÜREKLİ nicel veri üretir?",
        "options": [
          "Sınıftaki öğrenci sayısı",
          "Havaalanındaki uçak renkleri",
          "Öğrencilerin boy uzunlukları (cm)",
          "Bir haftada okunan kitap adedi"
        ],
        "answer": 2,
        "hint": "Ölçüm aletiyle bulunan ve ondalık değer alabilen seçenek hangisi?",
        "explanation": "Boy uzunluğu sürekli nicel veridir.",
        "svg": "<svg viewBox=\"0 0 370 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"370\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"40\" y1=\"90\" x2=\"340\" y2=\"90\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <rect x=\"52\" y=\"52\" width=\"66\" height=\"38\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"118\" y=\"26\" width=\"66\" height=\"64\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"184\" y=\"38\" width=\"66\" height=\"52\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"250\" y=\"64\" width=\"66\" height=\"26\" fill=\"#0ea5e9\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <text x=\"85\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">10-20</text>\n  <text x=\"151\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">20-30</text>\n  <text x=\"217\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">30-40</text>\n  <text x=\"283\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">40-50</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Yukarıdaki süre dağılım grafiğinde (10-20, 20-30, 30-40, 40-50 dk) en fazla yoğunluk hangi aralıktadır?",
        "options": [
          "10–20 dk",
          "20–30 dk",
          "30–40 dk",
          "40–50 dk"
        ],
        "answer": 1,
        "hint": "Grafikte en uzun çubuğa bak!",
        "explanation": "En yüksek sütun 20–30 dk aralığındadır."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir haftalık gündüz sıcaklıkları 18,4°C ile 29,6°C arasında değişmiştir. Bu sürekli veri grubunun açıklığı kaç °C’dir?",
        "options": [
          "10,2°C",
          "11,2°C",
          "11,8°C",
          "12,2°C"
        ],
        "answer": 1,
        "hint": "29,6 − 18,4 işlemini yap.",
        "explanation": "29,6 − 18,4 = 11,2°C."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir uçağın 08:00’den 16:00’ya kadar saatlik irtifa değişimini incelemek için en uygun grafik türü hangisidir?",
        "options": [
          "Daire grafiği",
          "Çizgi grafiği",
          "Sıklık tablosu",
          "Kategorik liste"
        ],
        "answer": 1,
        "hint": "Zamana bağlı sürekli değişimlerde çizgi grafiği kullanılır.",
        "explanation": "Çizgi grafiği zamana bağlı artışı ve azalışı en net gösterir."
      }
    ]
  },
  {
    "id": "7-veri-yorum",
    "code": "KONU 7",
    "area": "Veri Analizi ve Grafikler",
    "shortTitle": "İstatistiksel Yorumları Tartışma",
    "title": "Başkalarının Veri Yorumlarını Eleştirel Tartışma",
    "outcome": "Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme",
    "accent": "#0284c7",
    "summary": [
      "Haberlerde veya reklamlarda sunulan grafikler ve istatistiksel iddialar her zaman tarafsız olmayabilir. Bir yorumu kabul etmeden önce 3 şeye bakarız: (1) Örneklem yeterli ve tarafsız mı? (2) Grafik ekseni 0’dan mı başlıyor? (3) Ortalama uç değerle şişirilmiş mi?",
      "Dikey ekseni 0 yerine örneğin 90’dan başlatılan bir sütun grafiği, %92 ile %95 arasındaki küçük farkı sanki 3 kat büyükmüş gibi yanıltıcı gösterebilir!",
      "Veriye dayalı sağlıklı bir eleştiri mutlaka somut sayısal gerekçeyle yapılır."
    ],
    "formula": "Eleştirel Kontrol: Tarafsız Örneklem + 0’dan Başlayan Eksen + Doğru Ölçüt",
    "rules": [
      "Küçük veya taraflı örneklemden (örneğin yalnız futbol kulübüne sorup 'tüm okul futbol seviyor' demek) genelleme yapılamaz.",
      "Eksen kırılması olan grafiklerde sütun boylarına değil gerçek eksen değerlerine bak.",
      "Yüzde artış iddiasında başlangıç sayısının kaç olduğunu mutlaka sorgula."
    ],
    "notes": [
      "Yazılıda klasik soru: 'Bu grafik neden yanıltıcıdır?' Cevap genellikle eksenin 0’dan başlamaması veya aralıkların düzensiz olmasıdır!"
    ],
    "workedExample": {
      "problem": "Bir şirket 95 ve 98 puanlık iki ürünü, dikey ekseni 94’ten başlayan bir grafikle gösterip 'Ürünümüz 4 kat daha iyi!' diyor. Bu yorum doğru mudur?",
      "steps": [
        "95 ile 98 arasında sadece 3 puan fark vardır.",
        "Eksen 94’ten başlatıldığı için 98’in sütunu (4 birim) 95’in (1 birim) 4 katı gibi görünür → YANILTICI yorumdur!"
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 370 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"370\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"40\" y1=\"90\" x2=\"340\" y2=\"90\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <rect x=\"52\" y=\"52\" width=\"66\" height=\"38\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"118\" y=\"26\" width=\"66\" height=\"64\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"184\" y=\"38\" width=\"66\" height=\"52\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <rect x=\"250\" y=\"64\" width=\"66\" height=\"26\" fill=\"#0ea5e9\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <text x=\"85\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">10-20</text>\n  <text x=\"151\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">20-30</text>\n  <text x=\"217\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">30-40</text>\n  <text x=\"283\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#334155\">40-50</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir ankette yalnızca basketbol kursuna giden 15 öğrenciye en sevdikleri spor sorulup 'Okulumuzun %90’ı basketbol seviyor' sonucu çıkarılmıştır. Bu yorumdaki temel hata nedir?",
        "options": [
          "Grafik çizilmemesi",
          "Taraflı ve yetersiz örneklem seçilmesi",
          "Yüzde hesabının yanlış olması",
          "Sürekli veri kullanılması"
        ],
        "answer": 1,
        "hint": "Seçilen grup tüm okulu tarafsız temsil ediyor mu?",
        "explanation": "Sadece basketbol kursuna sorulduğu için örneklem taraflıdır."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Dikey ekseni 0 yerine 80’den başlayan bir sütun grafiğinde 82 ile 86 puanlık iki sınıf karşılaştırılıyor. Bu grafik okuyucuyu nasıl yanıltır?",
        "options": [
          "Farkı olduğundan küçük gösterir",
          "Küçük bir farkı çok büyük (3 katı gibi) gösterir",
          "Ortalamayı değiştirir",
          "Hiç yanıltmaz"
        ],
        "answer": 1,
        "hint": "82→2 birim, 86→6 birim yüksekliğinde çizilir!",
        "explanation": "Eksen 0’dan başlamadığı için 4 puanlık fark 3 katı gibi abartılı görünür."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "5 kişilik bir ofiste 4 kişi 20.000 TL, müdür 120.000 TL maaş alıyor. Ortalama 40.000 TL çıktığı için 'Çalışanlar ortalama 40.000 TL alıyor' demek neden eleştirilebilir?",
        "options": [
          "Uç değer (120.000 TL) ortalamayı şişirdiği için",
          "Kişi sayısı tek olduğu için",
          "Toplama yanlış olduğu için",
          "Eleştirilemez"
        ],
        "answer": 0,
        "hint": "4 kişinin 4’ü de 20.000 TL alıyor; 40.000 gerçeği yansıtmıyor!",
        "explanation": "Aşırı uç değer ortalamayı yukarı çekmiştir; ortanca (20.000 TL) daha gerçektir."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir dergi 'Yeni uygulamayı deneyenlerin %100’ü beğendi!' başlığı atıyor ama alt yazıda sadece 2 kişinin denediği yazıyor. Bu iddiaya en doğru istatistiksel itiraz hangisidir?",
        "options": [
          "Yüzde hesabı hatalıdır",
          "2 kişilik örneklem genelleme için çok küçüktür",
          "Veri süreklidir",
          "Daire grafiği gerekir"
        ],
        "answer": 1,
        "hint": "2 kişi istatistiksel güven oluşturur mu?",
        "explanation": "Örneklem büyüklüğü (n=2) güvenilir genelleme yapmak için yetersizdir."
      }
    ]
  },
  {
    "id": "7-rasyonel",
    "code": "KONU 8",
    "area": "Tam Sayılar, Rasyonel Sayılar, Oran-Orantı ve Yüzde",
    "shortTitle": "Rasyonel Sayı Problemleri",
    "title": "Rasyonel Sayılar ve İşlemler İçeren Gerçek Yaşam Problemleri",
    "outcome": "Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme",
    "accent": "#059669",
    "summary": [
      "Rasyonel sayılar (ℚ), paydası 0 olmamak şartıyla a/b biçiminde yazılabilen pozitif, negatif ve sıfır sayılarının tamamıdır.",
      "Toplama-çıkarmada paydalar eşitlenir; çarpmada pay×pay / payda×payda yapılır; bölmede birinci aynen yazılır, ikinci ters çevrilip çarpılır.",
      "İşaret kuralı: Aynı işaretli iki rasyonel sayının çarpımı ve bölümü POZİTİF (+), zıt işaretlilerin çarpımı ve bölümü NEGATİFTİR (−)."
    ],
    "formula": "(a/b) ÷ (c/d) = (a/b) × (d/c)   |   (-) × (-) = (+) ,  (-) × (+) = (-)",
    "rules": [
      "Çok adımlı kesir işlemlerinde işlem önceliği: Parantez → Çarpma/Bölme → Toplama/Çıkarma.",
      "Bölme yaparken tam sayılı kesirleri mutlaka önce bileşik kesre çevir.",
      "Sıcaklık düşüşü, deniz altı derinliği ve borç negatif (−) rasyonel sayılarla modellenir."
    ],
    "notes": [
      "İşaret hatası yapmamak için önce sonucun İŞARETİNİ belirle, sonra sayılarla işlem yap!",
      "Örn: (−2/3) ÷ (−4/9) → İşaret (+), (2/3)×(9/4) = +3/2."
    ],
    "workedExample": {
      "problem": "Hava sıcaklığı −3,5°C iken her saat 1,25°C artarsa 4 saat sonra sıcaklık kaç °C olur?",
      "steps": [
        "4 saatlik artış = 4 × 1,25 = +5°C.",
        "Yeni sıcaklık = −3,5 + 5 = +1,5°C."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"25\" y1=\"54\" x2=\"355\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <circle cx=\"80\" cy=\"54\" r=\"5\" fill=\"#dc2626\"/><text x=\"80\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">-3/2</text>\n  <circle cx=\"190\" cy=\"54\" r=\"5\" fill=\"#0f172a\"/><text x=\"190\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">0</text>\n  <circle cx=\"245\" cy=\"54\" r=\"5\" fill=\"#0284c7\"/><text x=\"245\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">+3/4</text>\n  <circle cx=\"310\" cy=\"54\" r=\"5\" fill=\"#059669\"/><text x=\"310\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">+2</text>\n  <text x=\"190\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#334155\">(-) × (-) = (+)  •  (-) × (+) = (-)  •  Bölmede ters çevir çarp!</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir uçağın dış sıcaklık sensörü yerden yükseldikçe her 1 km’de −6,5°C soğuma ölçüyor. Yer sıcaklığı +18°C iken 4 km yükseklikte sıcaklık kaç °C’dir?",
        "options": [
          "−8°C",
          "−6°C",
          "+8°C",
          "−10°C"
        ],
        "answer": 0,
        "hint": "4 × (−6,5) = −26°C. 18 + (−26)!",
        "explanation": "18 − 26 = −8°C.",
        "svg": "<svg viewBox=\"0 0 380 105\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"105\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"25\" y1=\"54\" x2=\"355\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <circle cx=\"80\" cy=\"54\" r=\"5\" fill=\"#dc2626\"/><text x=\"80\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">-3/2</text>\n  <circle cx=\"190\" cy=\"54\" r=\"5\" fill=\"#0f172a\"/><text x=\"190\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">0</text>\n  <circle cx=\"245\" cy=\"54\" r=\"5\" fill=\"#0284c7\"/><text x=\"245\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">+3/4</text>\n  <circle cx=\"310\" cy=\"54\" r=\"5\" fill=\"#059669\"/><text x=\"310\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">+2</text>\n  <text x=\"190\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#334155\">(-) × (-) = (+)  •  (-) × (+) = (-)  •  Bölmede ters çevir çarp!</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "(−3/4) + (5/6) − (1/2) işleminin sonucu kaçtır?",
        "options": [
          "−5/12",
          "−1/12",
          "+1/12",
          "+5/12"
        ],
        "answer": 0,
        "hint": "Paydaları 12’de eşitle: −9/12 + 10/12 − 6/12!",
        "explanation": "(−9 + 10 − 6)/12 = −5/12."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir pilot maaşının 1/3’ünü kiraya, kalanının 1/4’ünü faturalara ayırıyor. Geriye maaşının kaçta kaçı kalır?",
        "options": [
          "5/12",
          "1/2",
          "7/12",
          "2/3"
        ],
        "answer": 1,
        "hint": "Kira sonrası 2/3 kalır. Kalanın 1/4’ü = (2/3)×(1/4) = 1/6. 2/3 − 1/6!",
        "explanation": "2/3 − 1/6 = 4/6 − 1/6 = 3/6 = 1/2."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "(−2/5) ÷ (4/15) + 1/2 işleminin sonucu kaçtır?",
        "options": [
          "−2",
          "−1",
          "0",
          "+1"
        ],
        "answer": 1,
        "hint": "Önce bölme: (−2/5)×(15/4) = −3/2. Sonra + 1/2!",
        "explanation": "−3/2 + 1/2 = −2/2 = −1."
      }
    ]
  },
  {
    "id": "7-hacim-es",
    "code": "KONU 9",
    "area": "Alan, Hacim ve Daire",
    "shortTitle": "Eş Nesnelerle Hacim Yorumlama",
    "title": "Dikdörtgenler Prizmasının Hacmini Eş Nesnelerle Yorumlama",
    "outcome": "Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme",
    "accent": "#d97706",
    "summary": [
      "Bir dikdörtgenler prizmasının hacmini standart birim küpler yerine eş kibrit kutuları, eş kitaplar veya eş bloklar yardımıyla da yorumlayabiliriz.",
      "Bir kolinin tabanına sığan eş nesne sayısı × yükseklik boyunca üst üste dizilen kat sayısı = Toplam eş nesne sayısı.",
      "Kutu içindeki boşlukları önlemek için nesnelerin hangi yönde (yatay/dikey) yerleştirildiği de sonucu etkiler!"
    ],
    "formula": "Toplam Nesne = (Tabana Sığan Adet) × (Kat Sayısı)",
    "rules": [
      "Kutu hacmi ÷ nesne hacmi her zaman tam sığma garantisi vermez; ayrıtlar tek tek sığıyor mu bak!",
      "Aynı kutuya daha küçük eş nesnelerden daha fazla, daha büyüklerden daha az sığar (ters orantı)."
    ],
    "notes": [
      "Yeni nesil tuzak: 5×5×5 cm’lik kutuya 2×2×2 cm’lik küplerden 125÷8=15 tane DEĞİL, her ayrıta 2 tane sığdığı için 2×2×2 = 8 tane sığar!"
    ],
    "workedExample": {
      "problem": "Tabanına 12 eş kargo kutusu sığan bir uçak konteynerine üst üste 4 kat dizilebildiğine göre toplam kaç kutu sığar?",
      "steps": [
        "Taban adedi = 12, Kat sayısı = 4.",
        "Toplam = 12 × 4 = 48 eş kutu."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 360 145\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"360\" height=\"145\" rx=\"12\" fill=\"#f8fafc\"/>\n  <polygon points=\"85,48 215,48 255,24 125,24\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"85,48 215,48 215,112 85,112\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <polygon points=\"215,48 255,24 255,88 215,112\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">a (en)</text>\n  <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#0f766e\">b (boy)</text>\n  <text x=\"72\" y=\"84\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#b45309\">c (yük.)</text>\n  <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">6 Yüzey</text>\n  <text x=\"295\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">V = a·b·c</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "İç boyutları 10 cm × 10 cm × 10 cm olan bir kolinin içine ayrıtı 3 cm olan küplerden (kesmeden) EN FAZLA kaç tane sığar?",
        "options": [
          "27",
          "33",
          "36",
          "37"
        ],
        "answer": 0,
        "hint": "Her 10 cm’lik ayrıta en fazla 3 küp (3×3=9 cm) sığar! 3×3×3!",
        "explanation": "10 ÷ 3 = 3 (kalan 1 cm boşluk). 3 × 3 × 3 = 27 küp sığar."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir dolap 36 eş kitapla tam doluyor. Kitapların kalınlığı 2 katına çıkarılırsa aynı dolaba kaç kitap sığar?",
        "options": [
          "12",
          "18",
          "36",
          "72"
        ],
        "answer": 1,
        "hint": "Her kitap 2 kat yer kaplarsa adet yarıya iner.",
        "explanation": "36 ÷ 2 = 18 kitap."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Tabanına 4 sıra hâlinde her sırada 6 eş blok dizilen bir sandık toplam 5 kat yüksekliğindedir. Sandık kaç eş blokla tamamen dolar?",
        "options": [
          "96",
          "100",
          "120",
          "144"
        ],
        "answer": 2,
        "hint": "Taban = 4×6 = 24 blok. 5 kat = 24×5!",
        "explanation": "24 × 5 = 120 blok."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Eş şeker küpleriyle doldurulan bir kutuda 3 kat vardır ve her katta 15 küp vardır. Küplerin 12 tanesi çıkarılırsa kutuda kaç küp kalır?",
        "options": [
          "27",
          "30",
          "33",
          "35"
        ],
        "answer": 2,
        "hint": "Toplam = 3×15 = 45. 45 − 12!",
        "explanation": "45 − 12 = 33 küp."
      }
    ]
  }
];
