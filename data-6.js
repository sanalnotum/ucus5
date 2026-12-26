window.GRADE_UNITS = window.GRADE_UNITS || {};
window.GRADE_UNITS['6'] = [
  {
    "id": "6-ondalik",
    "code": "KONU 1",
    "area": "Bölünebilme, Kesirler, Ondalık Gösterim ve Yüzde",
    "shortTitle": "Ondalık Basamak Değerleri",
    "title": "Ondalık Gösterimlerin Basamak Değerlerini Kesirlerle Yorumlama",
    "outcome": "Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme",
    "accent": "#0284c7",
    "summary": [
      "Ondalık gösterimler, paydası 10, 100 veya 1000 olan kesirlerin virgüllü yazılışıdır. Virgülün sol tarafı tam kısmı, sağ tarafı ise ondalık (kesir) kısmı gösterir.",
      "Virgülden sonraki ilk basamak onda birler (1/10 = 0,1), ikinci basamak yüzde birler (1/100 = 0,01), üçüncü basamak ise binde birler (1/1000 = 0,001) basamağıdır.",
      "Bir ondalık gösterimi çözümlemek, her rakamı bulunduğu basamağın kesir veya ondalık değeriyle çarpıp toplamaktır."
    ],
    "formula": "ab,cde = 10a + b + c·(1/10) + d·(1/100) + e·(1/1000)",
    "rules": [
      "Ondalık kısmın en sağına eklenen sıfırlar sayının değerini değiştirmez (0,4 = 0,40 = 0,400).",
      "Kesri ondalık yapmak için paydayı genişleterek veya sadeleştirerek 10, 100 ya da 1000 yap.",
      "Karşılaştırma yaparken önce tam kısımlara, sonra sırasıyla onda birler, yüzde birler ve binde birler basamağına bak."
    ],
    "notes": [
      "Büyük tuzak: 0,5 ile 0,28 karşılaştırılırken 28 > 5 diye yanılma! 0,5 = 0,50 olduğu için 0,5 > 0,28’dir.",
      "4,085 sayısında 0 onda birler basamağındadır; 8’in basamak değeri 8/100 = 0,08’dir."
    ],
    "workedExample": {
      "problem": "Bir uçuş yakıt göstergesi 12,406 ton gösteriyor. Bu sayıyı kesirlerle çözümleyip 6 rakamının basamak değerini bulunuz.",
      "steps": [
        "Tam kısım: 12 = 10 + 2",
        "Ondalık kısım: 4/10 + 0/100 + 6/1000",
        "6 rakamı binde birler basamağındadır → Basamak değeri 6/1000 = 0,006 ton."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 390 130\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"390\" height=\"130\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"14\" y=\"16\" width=\"104\" height=\"30\" rx=\"6\" fill=\"#0f172a\"/><text x=\"66\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#fff\">TAM KISIM</text>\n  <rect x=\"128\" y=\"16\" width=\"248\" height=\"30\" rx=\"6\" fill=\"#0284c7\"/><text x=\"252\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#fff\">ONDALIK KISIM (KESİR DEĞERİ)</text>\n  <rect x=\"14\" y=\"52\" width=\"104\" height=\"44\" rx=\"6\" fill=\"#e2e8f0\"/><text x=\"66\" y=\"81\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"#0f172a\">14</text>\n  <text x=\"123\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"900\" fill=\"#dc2626\">,</text>\n  <rect x=\"128\" y=\"52\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"167\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#0369a1\">3</text><text x=\"167\" y=\"90\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0c4a6e\">3/10</text>\n  <rect x=\"213\" y=\"52\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#ccfbf1\" stroke=\"#0d9488\"/><text x=\"252\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#0f766e\">0</text><text x=\"252\" y=\"90\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#134e4a\">0/100</text>\n  <rect x=\"298\" y=\"52\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"337\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#b45309\">7</text><text x=\"337\" y=\"90\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#78350f\">7/1000</text>\n  <text x=\"195\" y=\"118\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">14,307 = 10 + 4 + 3/10 + 7/1000</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir pist uzunluğu ölçümünde cihaz 14,307 km değerini göstermiştir. Bu gösterimdeki 7 rakamının kesir cinsinden basamak değeri hangisidir?",
        "options": [
          "7/10",
          "7/100",
          "7/1000",
          "70/1000"
        ],
        "answer": 2,
        "hint": "Virgülden sonraki 3. basamak binde birlerdir.",
        "explanation": "7 rakamı binde birler basamağında olduğu için değeri 7/1000’dir.",
        "svg": "<svg viewBox=\"0 0 390 130\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"390\" height=\"130\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"14\" y=\"16\" width=\"104\" height=\"30\" rx=\"6\" fill=\"#0f172a\"/><text x=\"66\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#fff\">TAM KISIM</text>\n  <rect x=\"128\" y=\"16\" width=\"248\" height=\"30\" rx=\"6\" fill=\"#0284c7\"/><text x=\"252\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#fff\">ONDALIK KISIM (KESİR DEĞERİ)</text>\n  <rect x=\"14\" y=\"52\" width=\"104\" height=\"44\" rx=\"6\" fill=\"#e2e8f0\"/><text x=\"66\" y=\"81\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"#0f172a\">14</text>\n  <text x=\"123\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"900\" fill=\"#dc2626\">,</text>\n  <rect x=\"128\" y=\"52\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"167\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#0369a1\">3</text><text x=\"167\" y=\"90\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0c4a6e\">3/10</text>\n  <rect x=\"213\" y=\"52\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#ccfbf1\" stroke=\"#0d9488\"/><text x=\"252\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#0f766e\">0</text><text x=\"252\" y=\"90\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#134e4a\">0/100</text>\n  <rect x=\"298\" y=\"52\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"337\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#b45309\">7</text><text x=\"337\" y=\"90\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#78350f\">7/1000</text>\n  <text x=\"195\" y=\"118\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">14,307 = 10 + 4 + 3/10 + 7/1000</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "3×10 + 5×1 + 4×(1/10) + 9×(1/1000) şeklinde çözümlenmiş ondalık gösterim hangisidir?",
        "options": [
          "35,49",
          "35,409",
          "35,049",
          "305,409"
        ],
        "answer": 1,
        "hint": "Yüzde birler basamağı verilmediği için yerine 0 yaz!",
        "explanation": "Tam: 35 | Onda birler: 4 | Yüzde birler: 0 | Binde birler: 9 → 35,409."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Aşağıdaki yakıt miktarlarından hangisi en BÜYÜKTÜR?",
        "options": [
          "4,38 ton",
          "4,4 ton",
          "4,395 ton",
          "4,099 ton"
        ],
        "answer": 1,
        "hint": "Hepsini virgülden sonra 3 basamağa eşitle: 4,4 = 4,400!",
        "explanation": "4,400 > 4,395 > 4,380 > 4,099 olduğundan en büyüğü 4,4 tondur."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "7/25 kesrinin ondalık gösterimi aşağıdakilerden hangisidir?",
        "options": [
          "0,7",
          "0,28",
          "0,35",
          "0,725"
        ],
        "answer": 1,
        "hint": "Paydayı 100 yapmak için kesri 4 ile genişlet.",
        "explanation": "7/25 = (7×4)/(25×4) = 28/100 = 0,28."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir kargo paketinin kütlesi 6,08 kg’dır. Bu kütlenin tam sayılı kesir olarak en sade hâli aşağıdakilerden hangisidir?",
        "options": [
          "6 tam 4/5",
          "6 tam 2/25",
          "6 tam 8/10",
          "6 tam 4/25"
        ],
        "answer": 1,
        "hint": "6,08 = 6 tam 8/100; 8/100’ü 4 ile sadeleştir!",
        "explanation": "8/100 = 2/25 → 6 tam 2/25 kg."
      }
    ]
  },
  {
    "id": "6-kesir-bolme",
    "code": "KONU 2",
    "area": "Bölünebilme, Kesirler, Ondalık Gösterim ve Yüzde",
    "shortTitle": "Kesir ve Bölme İlişkisi",
    "title": "Kesir ve Bölme İşlemi Arasındaki İlişki",
    "outcome": "Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme",
    "accent": "#0d9488",
    "summary": [
      "Kesir çizgisi aslında bir bölme işaretidir: a/b kesri, a’nın b’ye bölünmesi (a ÷ b) anlamına gelir.",
      "Örneğin 5 özdeş pizza 4 arkadaş arasında eşit paylaştırıldığında her birine 5 ÷ 4 = 5/4 = 1 tam 1/4 pizza düşer.",
      "Payı paydaya bölerek herhangi bir kesrin tam sayılı veya ondalık değerini bulabilir, devirli ondalık gösterimleri keşfedebiliriz."
    ],
    "formula": "a ÷ b = a / b  (b ≠ 0)   |   Bölünen = Pay, Bölen = Payda",
    "rules": [
      "Payda (bölen) asla 0 olamaz.",
      "Pay, paydanın tam katıysa kesir bir doğal sayıya eşittir (örn: 18/6 = 18 ÷ 6 = 3).",
      "Bölme işlemi sonlanmıyorsa tekrar eden rakamın üzerine devir çizgisi konur (örn: 1 ÷ 3 = 0,333...)."
    ],
    "notes": [
      "Paylaştırma sorularında NEYİN paylaştırıldığı paya (üstte), KAÇ KİŞİYE/KABA paylaştırıldığı paydaya (altta) yazılır!",
      "Örn: 3 L suyu 5 şişeye böl → 3/5 L (5/3 değil!)."
    ],
    "workedExample": {
      "problem": "9 litrelik özel yakıt karışımı 12 küçük deney tüpüne eşit olarak doldurulacaktır. Her tüpe kaç litre karışım düşer?",
      "steps": [
        "Paylaştırılan: 9 L, Tüp sayısı: 12 → 9 ÷ 12 = 9/12.",
        "3 ile sadeleştirirsek 3/4 L (= 0,75 L) olur."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"18\" y=\"24\" width=\"136\" height=\"66\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"86\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#0369a1\">a ÷ b</text>\n  <text x=\"86\" y=\"75\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Bölünen ÷ Bölen</text>\n  <text x=\"190\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"#0d9488\">⇔</text>\n  <rect x=\"226\" y=\"24\" width=\"136\" height=\"66\" rx=\"12\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"294\" y=\"48\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0f766e\">a</text>\n  <line x1=\"274\" y1=\"56\" x2=\"314\" y2=\"56\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n  <text x=\"294\" y=\"75\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0f766e\">b</text>\n  <text x=\"190\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Örnek: 7 ekmeği 4 kişiye eşit paylaştırma = 7 ÷ 4 = 7/4 = 1,75</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "15 kg yardım paketi 6 aileye eşit olarak paylaştırılacaktır. Her aileye düşen miktarın ondalık karşılığı kaç kg’dır?",
        "options": [
          "2,2 kg",
          "2,5 kg",
          "2,6 kg",
          "3,5 kg"
        ],
        "answer": 1,
        "hint": "15 ÷ 6 bölmesini yap!",
        "explanation": "15/6 = 5/2 = 2,5 kg.",
        "svg": "<svg viewBox=\"0 0 380 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"18\" y=\"24\" width=\"136\" height=\"66\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"86\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#0369a1\">a ÷ b</text>\n  <text x=\"86\" y=\"75\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Bölünen ÷ Bölen</text>\n  <text x=\"190\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"#0d9488\">⇔</text>\n  <rect x=\"226\" y=\"24\" width=\"136\" height=\"66\" rx=\"12\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"294\" y=\"48\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0f766e\">a</text>\n  <line x1=\"274\" y1=\"56\" x2=\"314\" y2=\"56\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n  <text x=\"294\" y=\"75\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"900\" fill=\"#0f766e\">b</text>\n  <text x=\"190\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Örnek: 7 ekmeği 4 kişiye eşit paylaştırma = 7 ÷ 4 = 7/4 = 1,75</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "9/12 kesri aşağıdakilerden hangisine eşit DEĞİLDİR?",
        "options": [
          "9 ÷ 12",
          "3 ÷ 4",
          "0,75",
          "12 ÷ 9"
        ],
        "answer": 3,
        "hint": "Bölünen pay, bölen paydadır; yer değiştirirse değer değişir!",
        "explanation": "9/12 = 9 ÷ 12 = 3/4 = 0,75’tir; 12 ÷ 9 eşit değildir."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "3 metrelik kablo 8 eş parçaya kesiliyor. Bir parçanın uzunluğu kaç metredir?",
        "options": [
          "0,375 m",
          "0,38 m",
          "0,83 m",
          "2,66 m"
        ],
        "answer": 0,
        "hint": "3 ÷ 8 = 3/8. Paydayı 1000 yapmak için 125 ile genişlet!",
        "explanation": "3/8 = 375/1000 = 0,375 m."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "10 ÷ 3 işleminin sonucu hangi ondalık gösterimle ifade edilir?",
        "options": [
          "3,3",
          "3,333... (devirli)",
          "0,333...",
          "3,1"
        ],
        "answer": 1,
        "hint": "10’u 3’e bölerken 3 sürekli tekrar eder.",
        "explanation": "10 ÷ 3 = 3,333... devirli ondalık gösterimidir."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir bölme işleminde bölünen 14, bölen 5 ise elde edilen kesrin tam sayılı yazılışı ve ondalık karşılığı nedir?",
        "options": [
          "2 tam 4/5 ve 2,8",
          "2 tam 2/5 ve 2,4",
          "3 tam 1/5 ve 3,2",
          "2 tam 4/5 ve 2,4"
        ],
        "answer": 0,
        "hint": "14 ÷ 5 = 2 tam, kalan 4 → 2 tam 4/5.",
        "explanation": "2 tam 4/5 = 2 tam 8/10 = 2,8."
      }
    ]
  },
  {
    "id": "6-oy",
    "code": "KONU 3",
    "area": "Bölünebilme, Kesirler, Ondalık Gösterim ve Yüzde",
    "shortTitle": "Kesir, Ondalık & Yüzde Problemleri",
    "title": "Kesir, Ondalık ve Yüzde Gösterimleriyle Dört İşlem Problemleri",
    "outcome": "Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme",
    "accent": "#d97706",
    "summary": [
      "Gerçek yaşamda indirim, zam, KDV, yakıt tüketimi ve market alışverişi problemleri kesir, ondalık ve yüzde işlemlerini bir arada kullanır.",
      "Bir çokluğun %p’sini bulmak için çokluğu p ile çarpıp 100’e böleriz (veya 100’e bölüp p ile çarparız).",
      "Ondalık sayılarla toplama-çıkarma yaparken virgüller alt alta getirilir; çarpma işleminde virgül yokmuş gibi çarpılıp toplam ondalık basamak kadar virgül kaydırılır."
    ],
    "formula": "Çokluğun %p’si = (Sayı × p) ÷ 100   |   İndirimli Fiyat = Fiyat − İndirim",
    "rules": [
      "Pratik yüzde kesirleri: %50 = 1/2, %25 = 1/4, %20 = 1/5, %10 = 1/10, %75 = 3/4.",
      "Önce parantez ve çarpma/bölme, sonra toplama/çıkarma yapılır.",
      "Bir bütünün bir kesri harcanırsa kalan kısım (1 − harcanan kesir) ile bulunur."
    ],
    "notes": [
      "Zamlı fiyatta yüzde tutarı EKLENİR, indirimli fiyatta ÇIKARILIR!",
      "Ondalık bölmede hem bölüneni hem böleni 10, 100 ile genişleterek virgülden kurtulabilirsin (örn: 4,8 ÷ 0,6 = 48 ÷ 6 = 8)."
    ],
    "workedExample": {
      "problem": "Etiket fiyatı 800 TL olan bir pilot montuna %25 indirim yapılıyor. Montun yeni fiyatı kaç TL olur?",
      "steps": [
        "%25 = 1/4 olduğundan indirim = 800 ÷ 4 = 200 TL.",
        "Yeni fiyat = 800 − 200 = 600 TL."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 115\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"115\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"16\" y=\"20\" width=\"106\" height=\"64\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"69\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#1e40af\">3 / 4</text>\n  <text x=\"69\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Kesir</text>\n  <text x=\"134\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#64748b\">=</text>\n  <rect x=\"146\" y=\"20\" width=\"106\" height=\"64\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"199\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#166534\">0,75</text>\n  <text x=\"199\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#14532d\">Ondalık</text>\n  <text x=\"264\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#64748b\">=</text>\n  <rect x=\"276\" y=\"20\" width=\"88\" height=\"64\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"320\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#92400e\">%75</text>\n  <text x=\"320\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#78350f\">Yüzde</text>\n  <text x=\"190\" y=\"103\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">İpucu: %20 = 1/5 • %25 = 1/4 • %50 = 1/2 • %75 = 3/4</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "600 km’lik uçuş rotasının önce %40’ını, sonra kalan yolun 1/3’ünü tamamlayan bir pilotun varışa kaç km yolu kalmıştır?",
        "options": [
          "120 km",
          "180 km",
          "240 km",
          "360 km"
        ],
        "answer": 2,
        "hint": "Önce %40’ı (240 km) çıkar → 360 km kalır. Bunun 1/3’ü (120 km) daha gidilir!",
        "explanation": "İlk kısım = 240 km, kalan = 360 km. İkinci kısım = 360 ÷ 3 = 120 km. Kalan = 360 − 120 = 240 km.",
        "svg": "<svg viewBox=\"0 0 380 115\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"115\" rx=\"12\" fill=\"#f8fafc\"/>\n  <rect x=\"16\" y=\"20\" width=\"106\" height=\"64\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"69\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#1e40af\">3 / 4</text>\n  <text x=\"69\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Kesir</text>\n  <text x=\"134\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#64748b\">=</text>\n  <rect x=\"146\" y=\"20\" width=\"106\" height=\"64\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"199\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#166534\">0,75</text>\n  <text x=\"199\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#14532d\">Ondalık</text>\n  <text x=\"264\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#64748b\">=</text>\n  <rect x=\"276\" y=\"20\" width=\"88\" height=\"64\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"320\" y=\"47\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#92400e\">%75</text>\n  <text x=\"320\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#78350f\">Yüzde</text>\n  <text x=\"190\" y=\"103\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">İpucu: %20 = 1/5 • %25 = 1/4 • %50 = 1/2 • %75 = 3/4</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Litresi 42,5 TL olan yakıttan 12 litre alan bir ekip kasaya 600 TL verirse kaç TL para üstü alır?",
        "options": [
          "80 TL",
          "90 TL",
          "100 TL",
          "110 TL"
        ],
        "answer": 1,
        "hint": "42,5 × 12 = 510 TL. 600’den çıkar!",
        "explanation": "42,5 × 12 = 510 TL. Para üstü = 600 − 510 = 90 TL."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Etiket fiyatı 1.200 TL olan bir maket uçağa %15 indirim uygulanıyor. İndirimli satış fiyatı kaç TL’dir?",
        "options": [
          "1.020 TL",
          "1.050 TL",
          "1.080 TL",
          "1.120 TL"
        ],
        "answer": 0,
        "hint": "1200 × 15 ÷ 100 = 180 TL indirim.",
        "explanation": "İndirim = 180 TL → 1.200 − 180 = 1.020 TL."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir depodaki 7,2 litre yağ, her biri 0,45 litre alan şişelere tam olarak doldurulacaktır. Kaç şişe gerekir?",
        "options": [
          "12",
          "14",
          "16",
          "18"
        ],
        "answer": 2,
        "hint": "7,2 ÷ 0,45 = 720 ÷ 45!",
        "explanation": "720 ÷ 45 = 16 şişe."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir kargo uçağı yükünün 2/5’ini ilk şehre, %30’unu ikinci şehre indiriyor. Uçakta yükün yüzde kaçı kalmıştır?",
        "options": [
          "%20",
          "%25",
          "%30",
          "%35"
        ],
        "answer": 2,
        "hint": "2/5 = %40! Toplam indirilen %40 + %30 = %70.",
        "explanation": "2/5 = %40. İndirilen = %40 + %30 = %70. Kalan = %100 − %70 = %30."
      }
    ]
  },
  {
    "id": "6-uzunluk",
    "code": "KONU 4",
    "area": "Bölünebilme, Kesirler, Ondalık Gösterim ve Yüzde",
    "shortTitle": "Uzunluk Ölçme Birimleri",
    "title": "Standart Uzunluk Ölçme Birimlerini Değerlendirme",
    "outcome": "Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme",
    "accent": "#059669",
    "summary": [
      "Temel uzunluk ölçme birimi metredir (m). Merdivende aşağı (sağa: km → hm → dam → m → dm → cm → mm) her adımda 10 ile çarpılır; yukarı (sola) her adımda 10’a bölünür.",
      "Günlük yaşamda şehirler arası uzaklıklar km, oda/pist boyu m, defter/kalem cm, karınca veya tel kalınlığı mm ile ifade edilir.",
      "Farklı birimlerde verilen uzunlukları toplamak, çıkarmak veya karşılaştırmak için önce hepsini AYNI birime çeviririz."
    ],
    "formula": "1 km = 1.000 m   |   1 m = 100 cm = 1.000 mm   |   1 cm = 10 mm",
    "rules": [
      "Büyük birimden küçük birime geçerken sayı büyür (virgül sağa kayar veya 0 eklenir).",
      "Küçük birimden büyük birime geçerken sayı küçülür (virgül sola kayar).",
      "Birim seçimi bağlama uygun olmalıdır (örneğin bir uçağın kanat açıklığı mm değil metre ile ölçülür)."
    ],
    "notes": [
      "En sık hata: 1 km = 100 m sanmak! 1 km tam 1.000 metredir (3 basamak!).",
      "Ondalık sayıyı 100 ile çarparken virgülü 2 basamak sağa kaydır: 2,4 m = 240 cm."
    ],
    "workedExample": {
      "problem": "Bir pistin uzunluğu 2,4 km, uzatma çalışması ise 350 m’dir. Pistin toplam uzunluğu kaç metredir?",
      "steps": [
        "2,4 km = 2,4 × 1000 = 2.400 m.",
        "Toplam = 2.400 + 350 = 2.750 m."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 390 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"390\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <g font-family=\"sans-serif\" font-weight=\"800\" font-size=\"12\" text-anchor=\"middle\">\n    <rect x=\"14\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#0284c7\"/><text x=\"37\" y=\"54\" fill=\"#fff\">km</text>\n    <rect x=\"66\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#0ea5e9\"/><text x=\"89\" y=\"54\" fill=\"#fff\">hm</text>\n    <rect x=\"118\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#38bdf8\"/><text x=\"141\" y=\"54\" fill=\"#0f172a\">dam</text>\n    <rect x=\"170\" y=\"30\" width=\"50\" height=\"40\" rx=\"8\" fill=\"#0d9488\"/><text x=\"195\" y=\"55\" fill=\"#fff\" font-size=\"14\">m</text>\n    <rect x=\"226\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#34d399\"/><text x=\"249\" y=\"54\" fill=\"#064e3b\">dm</text>\n    <rect x=\"278\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#f59e0b\"/><text x=\"301\" y=\"54\" fill=\"#fff\">cm</text>\n    <rect x=\"330\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#dc2626\"/><text x=\"353\" y=\"54\" fill=\"#fff\">mm</text>\n  </g>\n  <text x=\"195\" y=\"22\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0369a1\">Sağa her adımda × 10  →</text>\n  <text x=\"195\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\">←  Sola her adımda ÷ 10</text>\n  <text x=\"195\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#475569\">1 km = 1000 m  •  1 m = 100 cm  •  1 cm = 10 mm</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "1,85 km uzunluğundaki bir koşu parkurunun 650 metresini koşan bir sporcunun bitişe kaç METRE yolu kalmıştır?",
        "options": [
          "1.100 m",
          "1.200 m",
          "1.250 m",
          "1.300 m"
        ],
        "answer": 1,
        "hint": "1,85 km = 1.850 m. 650’yi çıkar!",
        "explanation": "1.850 − 650 = 1.200 m.",
        "svg": "<svg viewBox=\"0 0 390 120\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"390\" height=\"120\" rx=\"12\" fill=\"#f8fafc\"/>\n  <g font-family=\"sans-serif\" font-weight=\"800\" font-size=\"12\" text-anchor=\"middle\">\n    <rect x=\"14\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#0284c7\"/><text x=\"37\" y=\"54\" fill=\"#fff\">km</text>\n    <rect x=\"66\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#0ea5e9\"/><text x=\"89\" y=\"54\" fill=\"#fff\">hm</text>\n    <rect x=\"118\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#38bdf8\"/><text x=\"141\" y=\"54\" fill=\"#0f172a\">dam</text>\n    <rect x=\"170\" y=\"30\" width=\"50\" height=\"40\" rx=\"8\" fill=\"#0d9488\"/><text x=\"195\" y=\"55\" fill=\"#fff\" font-size=\"14\">m</text>\n    <rect x=\"226\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#34d399\"/><text x=\"249\" y=\"54\" fill=\"#064e3b\">dm</text>\n    <rect x=\"278\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#f59e0b\"/><text x=\"301\" y=\"54\" fill=\"#fff\">cm</text>\n    <rect x=\"330\" y=\"34\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#dc2626\"/><text x=\"353\" y=\"54\" fill=\"#fff\">mm</text>\n  </g>\n  <text x=\"195\" y=\"22\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0369a1\">Sağa her adımda × 10  →</text>\n  <text x=\"195\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\">←  Sola her adımda ÷ 10</text>\n  <text x=\"195\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#475569\">1 km = 1000 m  •  1 m = 100 cm  •  1 cm = 10 mm</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "3,6 m uzunluğundaki bir şerit, her biri 45 cm olan eş parçalara kesilecektir. Kaç parça elde edilir?",
        "options": [
          "6",
          "8",
          "9",
          "10"
        ],
        "answer": 1,
        "hint": "3,6 m = 360 cm → 360 ÷ 45!",
        "explanation": "360 ÷ 45 = 8 parça."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "420 mm + 18 cm + 0,5 m işleminin sonucu kaç SANTİMETREDİR?",
        "options": [
          "110 cm",
          "120 cm",
          "65 cm",
          "105 cm"
        ],
        "answer": 0,
        "hint": "420 mm = 42 cm, 0,5 m = 50 cm → 42 + 18 + 50!",
        "explanation": "42 + 18 + 50 = 110 cm."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir cep telefonunun kalınlığını ifade etmek için en uygun uzunluk ölçme birimi hangisidir?",
        "options": [
          "Kilometre (km)",
          "Metre (m)",
          "Milimetre (mm)",
          "Hektometre (hm)"
        ],
        "answer": 2,
        "hint": "Çok ince nesneler mm ile ölçülür.",
        "explanation": "Telefon kalınlığı yaklaşık 7–8 mm’dir → Milimetre."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Her adımının uzunluğu 65 cm olan Kerem 200 adım yürüdüğünde kaç METRE ilerlemiş olur?",
        "options": [
          "13 m",
          "130 m",
          "1.300 m",
          "650 m"
        ],
        "answer": 1,
        "hint": "65 × 200 = 13.000 cm → 100’e böl!",
        "explanation": "13.000 cm ÷ 100 = 130 m."
      }
    ]
  },
  {
    "id": "6-veri",
    "code": "KONU 5",
    "area": "Veri Analizi: Grafikler, Ortalama ve Ortanca",
    "shortTitle": "Veri Analizi, Ortalama & Ortanca",
    "title": "Kategorik veya Nicel (Kesikli) Veri ile Çalışma ve Karar Verme",
    "outcome": "Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme",
    "accent": "#7c3aed",
    "summary": [
      "Veriler ikiye ayrılır: Sayısal olmayan sınıflandırmalar KATEGORİK veri (sevilen renk, şehir), sayılabilen tam sayı değerleri NİCEL (KESİKLİ) veri (kardeş sayısı, uçuş adedi) olarak adlandırılır.",
      "Aritmetik Ortalama = Verilerin Toplamı ÷ Veri Sayısı. Ortanca (Medyan) ise veriler küçükten büyüğe sıralandığında tam ortada kalan değerdir.",
      "Açıklık = En Büyük Değer − En Küçük Değer. Açıklık ne kadar küçükse veriler o kadar tutarlı (birbirine yakın) demektir!"
    ],
    "formula": "Ortalama = Toplam ÷ Adet   |   Açıklık = En Büyük − En Küçük",
    "rules": [
      "Ortanca bulunurken veriler MUTLAKA küçükten büyüğe sıralanır.",
      "Veri sayısı çiftse ortadaki İKİ sayının ortalaması ortancayı verir.",
      "Aşırı büyük veya küçük (uç) değerler varsa ortanca, aritmetik ortalamadan daha güvenilir temsil sağlar."
    ],
    "notes": [
      "Karar verme sorularında: Ortalaması yüksek VE açıklığı küçük (istikrarlı) olan sporcu/pilot daha güvenilirdir!",
      "Sıralamayı unutursan ortancayı yanlış bulursun."
    ],
    "workedExample": {
      "problem": "Bir pilotun 5 uçuşta vurduğu hedef sayıları: 8, 14, 10, 12, 16. Ortalama ve ortancayı bulunuz.",
      "steps": [
        "Sıralama: 8, 10, 12, 14, 16 → Tam ortadaki değer Ortanca = 12.",
        "Toplam = 60, Ortalama = 60 ÷ 5 = 12."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 370 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"370\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"42\" y1=\"100\" x2=\"345\" y2=\"100\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"42\" y1=\"18\" x2=\"42\" y2=\"100\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <rect x=\"65\" y=\"56\" width=\"42\" height=\"44\" rx=\"4\" fill=\"#38bdf8\"/><text x=\"86\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\">12</text><text x=\"86\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Pzt</text>\n  <rect x=\"130\" y=\"34\" width=\"42\" height=\"66\" rx=\"4\" fill=\"#2dd4bf\"/><text x=\"151\" y=\"28\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f766e\">18</text><text x=\"151\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Sal</text>\n  <rect x=\"195\" y=\"48\" width=\"42\" height=\"52\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"216\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\">14</text><text x=\"216\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Çar</text>\n  <rect x=\"260\" y=\"26\" width=\"42\" height=\"74\" rx=\"4\" fill=\"#8b5cf6\"/><text x=\"281\" y=\"20\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">20</text><text x=\"281\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Per</text>\n  <text x=\"195\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">Ortalama = (12+18+14+20) ÷ 4 = 16  •  Ortanca (12,14,18,20) = 16</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Grafikte 4 günlük uçuş sayıları 12, 18, 14 ve 20 olarak verilmiştir. 5. gün kaç uçuş yapılırsa 5 günlük ortalama 17 olur?",
        "options": [
          "19",
          "21",
          "23",
          "25"
        ],
        "answer": 1,
        "hint": "5 günlük toplam 17 × 5 = 85 olmalı! İlk 4 gün toplamı 64.",
        "explanation": "85 − 64 = 21 uçuş.",
        "svg": "<svg viewBox=\"0 0 370 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"370\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/>\n  <line x1=\"42\" y1=\"100\" x2=\"345\" y2=\"100\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"42\" y1=\"18\" x2=\"42\" y2=\"100\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <rect x=\"65\" y=\"56\" width=\"42\" height=\"44\" rx=\"4\" fill=\"#38bdf8\"/><text x=\"86\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\">12</text><text x=\"86\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Pzt</text>\n  <rect x=\"130\" y=\"34\" width=\"42\" height=\"66\" rx=\"4\" fill=\"#2dd4bf\"/><text x=\"151\" y=\"28\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f766e\">18</text><text x=\"151\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Sal</text>\n  <rect x=\"195\" y=\"48\" width=\"42\" height=\"52\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"216\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\">14</text><text x=\"216\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Çar</text>\n  <rect x=\"260\" y=\"26\" width=\"42\" height=\"74\" rx=\"4\" fill=\"#8b5cf6\"/><text x=\"281\" y=\"20\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">20</text><text x=\"281\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Per</text>\n  <text x=\"195\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">Ortalama = (12+18+14+20) ÷ 4 = 16  •  Ortanca (12,14,18,20) = 16</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "9, 4, 15, 7, 11, 20 veri grubunun ORTANCASI (medyanı) kaçtır?",
        "options": [
          "9",
          "10",
          "11",
          "12"
        ],
        "answer": 1,
        "hint": "Sırala: 4, 7, 9, 11, 15, 20. Ortadaki 9 ve 11’in ortalaması!",
        "explanation": "(9 + 11) ÷ 2 = 10."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "İki pilotun 4 sınav ortalaması da 85 puandır. Ali’nin açıklığı 6, Berk’in açıklığı 28 olduğuna göre daha İSTİKRARLI olan kimdir?",
        "options": [
          "Ali, çünkü açıklığı küçüktür",
          "Berk, çünkü açıklığı büyüktür",
          "İkisi aynıdır",
          "Karar verilemez"
        ],
        "answer": 0,
        "hint": "Açıklık küçükse notlar birbirine çok yakındır.",
        "explanation": "Ali’nin açıklığı 6 olduğu için performansı daha istikrarlıdır."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Aşağıdakilerden hangisi KATEGORİK (nitel) veriye örnektir?",
        "options": [
          "Bir sınıftaki öğrenci sayısı",
          "Haftalık çözülen soru sayısı",
          "Öğrencilerin en sevdiği spor dalı",
          "Bir ailenin aylık kitap sayısı"
        ],
        "answer": 2,
        "hint": "Sayısal ölçüm olmayan sözel kategori hangisi?",
        "explanation": "En sevilen spor dalı kategorik veridir."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir veri grubunda 4, 6, 8, 10, 62 sayıları vardır. Uç değer (62) nedeniyle bu grubu en iyi temsil eden ölçüt hangisidir ve değeri kaçtır?",
        "options": [
          "Ortalama = 18",
          "Ortanca = 8",
          "Açıklık = 58",
          "Ortalama = 8"
        ],
        "answer": 1,
        "hint": "62 aşırı uç değer olduğu için ortalamayı yukarı çeker; ortanca etkilenmez!",
        "explanation": "Sıralı grubun ortancası 8’dir ve uç değerden etkilenmediği için en iyi temsilcidir."
      }
    ]
  },
  {
    "id": "6-olasilik",
    "code": "KONU 6",
    "area": "Olasılık",
    "shortTitle": "Gözleme Dayalı Olasılık",
    "title": "Bir Olayın Olasılığını Gözleme Dayalı Tahmin Etme",
    "outcome": "Bir olayın olasılığını gözleme dayalı tahmin edebilme",
    "accent": "#e11d48",
    "summary": [
      "Bir olayın gerçekleşme şansını 0 (imkânsız) ile 1 (kesin) arasında bir sayı veya %0–%100 arası yüzdeyle ifade ederiz.",
      "Gözleme dayalı (deneysel) olasılıkta bir deneyi çok kez tekrarlarız: Deneysel Olasılık = İstenen Olayın Gerçekleşme Sayısı ÷ Toplam Deneme Sayısı.",
      "Deneme sayısı arttıkça gözleme dayalı olasılık tahmini, gerçek (teorik) olasılık değerine gittikçe daha çok yaklaşır."
    ],
    "formula": "Deneysel Olasılık = İstenen Çıktı Sayısı ÷ Toplam Deneme   |   0 ≤ P ≤ 1",
    "rules": [
      "İmkânsız olayın olasılığı 0, kesin olayın olasılığı 1’dir.",
      "Olasılık değeri asla 1’den büyük (örneğin 5/4) veya negatif olamaz!",
      "Daha fazla sayıda tekrar edilen gözlem daha güvenilir tahmin verir."
    ],
    "notes": [
      "Madeni para 5 kez üst üste tura gelse bile 6. atışta yazı ve tura gelme olasılıkları yine eşittir!",
      "Gözlem tablosundaki frekansları toplayıp toplam deneme sayısını bulmayı unutma."
    ],
    "workedExample": {
      "problem": "Bir basketbolcu antrenmanda attığı 40 serbest atışın 28’ini sayı yapmıştır. Bir sonraki atışı sayı yapma olasılığının gözleme dayalı tahmini nedir?",
      "steps": [
        "28 / 40 kesrini 4 ile sadeleştir: 7/10.",
        "Ondalık 0,7 veya yüzde %70 olarak tahmin edilir."
      ]
    },
    "diagramSvg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <defs><linearGradient id=\"probBar\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#ef4444\"/><stop offset=\"50%\" stop-color=\"#f59e0b\"/><stop offset=\"100%\" stop-color=\"#10b981\"/></linearGradient></defs>\n  <rect x=\"30\" y=\"38\" width=\"320\" height=\"18\" rx=\"9\" fill=\"url(#probBar)\"/>\n  <circle cx=\"30\" cy=\"47\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"190\" cy=\"47\" r=\"7\" fill=\"#d97706\"/><circle cx=\"350\" cy=\"47\" r=\"7\" fill=\"#059669\"/>\n  <text x=\"30\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#dc2626\">0</text>\n  <text x=\"190\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#b45309\">1/2 (%50)</text>\n  <text x=\"350\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#059669\">1 (%100)</text>\n  <text x=\"30\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#7f1d1d\">İmkânsız</text>\n  <text x=\"190\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78350f\">Eşit Şanslı</text>\n  <text x=\"350\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#065f46\">Kesin Olay</text>\n  <text x=\"190\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Deneysel Olasılık = İstenen Çıktı Sayısı ÷ Toplam Deneme Sayısı</text>\n</svg>",
    "questions": [
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Bir torbadan renkleri bilinmeyen toplar çekilip geri atılıyor. 50 denemede 35 kez mavi, 15 kez sarı top çekildiğine göre torbada hangi renkten daha fazla olduğu tahmin edilir?",
        "options": [
          "Sarı daha fazladır",
          "Mavi daha fazladır",
          "Eşit sayıdadır",
          "Hiç sarı yoktur"
        ],
        "answer": 1,
        "hint": "35 > 15 gözlemine dayanarak tahmin yap.",
        "explanation": "Mavi çok daha sık çekildiği için torbada mavi topun daha fazla olduğu tahmin edilir.",
        "svg": "<svg viewBox=\"0 0 380 110\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect width=\"380\" height=\"110\" rx=\"12\" fill=\"#f8fafc\"/>\n  <defs><linearGradient id=\"probBar\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#ef4444\"/><stop offset=\"50%\" stop-color=\"#f59e0b\"/><stop offset=\"100%\" stop-color=\"#10b981\"/></linearGradient></defs>\n  <rect x=\"30\" y=\"38\" width=\"320\" height=\"18\" rx=\"9\" fill=\"url(#probBar)\"/>\n  <circle cx=\"30\" cy=\"47\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"190\" cy=\"47\" r=\"7\" fill=\"#d97706\"/><circle cx=\"350\" cy=\"47\" r=\"7\" fill=\"#059669\"/>\n  <text x=\"30\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#dc2626\">0</text>\n  <text x=\"190\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#b45309\">1/2 (%50)</text>\n  <text x=\"350\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#059669\">1 (%100)</text>\n  <text x=\"30\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#7f1d1d\">İmkânsız</text>\n  <text x=\"190\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78350f\">Eşit Şanslı</text>\n  <text x=\"350\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#065f46\">Kesin Olay</text>\n  <text x=\"190\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Deneysel Olasılık = İstenen Çıktı Sayısı ÷ Toplam Deneme Sayısı</text>\n</svg>"
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Bir hava istasyonu son 25 günde 15 gün rüzgârlı hava gözlemlemiştir. Yarın havanın rüzgârlı olma olasılığının deneysel tahmini yüzde kaçtır?",
        "options": [
          "%40",
          "%50",
          "%60",
          "%75"
        ],
        "answer": 2,
        "hint": "15 / 25 kesrini 4 ile genişlet!",
        "explanation": "15/25 = 60/100 = %60."
      },
      {
        "type": "mcq",
        "level": "Orta",
        "prompt": "Aşağıdaki sayılardan hangisi bir olayın olasılık değeri OLAMAZ?",
        "options": [
          "0",
          "0,65",
          "4/5",
          "6/5"
        ],
        "answer": 3,
        "hint": "Olasılık en fazla 1 olabilir!",
        "explanation": "6/5 = 1,2 > 1 olduğu için olasılık değeri olamaz."
      },
      {
        "type": "mcq",
        "level": "Yeni Nesil",
        "prompt": "Hilesiz bir madeni parayı Ali 10 kez, Zeynep 500 kez atarak tura gelme oranını hesaplıyor. Kimin sonucunun %50’ye daha yakın olması beklenir?",
        "options": [
          "Ali’nin (daha az deneme)",
          "Zeynep’in (daha çok deneme)",
          "Kesinlikle ikisi de %50 çıkar",
          "Tahmin edilemez"
        ],
        "answer": 1,
        "hint": "Büyük sayılar yasası: Deneme arttıkça gerçek değere yaklaşılır.",
        "explanation": "Zeynep 500 deneme yaptığı için tahmini %50’ye daha yakın olur."
      },
      {
        "type": "mcq",
        "level": "Zor",
        "prompt": "Bir hedef tahtasına 80 ok atan bir sporcu 60 kez hedefi vurmuştur. Bu gözleme göre hedefi VURAMAMA olasılığının tahmini nedir?",
        "options": [
          "1/4 (%25)",
          "3/4 (%75)",
          "1/3",
          "2/5"
        ],
        "answer": 0,
        "hint": "Vuramama sayısı = 80 − 60 = 20. 20 / 80 = ?",
        "explanation": "20/80 = 1/4 = %25."
      }
    ]
  }
];
