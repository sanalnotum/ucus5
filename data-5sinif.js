window.FLIGHT_DATA = {
  "credit": "Hazırlayan: Yıldıray Hoca — Yıldıray Hoca'nın Matematik Stüdyosu",
  "ranks": [
    {
      "id": "ogrenci",
      "name": "Öğrenci Pilot",
      "minPts": 0,
      "icon": "🪖"
    },
    {
      "id": "yardimci",
      "name": "Yardımcı Pilot",
      "minPts": 1500,
      "icon": "✈️"
    },
    {
      "id": "kidemli",
      "name": "Kıdemli Pilot",
      "minPts": 4000,
      "icon": "🎖️"
    },
    {
      "id": "kaptan",
      "name": "Kaptan Pilot",
      "minPts": 8000,
      "icon": "👨‍✈️"
    },
    {
      "id": "komutan",
      "name": "Filo Komutanı",
      "minPts": 14000,
      "icon": "👑"
    }
  ],
  "badges": [
    {
      "id": "first_landing",
      "name": "İlk Güvenli İniş",
      "desc": "İlk uçuşunu varış pistine inerek tamamla.",
      "icon": "🛬"
    },
    {
      "id": "fuel_master",
      "name": "Yakıt Ustası",
      "desc": "Yakıt bitirmeden toplam 3 uçuş tamamla.",
      "icon": "⛽"
    },
    {
      "id": "sharpshooter",
      "name": "Keskin Nişancı",
      "desc": "Toplam 10 radar hedefini imha et.",
      "icon": "🎯"
    },
    {
      "id": "perfect_landing",
      "name": "Kusursuz İniş",
      "desc": "Gazı %50 altına çekip hizalı kusursuz iniş yap.",
      "icon": "🌟"
    },
    {
      "id": "night_hawk",
      "name": "Gece Şahini",
      "desc": "Gece uçuşu modunda güvenli iniş yap.",
      "icon": "🌙"
    },
    {
      "id": "storm_hunter",
      "name": "Fırtına Avcısı",
      "desc": "Türbülans kurtarma sorusunu doğru çözerek fırtınadan çık.",
      "icon": "⚡"
    },
    {
      "id": "math_genius",
      "name": "Matematik Dehası",
      "desc": "En az 20 soru çöz ve %85 üzeri başarı yakala.",
      "icon": "🧠"
    },
    {
      "id": "captain_exam",
      "name": "Yazılı Kaptanı",
      "desc": "İpuçsuz Final Kaptanlık Yazılı Provasını tamamla.",
      "icon": "🎓"
    }
  ],
  "liveries": [
    {
      "id": "default",
      "name": "Standart Filo",
      "unlockPts": 0,
      "primary": null,
      "secondary": null,
      "accent": null,
      "swatch": "linear-gradient(135deg,#38bdf8,#10b981)"
    },
    {
      "id": "gold",
      "name": "Altın Kartal",
      "unlockPts": 1000,
      "primary": "#f59e0b",
      "secondary": "#b45309",
      "accent": "#fef3c7",
      "swatch": "linear-gradient(135deg,#f59e0b,#fef08a)"
    },
    {
      "id": "stealth",
      "name": "Gece Hayaleti",
      "unlockPts": 2200,
      "primary": "#64748b",
      "secondary": "#1e293b",
      "accent": "#38bdf8",
      "swatch": "linear-gradient(135deg,#334155,#38bdf8)"
    },
    {
      "id": "crimson",
      "name": "Kızıl Şafak",
      "unlockPts": 3500,
      "primary": "#e11d48",
      "secondary": "#881337",
      "accent": "#fde047",
      "swatch": "linear-gradient(135deg,#e11d48,#fbbf24)"
    }
  ],
  "upgrades": [
    {
      "id": "extra_tank",
      "name": "Ek Yakıt Tankı",
      "desc": "Maksimum yakıt kapasitesini %120’ye çıkarır.",
      "cost": 600,
      "icon": "🛢️"
    },
    {
      "id": "long_radar",
      "name": "Gelişmiş Radar",
      "desc": "Hedef kilitlenme menzilini +%35 artırır.",
      "cost": 800,
      "icon": "📡"
    },
    {
      "id": "twin_missile",
      "name": "Çift Güdümlü Füze",
      "desc": "Aynı anda 2 füze ateşler ve hedef takibini hızlandırır.",
      "cost": 1000,
      "icon": "🚀"
    }
  ],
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
      "speed": 3.45,
      "fuelBurn": 0.026,
      "handling": 0.104,
      "lockRange": 364,
      "pickupRadius": 72,
      "unlockPts": 0,
      "unlockBadges": 0,
      "stats": {
        "Hız": 80,
        "Yakıt": 76,
        "Manevra": 88,
        "Radar": 82
      },
      "svg": "<svg viewBox=\"0 0 140 100\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"kfBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#0369a1\"/><stop offset=\"45%\" stop-color=\"#7dd3fc\"/><stop offset=\"55%\" stop-color=\"#e0f2fe\"/><stop offset=\"100%\" stop-color=\"#0284c7\"/></linearGradient>\n        <linearGradient id=\"kfWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#38bdf8\"/><stop offset=\"100%\" stop-color=\"#0c4a6e\"/></linearGradient>\n        <linearGradient id=\"kfGlass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#bae6fd\"/><stop offset=\"45%\" stop-color=\"#0f172a\"/><stop offset=\"100%\" stop-color=\"#38bdf8\"/></linearGradient>\n      </defs>\n      <!-- Wingtip missiles -->\n      <rect x=\"13\" y=\"47\" width=\"3\" height=\"16\" rx=\"1.5\" fill=\"#f8fafc\"/><rect x=\"124\" y=\"47\" width=\"3\" height=\"16\" rx=\"1.5\" fill=\"#f8fafc\"/>\n      <!-- Main swept wings -->\n      <path d=\"M70 30 L124 56 L122 65 L78 58 L62 58 L18 65 L16 56 Z\" fill=\"url(#kfWing)\" stroke=\"#bae6fd\" stroke-width=\"1.2\"/>\n      <!-- Horizontal stabilizers -->\n      <path d=\"M70 68 L98 84 L96 90 L70 83 L44 90 L42 84 Z\" fill=\"url(#kfWing)\" stroke=\"#7dd3fc\" stroke-width=\"1\"/>\n      <!-- Air intakes -->\n      <path d=\"M58 34 L62 34 L61 52 L56 49 Z M82 34 L78 34 L79 52 L84 49 Z\" fill=\"#0f172a\"/>\n      <!-- Metallic Fuselage -->\n      <path d=\"M70 6 C75 20 77 38 77 78 L74 88 L66 88 L63 78 C63 38 65 20 70 6 Z\" fill=\"url(#kfBody)\" stroke=\"#e0f2fe\" stroke-width=\"1.1\"/>\n      <!-- Squadron roundels -->\n      <circle cx=\"38\" cy=\"56\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"102\" cy=\"56\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"1.2\"/>\n      <!-- Canopy glass + highlight -->\n      <ellipse cx=\"70\" cy=\"31\" rx=\"4.8\" ry=\"11.5\" fill=\"url(#kfGlass)\" stroke=\"#e0f2fe\" stroke-width=\"1\"/>\n      <path d=\"M68 23 Q70 28 68 36\" stroke=\"#ffffff\" stroke-width=\"1.2\" fill=\"none\" opacity=\"0.8\"/>\n      <!-- Exhaust nozzle -->\n      <rect x=\"66.5\" y=\"86\" width=\"7\" height=\"5\" rx=\"1\" fill=\"#334155\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n    </svg>"
    },
    {
      "id": "anadolu",
      "name": "Anadolu-C130 Kargo",
      "role": "Uzun Menzilli Pervaneli",
      "engineType": "prop",
      "desc": "Çift pervaneli ağır gövde. Çok yavaş yakıt yakar; uzun rotalar ve fırtınalı ikmal uçuşları için harika.",
      "colorPrimary": "#34d399",
      "colorSecondary": "#059669",
      "colorAccent": "#fbbf24",
      "speed": 2.8,
      "fuelBurn": 0.016,
      "handling": 0.085,
      "lockRange": 333,
      "pickupRadius": 90,
      "unlockPts": 0,
      "unlockBadges": 0,
      "stats": {
        "Hız": 64,
        "Yakıt": 98,
        "Manevra": 72,
        "Radar": 78
      },
      "svg": "<svg viewBox=\"0 0 140 100\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"anBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#065f46\"/><stop offset=\"45%\" stop-color=\"#6ee7b7\"/><stop offset=\"55%\" stop-color=\"#d1fae5\"/><stop offset=\"100%\" stop-color=\"#047857\"/></linearGradient>\n        <linearGradient id=\"anWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#34d399\"/><stop offset=\"100%\" stop-color=\"#064e3b\"/></linearGradient>\n      </defs>\n      <!-- Long cargo wings -->\n      <path d=\"M12 39 L128 39 L124 53 L16 53 Z\" fill=\"url(#anWing)\" stroke=\"#a7f3d0\" stroke-width=\"1.2\"/>\n      <!-- Tailplane -->\n      <path d=\"M40 79 L100 79 L96 89 L44 89 Z\" fill=\"url(#anWing)\" stroke=\"#6ee7b7\" stroke-width=\"1\"/>\n      <!-- 4 Turboprop engine nacelles + prop blur discs -->\n      <rect x=\"27\" y=\"33\" width=\"7\" height=\"19\" rx=\"3\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n      <rect x=\"46\" y=\"31\" width=\"8\" height=\"21\" rx=\"3\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n      <rect x=\"86\" y=\"31\" width=\"8\" height=\"21\" rx=\"3\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n      <rect x=\"106\" y=\"33\" width=\"7\" height=\"19\" rx=\"3\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n      <ellipse cx=\"30.5\" cy=\"31\" rx=\"9\" ry=\"2.2\" fill=\"#fde68a\" opacity=\"0.72\"/>\n      <ellipse cx=\"50\" cy=\"29\" rx=\"10\" ry=\"2.2\" fill=\"#fde68a\" opacity=\"0.72\"/>\n      <ellipse cx=\"90\" cy=\"29\" rx=\"10\" ry=\"2.2\" fill=\"#fde68a\" opacity=\"0.72\"/>\n      <ellipse cx=\"109.5\" cy=\"31\" rx=\"9\" ry=\"2.2\" fill=\"#fde68a\" opacity=\"0.72\"/>\n      <!-- Wide Cargo Fuselage -->\n      <path d=\"M61 16 Q70 5 79 16 L80 78 L74 92 L66 92 L60 78 Z\" fill=\"url(#anBody)\" stroke=\"#ecfdf5\" stroke-width=\"1.2\"/>\n      <!-- Cockpit windows -->\n      <path d=\"M63 22 Q70 16 77 22 L75 26 Q70 22 65 26 Z\" fill=\"#0f172a\" stroke=\"#a7f3d0\" stroke-width=\"0.9\"/>\n      <circle cx=\"32\" cy=\"46\" r=\"4\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"1\"/><circle cx=\"108\" cy=\"46\" r=\"4\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"1\"/>\n    </svg>"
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
      "speed": 4.1,
      "fuelBurn": 0.034,
      "handling": 0.112,
      "lockRange": 465,
      "pickupRadius": 69,
      "unlockPts": 0,
      "unlockBadges": 0,
      "stats": {
        "Hız": 98,
        "Yakıt": 64,
        "Manevra": 95,
        "Radar": 96
      },
      "svg": "<svg viewBox=\"0 0 140 100\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"smBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#0f766e\"/><stop offset=\"48%\" stop-color=\"#5eead4\"/><stop offset=\"55%\" stop-color=\"#ccfbf1\"/><stop offset=\"100%\" stop-color=\"#115e59\"/></linearGradient>\n        <linearGradient id=\"smWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#14b8a6\"/><stop offset=\"100%\" stop-color=\"#134e4a\"/></linearGradient>\n      </defs>\n      <!-- Canards -->\n      <path d=\"M70 26 L90 36 L88 41 L70 36 L52 41 L50 36 Z\" fill=\"#2dd4bf\" stroke=\"#99f6e4\" stroke-width=\"1\"/>\n      <!-- Supersonic Delta Wing -->\n      <path d=\"M70 32 L126 75 L120 82 L76 74 L64 74 L20 82 L14 75 Z\" fill=\"url(#smWing)\" stroke=\"#99f6e4\" stroke-width=\"1.3\"/>\n      <!-- Fuselage -->\n      <path d=\"M70 5 C75 20 77 45 77 84 L74 92 L66 92 L63 84 C63 45 65 20 70 5 Z\" fill=\"url(#smBody)\" stroke=\"#ccfbf1\" stroke-width=\"1.1\"/>\n      <!-- Canopy -->\n      <ellipse cx=\"70\" cy=\"30\" rx=\"4.3\" ry=\"12\" fill=\"#0f172a\" stroke=\"#5eead4\" stroke-width=\"1.1\"/>\n      <path d=\"M68.5 22 L68.5 36\" stroke=\"#ffffff\" stroke-width=\"1.1\" opacity=\"0.8\"/>\n      <circle cx=\"44\" cy=\"68\" r=\"4.2\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"1\"/><circle cx=\"96\" cy=\"68\" r=\"4.2\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"1\"/>\n      <rect x=\"65\" y=\"90\" width=\"10\" height=\"4.5\" rx=\"1.2\" fill=\"#1e293b\" stroke=\"#5eead4\" stroke-width=\"0.9\"/>\n    </svg>"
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
      "speed": 3.2,
      "fuelBurn": 0.022,
      "handling": 0.099,
      "lockRange": 387,
      "pickupRadius": 111,
      "unlockPts": 0,
      "unlockBadges": 0,
      "stats": {
        "Hız": 75,
        "Yakıt": 86,
        "Manevra": 84,
        "Radar": 90
      },
      "svg": "<svg viewBox=\"0 0 140 100\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"kzBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#9f1239\"/><stop offset=\"48%\" stop-color=\"#fda4af\"/><stop offset=\"55%\" stop-color=\"#ffe4e6\"/><stop offset=\"100%\" stop-color=\"#be123c\"/></linearGradient>\n        <linearGradient id=\"kzWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#fb7185\"/><stop offset=\"100%\" stop-color=\"#881337\"/></linearGradient>\n      </defs>\n      <!-- Nose prop blur -->\n      <ellipse cx=\"70\" cy=\"9\" rx=\"15\" ry=\"2.6\" fill=\"#fef08a\" opacity=\"0.82\"/>\n      <!-- Recon straight-tapered wings -->\n      <path d=\"M16 40 L124 40 L120 53 L20 53 Z\" fill=\"url(#kzWing)\" stroke=\"#fecdd3\" stroke-width=\"1.2\"/>\n      <!-- Tailplane -->\n      <path d=\"M46 78 L94 78 L91 87 L49 87 Z\" fill=\"url(#kzWing)\" stroke=\"#fda4af\" stroke-width=\"1\"/>\n      <!-- Fuselage -->\n      <path d=\"M70 10 C75 18 76 42 75 84 L70 92 L65 84 C64 42 65 18 70 10 Z\" fill=\"url(#kzBody)\" stroke=\"#ffe4e6\" stroke-width=\"1.1\"/>\n      <!-- Tandem canopy -->\n      <ellipse cx=\"70\" cy=\"36\" rx=\"4.5\" ry=\"13\" fill=\"#0f172a\" stroke=\"#fda4af\" stroke-width=\"1.1\"/>\n      <line x1=\"65.5\" y1=\"36\" x2=\"74.5\" y2=\"36\" stroke=\"#fda4af\" stroke-width=\"1.2\"/>\n      <circle cx=\"38\" cy=\"46.5\" r=\"4\" fill=\"#fef08a\" stroke=\"#fff\" stroke-width=\"1\"/><circle cx=\"102\" cy=\"46.5\" r=\"4\" fill=\"#fef08a\" stroke=\"#fff\" stroke-width=\"1\"/>\n    </svg>"
    },
    {
      "id": "kaan",
      "name": "KAAN-5X Hayalet Jet",
      "role": "ÖZEL 5. NESİL JET",
      "engineType": "supersonic",
      "desc": "2.500 Kariyer Puanı veya 3 Rozet ile açılır! Üstün hız, düşük yakıt tüketimi ve dev radar menzili.",
      "colorPrimary": "#f59e0b",
      "colorSecondary": "#b45309",
      "colorAccent": "#fef3c7",
      "speed": 4.25,
      "fuelBurn": 0.02,
      "handling": 0.12,
      "lockRange": 511,
      "pickupRadius": 99,
      "unlockPts": 2500,
      "unlockBadges": 3,
      "stats": {
        "Hız": 100,
        "Yakıt": 92,
        "Manevra": 98,
        "Radar": 100
      },
      "svg": "<svg viewBox=\"0 0 140 100\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <linearGradient id=\"knBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#92400e\"/><stop offset=\"46%\" stop-color=\"#fcd34d\"/><stop offset=\"54%\" stop-color=\"#fef3c7\"/><stop offset=\"100%\" stop-color=\"#b45309\"/></linearGradient>\n        <linearGradient id=\"knWing\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#f59e0b\"/><stop offset=\"100%\" stop-color=\"#78350f\"/></linearGradient>\n      </defs>\n      <!-- 5th-Gen Stealth Diamond Wings -->\n      <path d=\"M70 25 L128 54 L122 67 L84 65 L56 65 L18 67 L12 54 Z\" fill=\"url(#knWing)\" stroke=\"#fde68a\" stroke-width=\"1.3\"/>\n      <!-- Twin canted stealth tails -->\n      <path d=\"M70 67 L106 84 L100 92 L76 83 L64 83 L40 92 L34 84 Z\" fill=\"url(#knWing)\" stroke=\"#fcd34d\" stroke-width=\"1.1\"/>\n      <!-- Stealth chine fuselage -->\n      <path d=\"M70 4 L79 26 L81 84 L75 92 L70 86 L65 92 L59 84 L61 26 Z\" fill=\"url(#knBody)\" stroke=\"#fef3c7\" stroke-width=\"1.2\"/>\n      <!-- Gold-tinted stealth canopy -->\n      <polygon points=\"70,18 75,34 70,45 65,34\" fill=\"#0f172a\" stroke=\"#fde68a\" stroke-width=\"1.2\"/>\n      <line x1=\"68.5\" y1=\"23\" x2=\"68.5\" y2=\"39\" stroke=\"#fef08a\" stroke-width=\"1.2\" opacity=\"0.85\"/>\n      <!-- Twin thrust-vectoring nozzles -->\n      <rect x=\"61.5\" y=\"88\" width=\"6.5\" height=\"5\" rx=\"1\" fill=\"#1e293b\" stroke=\"#fbbf24\" stroke-width=\"0.9\"/>\n      <rect x=\"72\" y=\"88\" width=\"6.5\" height=\"5\" rx=\"1\" fill=\"#1e293b\" stroke=\"#fbbf24\" stroke-width=\"0.9\"/>\n      <circle cx=\"40\" cy=\"56\" r=\"4.2\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"1.1\"/><circle cx=\"100\" cy=\"56\" r=\"4.2\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"1.1\"/>\n    </svg>"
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
      "desc": "Seçili kazanımlardan yeni nesil + etkileşimli sorularla dengeli ve tam kapsamlı uçuş.",
      "startFuel": 85,
      "waypoints": 3,
      "targets": 5,
      "depots": 2,
      "canisters": 5,
      "noHints": false,
      "weakFocus": false,
      "examMode": false
    },
    {
      "id": "hedef",
      "name": "Hedef İmha Operasyonu",
      "badge": "AKSİYON",
      "desc": "6 hareketli radar hedefine kilitlen, füze ile vur ve her isabette yazılı sorusu çöz!",
      "startFuel": 95,
      "waypoints": 2,
      "targets": 6,
      "depots": 2,
      "canisters": 4,
      "noHints": false,
      "weakFocus": false,
      "examMode": false
    },
    {
      "id": "ikmal",
      "name": "Kritik Yakıt & İkmal Hattı",
      "badge": "STRATEJİ",
      "desc": "%45 yakıtla kalkış! Rüzgârı arkana al, bidon topla, yakıt depolarında soru çözerek dolum yap.",
      "startFuel": 45,
      "waypoints": 3,
      "targets": 3,
      "depots": 3,
      "canisters": 7,
      "noHints": false,
      "weakFocus": false,
      "examMode": false
    },
    {
      "id": "rota",
      "name": "Rota Takibi & Keşif",
      "badge": "NAVİGASYON",
      "desc": "5 rota kapısından sapmadan geç, yakıtı koru ve varış pistine kusursuz iniş yap.",
      "startFuel": 100,
      "waypoints": 5,
      "targets": 2,
      "depots": 2,
      "canisters": 4,
      "noHints": false,
      "weakFocus": false,
      "examMode": false
    },
    {
      "id": "zayif",
      "name": "Zayıf Kazanım Operasyonu",
      "badge": "AKILLI TEKRAR",
      "desc": "Arşivde en çok yanlış yaptığın veya eksik kalan kazanımları otomatik öne çıkarır!",
      "startFuel": 90,
      "waypoints": 3,
      "targets": 5,
      "depots": 2,
      "canisters": 5,
      "noHints": false,
      "weakFocus": true,
      "examMode": false
    },
    {
      "id": "final",
      "name": "Final Kaptanlık Yazılı Provası",
      "badge": "SERTİFİKALI",
      "desc": "7 kazanımdan 1’er İPUÇSUZ yazılı sorusu! Bitirince PNG Pilot Lisansı / Başarı Belgesi kazan!",
      "startFuel": 95,
      "waypoints": 3,
      "targets": 7,
      "depots": 2,
      "canisters": 5,
      "noHints": true,
      "weakFocus": false,
      "examMode": true
    }
  ],
  "units": [
    {
      "id": "alan",
      "code": "KAZANIM 1",
      "shortTitle": "Dikdörtgenin Alanı",
      "title": "Dikdörtgenin Alanı (Birim Karelerden Yeni Nesil Alan Problemlerine)",
      "outcome": "Birim karelerden yola çıkarak dikdörtgenin alanını bulma",
      "accent": "#0284c7",
      "summary": [
        "Bir dikdörtgenin düzlemde kapladığı yüzey büyüklüğüne alan denir. Alanı bulmak için dikdörtgenin içini boşluksuz ve taşmasız kaplayan 1×1’lik birim karelerin sayısını hesaplarız.",
        "Her satırda eşit sayıda birim kare bulunduğu için tek tek saymak yerine satır sayısı ile sütun sayısını çarparız. Bu nedenle dikdörtgenin alanı kısa kenar ile uzun kenarının çarpımına eşittir.",
        "Bileşik (kesilmiş veya eklenmiş) şekillerde büyük dikdörtgenin alanından çıkarılan kısmın alanı çıkarılır ya da şekil iki küçük dikdörtgene bölünerek alanlar toplanır."
      ],
      "formula": "Dikdörtgenin Alanı = Kısa Kenar × Uzun Kenar  →  A = a × b   (Birim: br², cm², m²)",
      "rules": [
        "Bir dikdörtgenin içine sığan toplam 1×1 birim kare sayısı = Satır sayısı × Sütun sayısı.",
        "Alanı ve bir kenarı verilen dikdörtgenin diğer kenarı: Bilinmeyen Kenar = Alan ÷ Bilinen Kenar.",
        "Kare, tüm kenarları eşit özel bir dikdörtgendir: Karenin Alanı = a × a.",
        "Eş fayans / karo döşeme sorularında: Gerekli Fayans Sayısı = Büyük Zemin Alanı ÷ 1 Fayansın Alanı."
      ],
      "notes": [
        "Yeni nesil sorularda dikdörtgenin ortası lekeli veya kapalı verilebilir! Dış kenarlardaki satır ve sütun karelerini sayarak toplam alanı kolayca bulabilirsin.",
        "Birim dönüşümüne dikkat: 1 m = 100 cm. Kenarlar farklı birimlerle verildiyse çarpmadan önce aynı birime çevir."
      ],
      "workedExample": {
        "problem": "Kısa kenarı 12 m, uzun kenarı 20 m olan dikdörtgen şeklindeki bir uçak hangarının köşesinden kenarları 4 m ve 6 m olan dikdörtgen bir depo bölümü ayrılıyor. Kalan alan kaç m² dir?",
        "steps": [
          "Tüm hangarın alanı = 12 × 20 = 240 m².",
          "Ayrılan depo bölümünün alanı = 4 × 6 = 24 m².",
          "Kalan alan = 240 − 24 = 216 m² bulunur."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 244 170\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"244\" height=\"170\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"48\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"76\" y=\"22\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"104\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"132\" y=\"22\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"160\" y=\"22\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"188\" y=\"22\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"76\" y=\"50\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"104\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"132\" y=\"50\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"160\" y=\"50\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"188\" y=\"50\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"76\" y=\"78\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"104\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"132\" y=\"78\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"160\" y=\"78\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"188\" y=\"78\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"106\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"76\" y=\"106\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"104\" y=\"106\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"132\" y=\"106\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"160\" y=\"106\" width=\"28\" height=\"28\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"188\" y=\"106\" width=\"28\" height=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"22\" width=\"168\" height=\"112\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2.4\"/><text x=\"132.0\" y=\"16\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0369a1\">6 birim</text><text x=\"40\" y=\"82.0\" text-anchor=\"end\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0369a1\">4 br</text><text x=\"122.0\" y=\"162\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">4 satır × 6 sütun = 24 birimkare</text></svg>",
      "questions": [
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Birim karelerle kaplı bir hangar zemininin orta kısmı branda ile örtülmüştür. Kenarlardaki birim karelere göre zeminin TAMAMININ alanı kaç birimkaredir?",
          "svg": "<svg viewBox=\"0 0 276 183\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"276\" height=\"183\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"48\" y=\"22\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"73\" y=\"22\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"98\" y=\"22\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"123\" y=\"22\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"148\" y=\"22\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"173\" y=\"22\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"198\" y=\"22\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"223\" y=\"22\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"47\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"73\" y=\"47\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"98\" y=\"47\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"123\" y=\"47\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"148\" y=\"47\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"173\" y=\"47\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"198\" y=\"47\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"223\" y=\"47\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"72\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"73\" y=\"72\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"98\" y=\"72\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"123\" y=\"72\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"148\" y=\"72\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"173\" y=\"72\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"198\" y=\"72\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"223\" y=\"72\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"97\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"73\" y=\"97\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"98\" y=\"97\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"123\" y=\"97\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"148\" y=\"97\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"173\" y=\"97\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"198\" y=\"97\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"223\" y=\"97\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"122\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"73\" y=\"122\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"98\" y=\"122\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"123\" y=\"122\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"148\" y=\"122\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"173\" y=\"122\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"198\" y=\"122\" width=\"25\" height=\"25\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"223\" y=\"122\" width=\"25\" height=\"25\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"22\" width=\"200\" height=\"125\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2.4\"/><rect x=\"96\" y=\"45\" width=\"104\" height=\"79\" rx=\"12\" fill=\"#334155\" opacity=\"0.92\"/><text x=\"148.0\" y=\"88.5\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#f8fafc\">KAPALI BÖLGE</text><text x=\"148.0\" y=\"16\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0369a1\">8 birim</text><text x=\"40\" y=\"88.5\" text-anchor=\"end\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0369a1\">5 br</text><text x=\"138.0\" y=\"175\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">Branda altındaki kareler de dikdörtgene dâhildir</text></svg>",
          "options": [
            "26 br²",
            "28 br²",
            "40 br²",
            "48 br²"
          ],
          "answer": 2,
          "hint": "Brandanın altını tek tek saymana gerek yok; toplam satır sayısı ile toplam sütun sayısını çarp!",
          "explanation": "Zemin 5 satır ve 8 sütundan oluşur. Tamamının alanı = 5 × 8 = 40 birimkaredir."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Kenar uzunlukları 12 m ve 18 m olan dikdörtgen biçimindeki apronun köşesinden, kenarları 4 m ve 6 m olan dikdörtgen bir alan bakım çadırı için ayrılıyor. Kalan boyalı apron alanı kaç m² dir?",
          "svg": "<svg viewBox=\"0 0 340 175\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"340\" height=\"175\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"55\" y=\"28\" width=\"210\" height=\"112\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2.5\"/><rect x=\"195\" y=\"28\" width=\"70\" height=\"56\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><text x=\"230\" y=\"60\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">Kesilen</text><text x=\"230\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b91c1c\">4×6</text><text x=\"160\" y=\"20\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">18 m</text><text x=\"45\" y=\"88\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#0369a1\">12 m</text><text x=\"125\" y=\"100\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0c4a6e\">Boyalı Alan = ?</text><text x=\"170\" y=\"164\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#334155\">Büyük alandan kesilen alanı çıkar</text></svg>",
          "options": [
            "182 m²",
            "192 m²",
            "216 m²",
            "240 m²"
          ],
          "answer": 1,
          "hint": "Önce 12 × 18 işlemini yap, sonra 4 × 6 sonucunu çıkar.",
          "explanation": "Tüm apron = 12 × 18 = 216 m². Bakım çadırı = 4 × 6 = 24 m². Kalan = 216 − 24 = 192 m²."
        },
        {
          "type": "grid-draw",
          "level": "Etkileşimli",
          "prompt": "PİST ÇİZİM GÖREVİ: Birim kareli alanda alanı 18 birimkare ve uzun kenarı 6 birim olan dikdörtgen pisti oluştur!",
          "targetArea": 18,
          "targetPerimeter": 18,
          "exactDims": [
            3,
            6
          ],
          "maxRows": 6,
          "maxCols": 8,
          "hint": "Uzun kenar 6 birim ise 6 × ? = 18 olur? Kısa kenarı bul ve ızgarada seç!",
          "explanation": "18 ÷ 6 = 3 birim kısa kenardır. 3×6 (veya 6×3) dikdörtgenin alanı 18 birimkaredir."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Alanı 96 cm² olan dikdörtgen biçimindeki bir uçuş kartının kısa kenarı 8 cm’dir. Bu kartın ÇEVRE uzunluğu kaç cm’dir?",
          "options": [
            "20 cm",
            "36 cm",
            "40 cm",
            "44 cm"
          ],
          "answer": 2,
          "hint": "Önce uzun kenarı (96 ÷ 8) bul, sonra çevreyi 2 × (kısa + uzun) ile hesapla.",
          "explanation": "Uzun kenar = 96 ÷ 8 = 12 cm. Çevre = 2 × (8 + 12) = 2 × 20 = 40 cm."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Kenar uzunlukları 15 m ve 8 m olan dikdörtgen şeklindeki bir bekleme salonunun zemini, her birinin alanı 4 m² olan kare halılarla hiç boşluk kalmadan kaplanacaktır. En az kaç halı gerekir?",
          "options": [
            "24",
            "28",
            "30",
            "32"
          ],
          "answer": 2,
          "hint": "Salonun toplam alanını bulup bir halının alanına (4 m²) böl.",
          "explanation": "Salon alanı = 15 × 8 = 120 m². Gerekli halı = 120 ÷ 4 = 30 adet."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Bir kenarı 12 cm olan bir kare ile kısa kenarı 9 cm olan bir dikdörtgenin ALANLARI birbirine eşittir. Buna göre dikdörtgenin uzun kenarı kaç cm’dir?",
          "options": [
            "14 cm",
            "15 cm",
            "16 cm",
            "18 cm"
          ],
          "answer": 2,
          "hint": "Önce karenin alanını (12 × 12 = 144) bul, sonra 9’a böl!",
          "explanation": "Karenin alanı = 12 × 12 = 144 cm². Dikdörtgenin uzun kenarı = 144 ÷ 9 = 16 cm."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Kısa kenarı 7 cm, uzun kenarı 14 cm olan bir dikdörtgen tam ortasından kesilerek iki eş KARE elde ediliyor. Bu karelerden birinin alanı kaç cm² dir?",
          "options": [
            "28 cm²",
            "49 cm²",
            "56 cm²",
            "98 cm²"
          ],
          "answer": 1,
          "hint": "14 cm’lik kenar ikiye bölününce 7×7’lik iki kare oluşur.",
          "explanation": "Her bir karenin kenarı 7 cm olur. Alanı = 7 × 7 = 49 cm² (veya 7×14=98; 98÷2=49)."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Birim karelerden oluşan bir dikdörtgenin çevresi 26 birim ve kısa kenarı 5 birimdir. Bu dikdörtgenin içine kaç tane 1×1’lik birim kare sığar?",
          "options": [
            "35",
            "40",
            "45",
            "65"
          ],
          "answer": 1,
          "hint": "Önce yarı çevreyi (26 ÷ 2 = 13) bul, 5’i çıkarıp uzun kenarı bul, sonra alanı hesapla!",
          "explanation": "Kısa + Uzun = 26 ÷ 2 = 13 birim. Uzun kenar = 13 − 5 = 8 birim. Alan = 5 × 8 = 40 birimkare."
        }
      ]
    },
    {
      "id": "cevre",
      "code": "KAZANIM 2",
      "shortTitle": "Dikdörtgenin Çevresi",
      "title": "Çevresi Verilen Dikdörtgenin Doğal Sayı Kenar Uzunluklarını Yorumlama",
      "outcome": "Çevresi verilen dikdörtgenin kenar uzunluklarını (doğal sayı) yorumlama",
      "accent": "#d97706",
      "summary": [
        "Dikdörtgenin karşılıklı kenar uzunlukları birbirine eşit olduğu için çevre uzunluğu 2 kısa ve 2 uzun kenarın toplamıdır: Ç = 2 × (a + b).",
        "Çevresi verilen bir dikdörtgenin kenar uzunluklarını yorumlarken ilk adım her zaman çevreyi 2’ye bölmektir: a + b = Çevre ÷ 2.",
        "Aynı çevre uzunluğuna sahip fakat farklı kenarlara sahip birçok dikdörtgen çizilebilir. Kenarlar birbirine yaklaştıkça alan BÜYÜR, kenarlar birbirinden uzaklaştıkça alan KÜÇÜLÜR."
      ],
      "formula": "Ç = 2 × (a + b)   ⇒   a + b = Ç ÷ 2   |   En Büyük Alan: Kenarlar En Yakın",
      "rules": [
        "Çevresi verilen dikdörtgende 1 kısa + 1 uzun kenarın toplamı daima çevrenin yarısıdır.",
        "Doğal sayı kenar uzunlukları 1’den başlar (0 cm uzunluğunda kenar olamaz!).",
        "Kare de özel bir dikdörtgendir; soruda 'kenarları farklı' denmedikçe eşit kenarlı (a = b) durum da sayılır.",
        "Aynı uzunluktaki bir tel bükülerek farklı dikdörtgenler yapıldığında çevre SABİT kalır ama alan DEĞİŞİR."
      ],
      "notes": [
        "En büyük alanı bulmak için (a + b) toplamını iki eşit ya da ardışık sayıya böl! Örn: a+b=15 ise 7 ve 8 → Alan 56.",
        "En küçük alanı bulmak için kısa kenarı 1 seç! Örn: a+b=15 ise 1 ve 14 → Alan 14."
      ],
      "workedExample": {
        "problem": "40 m uzunluğunda bir çit ile kenarları doğal sayı olan dikdörtgen biçiminde bir bahçe çevrilecektir. Bu bahçenin alanı EN ÇOK ve EN AZ kaç m² olabilir?",
        "steps": [
          "Yarı çevre: a + b = 40 ÷ 2 = 20 m.",
          "En büyük alan için kenarlar birbirine en yakın seçilir: 10 m ve 10 m → 10 × 10 = 100 m².",
          "En küçük alan için kenarlar en uzak seçilir: 1 m ve 19 m → 1 × 19 = 19 m²."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 330 155\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"155\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"70\" y=\"34\" width=\"190\" height=\"80\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"165\" y=\"25\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#b45309\">a (uzun kenar)</text><text x=\"165\" y=\"132\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#b45309\">a (uzun kenar)</text><text x=\"60\" y=\"79\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0369a1\">b (kısa)</text><text x=\"270\" y=\"79\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0369a1\">b (kısa)</text><text x=\"165\" y=\"79\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#78350f\">a + b = Çevre ÷ 2</text></svg>",
      "questions": [
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir pilot, elindeki 36 cm’lik teli hiç parça artırmadan bükerek kenar uzunlukları doğal sayı olan dikdörtgen çerçeveler yapacaktır. Bu çerçevenin alanı EN ÇOK kaç cm² olabilir? (Kare dâhil)",
          "svg": "<svg viewBox=\"0 0 330 155\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"155\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"70\" y=\"34\" width=\"190\" height=\"80\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"165\" y=\"25\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#b45309\">a</text><text x=\"165\" y=\"132\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#b45309\">a</text><text x=\"60\" y=\"79\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0369a1\">b</text><text x=\"270\" y=\"79\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0369a1\">b</text><text x=\"165\" y=\"79\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#78350f\">Çevre = 36 cm</text></svg>",
          "options": [
            "72 cm²",
            "77 cm²",
            "80 cm²",
            "81 cm²"
          ],
          "answer": 3,
          "hint": "a + b = 36 ÷ 2 = 18. Toplamı 18 olan kenarları birbirine en yakın seç!",
          "explanation": "a + b = 18 cm. En büyük alan için a = 9 cm ve b = 9 cm seçilir: 9 × 9 = 81 cm²."
        },
        {
          "type": "grid-draw",
          "level": "Etkileşimli",
          "prompt": "ROTA ÇEVRESİ GÖREVİ: Çevresi 16 birim ve alanı 15 birimkare olan dikdörtgeni birim kareli alanda oluştur!",
          "targetArea": 15,
          "targetPerimeter": 16,
          "exactDims": [
            3,
            5
          ],
          "maxRows": 6,
          "maxCols": 8,
          "hint": "Çevre 16 ise a + b = 8 ve a × b = 15 olacak iki doğal sayı hangileri?",
          "explanation": "a + b = 8 ve a × b = 15 → Kenarlar 3 birim ve 5 birimdir."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Çevresi 22 cm ve kenar uzunlukları doğal sayı olan kaç FARKLI dikdörtgen çizilebilir?",
          "options": [
            "4",
            "5",
            "6",
            "10"
          ],
          "answer": 1,
          "hint": "a + b = 22 ÷ 2 = 11 yapan doğal sayı çiftlerini yaz: (1,10), (2,9)...",
          "explanation": "a + b = 11. Çiftler: (1,10), (2,9), (3,8), (4,7), (5,6) → Toplam 5 farklı dikdörtgen."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Çevresi 26 m olan dikdörtgen bir oyun alanının kısa kenarı en az 4 m olmak zorundadır. Buna göre uzun kenarı doğal sayı olarak EN FAZLA kaç m olabilir?",
          "options": [
            "8 m",
            "9 m",
            "10 m",
            "12 m"
          ],
          "answer": 1,
          "hint": "a + b = 26 ÷ 2 = 13. Kısa kenarı en küçük değeri olan 4 seç!",
          "explanation": "Kısa + Uzun = 13 m. Kısa kenar en az 4 m ise uzun kenar en fazla 13 − 4 = 9 m olabilir."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Çevresi 32 cm olan bir dikdörtgenin uzun kenarı, kısa kenarının 3 katıdır. Bu dikdörtgenin ALANI kaç cm² dir?",
          "options": [
            "48 cm²",
            "56 cm²",
            "64 cm²",
            "96 cm²"
          ],
          "answer": 0,
          "hint": "a + b = 16. Biri 1 kat, diğeri 3 kat → Toplam 4 kat = 16!",
          "explanation": "a + b = 32 ÷ 2 = 16 cm. 1 kat + 3 kat = 4 kat = 16 → Kısa kenar = 4 cm, Uzun kenar = 12 cm. Alan = 4 × 12 = 48 cm²."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Çevresi 20 cm olan, kenarları doğal sayı bir dikdörtgenin alabileceği EN BÜYÜK alan ile EN KÜÇÜK alan arasındaki fark kaç cm² dir? (Kare dâhil)",
          "options": [
            "15 cm²",
            "16 cm²",
            "18 cm²",
            "21 cm²"
          ],
          "answer": 1,
          "hint": "a + b = 10. En büyük (5×5=25) ile en küçük (1×9=9) alanların farkını bul.",
          "explanation": "a + b = 10. En büyük alan = 5 × 5 = 25 cm², En küçük alan = 1 × 9 = 9 cm². Fark = 25 − 9 = 16 cm²."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Çevresi 28 cm olan bir dikdörtgenin uzun kenarı 2 cm kısaltılıp kısa kenarı 2 cm uzatılırsa yeni oluşan dikdörtgenin çevresi hakkında ne söylenebilir?",
          "options": [
            "4 cm azalır",
            "4 cm artar",
            "Değişmez, yine 28 cm olur",
            "2 cm artar"
          ],
          "answer": 2,
          "hint": "(a − 2) + (b + 2) toplamı değişir mi?",
          "explanation": "Bir kenar 2 cm kısalıp diğeri 2 cm uzadığında (a + b) toplamı değişmez; dolayısıyla çevre yine 28 cm kalır."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Çevresi 34 cm ve kenarları birbirinden farklı doğal sayılar olan bir dikdörtgenin uzun kenarı aşağıdakilerden hangisi OLAMAZ?",
          "options": [
            "9 cm",
            "12 cm",
            "16 cm",
            "17 cm"
          ],
          "answer": 3,
          "hint": "a + b = 34 ÷ 2 = 17. Uzun kenar 17 olursa kısa kenar kaç olur?",
          "explanation": "a + b = 17 olmalıdır. Uzun kenar 17 cm olursa kısa kenar 0 cm olur ki 0 cm uzunluğunda kenar olamaz!"
        }
      ]
    },
    {
      "id": "cokgen-tanim",
      "code": "KAZANIM 3",
      "shortTitle": "Çokgen Tanımı",
      "title": "Çokgeni Ardışık Kesişen Doğruların Oluşturduğu Kapalı Şekil Olarak Yorumlama",
      "outcome": "Çokgeni, ardışık kesişen doğruların oluşturduğu kapalı şekil olarak yorumlama",
      "accent": "#15803d",
      "summary": [
        "Düzlemde en az üç doğrunun ardışık olarak kesişmesiyle (yani doğru parçalarının uç uca birleşmesiyle) sınırlanan tamamen KAPALI şekillere çokgen denir.",
        "Bir şeklin çokgen sayılması için 3 şart birlikte sağlanmalıdır: (1) En az 3 kenarı olmalı, (2) Tüm kenarları düz doğru parçası olmalı, (3) Şekil tamamen kapalı olup kenarları yalnızca köşelerde kesişmelidir.",
        "İçeriye doğru girintisi (çöküntüsü) olan ama tüm kenarları düz ve kapalı şekiller de (örneğin ok ucu şekli) ÇOKGENDİR! Buna karşılık çember, yarım daire, elips veya ucu açık çizimler çokgen değildir."
      ],
      "formula": "Çokgen Şartı = En Az 3 Doğru Parçası + Tamamen Kapalı + Eğri Kenar Yok",
      "rules": [
        "2 doğru en fazla 1 noktada kesişir; kapalı bir bölge oluşturamaz. Bu yüzden 2 kenarlı çokgen yoktur.",
        "En az kenarlı çokgen 3 kenarlı ÜÇGEN’dir.",
        "Kenarları düz olmak şartıyla girintili (içbükey) kapalı şekiller de çokgendir.",
        "Kenarlarından yalnızca BİR TANESİ bile eğri (yay) ise o şekil çokgen olamaz (örneğin yarım daire veya daire dilimi)."
      ],
      "notes": [
        "Öğrencilerin en çok düştüğü tuzak: Girintili (ok veya yıldız biçimli) düz kenarlı şekilleri çokgen değil sanmak! Kenarları düzse ve kapalıysa o şekil KESİNLİKLE çokgendir.",
        "Ardışık kesişen doğruların kesişim noktaları köşeleri, iki köşe arasındaki parçalar ise kenarları oluşturur."
      ],
      "workedExample": {
        "problem": "Yarım daire, ok ucu biçimli 5 kenarlı kapalı şekil ve 4 kenarlı ucu açık çizimden hangisi veya hangileri çokgendir?",
        "steps": [
          "Yarım daire: Eğri yayı olduğu için çokgen DEĞİLDİR.",
          "Ok ucu biçimli 5 kenarlı kapalı şekil: Tüm kenarları doğru parçası ve kapalı olduğu için ÇOKGENDİR (beşgen).",
          "Ucu açık çizim: Kapalı olmadığı için çokgen DEĞİLDİR."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 390 155\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"155\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"60,26 100,52 86,98 34,98 20,52\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><text x=\"60\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">✔ ÇOKGEN</text><text x=\"60\" y=\"138\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kapalı &amp; Doğrusal</text><circle cx=\"195\" cy=\"64\" r=\"34\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"195\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✘ DEĞİL</text><text x=\"195\" y=\"138\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Kenarları Eğri</text><polyline points=\"285,95 300,30 350,30 365,86\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"325\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">✘ DEĞİL</text><text x=\"325\" y=\"138\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Uçları Açık</text></svg>",
      "questions": [
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Şekilde numaralandırılmış geometrik çizimlerden hangileri bir ÇOKGENDİR?",
          "svg": "<svg viewBox=\"0 0 400 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"20,40 82,40 65,64 82,88 20,88\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2.4\"/><text x=\"51\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">I</text><path d=\"M115,84 A34,34 0 0,1 183,84 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2.4\"/><text x=\"149\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">II</text><polygon points=\"222,36 256,36 272,64 256,92 222,92 206,64\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.4\"/><text x=\"239\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">III</text><polyline points=\"306,88 322,34 366,34 378,76\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.8\"/><text x=\"342\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">IV</text></svg>",
          "options": [
            "Yalnız III",
            "I ve III",
            "II ve III",
            "I, II ve III"
          ],
          "answer": 1,
          "hint": "I numaralı şeklin kenarları tamamen düz ve kapalı! II eğri kenarlı, IV ise açık.",
          "explanation": "I (girintili beşgen) ve III (altıgen) tüm kenarları doğru parçası ve kapalı olduğundan çokgendir. II yay içerir, IV açıktır."
        },
        {
          "type": "mcq",
          "level": "Temel",
          "prompt": "Düzlemde ardışık olarak kesişen doğrularla kapalı bir çokgen oluşturabilmek için EN AZ kaç doğru gerekir?",
          "options": [
            "2",
            "3",
            "4",
            "5"
          ],
          "answer": 1,
          "hint": "İki doğru parçasıyla kapalı bir bölge sınırlanabilir mi?",
          "explanation": "Kapalı bir çokgensel bölge oluşturmak için en az 3 doğru gerekir (Üçgen)."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Bir yarım daire ile bir dikdörtgen karşılaştırılıyor. Yarım dairenin çokgen OLMAMASININ temel sebebi aşağıdakilerden hangisidir?",
          "options": [
            "Kapalı olmaması",
            "Köşesinin bulunmaması",
            "Kenarlarından birinin eğri (çember yayı) olması",
            "Alanının hesaplanamaması"
          ],
          "answer": 2,
          "hint": "Çokgenin tüm kenarları nasıl çizgilerden oluşmalıdır?",
          "explanation": "Yarım daire kapalıdır ancak yay kısmı doğru parçası olmadığı için çokgen değildir."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir mimar, tamamen düz cam paneller kullanarak kapalı bir hava trafik kontrol kulesi tabanı tasarlıyor. Kullandığı ardışık kesişen cam duvar sayısı 7 olduğuna göre bu taban hangi çokgendir?",
          "options": [
            "Altıgen",
            "Yedigen",
            "Sekizgen",
            "Dokuzgen"
          ],
          "answer": 1,
          "hint": "Çokgenler kenar (ardışık doğru parçası) sayısına göre adlandırılır.",
          "explanation": "7 düz kenarın oluşturduğu kapalı şekil Yedigen olarak adlandırılır."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Aşağıdaki ifadelerden hangisi her zaman DOĞRUDUR?",
          "options": [
            "Kapalı olan her geometrik şekil bir çokgendir.",
            "Doğru parçalarından oluşan her şekil çokgendir.",
            "En az 3 doğru parçasının uç uca eklenerek oluşturduğu basit kapalı şekil çokgendir.",
            "Çokgenlerin tüm kenar uzunlukları eşit olmak zorundadır."
          ],
          "answer": 2,
          "hint": "Çember kapalıdır ama çokgen değildir; açık kırık çizgi doğru parçalarından oluşur ama kapalı değildir.",
          "explanation": "Hem 'en az 3 doğru parçası' hem de 'kapalı şekil' şartı birlikte sağlanmalıdır."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Efe, düz çubuklarla kapalı bir şekil kurmak istiyor. Elinde 4 adet düz çubuk ve 1 adet yarım çember biçiminde eğri tel var. Efe bir çokgen yapmak isterse hangi parçaları kullanabilir?",
          "options": [
            "3 çubuk + eğri tel",
            "4 çubuk + eğri tel",
            "Yalnızca 2 çubuk",
            "3 veya 4 düz çubuk (eğri teli kullanmadan)"
          ],
          "answer": 3,
          "hint": "Çokgende eğri parça kullanılamaz ve en az 3 düz çubuk gerekir.",
          "explanation": "Eğri tel kullanılırsa çokgen olmaz. 3 çubukla üçgen, 4 çubukla dörtgen yapılabilir."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Bir çokgende iki ardışık doğrunun kesiştiği noktaya ne ad verilir ve bu noktalardan bir sekizgende kaç tane vardır?",
          "options": [
            "Kenar — 8 tane",
            "Köşe — 8 tane",
            "Köşegen — 8 tane",
            "Merkez — 8 tane"
          ],
          "answer": 1,
          "hint": "Ardışık kenarların birleştiği sivri noktaları düşün.",
          "explanation": "Ardışık doğruların kesişim noktaları köşedir. Sekizgende 8 köşe bulunur."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir kağıt parçası üzerindeki dikdörtgenin bir köşesi makasla düz bir çizgi boyunca kesilip atılıyor. Geriye kalan kapalı şekil hakkında ne söylenebilir?",
          "options": [
            "Artık çokgen değildir.",
            "Üçgene dönüşür.",
            "Beşgene dönüşür.",
            "Yine dörtgen kalır."
          ],
          "answer": 2,
          "hint": "Dikdörtgenin 4 kenarı vardı; bir köşeyi düz kesince orada 1 yeni kenar oluşur!",
          "explanation": "Bir köşe düz kesildiğinde eski 4 kenar kısalır ve kesim yerinde 1 yeni kenar eklenir → 5 kenarlı kapalı şekil (Beşgen) oluşur!"
        }
      ]
    },
    {
      "id": "cokgen-ozellik",
      "code": "KAZANIM 4",
      "shortTitle": "Çokgenlerin Özellikleri",
      "title": "Çokgenlerin Elemanları, Köşegenler ve Gözlemler",
      "outcome": "Çokgenlerin özellikleriyle ilgili gözlemlerini açıklama",
      "accent": "#7c3aed",
      "summary": [
        "Bir çokgenin dört temel özelliği incelenir: Kenarlar, Köşeler, İç Açılar ve Köşegenler. Her çokgende Kenar Sayısı = Köşe Sayısı = İç Açı Sayısı daima eşittir.",
        "Ardışık (komşu) iki köşeyi birleştiren doğru parçası KENAR; komşu OLMAYAN iki köşeyi birleştiren doğru parçası ise KÖŞEGENDİR. Üçgende tüm köşeler birbirine komşu olduğundan üçgenin hiç köşegeni yoktur!",
        "Bir çokgenin bir köşesinden çizilebilen tüm köşegenler çizildiğinde çokgen üçgenlere ayrılır. Ayrıca tüm kenarları ve tüm iç açıları eşit çokgenlere DÜZGÜN ÇOKGEN denir."
      ],
      "formula": "Kenar = Köşe = İç Açı = n   |   Bir Köşeden Çizilen Köşegen = n − 3",
      "rules": [
        "Üçgenin 0, dörtgenin 2, beşgenin 5, altıgenin 9 köşegeni vardır.",
        "Bir köşeden çizilebilecek köşegen sayısı = Kenar sayısı − 3 (kendisi ve 2 komşusu hariç).",
        "Bir köşeden çizilen köşegenler n kenarlı çokgeni (n − 2) tane üçgene böler (örn: beşgen 3 üçgene, altıgen 4 üçgene bölünür).",
        "Düzgün çokgen için HEM tüm kenarlar HEM tüm iç açılar eşit olmalıdır (Kare düzgündür, ama dikdörtgen ve eşkenar dörtgen her zaman düzgün değildir)."
      ],
      "notes": [
        "Yazılı favorisi: 'Dikdörtgenin tüm açıları 90° olduğu hâlde neden düzgün çokgen değildir?' Cevap: Tüm kenar uzunlukları eşit olmak zorunda değildir!",
        "Kenar sayısı 1 arttığında köşe sayısı da 1, iç açı sayısı da 1 artar."
      ],
      "workedExample": {
        "problem": "Bir altıgenin A köşesinden çizilebilecek tüm köşegenler çizildiğinde kaç köşegen çizilmiş olur ve altıgen kaç üçgene ayrılır?",
        "steps": [
          "Altıgenin 6 köşesi vardır. A köşesinin kendisine ve komşu 2 köşesine köşegen çizilemez.",
          "Çizilen köşegen sayısı = 6 − 3 = 3 tane.",
          "Bu 3 köşegen altıgeni 6 − 2 = 4 tane üçgene ayırır."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 360 175\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"175\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"180,22 252,68 226,142 134,142 108,68\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2.8\"/><line x1=\"180\" y1=\"22\" x2=\"226\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"180\" y1=\"22\" x2=\"134\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><circle cx=\"180\" cy=\"22\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"252\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"226\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"134\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"108\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><text x=\"180\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">A (Köşe)</text><text x=\"262\" y=\"72\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">B</text><text x=\"234\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">C</text><text x=\"122\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">D</text><text x=\"95\" y=\"72\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">E</text><text x=\"242\" y=\"42\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6d28d9\">Kenar</text><text x=\"180\" y=\"114\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#e11d48\">Köşegenler</text><text x=\"180\" y=\"168\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Beşgen: 5 kenar • 5 köşe • 5 iç açı • 5 köşegen</text></svg>",
      "questions": [
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Şekildeki altıgenin A köşesinden çizilebilecek tüm köşegenler kesikli çizgiyle gösterilmiştir. Buna göre kaç köşegen çizilmiş ve altıgen kaç üçgene ayrılmıştır?",
          "svg": "<svg viewBox=\"0 0 340 168\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"340\" height=\"168\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"120,28 220,28 265,84 220,140 120,140 75,84\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2.6\"/><line x1=\"120\" y1=\"28\" x2=\"265\" y2=\"84\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"120\" y1=\"28\" x2=\"220\" y2=\"140\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"120\" y1=\"28\" x2=\"120\" y2=\"140\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><circle cx=\"120\" cy=\"28\" r=\"5\" fill=\"#e11d48\"/><text x=\"115\" y=\"20\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#e11d48\">A</text><text x=\"170\" y=\"160\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">A köşesinden çizilen tüm köşegenler</text></svg>",
          "options": [
            "2 köşegen, 3 üçgen",
            "3 köşegen, 4 üçgen",
            "4 köşegen, 5 üçgen",
            "3 köşegen, 3 üçgen"
          ],
          "answer": 1,
          "hint": "Şekildeki kırmızı kesikli çizgileri ve oluşan üçgensel bölgeleri say!",
          "explanation": "Altıgenin bir köşesinden 6 − 3 = 3 köşegen çizilir ve bu köşegenler şekli 4 üçgene böler."
        },
        {
          "type": "mcq",
          "level": "Temel",
          "prompt": "Aşağıdaki çokgenlerden hangisinin hiç köşegeni yoktur?",
          "options": [
            "Üçgen",
            "Dörtgen",
            "Beşgen",
            "Altıgen"
          ],
          "answer": 0,
          "hint": "Komşu olmayan iki köşesi bulunmayan çokgen hangisidir?",
          "explanation": "Üçgende bütün köşeler birbirine komşudur; bu yüzden köşegen çizilemez."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Kenar sayısı, köşe sayısı ve iç açı sayısının toplamı 24 olan çokgen aşağıdakilerden hangisidir?",
          "options": [
            "Altıgen",
            "Yedigen",
            "Sekizgen",
            "Dokuzgen"
          ],
          "answer": 2,
          "hint": "Bu üç sayı her çokgende birbirine eşittir; 24’ü 3’e böl!",
          "explanation": "Kenar = Köşe = İç Açı = 24 ÷ 3 = 8 → Sekizgen."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir öğrenci: 'Dikdörtgenin bütün iç açıları 90° yani birbirine eşit olduğu için her dikdörtgen düzgün çokgendir.' diyor. Bu ifade hakkında ne söylenebilir?",
          "options": [
            "Doğrudur, çünkü tüm açıları eşittir.",
            "Yanlıştır, çünkü dikdörtgenin tüm kenarları eşit olmak zorunda değildir.",
            "Doğrudur, çünkü köşegenleri eşittir.",
            "Yanlıştır, çünkü dikdörtgenin 4 köşesi vardır."
          ],
          "answer": 1,
          "hint": "Düzgün çokgen olmanın İKİ şartını hatırla: Eşit açılar + Eşit kenarlar!",
          "explanation": "Düzgün çokgen olması için hem tüm açıları hem tüm kenarları eşit olmalıdır. Dikdörtgende kenarlar farklı olabilir."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Bir beşgenin toplam köşegen sayısı ile bir dörtgenin toplam köşegen sayısının toplamı kaçtır?",
          "svg": "<svg viewBox=\"0 0 360 175\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"175\" rx=\"12\" fill=\"#f8fafc\"/><polygon points=\"180,22 252,68 226,142 134,142 108,68\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2.8\"/><line x1=\"180\" y1=\"22\" x2=\"226\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"180\" y1=\"22\" x2=\"134\" y2=\"142\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><circle cx=\"180\" cy=\"22\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"252\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"226\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"134\" cy=\"142\" r=\"5\" fill=\"#0284c7\"/><circle cx=\"108\" cy=\"68\" r=\"5\" fill=\"#0284c7\"/><text x=\"180\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">A (Köşe)</text><text x=\"262\" y=\"72\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">B</text><text x=\"234\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">C</text><text x=\"122\" y=\"152\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">D</text><text x=\"95\" y=\"72\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">E</text><text x=\"242\" y=\"42\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6d28d9\">Kenar</text><text x=\"180\" y=\"114\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#e11d48\">Köşegenler</text><text x=\"180\" y=\"168\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Beşgen: 5 kenar • 5 köşe • 5 iç açı • 5 köşegen</text></svg>",
          "options": [
            "5",
            "6",
            "7",
            "8"
          ],
          "answer": 2,
          "hint": "Dörtgenin 2, beşgenin 5 köşegeni vardır (beşgenin içinde 5 köşeli yıldız oluşur!).",
          "explanation": "Beşgen (5 köşegen) + Dörtgen (2 köşegen) = 7 köşegen."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir köşesinden en fazla 4 tane köşegen çizilebilen bir çokgenin toplam kaç kenarı vardır?",
          "options": [
            "5",
            "6",
            "7",
            "8"
          ],
          "answer": 2,
          "hint": "Bir köşeden çizilen köşegen = Kenar sayısı − 3. Hangi sayıdan 3 çıkınca 4 kalır?",
          "explanation": "Kenar sayısı − 3 = 4 olduğuna göre Kenar sayısı = 4 + 3 = 7 (Yedigen)."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Aşağıdaki çokgen eşleştirmelerinden hangisi KESİNLİKLE düzgün çokgendir?",
          "options": [
            "Dikdörtgen ve Eşkenar Üçgen",
            "Kare ve Eşkenar Üçgen",
            "İkizkenar Üçgen ve Kare",
            "Paralelkenar ve Eşkenar Dörtgen"
          ],
          "answer": 1,
          "hint": "Hem bütün kenarları hem bütün iç açıları her zaman eşit olan ikiliyi seç.",
          "explanation": "Kare (4 eşit kenar, 4 eşit 90° açı) ve Eşkenar Üçgen (3 eşit kenar, 3 eşit 60° açı) daima düzgün çokgendir."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Bir çokgende ardışık iki köşe arasındaki doğru parçası 6 cm, komşu olmayan iki köşe arasındaki doğru parçası 10 cm olarak ölçülüyor. Buna göre 10 cm olan uzunluk bu çokgenin hangi elemanıdır?",
          "options": [
            "Kenarı",
            "Köşegeni",
            "Çevresi",
            "Yarıçapı"
          ],
          "answer": 1,
          "hint": "Komşu (ardışık) olmayan iki köşeyi birleştiren doğru parçasına ne denir?",
          "explanation": "Komşu olmayan iki köşeyi birleştiren doğru parçası KÖŞEGENDİR."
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
        "Bir çemberin merkezinden çember üzerindeki herhangi bir noktaya çizilen doğru parçasının uzunluğu her zaman o çemberin YARIÇAPINA (r) eşittir.",
        "Merkezleri M₁ ve M₂ olan iki çember K noktasında kesiştiğinde, K noktası her iki çemberin de üzerinde yer alır. Bu yüzden ΔM₁M₂K üçgeninde |M₁K| = r₁ (1. çember yarıçapı) ve |M₂K| = r₂ (2. çember yarıçapı) olur.",
        "Üçgenin kenar uzunluklarını karşılaştırarak türünü belirleyebiliriz: Çemberler eş ise (r₁ = r₂) en azından ikizkenar; ayrıca merkezler arası uzaklık da r’ye eşitse EŞKENAR üçgen oluşur!"
      ],
      "formula": "ΔM₁M₂K’de  |M₁K| = r₁ ,  |M₂K| = r₂   |   |M₁M₂| < r₁ + r₂  (Kesişme Şartı)",
      "rules": [
        "Kesişim noktası K, iki çemberin ortak noktasıdır; merkezlerden K’ye giden kenarlar yarıçaplardır.",
        "Eş iki çember (r₁ = r₂) kesiştiğinde kurulan üçgenin en az iki kenarı eşit olduğundan İKİZKENAR (özel durumda EŞKENAR) üçgendir.",
        "Bir çemberin merkezi diğer eş çemberin ÜZERİNDEYSE |M₁M₂| = r₁ = r₂ olur → EŞKENAR ÜÇGEN!",
        "Çap (R) verilmişse yarıçapı bulmak için mutlaka 2’ye böl: r = Çap ÷ 2.",
        "İki çemberin iki noktada kesişebilmesi için merkezler arası uzaklık r₁ + r₂’den küçük, büyük yarıçaptan küçük yarıçapın farkından (r₂ − r₁) büyük olmalıdır."
      ],
      "notes": [
        "Yazılıda en çok puan kaybettiren ayrıntı: Soruda 'yarıçap' yerine 'ÇAP' verilmesi! Okurken çap mı yarıçap mı mutlaka altını çiz.",
        "İki çemberin iki farklı kesişim noktası (K ve L) ile merkezler birleştirilirse dörtgen (deltoid veya eşkenar dörtgen) oluşur."
      ],
      "workedExample": {
        "problem": "Çapları 10 cm ve 14 cm olan iki çember iki noktada kesişmektedir. Merkezler arası uzaklık 9 cm olduğuna göre merkezler ve bir kesişim noktasıyla oluşan üçgenin çevresi kaç cm’dir?",
        "steps": [
          "1. çemberin yarıçapı: r₁ = 10 ÷ 2 = 5 cm.",
          "2. çemberin yarıçapı: r₂ = 14 ÷ 2 = 7 cm.",
          "Üçgenin kenarları: 5 cm, 7 cm ve 9 cm.",
          "Çevre = 5 + 7 + 9 = 21 cm bulunur."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 390 195\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"195\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"148\" cy=\"106\" r=\"62\" fill=\"rgba(14,165,233,0.12)\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"232\" cy=\"106\" r=\"74\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><polygon points=\"148,106 232,106 180,52\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#059669\" stroke-width=\"2.6\"/><circle cx=\"148\" cy=\"106\" r=\"4.5\" fill=\"#0284c7\"/><circle cx=\"232\" cy=\"106\" r=\"4.5\" fill=\"#d97706\"/><circle cx=\"180\" cy=\"52\" r=\"4.5\" fill=\"#059669\"/><text x=\"139\" y=\"121\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">M₁</text><text x=\"240\" y=\"121\" font-size=\"12\" font-weight=\"800\" fill=\"#d97706\">M₂</text><text x=\"180\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">K (Kesişim)</text><text x=\"150\" y=\"76\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0284c7\">r₁ = 5 cm</text><text x=\"216\" y=\"75\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\">r₂ = 7 cm</text><text x=\"190\" y=\"123\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">|M₁M₂| = 9 cm</text><text x=\"195\" y=\"186\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">|M₁K| = 1. çember yarıçapı • |M₂K| = 2. çember yarıçapı</text></svg>",
      "questions": [
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Şekildeki M₁ ve M₂ merkezli iki radar çemberinin yarıçapları 5 cm ve 7 cm, merkezler arası uzaklık 9 cm’dir. M₁M₂K üçgeninin çevresi ve kenarlarına göre türü nedir?",
          "svg": "<svg viewBox=\"0 0 390 195\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"195\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"148\" cy=\"106\" r=\"62\" fill=\"rgba(14,165,233,0.12)\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"232\" cy=\"106\" r=\"74\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><polygon points=\"148,106 232,106 180,52\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#059669\" stroke-width=\"2.6\"/><circle cx=\"148\" cy=\"106\" r=\"4.5\" fill=\"#0284c7\"/><circle cx=\"232\" cy=\"106\" r=\"4.5\" fill=\"#d97706\"/><circle cx=\"180\" cy=\"52\" r=\"4.5\" fill=\"#059669\"/><text x=\"139\" y=\"121\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">M₁</text><text x=\"240\" y=\"121\" font-size=\"12\" font-weight=\"800\" fill=\"#d97706\">M₂</text><text x=\"180\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">K (Kesişim)</text><text x=\"150\" y=\"76\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0284c7\">r₁ = 5 cm</text><text x=\"216\" y=\"75\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\">r₂ = 7 cm</text><text x=\"190\" y=\"123\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">9 cm</text><text x=\"195\" y=\"186\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"700\" fill=\"#334155\">|M₁K| = 1. çember yarıçapı • |M₂K| = 2. çember yarıçapı</text></svg>",
          "options": [
            "21 cm — Çeşitkenar üçgen",
            "21 cm — İkizkenar üçgen",
            "19 cm — Çeşitkenar üçgen",
            "24 cm — Eşkenar üçgen"
          ],
          "answer": 0,
          "hint": "Üçgenin kenarları 5 cm, 7 cm ve 9 cm’dir; üçü de farklı!",
          "explanation": "Kenarlar 5, 7, 9 cm (hepsi farklı → Çeşitkenar). Çevre = 5 + 7 + 9 = 21 cm."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Şekildeki yarıçapı 6 cm olan eş iki çemberden her birinin merkezi diğer çemberin ÜZERİNDEDİR. Buna göre M₁M₂K üçgeninin türü ve çevresi nedir?",
          "svg": "<svg viewBox=\"0 0 380 185\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"185\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"155\" cy=\"102\" r=\"64\" fill=\"rgba(14,165,233,0.12)\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"219\" cy=\"102\" r=\"64\" fill=\"rgba(16,185,129,0.12)\" stroke=\"#059669\" stroke-width=\"2.5\"/><polygon points=\"155,102 219,102 187,47\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#d97706\" stroke-width=\"2.6\"/><circle cx=\"155\" cy=\"102\" r=\"4.5\" fill=\"#0284c7\"/><circle cx=\"219\" cy=\"102\" r=\"4.5\" fill=\"#059669\"/><circle cx=\"187\" cy=\"47\" r=\"4.5\" fill=\"#d97706\"/><text x=\"145\" y=\"118\" text-anchor=\"end\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">M₁</text><text x=\"228\" y=\"118\" font-size=\"12\" font-weight=\"800\" fill=\"#059669\">M₂</text><text x=\"187\" y=\"38\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#b45309\">K</text><text x=\"190\" y=\"176\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#334155\">Her merkezin diğer çember üzerinde olduğu eş çemberler (r = 6 cm)</text></svg>",
          "options": [
            "İkizkenar — 12 cm",
            "Eşkenar — 18 cm",
            "Çeşitkenar — 18 cm",
            "Eşkenar — 24 cm"
          ],
          "answer": 1,
          "hint": "Merkez diğer çemberin üzerindeyse merkezler arası uzaklık da yarıçapa (6 cm) eşittir!",
          "explanation": "|M₁K| = |M₂K| = |M₁M₂| = 6 cm → Eşkenar üçgen. Çevre = 6 + 6 + 6 = 18 cm."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Çapları 12 cm ve 16 cm olan kesişen iki çemberin merkezleri arası uzaklık 11 cm’dir. Merkezler ve bir kesişim noktasıyla kurulan üçgenin çevresi kaç cm’dir?",
          "options": [
            "25 cm",
            "28 cm",
            "39 cm",
            "44 cm"
          ],
          "answer": 0,
          "hint": "DİKKAT: Çap verilmiş! Önce 12 ÷ 2 ve 16 ÷ 2 ile yarıçapları bul!",
          "explanation": "r₁ = 6 cm, r₂ = 8 cm. Üçgenin kenarları 6, 8 ve 11 cm → Çevre = 6 + 8 + 11 = 25 cm."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Yarıçapları 8 cm olan EŞ iki çember kesişmektedir. Merkezler arası uzaklık 10 cm olduğuna göre kurulan üçgen kenarlarına göre hangi üçgendir?",
          "options": [
            "Eşkenar üçgen",
            "İkizkenar üçgen",
            "Çeşitkenar üçgen",
            "Üçgen oluşmaz"
          ],
          "answer": 1,
          "hint": "Kenar uzunlukları 8 cm, 8 cm ve 10 cm olur.",
          "explanation": "Yalnızca iki kenarı eşit (8 cm ve 8 cm), üçüncü kenarı 10 cm olduğu için İkizkenar üçgendir."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Yarıçapları 5 cm ve 9 cm olan iki çember iki farklı noktada kesişmektedir. Merkezler arası uzaklık doğal sayı olarak EN ÇOK kaç cm olabilir?",
          "options": [
            "13 cm",
            "14 cm",
            "15 cm",
            "18 cm"
          ],
          "answer": 0,
          "hint": "İki çemberin kesişmesi için merkezler arası uzaklık yarıçaplar toplamından (5 + 9) KÜÇÜK olmalıdır!",
          "explanation": "r₁ + r₂ = 5 + 9 = 14 cm. İki noktada kesişmeleri için |M₁M₂| < 14 olmalı → En çok 13 cm."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Yarıçapları 4 cm ve 10 cm olan iki çember iki noktada kesişmektedir. Merkezler arası uzaklık aşağıdakilerden hangisi OLABİLİR?",
          "options": [
            "5 cm",
            "6 cm",
            "11 cm",
            "14 cm"
          ],
          "answer": 2,
          "hint": "Merkezler arası uzaklık (10 − 4 = 6) ile (10 + 4 = 14) arasında olmalıdır!",
          "explanation": "6 cm < |M₁M₂| < 14 cm olmalıdır. Seçeneklerden yalnızca 11 cm bu aralıktadır."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "M₁ ve M₂ merkezli kesişen iki çemberin bir kesişim noktası K’dir. ΔM₁M₂K üçgeninin çevresi 26 cm, |M₁M₂| = 10 cm ve çemberler EŞ olduğuna göre bir çemberin ÇAPI kaç cm’dir?",
          "options": [
            "8 cm",
            "10 cm",
            "16 cm",
            "20 cm"
          ],
          "answer": 2,
          "hint": "Önce (26 − 10) ÷ 2 ile yarıçapı bul; sonra soruda ÇAP istendiği için 2 ile çarp!",
          "explanation": "İki yarıçap toplamı = 26 − 10 = 16 cm → r = 8 cm. Çap = 2 × 8 = 16 cm."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Kesişen iki çemberin merkezleri A ve B, iki kesişim noktası C ve D’dir. Çemberlerin yarıçapları 7 cm ve 7 cm ise ACBD dörtgeninin çevresi kaç cm’dir?",
          "options": [
            "14 cm",
            "21 cm",
            "28 cm",
            "35 cm"
          ],
          "answer": 2,
          "hint": "Dörtgenin AC, AD, BC ve BD kenarlarının dördü de yarıçaptır!",
          "explanation": "AC = AD = BC = BD = 7 cm. Dörtgenin çevresi = 4 × 7 = 28 cm."
        }
      ]
    },
    {
      "id": "dort-islem",
      "code": "KAZANIM 6",
      "shortTitle": "Doğal Sayı Problemleri",
      "title": "Dört İşlem Gerektiren Çok Adımlı Gerçek Yaşam Problemleri",
      "outcome": "Dört işlem gerektiren gerçek yaşam problemlerini çözme",
      "accent": "#e11d48",
      "summary": [
        "Gerçek yaşam problemleri birden fazla adımı birleştirir. İşleme geçmeden önce verilen bilgileri not et, istenen sonucu netleştir ve çözüm planını adım adım kur.",
        "Tablolu alışveriş, taksitli ödeme, kalanlı bölme yorumlama ve geriye doğru ters işlem problemleri 5. sınıf 2. yazılılarının vazgeçilmez soru tipleridir.",
        "İşlem yaparken karalama tahtasını (✏️) kullanarak ara sonuçları yaz ve son adımda mutlaka sağlamayla kontrol et."
      ],
      "formula": "İşlem Önceliği: Parantez ( )  →  Çarpma (×) / Bölme (÷)  →  Toplama (+) / Çıkarma (−)",
      "rules": [
        "Taksit problemleri: Önce Toplam Fiyat − Peşinat = Kalan Borç, sonra Kalan Borç ÷ Taksit Sayısı.",
        "Kalanlı bölme ('tüm yolcuları taşımak için en az kaç araç gerekir?'): Kalan > 0 ise Bölüme +1 eklenir!",
        "Kalanlı bölme ('tam dolu kaç paket yapılabilir?'): Kalan paketlemeye yetmediği için yalnız Bölüm alınır!",
        "Ters işlem problemlerinde sondan başa giderken her işlemin tersi yapılır (+ ↔ −, × ↔ ÷)."
      ],
      "notes": [
        "İki kalanlı bölme arasındaki ince farka dikkat: 'Tüm eşyaları taşımak için en az kaç kutu?' (+1 ekle) vs 'Tam dolu kaç kutu hazırlanır?' (kalanı ekleme).",
        "Soru içindeki 'her biri', 'fazlası', 'yarısı', 'katı' gibi ifadeleri sayısal işleme çevirirken acele etme."
      ],
      "workedExample": {
        "problem": "Bir okul gezisine 212 öğrenci ve 14 öğretmen katılacaktır. Her otobüs en fazla 36 kişi alabildiğine göre herkesin gitmesi için en az kaç otobüs kiralanmalıdır?",
        "steps": [
          "Toplam kişi sayısı = 212 + 14 = 226 kişi.",
          "226 ÷ 36 = 6 bölüm, 10 kalan (6 × 36 = 216).",
          "Kalan 10 kişi için de 1 otobüs gerekir → 6 + 1 = 7 otobüs."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 380 115\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"115\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"22\" width=\"80\" height=\"62\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"52\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\">1. ANLA</text><text x=\"52\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#1e3a8a\">Verilen/İstenen</text><text x=\"101\" y=\"57\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#64748b\">→</text><rect x=\"110\" y=\"22\" width=\"80\" height=\"62\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"150\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#92400e\">2. PLANLA</text><text x=\"150\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#78350f\">İşlem Sırası</text><text x=\"199\" y=\"57\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#64748b\">→</text><rect x=\"208\" y=\"22\" width=\"76\" height=\"62\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"246\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#166534\">3. ÇÖZ</text><text x=\"246\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#14532d\">Adım Adım</text><text x=\"293\" y=\"57\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#64748b\">→</text><rect x=\"302\" y=\"22\" width=\"68\" height=\"62\" rx=\"10\" fill=\"#f3e8ff\" stroke=\"#9333ea\" stroke-width=\"2\"/><text x=\"336\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#6b21a8\">4. TEST</text><text x=\"336\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#581c87\">Sağlama Yap</text><text x=\"190\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">İşlem Önceliği: Parantez ( ) → Çarpma/Bölme → Toplama/Çıkarma</text></svg>",
      "questions": [
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Tablodaki fiyatlara göre havalimanı kafesinden 4 sandviç menüsü, 3 taze meyve suyu ve 5 su alan bir ekip kasaya 1.000 TL veriyor. Kaç TL para üstü alır?",
          "svg": "<svg viewBox=\"0 0 380 128\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"380\" height=\"128\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"14\" width=\"348\" height=\"28\" rx=\"6\" fill=\"#0f172a\"/><text x=\"95\" y=\"33\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">HAVALİMANI KAFE ÜRÜNÜ</text><text x=\"290\" y=\"33\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#38bdf8\">BİRİM FİYAT</text><rect x=\"16\" y=\"46\" width=\"348\" height=\"24\" fill=\"#e0f2fe\"/><text x=\"34\" y=\"62\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Sandviç Menüsü</text><text x=\"290\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">145 TL</text><rect x=\"16\" y=\"72\" width=\"348\" height=\"24\" fill=\"#ffffff\"/><text x=\"34\" y=\"88\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Taze Meyve Suyu</text><text x=\"290\" y=\"88\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">65 TL</text><rect x=\"16\" y=\"98\" width=\"348\" height=\"24\" fill=\"#e0f2fe\"/><text x=\"34\" y=\"114\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Su (500 mL)</text><text x=\"290\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\">20 TL</text></svg>",
          "options": [
            "125 TL",
            "145 TL",
            "175 TL",
            "225 TL"
          ],
          "answer": 0,
          "hint": "4×145 + 3×65 + 5×20 toplamını bul ve 1.000’den çıkar.",
          "explanation": "Sandviç: 4×145=580 TL. Meyve suyu: 3×65=195 TL. Su: 5×20=100 TL. Toplam=875 TL. Para üstü=1.000−875=125 TL."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir havacılık müzesini ziyarete 238 öğrenci ve 14 öğretmen gidecektir. Her servis aracı en fazla 24 kişi taşıyabildiğine göre TÜM grubun gitmesi için en az kaç servis aracı gerekir?",
          "options": [
            "10",
            "11",
            "12",
            "13"
          ],
          "answer": 1,
          "hint": "Öğretmenleri eklemeyi unutma! (238 + 14) ÷ 24 ve kalan varsa +1 araç!",
          "explanation": "Toplam = 238 + 14 = 252 kişi. 252 ÷ 24 = 10 bölüm, 12 kalan. Kalan 12 kişi için +1 araç → 11 servis aracı."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Fiyatı 9.450 TL olan bir uçuş kumanda setini almak için 1.650 TL peşinat ödeyen Kerem, kalan borcu 12 eşit taksitte ödeyecektir. Bir taksit kaç TL’dir?",
          "options": [
            "550 TL",
            "620 TL",
            "650 TL",
            "700 TL"
          ],
          "answer": 2,
          "hint": "Önce 9.450 − 1.650 = 7.800 TL kalan borcu bul, sonra 12’ye böl.",
          "explanation": "Kalan borç = 9.450 − 1.650 = 7.800 TL. Bir taksit = 7.800 ÷ 12 = 650 TL."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir uçak deposunda 3.600 litre yakıt vardır. 1. saatte 780 litre, 2. saatte 1. saatten 140 litre FAZLA, 3. saatte ise 2. saatten 90 litre AZ yakıt harcanmıştır. Depoda kaç litre yakıt kalmıştır?",
          "options": [
            "970 L",
            "1.070 L",
            "1.170 L",
            "1.270 L"
          ],
          "answer": 1,
          "hint": "1. saat=780, 2. saat=780+140=920, 3. saat=920−90=830. Hepsini toplayıp 3.600’den çıkar.",
          "explanation": "Harcanan = 780 + 920 + 830 = 2.530 L. Kalan = 3.600 − 2.530 = 1.070 L."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Bir kargo uçağında her birinde 18 kutu bulunan 15 palet vardır. Kutuların 42 tanesi ilk durakta indirilmiş, kalan kutular 12 minibüse eşit paylaştırılmıştır. Her minibüse kaç kutu yüklenmiştir?",
          "options": [
            "17",
            "18",
            "19",
            "21"
          ],
          "answer": 2,
          "hint": "Önce 15 × 18 = 270 toplam kutuyu bul, 42’yi çıkar, 12’ye böl!",
          "explanation": "Toplam = 15 × 18 = 270 kutu. Kalan = 270 − 42 = 228 kutu. 228 ÷ 12 = 19 kutu."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "Aklından bir sayı tutan Zeynep, sayıyı önce 6 ile çarpıp 45 ekliyor; bulduğu sonucu 3’e böldüğünde 65 elde ediyor. Zeynep’in başlangıçta tuttuğu sayı kaçtır?",
          "options": [
            "20",
            "25",
            "30",
            "35"
          ],
          "answer": 1,
          "hint": "Sondan başa ters işlem yap: 65 × 3 → − 45 → ÷ 6!",
          "explanation": "65 × 3 = 195. 195 − 45 = 150. 150 ÷ 6 = 25."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Bir depodaki 430 adet uçak maketi her biri 16 maket alan kutulara TAM DOLU olacak şekilde yerleştirilecektir. En çok kaç kutu tam dolar ve dışarıda kaç maket artar?",
          "options": [
            "26 kutu tam dolar, 14 maket artar",
            "27 kutu tam dolar, 2 maket artar",
            "26 kutu tam dolar, 12 maket artar",
            "25 kutu tam dolar, 30 maket artar"
          ],
          "answer": 0,
          "hint": "430 ÷ 16 bölmesini yap; 16 × 26 = 416!",
          "explanation": "430 ÷ 16 = 26 bölüm, 14 kalan (26 × 16 = 416; 430 − 416 = 14)."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "Bir yolcu uçağı 4 günde toplam 3.480 km uçmuştur. İlk 3 gün her gün eşit ve 820 km uçtuğuna göre 4. gün kaç km uçmuştur?",
          "options": [
            "920 km",
            "980 km",
            "1.020 km",
            "1.120 km"
          ],
          "answer": 2,
          "hint": "İlk 3 gün: 3 × 820 = 2.460 km. Bunu 3.480’den çıkar.",
          "explanation": "3 × 820 = 2.460 km. 4. gün = 3.480 − 2.460 = 1.020 km."
        }
      ]
    },
    {
      "id": "basamak",
      "code": "KAZANIM 7",
      "shortTitle": "Çok Basamaklı Sayılar",
      "title": "Altı Basamaktan Büyük Sayılar: Okuma, Yazma, Basamak Değeri ve Çözümleme",
      "outcome": "Altı basamaktan büyük sayıları okuma, yazma ve basamak değerlerini çözümleme",
      "accent": "#0d9488",
      "summary": [
        "7, 8 ve 9 basamaklı sayılar MİLYONLAR sınıfında yer alır. Sayılar sağdan sola üçerli bölüklere ayrılır: Birler Bölüğü, Binler Bölüğü ve Milyonlar Bölüğü.",
        "Okunuşu verilen bir sayıyı rakamla yazarken, milyonlar bölüğü dışındaki her bölükte mutlaka 3 basamak olmalıdır; eksik kalan yerler sıfır (0) ile doldurulur.",
        "Bir rakamın bulunduğu basamaktaki değeri BASAMAK DEĞERİ, kendi değeri SAYI DEĞERİDİR. İki rakamın yer değiştirmesiyle sayının ne kadar artıp azaldığı basamak değerleri farkıyla bulunur."
      ],
      "formula": "Bölükler: [Milyonlar] . [Binler] . [Birler]   |   Basamak Değeri = Rakam × Basamak",
      "rules": [
        "Okunmayan bir bölük varsa (örn: '305 milyon 42') o bölüğe '000' yazılır → 305.000.042.",
        "Bir sayıda sıfır (0) rakamının hangi basamakta olursa olsun basamak değeri 0’dır.",
        "Rakamları farklı en büyük 8 basamaklı sayı: 98.765.432; en küçük 7 basamaklı rakamları farklı sayı: 1.023.456.",
        "Aynı rakam iki farklı basamakta bulunuyorsa basamak değerleri farkı büyük basamak değerinden küçüğünün çıkarılmasıyla bulunur."
      ],
      "notes": [
        "Bölük karıştırma tuzağı: 'Binler bölüğü 45, milyonlar bölüğü 7, birler bölüğü 8' denildiğinde sırayı MİLYONLAR–BİNLER–BİRLER diye kur → 7.045.008!",
        "Sayı değeri ile basamak değerini aynı cümlede soran sorulara ekstra dikkat et."
      ],
      "workedExample": {
        "problem": "Milyonlar bölüğü 408, binler bölüğü 5 ve birler bölüğü 70 olan doğal sayıyı yazıp 5 rakamının basamak değerini bulunuz.",
        "steps": [
          "Milyonlar: 408 | Binler: 005 | Birler: 070.",
          "Sayı: 408.005.070 (Dört yüz sekiz milyon beş bin yetmiş).",
          "5 rakamı binler basamağındadır → Basamak değeri = 5.000."
        ]
      },
      "diagramSvg": "<svg viewBox=\"0 0 390 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/><text x=\"71\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">MİLYONLAR BÖLÜĞÜ</text><rect x=\"136\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0d9488\"/><text x=\"195\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİNLER BÖLÜĞÜ</text><rect x=\"260\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#d97706\"/><text x=\"319\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİRLER BÖLÜĞÜ</text><rect x=\"12\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><text x=\"71\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#0c4a6e\">245</text><rect x=\"136\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.5\"/><text x=\"195\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#134e4a\">807</text><rect x=\"260\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/><text x=\"319\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#78350f\">319</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">İki yüz kırk beş milyon sekiz yüz yedi bin üç yüz on dokuz</text><text x=\"195\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#475569\">8 rakamı yüz binler basamağında → Basamak değeri = 800.000</text></svg>",
      "questions": [
        {
          "type": "keypad",
          "level": "Etkileşimli Kule Kodu",
          "prompt": "KULE FREKANS KODU: Telsizden bildirilen 'Kırk iki milyon sekiz bin üç yüz beş' sayısını kokpit tuş takımından rakamla gir!",
          "expectedDigits": "42008305",
          "hint": "Milyonlar: 42 | Binler: 008 | Birler: 305. Eksik basamaklara 0 koymayı unutma!",
          "explanation": "42 . 008 . 305 şeklinde yazılır (binler bölüğü 3 basamağa 008 olarak tamamlanır)."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Birler bölüğü 47, milyonlar bölüğü 206 ve binler bölüğü 9 olan 9 basamaklı doğal sayı aşağıdakilerden hangisidir?",
          "svg": "<svg viewBox=\"0 0 390 135\" class=\"edu-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"390\" height=\"135\" rx=\"12\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/><text x=\"71\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">MİLYONLAR BÖLÜĞÜ</text><rect x=\"136\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#0d9488\"/><text x=\"195\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİNLER BÖLÜĞÜ</text><rect x=\"260\" y=\"14\" width=\"118\" height=\"28\" rx=\"6\" fill=\"#d97706\"/><text x=\"319\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\">BİRLER BÖLÜĞÜ</text><rect x=\"12\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><text x=\"71\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#0c4a6e\">245</text><rect x=\"136\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.5\"/><text x=\"195\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#134e4a\">807</text><rect x=\"260\" y=\"48\" width=\"118\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/><text x=\"319\" y=\"75\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" letter-spacing=\"8\" fill=\"#78350f\">319</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\">İki yüz kırk beş milyon sekiz yüz yedi bin üç yüz on dokuz</text><text x=\"195\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#475569\">8 rakamı yüz binler basamağında → Basamak değeri = 800.000</text></svg>",
          "options": [
            "206.090.047",
            "206.009.047",
            "47.206.009",
            "206.900.047"
          ],
          "answer": 1,
          "hint": "Sıraya dikkat! Milyonlar (206) — Binler (009) — Birler (047).",
          "explanation": "Milyonlar: 206, Binler: 009, Birler: 047 → 206.009.047."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "374.587.129 sayısındaki 7 rakamlarının BASAMAK DEĞERLERİ FARKI kaçtır?",
          "options": [
            "69.993.000",
            "70.007.000",
            "69.930.000",
            "69.997.000"
          ],
          "answer": 0,
          "hint": "İlk 7 on milyonlar basamağında (70.000.000), ikinci 7 binler basamağında (7.000).",
          "explanation": "70.000.000 − 7.000 = 69.993.000."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "500.000.000 + 8.000.000 + 400.000 + 6.000 + 90 + 3 şeklinde çözümlenmiş sayının binler bölüğündeki rakamların toplamı kaçtır?",
          "options": [
            "10",
            "13",
            "18",
            "19"
          ],
          "answer": 0,
          "hint": "Önce sayıyı yaz: 508.406.093. Binler bölüğü '406'dır!",
          "explanation": "Sayı = 508.406.093. Binler bölüğü 406 → Rakamları toplamı = 4 + 0 + 6 = 10."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "48.295.610 sayısında yüz binler basamağındaki rakam ile on binler basamağındaki rakam yer değiştirirse sayının değeri nasıl değişir?",
          "options": [
            "700.000 artar",
            "630.000 artar",
            "630.000 azalır",
            "70.000 artar"
          ],
          "answer": 1,
          "hint": "290.000 yerine 920.000 gelir! 920.000 − 290.000 farkını hesapla.",
          "explanation": "Yüz binlerde 2, on binlerde 9 var (290.000). Yer değişince 920.000 olur. 920.000 − 290.000 = 630.000 artar."
        },
        {
          "type": "mcq",
          "level": "Yeni Nesil",
          "prompt": "Rakamları birbirinden FARKLI, 7 basamaklı EN KÜÇÜK doğal sayının yüz binler basamağındaki rakam kaçtır?",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "answer": 0,
          "hint": "Sayı 0 ile başlayamaz: 1.023.456 şeklinde yazılır!",
          "explanation": "Rakamları farklı en küçük 7 basamaklı sayı 1.023.456’dır. Yüz binler basamağında 0 bulunur."
        },
        {
          "type": "mcq",
          "level": "Orta",
          "prompt": "705.000.018 sayısının doğru okunuşu aşağıdakilerden hangisidir?",
          "options": [
            "Yetmiş beş milyon on sekiz",
            "Yedi yüz beş milyon bin on sekiz",
            "Yedi yüz beş milyon on sekiz",
            "Yedi yüz beş milyon yüz seksen"
          ],
          "answer": 2,
          "hint": "Binler bölüğünün tamamı 000 olduğu için 'bin' kelimesi okunmaz!",
          "explanation": "705 milyon, binler bölüğü boş (000), birler bölüğü 18 → 'Yedi yüz beş milyon on sekiz'."
        },
        {
          "type": "mcq",
          "level": "Zor",
          "prompt": "642.819.305 sayısındaki 4 rakamının BASAMAK DEĞERİ ile 8 rakamının SAYI DEĞERİNİN toplamı kaçtır?",
          "options": [
            "40.000.008",
            "40.800.000",
            "4.000.008",
            "40.000.800"
          ],
          "answer": 0,
          "hint": "4 on milyonlar basamağında (40.000.000); 8’in ise SAYI değeri (8) soruluyor!",
          "explanation": "4’ün basamak değeri = 40.000.000. 8’in sayı değeri = 8. Toplam = 40.000.008."
        }
      ]
    }
  ]
};
