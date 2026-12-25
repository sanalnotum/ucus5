(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function makeMcqOptions(correctVal, wrongVals, suffix = '') {
    const set = new Set([correctVal]);
    const pool = [];
    for (const w of wrongVals) {
      if (w > 0 && !set.has(w)) {
        set.add(w);
        pool.push(w);
      }
      if (pool.length === 3) break;
    }
    let guard = 1;
    while (pool.length < 3) {
      const cand = correctVal + guard * 2;
      if (!set.has(cand)) {
        set.add(cand);
        pool.push(cand);
      }
      guard++;
    }
    const all = shuffle([correctVal, ...pool.slice(0, 3)]);
    return {
      options: all.map((v) => `${fmtNum(v)}${suffix}`),
      answer: all.indexOf(correctVal)
    };
  }

  // Exact Turkish number-to-words for 1..999,999,999
  const ONES = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];

  function threeDigitsTR(n) {
    const h = Math.floor(n / 100);
    const t = Math.floor((n % 100) / 10);
    const o = n % 10;
    const parts = [];
    if (h === 1) parts.push('yüz');
    else if (h > 1) parts.push(`${ONES[h]} yüz`);
    if (t > 0) parts.push(TENS[t]);
    if (o > 0) parts.push(ONES[o]);
    return parts.join(' ');
  }

  function numberToTurkish(n) {
    const m = Math.floor(n / 1000000);
    const k = Math.floor((n % 1000000) / 1000);
    const b = n % 1000;
    const parts = [];
    if (m > 0) parts.push(`${threeDigitsTR(m)} milyon`);
    if (k === 1) parts.push('bin');
    else if (k > 1) parts.push(`${threeDigitsTR(k)} bin`);
    if (b > 0) parts.push(threeDigitsTR(b));
    const text = parts.join(' ').trim();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function svgCutRect(oa, ob, ca, cb) {
    return `<svg viewBox="0 0 340 165" class="edu-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="165" rx="12" fill="#f8fafc"/>
      <rect x="55" y="26" width="210" height="106" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>
      <rect x="195" y="26" width="70" height="52" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
      <text x="230" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Kesilen ${ca}×${cb}</text>
      <text x="160" y="19" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">${ob} m</text>
      <text x="45" y="84" text-anchor="end" font-size="13" font-weight="800" fill="#0369a1">${oa} m</text>
      <text x="125" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0c4a6e">Kalan Alan = ?</text>
    </svg>`;
  }

  function svgCircles(r1, r2, d) {
    return `<svg viewBox="0 0 390 185" class="edu-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="390" height="185" rx="12" fill="#f8fafc"/>
      <circle cx="148" cy="102" r="58" fill="rgba(14,165,233,0.12)" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="230" cy="102" r="68" fill="rgba(245,158,11,0.12)" stroke="#d97706" stroke-width="2.5"/>
      <polygon points="148,102 230,102 180,50" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="2.6"/>
      <circle cx="148" cy="102" r="4.5" fill="#0284c7"/>
      <circle cx="230" cy="102" r="4.5" fill="#d97706"/>
      <circle cx="180" cy="50" r="4.5" fill="#059669"/>
      <text x="139" y="117" text-anchor="end" font-size="12" font-weight="800" fill="#0284c7">M₁</text>
      <text x="238" y="117" font-size="12" font-weight="800" fill="#d97706">M₂</text>
      <text x="180" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">K</text>
      <text x="150" y="74" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">r₁ = ${r1} cm</text>
      <text x="215" y="72" font-size="11.5" font-weight="800" fill="#b45309">r₂ = ${r2} cm</text>
      <text x="189" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${d} cm</text>
    </svg>`;
  }

  function genAlan() {
    if (Math.random() < 0.42) {
      // Interactive grid-draw
      const pairs = [[2, 5], [2, 6], [2, 7], [3, 4], [3, 5], [3, 6], [3, 7], [4, 5], [4, 6], [4, 7], [5, 6]];
      const [r, c] = pick(pairs);
      const area = r * c;
      const perim = 2 * (r + c);
      return {
        type: 'grid-draw',
        level: 'Dinamik Etkileşimli',
        prompt: `PİST ÇİZİM GÖREVİ: Birim kareli alanda alanı ${area} birimkare ve çevresi ${perim} birim olan dikdörtgeni oluştur!`,
        targetArea: area,
        targetPerimeter: perim,
        exactDims: [r, c],
        maxRows: 6,
        maxCols: 8,
        hint: `Kenarlar toplamı ${r + c}, çarpımı ${area} olacak iki doğal sayı seç!`,
        explanation: `${r} + ${c} = ${r + c} (Çevre = ${perim}) ve ${r} × ${c} = ${area} birimkaredir.`
      };
    }
    const oa = randInt(9, 15);
    const ob = randInt(14, 24);
    const ca = randInt(3, 5);
    const cb = randInt(4, 7);
    const total = oa * ob;
    const cut = ca * cb;
    const ans = total - cut;
    const { options, answer } = makeMcqOptions(ans, [total + cut, ans - 12, ans + 10, total - ca - cb], ' m²');
    return {
      type: 'mcq',
      level: 'Dinamik Yeni Nesil',
      prompt: `Kenar uzunlukları ${oa} m ve ${ob} m olan dikdörtgen şeklindeki hangar zemininden ${ca} m × ${cb} m boyutlarında dikdörtgen bir köşe bölümü ayrılmıştır. Kalan alan kaç m² dir?`,
      svg: svgCutRect(oa, ob, ca, cb),
      options,
      answer,
      hint: `Önce büyük dikdörtgenin alanını (${oa} × ${ob}) bul, sonra kesilen (${ca} × ${cb}) alanı çıkar.`,
      explanation: `Büyük alan = ${oa} × ${ob} = ${total} m². Kesilen = ${ca} × ${cb} = ${cut} m². Kalan = ${total} − ${cut} = ${ans} m².`
    };
  }

  function genCevre() {
    const mode = randInt(0, 1);
    if (mode === 0) {
      const half = randInt(10, 22);
      const perim = half * 2;
      const a = Math.floor(half / 2);
      const b = half - a;
      const maxArea = a * b;
      const minArea = 1 * (half - 1);
      const diff = maxArea - minArea;
      const { options, answer } = makeMcqOptions(diff, [maxArea, maxArea - half, diff + 4, diff - 3], ' cm²');
      return {
        type: 'mcq',
        level: 'Dinamik Yeni Nesil',
        prompt: `Çevresi ${perim} cm olan, kenar uzunlukları doğal sayı (kare dâhil) bir dikdörtgenin alabileceği EN BÜYÜK alan ile EN KÜÇÜK alan arasındaki fark kaç cm² dir?`,
        options,
        answer,
        hint: `Yarı çevre a + b = ${half}. En büyük alan (${a}×${b}) ile en küçük alan (1×${half - 1}) farkını hesapla.`,
        explanation: `a + b = ${half}. En büyük alan = ${a}×${b} = ${maxArea} cm², en küçük alan = 1×${half - 1} = ${minArea} cm². Fark = ${diff} cm².`
      };
    } else {
      const k = randInt(2, 4);
      const shortS = randInt(3, 7);
      const longS = shortS * k;
      const perim = 2 * (shortS + longS);
      const area = shortS * longS;
      const { options, answer } = makeMcqOptions(area, [area + shortS * 2, (shortS + longS) * 2, area - longS, longS * longS], ' cm²');
      return {
        type: 'mcq',
        level: 'Dinamik Zor',
        prompt: `Çevresi ${perim} cm olan bir dikdörtgenin uzun kenarı, kısa kenarının ${k} katıdır. Bu dikdörtgenin ALANI kaç cm² dir?`,
        options,
        answer,
        hint: `Yarı çevre = ${shortS + longS} cm. Bu toplam (${k + 1}) kata eşittir!`,
        explanation: `a + b = ${perim} ÷ 2 = ${shortS + longS}. 1 kat + ${k} kat = ${k + 1} kat → Kısa kenar = ${shortS} cm, uzun kenar = ${longS} cm. Alan = ${shortS} × ${longS} = ${area} cm².`
      };
    }
  }

  function genCokgenTanim() {
    const names = { 5: 'Beşgen', 6: 'Altıgen', 7: 'Yedigen', 8: 'Sekizgen', 9: 'Dokuzgen', 10: 'Ongen' };
    const n = randInt(5, 10);
    const correct = names[n];
    const wrongs = shuffle(Object.values(names).filter((v) => v !== correct)).slice(0, 3);
    const options = shuffle([correct, ...wrongs]);
    return {
      type: 'mcq',
      level: 'Dinamik Orta',
      prompt: `Düzlemde ardışık kesişen ${n} doğru parçasının uç uca birleşerek oluşturduğu basit kapalı geometrik şekle ne ad verilir?`,
      options,
      answer: options.indexOf(correct),
      hint: 'Çokgenler kenar sayılarına göre isimlendirilir.',
      explanation: `${n} doğru parçasının oluşturduğu kapalı çokgen ${correct} olarak adlandırılır.`
    };
  }

  function genCokgenOzellik() {
    const names = { 5: 'Beşgen', 6: 'Altıgen', 7: 'Yedigen', 8: 'Sekizgen', 9: 'Dokuzgen', 10: 'Ongen' };
    const n = randInt(5, 10);
    const diagOne = n - 3;
    const tris = n - 2;
    const { options, answer } = makeMcqOptions(tris, [diagOne, n, n - 1, tris + 2], ' üçgen');
    return {
      type: 'mcq',
      level: 'Dinamik Yeni Nesil',
      prompt: `Bir ${names[n].toLowerCase()}in yalnız bir köşesinden çizilebilecek tüm köşegenler (${diagOne} adet) çizildiğinde bu çokgen kaç üçgensel bölgeye ayrılır?`,
      options,
      answer,
      hint: 'Bir köşeden çizilen köşegenler n kenarlı çokgeni (n − 2) üçgene böler!',
      explanation: `${names[n]} (${n} kenar) bir köşesinden çizilen ${diagOne} köşegenle ${n} − 2 = ${tris} üçgene ayrılır.`
    };
  }

  function genCemberUcgen() {
    const r1 = randInt(4, 9);
    const r2 = randInt(5, 11);
    const minD = Math.abs(r1 - r2) + 1;
    const maxD = r1 + r2 - 1;
    const d = randInt(minD, maxD);
    const perim = r1 + r2 + d;
    const useDiam = Math.random() < 0.5;
    if (useDiam) {
      const { options, answer } = makeMcqOptions(perim, [2 * r1 + 2 * r2 + d, perim + 4, perim - 3, r1 + r2], ' cm');
      return {
        type: 'mcq',
        level: 'Dinamik Yeni Nesil',
        prompt: `Çapları ${2 * r1} cm ve ${2 * r2} cm olan iki radar çemberi K noktasında kesişmektedir. Merkezleri arası uzaklık ${d} cm olduğuna göre M₁M₂K üçgeninin çevresi kaç cm’dir?`,
        svg: svgCircles(r1, r2, d),
        options,
        answer,
        hint: `Soruda ÇAP verilmiş! Önce yarıçapları (${r1} cm ve ${r2} cm) bul, sonra ${d} cm ile topla.`,
        explanation: `r₁ = ${2 * r1} ÷ 2 = ${r1} cm, r₂ = ${2 * r2} ÷ 2 = ${r2} cm. Çevre = ${r1} + ${r2} + ${d} = ${perim} cm.`
      };
    } else {
      const { options, answer } = makeMcqOptions(maxD, [r1 + r2, maxD + 2, minD, maxD - 2], ' cm');
      return {
        type: 'mcq',
        level: 'Dinamik Zor',
        prompt: `Yarıçapları ${r1} cm ve ${r2} cm olan iki çember iki farklı noktada kesişmektedir. Merkezler arası uzaklık doğal sayı olarak EN ÇOK kaç cm olabilir?`,
        options,
        answer,
        hint: `Kesişebilmeleri için merkezler arası uzaklık r₁ + r₂ = ${r1 + r2} cm’den küçük olmalıdır!`,
        explanation: `r₁ + r₂ = ${r1 + r2} cm. Uzaklık ${r1 + r2}’den küçük olmalı → En çok ${maxD} cm.`
      };
    }
  }

  function genDortIslem() {
    if (Math.random() < 0.5) {
      // Installment problem
      const months = pick([6, 8, 9, 10, 12]);
      const inst = randInt(42, 95) * 10;
      const down = randInt(9, 25) * 100;
      const total = down + months * inst;
      const { options, answer } = makeMcqOptions(inst, [inst + 50, inst - 50, Math.round(total / months), inst + 100], ' TL');
      return {
        type: 'mcq',
        level: 'Dinamik Yeni Nesil',
        prompt: `Fiyatı ${fmtNum(total)} TL olan bir uçuş simülatör setinin ${fmtNum(down)} TL’sini peşin ödeyen bir okul, kalan tutarı ${months} eşit taksitte ödeyecektir. Bir taksit kaç TL’dir?`,
        options,
        answer,
        hint: `Önce ${fmtNum(total)} − ${fmtNum(down)} ile kalan borcu bul, sonra ${months}’e böl.`,
        explanation: `Kalan = ${fmtNum(total)} − ${fmtNum(down)} = ${fmtNum(total - down)} TL. Bir taksit = ${fmtNum(total - down)} ÷ ${months} = ${fmtNum(inst)} TL.`
      };
    } else {
      // Remainder +1 vehicle problem
      const cap = pick([16, 18, 22, 24, 28]);
      const full = randInt(7, 13);
      const rem = randInt(3, cap - 2);
      const teachers = randInt(8, 16);
      const totalPpl = full * cap + rem;
      const students = totalPpl - teachers;
      const ans = full + 1;
      const { options, answer } = makeMcqOptions(ans, [full, ans + 1, ans + 2], ' servis');
      return {
        type: 'mcq',
        level: 'Dinamik Yeni Nesil',
        prompt: `Havacılık şenliğine ${students} öğrenci ve ${teachers} öğretmen katılacaktır. Her servis aracı en fazla ${cap} kişi alabildiğine göre TÜM grubun gitmesi için en az kaç servis gerekir?`,
        options,
        answer,
        hint: `Önce öğretmenleri ekle (${totalPpl} kişi), ${cap}’e böl ve kalan ${rem} kişi için +1 servis ekle!`,
        explanation: `Toplam = ${students} + ${teachers} = ${totalPpl} kişi. ${totalPpl} ÷ ${cap} = ${full} bölüm, ${rem} kalan → ${full} + 1 = ${ans} servis.`
      };
    }
  }

  function genBasamak() {
    const m = randInt(12, 480);
    // Intentionally include tricky zero patterns in thousands/ones periods
    const k = pick([randInt(1, 9), randInt(10, 95), randInt(101, 909)]);
    const b = pick([randInt(1, 9), randInt(12, 89), randInt(102, 809)]);
    const num = m * 1000000 + k * 1000 + b;
    const digits = String(num);
    const words = numberToTurkish(num);

    if (Math.random() < 0.6) {
      return {
        type: 'keypad',
        level: 'Dinamik Kule Kodu',
        prompt: `KULE FREKANS KODU: Telsizden iletilen "${words}" sayısını kokpit tuş takımından rakamla gir!`,
        expectedDigits: digits,
        hint: `Bölükleri ayır: Milyonlar = ${m}, Binler = ${String(k).padStart(3, '0')}, Birler = ${String(b).padStart(3, '0')}.`,
        explanation: `Doğru kod: ${fmtNum(num)} (Milyonlar: ${m}, Binler: ${String(k).padStart(3, '0')}, Birler: ${String(b).padStart(3, '0')}).`
      };
    } else {
      // Place value difference of repeated digit
      const d = randInt(2, 8);
      const other1 = (d % 9) + 1;
      const other2 = ((d + 2) % 9) + 1;
      const nStr = `${other1}${d}${other2}${other1}${d}${other2}${other1}${other2}`; // 8 digits: d at 10^6 and 10^3
      const bigVal = d * 1000000;
      const smallVal = d * 1000;
      const diff = bigVal - smallVal;
      const { options, answer } = makeMcqOptions(diff, [bigVal + smallVal, d * 100000 - smallVal, diff - 9000]);
      return {
        type: 'mcq',
        level: 'Dinamik Zor',
        prompt: `${fmtNum(Number(nStr))} sayısındaki ${d} rakamlarının BASAMAK DEĞERLERİ FARKI kaçtır?`,
        options,
        answer,
        hint: `Soldaki ${d} milyonlar basamağında (${fmtNum(bigVal)}), sağdaki ${d} binler basamağında (${fmtNum(smallVal)}).`,
        explanation: `${fmtNum(bigVal)} − ${fmtNum(smallVal)} = ${fmtNum(diff)}.`
      };
    }
  }

  const GENERATORS = {
    alan: genAlan,
    cevre: genCevre,
    'cokgen-tanim': genCokgenTanim,
    'cokgen-ozellik': genCokgenOzellik,
    'cember-ucgen': genCemberUcgen,
    'dort-islem': genDortIslem,
    basamak: genBasamak
  };

  window.QuestionGenerator = {
    generateForUnit(unitId) {
      const fn = GENERATORS[unitId];
      return fn ? fn() : null;
    },
    formatDigits(str) {
      const clean = String(str).replace(/\D/g, '');
      if (!clean) return '';
      return clean.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
  };
})();
