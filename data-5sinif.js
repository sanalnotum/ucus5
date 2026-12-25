window.FLIGHT_DATA = {
  "credit": "Hazırlayan: Yıldıray Hoca — Yıldıray Hoca'nın Matematik Stüdyosu",
  "aircrafts": [
    {
      "id": "kartal",
      "name": "Kartal-F5 Eğitim Jeti",
      "role": "Dengeli Jet",
      "engineType": "jet",
      "desc": "Çevik dönüşler, dengeli hız ve standart yakıt tüketimi. Her görev için ideal.",
      "colorPrimary": "#38bdf8",
      "colorSecondary": "#0284c7",
      "colorAccent": "#f8fafc",
      "speed": 3.4,
      "fuelBurn": 0.028,
      "handling": 0.085,
      "lockRange": 230,
      "pickupRadius": 46,
      "stats": {
        "Hız": 80,
        "Yakıt": 75,
        "Manevra": 88,
        "Radar": 82
      },
      "svg": "<svg viewBox=\"0 0 120 90\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M60 8 L70 30 L110 50 L108 60 L69 52 L67 74 L82 82 L80 87 L60 81 L40 87 L38 82 L53 74 L51 52 L12 60 L10 50 L50 30 Z\" fill=\"#38bdf8\" stroke=\"#e0f2fe\" stroke-width=\"2\"/><ellipse cx=\"60\" cy=\"30\" rx=\"5.5\" ry=\"11\" fill=\"#0c4a6e\" stroke=\"#7dd3fc\" stroke-width=\"1.5\"/></svg>"
    },
    {
      "id": "anadolu",
      "name": "Anadolu-C130 Kargo",
      "role": "Uzun Menzilli Pervaneli",
      "engineType": "prop",
      "desc": "Çift pervaneli ağır gövde. Çok yavaş yakıt yakar; uzun rotalar ve ikmal görevleri için biçilmiş kaftan.",
      "colorPrimary": "#34d399",
      "colorSecondary": "#059669",
      "colorAccent": "#fbbf24",
      "speed": 2.75,
      "fuelBurn": 0.017,
      "handling": 0.068,
      "lockRange": 210,
      "pickupRadius": 58,
      "stats": {
        "Hız": 62,
        "Yakıt": 98,
        "Manevra": 70,
        "Radar": 76
      },
      "svg": "<svg viewBox=\"0 0 120 90\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"34\" width=\"100\" height=\"14\" rx=\"5\" fill=\"#34d399\" stroke=\"#d1fae5\" stroke-width=\"2\"/><path d=\"M52 12 Q60 4 68 12 L70 72 L86 80 L84 86 L60 80 L36 86 L34 80 L50 72 Z\" fill=\"#10b981\" stroke=\"#ecfdf5\" stroke-width=\"2\"/><rect x=\"30\" y=\"29\" width=\"8\" height=\"16\" rx=\"2\" fill=\"#f59e0b\"/><rect x=\"82\" y=\"29\" width=\"8\" height=\"16\" rx=\"2\" fill=\"#f59e0b\"/><ellipse cx=\"60\" cy=\"22\" rx=\"6\" ry=\"7\" fill=\"#064e3b\"/></svg>"
    },
    {
      "id": "simsek",
      "name": "Şimşek-X20 Önleyici",
      "role": "Süpersonik Delta Jet",
      "engineType": "supersonic",
      "desc": "Yüksek hız ve uzun menzilli hedef kilitleme radarı. Hedef imha görevlerinin yıldızı!",
      "colorPrimary": "#2dd4bf",
      "colorSecondary": "#0f766e",
      "colorAccent": "#fbbf24",
      "speed": 4.05,
      "fuelBurn": 0.036,
      "handling": 0.095,
      "lockRange": 295,
      "pickupRadius": 44,
      "stats": {
        "Hız": 98,
        "Yakıt": 62,
        "Manevra": 95,
        "Radar": 98
      },
      "svg": "<svg viewBox=\"0 0 120 90\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M60 5 L72 34 L112 68 L104 74 L68 62 L65 82 L75 87 L60 83 L45 87 L55 82 L52 62 L16 74 L8 68 L48 34 Z\" fill=\"#14b8a6\" stroke=\"#99f6e4\" stroke-width=\"2\"/><ellipse cx=\"60\" cy=\"32\" rx=\"4.5\" ry=\"12\" fill=\"#0f172a\" stroke=\"#5eead4\" stroke-width=\"1.5\"/></svg>"
    },
    {
      "id": "kizil",
      "name": "Kızıl-Yıldız Keşif",
      "role": "Turboprop İkmal & Keşif",
      "engineType": "turboprop",
      "desc": "Geniş yakıt çekim alanı ve kararlı uçuş hattı. Yakıt bidonlarını kolayca toplar.",
      "colorPrimary": "#fb7185",
      "colorSecondary": "#be123c",
      "colorAccent": "#fef08a",
      "speed": 3.15,
      "fuelBurn": 0.023,
      "handling": 0.082,
      "lockRange": 245,
      "pickupRadius": 72,
      "stats": {
        "Hız": 74,
        "Yakıt": 86,
        "Manevra": 84,
        "Radar": 90
      },
      "svg": "<svg viewBox=\"0 0 120 90\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M60 10 L68 28 L108 42 L106 50 L68 46 L66 72 L84 80 L82 86 L60 80 L38 86 L36 80 L54 72 L52 46 L14 50 L12 42 L52 28 Z\" fill=\"#f43f5e\" stroke=\"#ffe4e6\" stroke-width=\"2\"/><ellipse cx=\"60\" cy=\"28\" rx=\"5\" ry=\"9\" fill=\"#881337\" stroke=\"#fda4af\" stroke-width=\"1.5\"/></svg>"
    }
  ],
  "maps": [
    {
      "id": "marmara",
      "name": "Marmara & Boğazlar",
      "subtitle": "Deniz geçişi, adalar ve yoğun hava trafiği",
      "theme": {
        "water": "#0c3559",
        "shallow": "#14537a",
        "land": "#2f6b47",
        "hill": "#3e8255",
        "peak": "#579b68",
        "sand": "#c4b181",
        "grid": "rgba(125, 211, 252, 0.10)"
      },
      "seed": 101,
      "airports": [
        {
          "code": "IST",
          "name": "İstanbul Havalimanı",
          "x": 0.14,
          "y": 0.25
        },
        {
          "code": "SAW",
          "name": "Sabiha Gökçen",
          "x": 0.34,
          "y": 0.32
        },
        {
          "code": "YEI",
          "name": "Bursa Yenişehir",
          "x": 0.56,
          "y": 0.68
        },
        {
          "code": "CKZ",
          "name": "Çanakkale",
          "x": 0.18,
          "y": 0.78
        },
        {
          "code": "TEQ",
          "name": "Tekirdağ Çorlu",
          "x": 0.84,
          "y": 0.28
        },
        {
          "code": "EDO",
          "name": "Balıkesir Körfez",
          "x": 0.86,
          "y": 0.76
        }
      ]
    },
    {
      "id": "ege",
      "name": "Ege Kıyıları & Koylar",
      "subtitle": "Turkuaz körfezler, rüzgârlı yarımadalar",
      "theme": {
        "water": "#0b4661",
        "shallow": "#157a8c",
        "land": "#4a7846",
        "hill": "#688c4e",
        "peak": "#88a363",
        "sand": "#dcc68c",
        "grid": "rgba(45, 212, 191, 0.11)"
      },
      "seed": 207,
      "airports": [
        {
          "code": "ADB",
          "name": "İzmir A. Menderes",
          "x": 0.16,
          "y": 0.26
        },
        {
          "code": "BJV",
          "name": "Bodrum-Milas",
          "x": 0.22,
          "y": 0.76
        },
        {
          "code": "DLM",
          "name": "Dalaman",
          "x": 0.82,
          "y": 0.78
        },
        {
          "code": "CII",
          "name": "Aydın Çıldır",
          "x": 0.54,
          "y": 0.48
        },
        {
          "code": "KZR",
          "name": "Zafer / Kütahya",
          "x": 0.84,
          "y": 0.22
        }
      ]
    },
    {
      "id": "akdeniz",
      "name": "Akdeniz & Toroslar",
      "subtitle": "Derin mavi deniz ve yüksek Toros geçitleri",
      "theme": {
        "water": "#082b52",
        "shallow": "#114d82",
        "land": "#3f6342",
        "hill": "#5c7550",
        "peak": "#8a9685",
        "sand": "#d6be86",
        "grid": "rgba(96, 165, 250, 0.10)"
      },
      "seed": 313,
      "airports": [
        {
          "code": "AYT",
          "name": "Antalya",
          "x": 0.15,
          "y": 0.64
        },
        {
          "code": "GZP",
          "name": "Gazipaşa-Alanya",
          "x": 0.42,
          "y": 0.78
        },
        {
          "code": "COV",
          "name": "Çukurova / Mersin",
          "x": 0.68,
          "y": 0.46
        },
        {
          "code": "ADA",
          "name": "Adana",
          "x": 0.85,
          "y": 0.28
        },
        {
          "code": "HTY",
          "name": "Hatay",
          "x": 0.86,
          "y": 0.76
        }
      ]
    },
    {
      "id": "anadolu",
      "name": "Anadolu & Kapadokya",
      "subtitle": "Kızıl vadiler, yüksek plato ve tuz gölleri",
      "theme": {
        "water": "#1e5b73",
        "shallow": "#358096",
        "land": "#8c6b43",
        "hill": "#a67d4f",
        "peak": "#c79a6b",
        "sand": "#dfc496",
        "grid": "rgba(251, 191, 36, 0.10)"
      },
      "seed": 419,
      "airports": [
        {
          "code": "ESB",
          "name": "Ankara Esenboğa",
          "x": 0.16,
          "y": 0.24
        },
        {
          "code": "NAV",
          "name": "Nevşehir Kapadokya",
          "x": 0.54,
          "y": 0.56
        },
        {
          "code": "ASR",
          "name": "Kayseri Erkilet",
          "x": 0.85,
          "y": 0.34
        },
        {
          "code": "KYA",
          "name": "Konya",
          "x": 0.24,
          "y": 0.78
        },
        {
          "code": "AOE",
          "name": "Eskişehir",
          "x": 0.82,
          "y": 0.78
        }
      ]
    }
  ],
  "missionTypes": [
    {
      "id": "yazili",
      "name": "Büyük 2. Yazılı Simülasyonu",
      "badge": "ÖNERİLEN",
      "desc": "7 kazanımın tamamını kapsar! Rota kapıları, hedefler ve yakıt depolarıyla eksiksiz yazılı provası.",
      "startFuel": 85,
      "waypoints": 3,
      "targets": 5,
      "depots": 2,
      "canisters": 5
    },
    {
      "id": "hedef",
      "name": "Hedef İmha Operasyonu",
      "badge": "AKSİYON",
      "desc": "Hava sahasındaki radar hedeflerine kilitlen, füze ile vur ve her isabette kazanım sorusu çöz!",
      "startFuel": 95,
      "waypoints": 2,
      "targets": 6,
      "depots": 2,
      "canisters": 4
    },
    {
      "id": "ikmal",
      "name": "Kritik Yakıt & İkmal Hattı",
      "badge": "STRATEJİ",
      "desc": "Uçak %45 yakıtla kalkar! Havadaki bidonları topla, yakıt depolarında soru çözerek depoyu doldur.",
      "startFuel": 45,
      "waypoints": 3,
      "targets": 3,
      "depots": 3,
      "canisters": 7
    },
    {
      "id": "rota",
      "name": "Rota Takibi & Keşif",
      "badge": "NAVİGASYON",
      "desc": "Kalkıştan varışa tüm rota kapılarından sapmadan geç, yakıtı koru ve varış pistine kusursuz in.",
      "startFuel": 100,
      "waypoints": 5,
      "targets": 2,
      "depots": 2,
      "canisters": 4
    }
  ],
  "units": [
    {
      "id": "alan",
      "code": "KAZANIM 1",
      "shortTitle": "Dikdörtgenin Alanı",
      "title": "Dikdörtgenin Alanı (Birim Karelerden Alana)",
      "outcome": "Birim karelerden yola çıkarak dikdörtgenin alanını bulma",
      "accent": "#0284c7",
      "summary": [
        "Bir şeklin düzlemde kapladığı yüzey büyüklüğüne alan denir. Dikdörtgenin alanını bulmak için içini boşluk kalmadan ve üst üste binmeden kaplayan 1×1’lik birim kareleri sayarız.",
        "Her satırda eşit sayıda birim kare bulunduğu için, tek tek saymak yerine satır sayısı ile sütun sayısını çarparız. Bu da dikdörtgenin kısa kenarı ile uzun kenarının çarpımına eşittir.",
        "Alanı ifade ederken uzunluk biriminin karesi kullanılır: birimkare (br²), santimetrekare (cm²) veya metrekare (m²)."
      ],
      "formula": "Dikdörtgenin Alanı = Kısa Kenar × Uzun Kenar  →  A = a × b",
      "rules": [
        "Bir dikdörtgenin içine sığan toplam birim kare sayısı, o dikdörtgenin alanını verir.",
        "Satır sayısı (a) ve sütun sayısı (b) ise toplam birim kare sayısı a × b olur.",
        "Kare, tüm kenarları eşit özel bir dikdörtgendir; alanı a × a şeklinde hesaplanır.",
        "Alanı ve bir kenarı verilen dikdörtgenin diğer kenarını bulmak için alan verilen kenara bölünür: b = Alan ÷ a."
      ],
      "notes": [
        "Çevre ile alanı sakın karıştırma! Çevre dış sınırın uzunluğu (toplama), alan ise iç bölgenin tamamıdır (çarpma).",
        "Birimlere dikkat et: Bir kenar metre, diğer kenar santimetre verildiyse önce aynı birime çevir."
      ],
      "workedExample": {
        "problem": "Kısa kenarı 6 birim, uzun kenarı 9 birim olan dikdörtgen şeklindeki bir pistin alanı kaç birimkaredir?",
        "steps": [
          "Dikdörtgenin 6 satırı ve her satırda 9 birim karesi vardır.",
          "Alan = Kısa Kenar × Uzun Kenar = 6 × 9",
          "6 × 9 = 54 birimkare bulunur."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 250 178\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"250\" height=\"178\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"22\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"22\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"106\" y=\"22\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"22\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"166\" y=\"22\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"22\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"52\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"52\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"106\" y=\"52\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"52\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"166\" y=\"52\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"52\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"82\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"82\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"106\" y=\"82\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"82\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"166\" y=\"82\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"82\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"112\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"112\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"106\" y=\"112\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"112\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"166\" y=\"112\" width=\"30\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"112\" width=\"30\" height=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"22\" width=\"180\" height=\"120\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2.5\"/><text x=\"136.0\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">6 birim</text><text x=\"38\" y=\"86.0\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">4 br</text><text x=\"125.0\" y=\"170\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">4 × 6 = 24 birimkare</text></svg>",
      "questions": [
        {
          "prompt": "Şekildeki birim karelerle kaplanmış dikdörtgenin alanı kaç birimkaredir?",
          "svg": "<svg viewBox=\"0 0 266 142\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"266\" height=\"142\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"74\" y=\"22\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"102\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"130\" y=\"22\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"158\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"186\" y=\"22\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"214\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"74\" y=\"50\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"102\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"130\" y=\"50\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"158\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"186\" y=\"50\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"214\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"74\" y=\"78\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"102\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"130\" y=\"78\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"158\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"186\" y=\"78\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"214\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"22\" width=\"196\" height=\"84\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2.5\"/><text x=\"144.0\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">7 birim</text><text x=\"38\" y=\"68.0\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">3 br</text><text x=\"133.0\" y=\"134\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">Her kare 1 birimkare</text></svg>",
          "options": [
            "10 br²",
            "20 br²",
            "21 br²",
            "24 br²"
          ],
          "answer": 2,
          "hint": "Satır sayısı ile sütun sayısını çarp.",
          "explanation": "Dikdörtgende 3 satır ve 7 sütun vardır. Alan = 3 × 7 = 21 birimkaredir."
        },
        {
          "prompt": "Kısa kenarı 8 cm, uzun kenarı 14 cm olan bir dikdörtgenin alanı kaç cm² dir?",
          "options": [
            "44 cm²",
            "96 cm²",
            "112 cm²",
            "122 cm²"
          ],
          "answer": 2,
          "hint": "Alan = 8 × 14 işlemini yap.",
          "explanation": "8 × 10 = 80 ve 8 × 4 = 32; 80 + 32 = 112 cm² bulunur."
        },
        {
          "prompt": "Alanı 72 cm² olan bir dikdörtgenin uzun kenarı 9 cm olduğuna göre kısa kenarı kaç cm’dir?",
          "options": [
            "6 cm",
            "7 cm",
            "8 cm",
            "9 cm"
          ],
          "answer": 2,
          "hint": "Hangi sayıyı 9 ile çarparsan 72 eder?",
          "explanation": "Diğer kenar = Alan ÷ Bilinen kenar = 72 ÷ 9 = 8 cm’dir."
        },
        {
          "prompt": "Bir dikdörtgenin içi 1 birimkarelik 5 satır ve her satırda 11 kare ile tamamen doldurulmuştur. Bu dikdörtgenin alanı kaç birimkaredir?",
          "options": [
            "32 br²",
            "55 br²",
            "60 br²",
            "65 br²"
          ],
          "answer": 1,
          "hint": "5 satırın her birinde 11 kare var.",
          "explanation": "5 × 11 = 55 birimkare."
        },
        {
          "prompt": "Bir kenarı 7 m olan kare şeklindeki bir helikopter pistinin alanı kaç m² dir?",
          "options": [
            "28 m²",
            "42 m²",
            "49 m²",
            "56 m²"
          ],
          "answer": 2,
          "hint": "Karede tüm kenarlar eşittir: 7 × 7.",
          "explanation": "Kare özel bir dikdörtgendir. Alan = 7 × 7 = 49 m² bulunur."
        }
      ]
    },
    {
      "id": "cevre",
      "code": "KAZANIM 2",
      "shortTitle": "Dikdörtgenin Çevresi",
      "title": "Çevresi Verilen Dikdörtgenin Kenar Uzunlukları",
      "outcome": "Çevresi verilen dikdörtgenin kenar uzunluklarını (doğal sayı) yorumlama",
      "accent": "#d97706",
      "summary": [
        "Dikdörtgenin karşılıklı kenar uzunlukları birbirine eşittir. Bu yüzden çevre uzunluğu 2 kısa kenar ile 2 uzun kenarın toplamına eşittir.",
        "Çevresi verilen bir dikdörtgenin bir kısa ve bir uzun kenarının toplamını bulmak için çevreyi mutlaka 2’ye böleriz: a + b = Çevre ÷ 2.",
        "Toplamı bu yarı çevreye eşit olan tüm doğal sayı çiftleri, o çevreye sahip olası dikdörtgenleri oluşturur. Dikkat: Çevreleri aynı olan dikdörtgenlerin alanları farklı olabilir!"
      ],
      "formula": "Çevre = 2 × (a + b)   ⇒   a + b = Çevre ÷ 2",
      "rules": [
        "Önce verilen çevreyi 2’ye bölerek (kısa kenar + uzun kenar) toplamını bul.",
        "Kenar uzunlukları doğal sayı olacağından (1’den başlayarak) toplamı bu sayıyı veren çiftleri listele.",
        "Aynı çevreye sahip dikdörtgenlerde kenarlar birbirine ne kadar yakınsa alan o kadar BÜYÜK olur.",
        "Kenarlar birbirinden ne kadar uzaksa (örneğin 1 ile diğer kenar) alan o kadar KÜÇÜK olur."
      ],
      "notes": [
        "Kare de bir dikdörtgen olduğu için kenarları eşit (örneğin 6 cm ve 6 cm) durum soruda 'kenarları farklı' demedikçe kabul edilir.",
        "En büyük alanı sorarsa kenarları birbirine en yakın seç; en küçük alanı sorarsa bir kenarı 1 seç!"
      ],
      "workedExample": {
        "problem": "Çevresi 20 cm olan ve kenarları doğal sayı olan bir dikdörtgenin alanı en fazla kaç cm² olabilir?",
        "steps": [
          "Önce yarı çevreyi bulalım: a + b = 20 ÷ 2 = 10 cm.",
          "Toplamı 10 olan doğal sayı kenar çiftleri: (1, 9), (2, 8), (3, 7), (4, 6), (5, 5).",
          "Alanları: 1×9=9, 2×8=16, 3×7=21, 4×6=24, 5×5=25 cm².",
          "En büyük alan 5 × 5 = 25 cm² dir (Kenarları farklı deseydi 4 × 6 = 24 cm² olurdu)."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 320 155\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"320\" height=\"155\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"65\" y=\"34\" width=\"190\" height=\"80\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"160\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#b45309\">a (uzun kenar)</text><text x=\"160\" y=\"132\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#b45309\">a (uzun kenar)</text><text x=\"55\" y=\"79\" text-anchor=\"end\" font-size=\"14\" font-weight=\"800\" fill=\"#0369a1\">b</text><text x=\"265\" y=\"79\" text-anchor=\"start\" font-size=\"14\" font-weight=\"800\" fill=\"#0369a1\">b</text><text x=\"160\" y=\"79\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#78350f\">a + b = Çevre ÷ 2</text></svg>",
      "questions": [
        {
          "prompt": "Çevresi 24 cm olan bir dikdörtgenin doğal sayı kenar uzunlukları aşağıdakilerden hangisi OLAMAZ?",
          "svg": "<svg viewBox=\"0 0 320 155\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"320\" height=\"155\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"65\" y=\"34\" width=\"190\" height=\"80\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"160\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#b45309\">a</text><text x=\"160\" y=\"132\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#b45309\">a</text><text x=\"55\" y=\"79\" text-anchor=\"end\" font-size=\"14\" font-weight=\"800\" fill=\"#0369a1\">b</text><text x=\"265\" y=\"79\" text-anchor=\"start\" font-size=\"14\" font-weight=\"800\" fill=\"#0369a1\">b</text><text x=\"160\" y=\"79\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#78350f\">Çevre = 24 cm</text></svg>",
          "options": [
            "2 cm ve 10 cm",
            "5 cm ve 7 cm",
            "4 cm ve 8 cm",
            "7 cm ve 6 cm"
          ],
          "answer": 3,
          "hint": "Önce 24 ÷ 2 = 12 bul; iki kenarın toplamı 12 etmeli.",
          "explanation": "a + b = 24 ÷ 2 = 12 olmalıdır. 7 + 6 = 13 ≠ 12 olduğu için olamaz."
        },
        {
          "prompt": "Çevresi 18 cm ve kenar uzunlukları doğal sayı olan kaç farklı dikdörtgen (kare dâhil) çizilebilir?",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "answer": 1,
          "hint": "a + b = 9 yapan doğal sayı çiftlerini sırala: (1,8), (2,7)...",
          "explanation": "a + b = 18 ÷ 2 = 9. Çiftler: (1,8), (2,7), (3,6), (4,5) → Toplam 4 farklı dikdörtgen."
        },
        {
          "prompt": "Çevresi 16 cm olan, kenarları doğal sayı bir dikdörtgenin alanı EN AZ kaç cm² olabilir?",
          "options": [
            "7 cm²",
            "12 cm²",
            "15 cm²",
            "16 cm²"
          ],
          "answer": 0,
          "hint": "En küçük alan için kısa kenarı 1 cm seç!",
          "explanation": "a + b = 16 ÷ 2 = 8. En küçük alan için kenarlar 1 cm ve 7 cm seçilir: 1 × 7 = 7 cm²."
        },
        {
          "prompt": "Çevresi 28 cm olan bir dikdörtgenin uzun kenarı kısa kenarından 4 cm fazladır. Kısa kenarı kaç cm’dir?",
          "options": [
            "4 cm",
            "5 cm",
            "6 cm",
            "9 cm"
          ],
          "answer": 1,
          "hint": "a + b = 14 ve a − b = 4 olacak sayıları bul.",
          "explanation": "a + b = 28 ÷ 2 = 14. (14 − 4) ÷ 2 = 5 cm kısa kenar, 9 cm uzun kenar olur. (5+9=14)."
        },
        {
          "prompt": "Çevresi 30 m olan, kenar uzunlukları birbirinden farklı doğal sayılar olan dikdörtgenin alanı EN ÇOK kaç m² olabilir?",
          "options": [
            "50 m²",
            "54 m²",
            "56 m²",
            "64 m²"
          ],
          "answer": 2,
          "hint": "a + b = 15 olacak ve birbirine en yakın iki doğal sayı hangileri?",
          "explanation": "a + b = 30 ÷ 2 = 15. Birbirine en yakın doğal sayılar 7 ve 8’dir. En büyük alan = 7 × 8 = 56 m²."
        }
      ]
    },
    {
      "id": "cokgen-tanim",
      "code": "KAZANIM 3",
      "shortTitle": "Çokgen Tanımı",
      "title": "Çokgen Kavramı (Ardışık Kesişen Doğrular ve Kapalı Şekil)",
      "outcome": "Çokgeni, ardışık kesişen doğruların oluşturduğu kapalı şekil olarak yorumlama",
      "accent": "#15803d",
      "summary": [
        "Düzlemde en az 3 doğru parçasının uç uca eklenerek (ardışık kesişen doğruların sınırlamasıyla) oluşturduğu kapalı şekillere çokgen denir.",
        "Bir şeklin çokgen olabilmesi için iki altın kural vardır: (1) Şekil tamamen KAPALI olmalı, (2) Tüm kenarları DOĞRU PARÇASI (düz) olmalıdır.",
        "Bu yüzden çember, daire, yarım daire, eğri çizgili şekiller ve uçları birleşmeyen açık şekiller çokgen DEĞİLDİR."
      ],
      "formula": "Çokgen = Kapalı Şekil + Yalnızca Doğru Parçaları + En Az 3 Kenar",
      "rules": [
        "En az kenarlı çokgen 3 kenarlı olan ÜÇGEN’dir. 2 doğru parçasıyla kapalı bir şekil oluşturulamaz.",
        "Çokgenin kenarları sadece köşelerde kesişir; kendi içinden çapraz geçmez.",
        "Çokgenler kenar sayısına göre isimlendirilir: 3 → Üçgen, 4 → Dörtgen, 5 → Beşgen, 6 → Altıgen, 8 → Sekizgen.",
        "Çember kapalıdır ama eğri çizgiden oluştuğu için çokgen değildir."
      ],
      "notes": [
        "Soru kökü 'Hangisi çokgen değildir?' dediğinde ilk olarak eğri kenar (yay/çember) veya açık uç ara!",
        "Doğruların ardışık kesiştiği noktalar çokgenin köşelerini, iki köşe arasındaki doğru parçaları ise kenarlarını oluşturur."
      ],
      "workedExample": {
        "problem": "Bir öğrencinin defterine çizdiği yarım daire neden çokgen değildir?",
        "steps": [
          "Yarım daire kapalı bir şekildir ve bir tane düz kenarı (çap) vardır.",
          "Ancak diğer kısmı eğri (çember yayı) olduğu için tüm kenarları doğru parçası değildir.",
          "Bu nedenle yarım daire bir çokgen değildir."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 380 150\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"150\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"65,28 105,54 90,100 40,100 25,54\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><text x=\"65\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">✔ ÇOKGEN</text><text x=\"65\" y=\"139\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kapalı &amp; Doğrusal</text><circle cx=\"190\" cy=\"66\" r=\"34\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"190\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✘ DEĞİL</text><text x=\"190\" y=\"139\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kenarları Eğri</text><polyline points=\"275,95 290,32 340,32 355,88\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"315\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✘ DEĞİL</text><text x=\"315\" y=\"139\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kapalı Değil</text></svg>",
      "questions": [
        {
          "prompt": "Aşağıdaki geometrik şekillerden hangisi bir ÇOKGEN değildir?",
          "svg": "<svg viewBox=\"0 0 380 150\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"150\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"65,28 105,54 90,100 40,100 25,54\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><text x=\"65\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">✔ ÇOKGEN</text><text x=\"65\" y=\"139\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kapalı &amp; Doğrusal</text><circle cx=\"190\" cy=\"66\" r=\"34\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"190\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✘ DEĞİL</text><text x=\"190\" y=\"139\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kenarları Eğri</text><polyline points=\"275,95 290,32 340,32 355,88\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"315\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✘ DEĞİL</text><text x=\"315\" y=\"139\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kapalı Değil</text></svg>",
          "options": [
            "Dikdörtgen",
            "Üçgen",
            "Çember",
            "Altıgen"
          ],
          "answer": 2,
          "hint": "Çokgenlerin kenarları düz doğru parçası olmalıdır.",
          "explanation": "Çember eğri bir çizgiden oluştuğu için çokgen değildir."
        },
        {
          "prompt": "Bir çokgen oluşturabilmek için en az kaç tane doğru parçası gereklidir?",
          "options": [
            "2",
            "3",
            "4",
            "5"
          ],
          "answer": 1,
          "hint": "İki çubukla kapalı bir şekil yapılabilir mi?",
          "explanation": "İki doğru parçasıyla kapalı şekil oluşmaz. En az 3 doğru parçası gerekir (Üçgen)."
        },
        {
          "prompt": "Ardışık olarak kesişen 6 doğrunun düzlemde sınırladığı kapalı şekle ne ad verilir?",
          "options": [
            "Beşgen",
            "Altıgen",
            "Yedigen",
            "Sekizgen"
          ],
          "answer": 1,
          "hint": "Çokgenler kenar sayılarına göre adlandırılır.",
          "explanation": "6 kenarlı kapalı çokgen 'Altıgen' olarak adlandırılır."
        },
        {
          "prompt": "Bir şeklin çokgen olabilmesi için aşağıdakilerden hangisi KESİNLİKLE gereklidir?",
          "options": [
            "Tüm kenarlarının eşit olması",
            "İç açılarının 90° olması",
            "Kapalı olması ve kenarlarının doğru parçası olması",
            "En az 4 kenarının olması"
          ],
          "answer": 2,
          "hint": "Her çokgen düzgün olmak zorunda değildir, temel tanımı düşün.",
          "explanation": "Çokgenin temel şartı tamamen kapalı olması ve kenarlarının doğru parçalarından oluşmasıdır."
        },
        {
          "prompt": "Aşağıdaki ifadelerden hangisi YANLIŞTIR?",
          "options": [
            "Her kare bir çokgendir.",
            "Uçları birleşmeyen 4 doğru parçası çokgen oluşturmaz.",
            "Yarım daire kapalı olduğu için çokgendir.",
            "Beşgen 5 doğru parçasının oluşturduğu kapalı şekildir."
          ],
          "answer": 2,
          "hint": "Yarım dairenin kenarlarının tamamı düz mü?",
          "explanation": "Yarım daire eğri kenar (yay) içerdiği için çokgen değildir."
        }
      ]
    },
    {
      "id": "cokgen-ozellik",
      "code": "KAZANIM 4",
      "shortTitle": "Çokgenlerin Özellikleri",
      "title": "Çokgenlerin Temel Elemanları ve Özellikleri",
      "outcome": "Çokgenlerin özellikleriyle ilgili gözlemlerini açıklama",
      "accent": "#7c3aed",
      "summary": [
        "Her çokgenin temel elemanları şunlardır: Kenar, Köşe, İç Açı ve (üçgen hariç) Köşegen.",
        "Bir çokgende KENAR SAYISI = KÖŞE SAYISI = İÇ AÇI SAYISI her zaman birbirine eşittir. Örneğin bir sekizgende 8 kenar, 8 köşe ve 8 iç açı vardır.",
        "Komşu (ardışık) olmayan iki köşeyi birleştiren doğru parçasına KÖŞEGEN denir. Üçgende tüm köşeler birbirine komşu olduğu için üçgenin köşegeni yoktur!"
      ],
      "formula": "Kenar Sayısı = Köşe Sayısı = İç Açı Sayısı  |  Üçgenin Köşegeni = 0",
      "rules": [
        "Ardışık iki köşeyi birleştiren doğru parçası KENAR, ardışık olmayanları birleştiren doğru parçası KÖŞEGENDİR.",
        "Üçgenin 0, dörtgenin 2, beşgenin 5, altıgenin 9 köşegeni vardır.",
        "Tüm kenar uzunlukları ve tüm iç açıları eşit olan çokgenlere DÜZGÜN ÇOKGEN denir (Eşkenar üçgen, kare gibi).",
        "Dikdörtgenin açıları eşittir ama kenarları farklı olabildiği için her dikdörtgen düzgün çokgen değildir."
      ],
      "notes": [
        "Sınavda en sık çıkan soru: 'Köşegeni olmayan çokgen hangisidir?' Cevap daima ÜÇGEN!",
        "Bir çokgenin bir köşesinden kendisine ve komşu 2 köşesine köşegen çizilemez; yani bir köşeden en fazla (kenar sayısı − 3) köşegen çizilir."
      ],
      "workedExample": {
        "problem": "Bir altıgenin kenar sayısı, köşe sayısı ve bir köşesinden çizilebilecek köşegen sayısı kaçtır?",
        "steps": [
          "Altıgenin 6 kenarı, 6 köşesi ve 6 iç açısı vardır.",
          "Bir köşesinden kendisine ve iki komşu köşesine köşegen çizilemez: 6 − 3 = 3.",
          "Dolayısıyla bir köşesinden 3 tane köşegen çizilebilir."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 360 175\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"175\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"180,22 252,68 226,142 134,142 108,68\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2.8\"/><line x1=\"180\" y1=\"22\" x2=\"226\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"180\" y1=\"22\" x2=\"134\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><circle cx=\"180\" cy=\"22\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"252\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"226\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"134\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"108\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><text x=\"180\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">A (Köşe)</text><text x=\"262\" y=\"72\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">B</text><text x=\"234\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">C</text><text x=\"122\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">D</text><text x=\"95\" y=\"72\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">E</text><text x=\"242\" y=\"42\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6d28d9\">Kenar</text><text x=\"180\" y=\"114\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#e11d48\">Köşegenler</text><text x=\"180\" y=\"168\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Beşgen: 5 kenar • 5 köşe • 5 iç açı • 5 köşegen</text></svg>",
      "questions": [
        {
          "prompt": "Şekildeki beşgen için aşağıdakilerden hangisi DOĞRUDUR?",
          "svg": "<svg viewBox=\"0 0 360 175\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"175\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"180,22 252,68 226,142 134,142 108,68\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2.8\"/><line x1=\"180\" y1=\"22\" x2=\"226\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"180\" y1=\"22\" x2=\"134\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><circle cx=\"180\" cy=\"22\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"252\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"226\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"134\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"108\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><text x=\"180\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">A (Köşe)</text><text x=\"262\" y=\"72\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">B</text><text x=\"234\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">C</text><text x=\"122\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">D</text><text x=\"95\" y=\"72\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">E</text><text x=\"242\" y=\"42\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6d28d9\">Kenar</text><text x=\"180\" y=\"114\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#e11d48\">Köşegenler</text><text x=\"180\" y=\"168\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Beşgen: 5 kenar • 5 köşe • 5 iç açı • 5 köşegen</text></svg>",
          "options": [
            "4 köşesi vardır",
            "Köşegeni yoktur",
            "Kenar, köşe ve iç açı sayısı 5’tir",
            "Bir köşesinden 4 köşegen çizilir"
          ],
          "answer": 2,
          "hint": "Çokgenlerde kenar, köşe ve iç açı sayısı daima eşittir.",
          "explanation": "Beşgende 5 kenar, 5 köşe ve 5 iç açı bulunur."
        },
        {
          "prompt": "Hiç köşegeni olmayan çokgen aşağıdakilerden hangisidir?",
          "options": [
            "Üçgen",
            "Dörtgen",
            "Beşgen",
            "Altıgen"
          ],
          "answer": 0,
          "hint": "Komşu olmayan iki köşesi bulunmayan çokgeni düşün.",
          "explanation": "Üçgenin her köşesi diğer iki köşeye komşudur; bu yüzden köşegeni yoktur."
        },
        {
          "prompt": "Bir çokgenin ardışık (komşu) OLMAYAN iki köşesini birleştiren doğru parçasına ne ad verilir?",
          "options": [
            "Kenar",
            "Köşe",
            "Köşegen",
            "Yarıçap"
          ],
          "answer": 2,
          "hint": "Şekil içinden karşı köşeye giden doğru parçası.",
          "explanation": "Ardışık olmayan iki köşeyi birleştiren doğru parçasına köşegen denir."
        },
        {
          "prompt": "Bir dörtgenin toplam kaç köşegeni vardır?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "answer": 1,
          "hint": "Dikdörtgenin içindeki X şeklini hayal et.",
          "explanation": "Dörtgenin karşılıklı köşelerini birleştiren toplam 2 köşegeni vardır."
        },
        {
          "prompt": "İç açı sayısı ile köşe sayısının toplamı 14 olan çokgen aşağıdakilerden hangisidir?",
          "options": [
            "Altıgen",
            "Yedigen",
            "Sekizgen",
            "Dokuzgen"
          ],
          "answer": 1,
          "hint": "İç açı sayısı = köşe sayısı olduğuna göre 14’ü 2’ye böl.",
          "explanation": "14 ÷ 2 = 7. 7 köşeli çokgen Yedigendir."
        }
      ]
    },
    {
      "id": "cember-ucgen",
      "code": "KAZANIM 5",
      "shortTitle": "Kesişen Çember & Üçgen",
      "title": "Kesişen İki Çemberin Merkezleri ve Kesişim Noktasıyla Kurulan Üçgen",
      "outcome": "Kesişen iki çemberin merkezleri ve bir kesişim noktasıyla kurulan üçgenin kenarlarını yorumlama",
      "accent": "#059669",
      "summary": [
        "Bir çemberin merkezinden çember üzerindeki herhangi bir noktaya çizilen doğru parçası her zaman o çemberin YARIÇAPINA (r) eşittir.",
        "Merkezleri M₁ ve M₂ olan iki çember K noktasında kesişiyorsa, K noktası hem 1. çemberin hem 2. çemberin üzerindedir!",
        "Bu nedenle M₁M₂K üçgeninde: |M₁K| kenarı 1. çemberin yarıçapına (r₁), |M₂K| kenarı ise 2. çemberin yarıçapına (r₂) eşittir. Üçüncü kenar |M₁M₂| ise merkezler arası uzaklıktır."
      ],
      "formula": "ΔM₁M₂K’de  |M₁K| = r₁ ,  |M₂K| = r₂   |   Eş çemberlerde ikizkenar üçgen oluşur!",
      "rules": [
        "Kesişim noktası K her iki çemberin de üzerindedir.",
        "|M₁K| = 1. çemberin yarıçapı (r₁) ve |M₂K| = 2. çemberin yarıçapı (r₂).",
        "Eğer iki çember EŞ (yarıçapları eşit: r₁ = r₂) ise oluşan üçgen en azından İKİZKENAR ÜÇGEN olur.",
        "Eğer merkezler arası uzaklık da yarıçapa eşitse (|M₁M₂| = r₁ = r₂) oluşan üçgen EŞKENAR ÜÇGEN olur!",
        "İki çember kesiştiği için merkezler arası uzaklık yarıçaplar toplamından (r₁ + r₂) mutlaka KÜÇÜKTÜR."
      ],
      "notes": [
        "Özel durum tuzağı: Bir çemberin merkezi diğer çemberin ÜZERİNDEYSE ve iki çember eş ise |M₁M₂| = |M₁K| = |M₂K| = r olur → kesinlikle EŞKENAR ÜÇGEN!",
        "Çemberin çapı verilmişse yarıçapı bulmak için 2’ye bölmeyi unutma (r = Çap ÷ 2)."
      ],
      "workedExample": {
        "problem": "Yarıçapları 6 cm ve 8 cm olan kesişen iki çemberin merkezleri arası uzaklık 10 cm’dir. Merkezler ve bir kesişim noktasıyla oluşan üçgenin çevresi kaç cm’dir?",
        "steps": [
          "Üçgenin bir kenarı 1. çemberin yarıçapı: |M₁K| = 6 cm.",
          "İkinci kenarı 2. çemberin yarıçapı: |M₂K| = 8 cm.",
          "Üçüncü kenarı merkezler arası uzaklık: |M₁M₂| = 10 cm.",
          "Çevre = 6 + 8 + 10 = 24 cm bulunur."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 380 190\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"190\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"145\" cy=\"105\" r=\"62\" fill=\"rgba(14,165,233,0.12)\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"228\" cy=\"105\" r=\"74\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><polygon points=\"145,105 228,105 176,51\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#059669\" stroke-width=\"2.6\"/><circle cx=\"145\" cy=\"105\" r=\"4.5\" fill=\"#0284c7\"/><circle cx=\"228\" cy=\"105\" r=\"4.5\" fill=\"#d97706\"/><circle cx=\"176\" cy=\"51\" r=\"4.5\" fill=\"#059669\"/><text x=\"136\" y=\"120\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">M₁</text><text x=\"236\" y=\"120\" font-size=\"12\" font-weight=\"800\" fill=\"#d97706\">M₂</text><text x=\"176\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">K (Kesişim)</text><text x=\"148\" y=\"75\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0284c7\">r₁ = 5 cm</text><text x=\"212\" y=\"74\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\">r₂ = 7 cm</text><text x=\"187\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">|M₁M₂|</text><text x=\"190\" y=\"182\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">|M₁K| = 1. çember yarıçapı • |M₂K| = 2. çember yarıçapı</text></svg>",
      "questions": [
        {
          "prompt": "Şekilde M₁ ve M₂ merkezli kesişen çemberlerin yarıçapları 5 cm ve 7 cm, merkezler arası uzaklık 9 cm’dir. M₁M₂K üçgeninin çevresi kaç cm’dir?",
          "svg": "<svg viewBox=\"0 0 380 190\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"190\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"145\" cy=\"105\" r=\"62\" fill=\"rgba(14,165,233,0.12)\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"228\" cy=\"105\" r=\"74\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><polygon points=\"145,105 228,105 176,51\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#059669\" stroke-width=\"2.6\"/><circle cx=\"145\" cy=\"105\" r=\"4.5\" fill=\"#0284c7\"/><circle cx=\"228\" cy=\"105\" r=\"4.5\" fill=\"#d97706\"/><circle cx=\"176\" cy=\"51\" r=\"4.5\" fill=\"#059669\"/><text x=\"136\" y=\"120\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">M₁</text><text x=\"236\" y=\"120\" font-size=\"12\" font-weight=\"800\" fill=\"#d97706\">M₂</text><text x=\"176\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">K (Kesişim)</text><text x=\"148\" y=\"75\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0284c7\">r₁ = 5 cm</text><text x=\"212\" y=\"74\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\">r₂ = 7 cm</text><text x=\"187\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">9 cm</text><text x=\"190\" y=\"182\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">|M₁K| = 1. çember yarıçapı • |M₂K| = 2. çember yarıçapı</text></svg>",
          "options": [
            "14 cm",
            "19 cm",
            "21 cm",
            "23 cm"
          ],
          "answer": 2,
          "hint": "Üçgenin kenarları: r₁, r₂ ve merkezler arası uzaklık.",
          "explanation": "Üçgenin kenarları 5 cm, 7 cm ve 9 cm’dir. Çevre = 5 + 7 + 9 = 21 cm."
        },
        {
          "prompt": "Yarıçapları 6 cm olan EŞ iki çember kesişmektedir. Merkezler arası uzaklık 8 cm ise merkezler ve bir kesişim noktasıyla oluşan üçgen kenarlarına göre ne tür üçgendir?",
          "options": [
            "Çeşitkenar üçgen",
            "İkizkenar üçgen",
            "Eşkenar üçgen",
            "Üçgen oluşmaz"
          ],
          "answer": 1,
          "hint": "Kenarlar: 6 cm, 6 cm ve 8 cm.",
          "explanation": "İki kenarı yarıçaplara eşit (6 cm ve 6 cm), üçüncü kenarı 8 cm olduğundan İkizkenar üçgendir."
        },
        {
          "prompt": "Yarıçapları eşit ve 5 cm olan iki çemberden her birinin merkezi diğer çemberin ÜZERİNDEDİR. Merkezler ve bir kesişim noktasıyla kurulan üçgenin türü ve çevresi nedir?",
          "options": [
            "İkizkenar, 12 cm",
            "Eşkenar, 15 cm",
            "Çeşitkenar, 15 cm",
            "Eşkenar, 20 cm"
          ],
          "answer": 1,
          "hint": "Merkez diğer çember üzerindeyse |M₁M₂| de yarıçapa (5 cm) eşittir!",
          "explanation": "Üç kenar da 5 cm olur → Eşkenar üçgen. Çevre = 5 + 5 + 5 = 15 cm."
        },
        {
          "prompt": "Çapları 8 cm ve 12 cm olan kesişen iki çemberin merkezleri ile bir kesişim noktası birleştiriliyor. Merkezlerden kesişim noktasına giden iki kenarın toplam uzunluğu kaç cm’dir?",
          "options": [
            "10 cm",
            "16 cm",
            "20 cm",
            "24 cm"
          ],
          "answer": 0,
          "hint": "Dikkat! Soruda ÇAP verilmiş, önce yarıçapları bul!",
          "explanation": "r₁ = 8 ÷ 2 = 4 cm ve r₂ = 12 ÷ 2 = 6 cm. İki kenarın toplamı = 4 + 6 = 10 cm."
        },
        {
          "prompt": "Yarıçapları 4 cm ve 9 cm olan iki çember iki noktada kesişmektedir. Merkezler arası uzaklık doğal sayı olarak EN ÇOK kaç cm olabilir?",
          "options": [
            "12 cm",
            "13 cm",
            "14 cm",
            "15 cm"
          ],
          "answer": 0,
          "hint": "İki çemberin kesişmesi için merkezler arası uzaklık r₁ + r₂ toplamından küçük olmalıdır.",
          "explanation": "r₁ + r₂ = 4 + 9 = 13 cm. Kesişebilmeleri için uzaklık 13’ten küçük olmalı → En çok 12 cm."
        }
      ]
    },
    {
      "id": "dort-islem",
      "code": "KAZANIM 6",
      "shortTitle": "Doğal Sayı Problemleri",
      "title": "Dört İşlem Gerektiren Gerçek Yaşam Problemleri",
      "outcome": "Dört işlem gerektiren gerçek yaşam problemlerini çözme",
      "accent": "#e11d48",
      "summary": [
        "Gerçek yaşam problemlerinde aceleyle işlem yapmak yerine dört adımlı pilot kontrol listesini uygula: (1) Verilen ve isteneni yaz, (2) Hangi işlemlerin hangi sırayla yapılacağını planla, (3) Adım adım çöz, (4) Sonucun mantıklı olup olmadığını kontrol et.",
        "Birden fazla işlem varsa işlem önceliğine uy: Önce parantez içi, sonra çarpma/bölme, en son toplama/çıkarma.",
        "Paylaştırma, eşit gruplama ve 'kaç tane gerekir' sorularında bölme; kalan varsa problem durumuna göre sonucu yukarı yuvarlama gerekebilir!"
      ],
      "formula": "1. Parantez ( )  →  2. Çarpma (×) ve Bölme (÷)  →  3. Toplama (+) ve Çıkarma (−)",
      "rules": [
        "Anahtar kelimeler: 'toplam / fazlası' (+), 'farkı / eksiği / kalan' (−), 'katı / her birinde' (×), 'eşit paylaştırma / kaç grup' (÷).",
        "Kalanlı bölme problemlerinde 'tüm yolcuları taşımak için en az kaç otobüs gerekir?' gibi sorularda kalan için +1 araç eklenir!",
        "Alışveriş ve taksit problemlerinde önce peşinatı toplam fiyattan çıkar, sonra kalan tutarı taksit sayısına böl.",
        "Büyük çarpma/bölme işlemlerinden sonra zihinden tahmin yaparak cevabını test et."
      ],
      "notes": [
        "Sorunun son cümlesini iki kez oku: 'Kalanı' mı soruyor yoksa 'Harcananı' mı?",
        "Adım adım ara sonuçları kenara yazmak işlem hatasını %90 azaltır."
      ],
      "workedExample": {
        "problem": "Fiyatı 4.250 TL olan bir tableti almak için 850 TL peşinat ödeyen Zeynep, kalan borcu 5 eşit taksitte ödeyecektir. Bir taksit kaç TL’dir?",
        "steps": [
          "Kalan borç: 4.250 − 850 = 3.400 TL.",
          "Bir taksit tutarı: 3.400 ÷ 5 = 680 TL.",
          "Sağlama: 680 × 5 = 3.400; 3.400 + 850 = 4.250 TL (Doğru!)."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 380 115\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"115\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"22\" width=\"80\" height=\"62\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"52\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\">1. ANLA</text><text x=\"52\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#1e3a8a\">Verilen/İstenen</text><text x=\"101\" y=\"57\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#64748b\">→</text><rect x=\"110\" y=\"22\" width=\"80\" height=\"62\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"150\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#92400e\">2. PLANLA</text><text x=\"150\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#78350f\">Hangi İşlem?</text><text x=\"199\" y=\"57\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#64748b\">→</text><rect x=\"208\" y=\"22\" width=\"76\" height=\"62\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"246\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#166534\">3. ÇÖZ</text><text x=\"246\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#14532d\">Adım Adım</text><text x=\"293\" y=\"57\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#64748b\">→</text><rect x=\"302\" y=\"22\" width=\"68\" height=\"62\" rx=\"10\" fill=\"#f3e8ff\" stroke=\"#9333ea\" stroke-width=\"2\"/><text x=\"336\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#6b21a8\">4. TEST</text><text x=\"336\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#581c87\">Sağlama Yap</text><text x=\"190\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">İşlem Önceliği: Parantez ( ) → Çarpma/Bölme → Toplama/Çıkarma</text></svg>",
      "questions": [
        {
          "prompt": "Her birinde 135 yolcu bulunan 6 uçak seferi ve ek olarak 190 yolcu taşıyan bir sefer daha yapılıyor. Toplam kaç yolcu taşınmıştır?",
          "options": [
            "810",
            "900",
            "1.000",
            "1.090"
          ],
          "answer": 2,
          "hint": "Önce 135 × 6’yı bul, sonra 190 ekle.",
          "explanation": "135 × 6 = 810 yolcu. 810 + 190 = 1.000 yolcu."
        },
        {
          "prompt": "Bir havalimanı kütüphanesi için 6.400 TL’ye kitap alınıyor. 1.600 TL’si peşin ödenip kalan tutar 8 eşit taksite bölünüyor. Bir taksit kaç TL’dir?",
          "options": [
            "500 TL",
            "600 TL",
            "650 TL",
            "800 TL"
          ],
          "answer": 1,
          "hint": "Önce peşinatı çıkar: 6.400 − 1.600, sonra 8’e böl.",
          "explanation": "Kalan = 6.400 − 1.600 = 4.800 TL. Bir taksit = 4.800 ÷ 8 = 600 TL."
        },
        {
          "prompt": "195 öğrenci geziye gidecektir. Her servis minibüsü en fazla 18 öğrenci alabildiğine göre TÜM öğrencilerin gitmesi için en az kaç minibüs gerekir?",
          "options": [
            "10",
            "11",
            "12",
            "13"
          ],
          "answer": 1,
          "hint": "195 ÷ 18 bölmesini yap; kalan öğrenciler için de bir araç gerekir!",
          "explanation": "195 ÷ 18 = 10 bölüm, 15 kalan. Kalan 15 öğrenci için 1 minibüs daha gerekir: 10 + 1 = 11 minibüs."
        },
        {
          "prompt": "Tanesi 45 TL olan defterlerden 12 adet, tanesi 25 TL olan kalemlerden 8 adet alan bir öğretmen kasaya 1.000 TL veriyor. Kaç TL para üstü alır?",
          "options": [
            "240 TL",
            "260 TL",
            "280 TL",
            "360 TL"
          ],
          "answer": 1,
          "hint": "Defterler: 45×12, Kalemler: 25×8. Toplam harcamayı 1.000’den çıkar.",
          "explanation": "Defterler = 45 × 12 = 540 TL. Kalemler = 25 × 8 = 200 TL. Toplam = 740 TL. Para üstü = 1.000 − 740 = 260 TL."
        },
        {
          "prompt": "Bir uçak deposunda 2.400 litre yakıt vardır. İlk saatte 650 litre, ikinci saatte ilk saatten 120 litre fazla yakıt harcanmıştır. Depoda kaç litre yakıt kalmıştır?",
          "options": [
            "980 L",
            "1.080 L",
            "1.120 L",
            "1.630 L"
          ],
          "answer": 0,
          "hint": "2. saat = 650 + 120 = 770 L. Toplam harcananı 2.400’den çıkar.",
          "explanation": "2. saat = 650 + 120 = 770 L. Toplam harcanan = 650 + 770 = 1.420 L. Kalan = 2.400 − 1.420 = 980 L."
        }
      ]
    },
    {
      "id": "basamak",
      "code": "KAZANIM 7",
      "shortTitle": "Çok Basamaklı Sayılar",
      "title": "Altı Basamaktan Büyük Sayılar: Okuma, Yazma ve Çözümleme",
      "outcome": "Altı basamaktan büyük sayıları okuma, yazma ve basamak değerlerini çözümleme",
      "accent": "#0d9488",
      "summary": [
        "Altı basamaktan büyük (7, 8 ve 9 basamaklı) sayılar MİLYONLAR sınıfına girer. Sayıları kolay okumak için sağdan sola üçerli gruplara (bölüklere) ayırırız: Birler Bölüğü, Binler Bölüğü ve Milyonlar Bölüğü.",
        "Okurken en soldaki bölükten başlarız: Bölükteki sayıyı okuyup sonuna bölük adını ('milyon', 'bin') ekleriz. Birler bölüğünün adı okunmaz!",
        "Bir rakamın bulunduğu basamaktan dolayı kazandığı değere BASAMAK DEĞERİ, rakamın kendi değerine SAYI DEĞERİ denir. Çözümleme, sayının tüm basamak değerlerinin toplamı olarak yazılmasıdır."
      ],
      "formula": "Basamak Değeri = Rakam × Basamak Adı  (Örn: 7 × 1.000.000 = 7.000.000)",
      "rules": [
        "Bölükleri sağdan sola üçerli nokta veya boşlukla ayır: 123.456.789.",
        "Bir bölükte 3 basamak yoksa (sayıyı yazarken) boş kalan yerlere mutlaka 0 koy! Örn: 'beş milyon on iki' = 5.000.012.",
        "Sıfır (0) rakamının hangi basamakta olursa olsun basamak değeri her zaman 0’dır.",
        "9 basamaklı en küçük doğal sayı 100.000.000, en büyük doğal sayı 999.999.999’dur."
      ],
      "notes": [
        "En büyük yazılı tuzağı: Okunuşu verilen sayıda binler bölüğü yoksa (örneğin '42 milyon 75') binler bölüğüne '000' yazmayı sakın unutma → 42.000.075!",
        "'Sayı değeri' ile 'Basamak değeri' farkına dikkat et: 60.000.000’da 6’nın sayı değeri 6, basamak değeri 60.000.000’dur."
      ],
      "workedExample": {
        "problem": "'Üç yüz sekiz milyon kırk bin beş yüz altı' sayısını rakamla yazıp 4 rakamının basamak değerini bulunuz.",
        "steps": [
          "Milyonlar bölüğü: 308",
          "Binler bölüğü: 040 (üç basamağa tamamlamak için başına 0 gelir!)",
          "Birler bölüğü: 506  →  Sayı: 308.040.506",
          "4 rakamı on binler basamağındadır → Basamak değeri = 40.000."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 390 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/><text x=\"71\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">MİLYONLAR BÖLÜĞÜ</text><rect x=\"136\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0d9488\"/><text x=\"195\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİNLER BÖLÜĞÜ</text><rect x=\"260\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#d97706\"/><text x=\"319\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİRLER BÖLÜĞÜ</text><rect x=\"12\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><text x=\"71\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#0c4a6e\">245</text><rect x=\"136\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.5\"/><text x=\"195\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#134e4a\">807</text><rect x=\"260\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/><text x=\"319\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#78350f\">319</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">İki yüz kırk beş milyon sekiz yüz yedi bin üç yüz on dokuz</text><text x=\"195\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#475569\">Örnek: 8 rakamı yüz binler basamağında → Basamak değeri = 800.000</text></svg>",
      "questions": [
        {
          "prompt": "'Yetmiş beş milyon dört yüz iki bin sekiz' sayısının rakamla yazılışı aşağıdakilerden hangisidir?",
          "svg": "<svg viewBox=\"0 0 390 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/><text x=\"71\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">MİLYONLAR BÖLÜĞÜ</text><rect x=\"136\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0d9488\"/><text x=\"195\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİNLER BÖLÜĞÜ</text><rect x=\"260\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#d97706\"/><text x=\"319\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİRLER BÖLÜĞÜ</text><rect x=\"12\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><text x=\"71\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#0c4a6e\">245</text><rect x=\"136\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.5\"/><text x=\"195\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#134e4a\">807</text><rect x=\"260\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/><text x=\"319\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#78350f\">319</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">İki yüz kırk beş milyon sekiz yüz yedi bin üç yüz on dokuz</text><text x=\"195\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#475569\">Örnek: 8 rakamı yüz binler basamağında → Basamak değeri = 800.000</text></svg>",
          "options": [
            "75.420.008",
            "75.402.008",
            "75.402.080",
            "750.402.008"
          ],
          "answer": 1,
          "hint": "Milyonlar: 75 | Binler: 402 | Birler: 008.",
          "explanation": "Her bölüğü 3 basamaklı düşünürsek: 75 . 402 . 008 olur."
        },
        {
          "prompt": "48.305.912 sayısında 3 rakamının basamak değeri kaçtır?",
          "options": [
            "3.000",
            "30.000",
            "300.000",
            "3.000.000"
          ],
          "answer": 2,
          "hint": "3 rakamı binler bölüğünün yüzler (yüz binler) basamağında.",
          "explanation": "3 rakamı yüz binler basamağında olduğu için basamak değeri 3 × 100.000 = 300.000’dir."
        },
        {
          "prompt": "60.000.000 + 5.000.000 + 80.000 + 400 + 9 şeklinde çözümlenmiş doğal sayı hangisidir?",
          "options": [
            "65.800.409",
            "65.080.409",
            "60.580.409",
            "65.008.409"
          ],
          "answer": 1,
          "hint": "Yüz binler, binler ve onlar basamağı olmadığı için yerlerine 0 yaz.",
          "explanation": "Milyonlar: 65, Binler: 080, Birler: 409 → 65.080.409."
        },
        {
          "prompt": "109.004.070 sayısının doğru okunuşu aşağıdakilerden hangisidir?",
          "options": [
            "Yüz dokuz milyon dört yüz bin yetmiş",
            "Yüz dokuz milyon kırk bin yetmiş",
            "Yüz dokuz milyon dört bin yetmiş",
            "On dokuz milyon dört bin yetmiş"
          ],
          "answer": 2,
          "hint": "Bölükleri sırayla oku: 109 | 004 | 070.",
          "explanation": "109 milyon, 4 bin, 70 → 'Yüz dokuz milyon dört bin yetmiş'."
        },
        {
          "prompt": "824.619.357 sayısındaki 2 rakamının basamak değeri ile 6 rakamının sayı değerinin toplamı kaçtır?",
          "options": [
            "20.000.006",
            "20.600.000",
            "2.000.006",
            "200.000.006"
          ],
          "answer": 0,
          "hint": "Dikkat: 2’nin BASAMAK değeri, 6’nın SAYI değeri soruluyor!",
          "explanation": "2 on milyonlar basamağında → 20.000.000. 6’nın sayı değeri → 6. Toplam = 20.000.006."
        }
      ]
    }
  ]
};
