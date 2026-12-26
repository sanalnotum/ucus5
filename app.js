(function () {
  const CORE = window.FLIGHT_CORE;
  const QGEN = window.QuestionGenerator;
  const AUDIO = window.flightAudio;
  const CERT = window.PilotCertificate;

  const STORAGE_KEY = 'yildiray_ucus_ortaokul_v5_pro';
  const PILOT_KEY = 'yildiray_ucus_pilot_v5';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const appState = {
    grade: '5',
    screen: 'hangar',
    aircraftIdx: 0,
    liveryId: 'default',
    mapIdx: 0,
    originIdx: 0,
    destIdx: 2,
    missionIdx: 0,
    timeOfDay: 'day',
    weather: 'dynamic',
    selectedUnits: [],

    academyUnitIdx: 0,
    academyQIdx: 0,
    academyDynamicQ: null,
    academyAnswered: {},

    questionQueue: [],
    activeQuestion: null,
    activeQuestionContext: null,
    activeNoHints: false,
    sim: null,
    pausedBySettings: false,

    // 2-Player Pass & Play Race state
    raceMode: false,
    raceTurn: 0,
    raceResults: []
  };

  function getUnits(grade) {
    const g = String(grade || appState.grade);
    return (window.GRADE_UNITS && window.GRADE_UNITS[g]) || [];
  }

  function getGradeInfo(grade) {
    const g = String(grade || appState.grade);
    return CORE.grades.find((x) => x.id === g) || CORE.grades[0];
  }

  // ==================== KALICI VERİ, KARİYER & KARA KUTU ====================
  function defaultStore() {
    const mastery = {};
    ['5', '6', '7', '8'].forEach((g) => {
      getUnits(g).forEach((u) => {
        mastery[u.id] = { correct: 0, wrong: 0 };
      });
    });
    return {
      flights: [],
      mastery,
      blackbox: [],
      careerPoints: 0,
      bankPoints: 0,
      upgrades: { extra_tank: false, long_radar: false, twin_missile: false },
      badges: [],
      counters: {
        safeLandings: 0,
        totalTargets: 0,
        perfectLandings: 0,
        nightLandings: 0,
        stormsSurvived: 0,
        finalExamsDone: 0,
        carrierLandings: 0,
        firesDone: 0,
        bossesDefeated: 0
      },
      settings: {
        masterSound: true,
        engineVol: 45,
        sfxVol: 88,
        musicVol: 22,
        atcVoice: true,
        autoFire: true,
        gyro: false,
        leftHanded: false
      }
    };
  }

  function loadStore() {
    const def = defaultStore();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) return def;
      const mergedMastery = { ...def.mastery, ...(raw.mastery || {}) };
      return {
        flights: Array.isArray(raw.flights) ? raw.flights : [],
        mastery: mergedMastery,
        blackbox: Array.isArray(raw.blackbox) ? raw.blackbox : [],
        careerPoints: Number(raw.careerPoints) || 0,
        bankPoints: Number(raw.bankPoints) || 0,
        upgrades: { ...def.upgrades, ...(raw.upgrades || {}) },
        badges: Array.isArray(raw.badges) ? raw.badges : [],
        counters: { ...def.counters, ...(raw.counters || {}) },
        settings: { ...def.settings, ...(raw.settings || {}) }
      };
    } catch (_) {
      return def;
    }
  }

  function saveStore(store) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function getRankInfo(careerPoints) {
    let cur = CORE.ranks[0];
    let next = null;
    for (let i = 0; i < CORE.ranks.length; i++) {
      if (careerPoints >= CORE.ranks[i].minPts) {
        cur = CORE.ranks[i];
        next = CORE.ranks[i + 1] || null;
      }
    }
    return { current: cur, next };
  }

  function isAircraftUnlocked(ac, store) {
    if (!ac.unlockPts && !ac.unlockBadges) return true;
    return store.careerPoints >= ac.unlockPts || store.badges.length >= ac.unlockBadges;
  }

  function evaluateBadges(store) {
    const newlyEarned = [];
    const earn = (id) => {
      if (!store.badges.includes(id)) {
        store.badges.push(id);
        const def = CORE.badges.find((b) => b.id === id);
        if (def) newlyEarned.push(def);
      }
    };
    const c = store.counters;
    if (c.safeLandings >= 1) earn('first_landing');
    if (c.safeLandings >= 3) earn('fuel_master');
    if (c.totalTargets >= 10) earn('sharpshooter');
    if (c.perfectLandings >= 1) earn('perfect_landing');
    if (c.nightLandings >= 1) earn('night_hawk');
    if (c.stormsSurvived >= 1) earn('storm_hunter');
    if (c.finalExamsDone >= 1) earn('captain_exam');
    if (c.carrierLandings >= 1) earn('carrier_ace');
    if (c.firesDone >= 1) earn('fire_hero');
    if (c.bossesDefeated >= 1) earn('zeppelin_slayer');

    let totC = 0, totW = 0;
    Object.values(store.mastery).forEach((m) => { totC += m.correct; totW += m.wrong; });
    if (totC + totW >= 20 && (totC / (totC + totW)) >= 0.85) earn('math_genius');
    return newlyEarned;
  }

  function recordAnswerInStore(unit, question, isCorrect, academyBonus = false) {
    const store = loadStore();
    if (!store.mastery[unit.id]) store.mastery[unit.id] = { correct: 0, wrong: 0 };
    if (isCorrect) {
      store.mastery[unit.id].correct += 1;
      // Clear from Black Box if solved correctly!
      store.blackbox = store.blackbox.filter((b) => !(b.grade === appState.grade && b.prompt === question.prompt));
      if (academyBonus) {
        store.careerPoints += 50;
        store.bankPoints += 50;
      }
    } else {
      store.mastery[unit.id].wrong += 1;
      const exists = store.blackbox.some((b) => b.grade === appState.grade && b.prompt === question.prompt);
      if (!exists) {
        store.blackbox.unshift({
          grade: appState.grade,
          unitId: unit.id,
          unitTitle: unit.shortTitle,
          prompt: question.prompt,
          explanation: question.explanation,
          date: new Date().toLocaleDateString('tr-TR')
        });
        store.blackbox = store.blackbox.slice(0, 40);
      }
    }
    evaluateBadges(store);
    saveStore(store);
  }

  function saveFlightRecord(result, pilotNameOverride) {
    const store = loadStore();
    const ac = CORE.aircrafts[appState.aircraftIdx];
    const mp = CORE.maps[appState.mapIdx];
    const origin = mp.airports[appState.originIdx];
    const dest = mp.airports[appState.destIdx];
    const ms = CORE.missionTypes[appState.missionIdx];
    const pilotName = pilotNameOverride || (document.getElementById('inpPilotName').value || '').trim() || 'Kaptan Pilot';

    store.careerPoints += result.score;
    store.bankPoints += result.score;
    store.counters.totalTargets += result.stats.targetsHit || 0;
    store.counters.stormsSurvived += result.stats.stormsSurvived || 0;
    if (result.stats.carrierLanded) store.counters.carrierLandings += 1;
    if (result.stats.bossDefeated) store.counters.bossesDefeated += 1;
    if (result.success) {
      store.counters.safeLandings += 1;
      if (result.stats.perfectLanding) store.counters.perfectLandings += 1;
      if (result.stats.timeOfDay === 'night') store.counters.nightLandings += 1;
      if (ms.mode === 'fire') store.counters.firesDone += 1;
      if (ms.bossMode) store.counters.finalExamsDone += 1;
    }

    store.flights.unshift({
      id: Date.now(),
      date: new Date().toLocaleString('tr-TR'),
      grade: appState.grade,
      pilot: pilotName,
      aircraft: ac.name,
      map: mp.name,
      route: `${origin.code} → ${dest.code}`,
      mission: ms.name,
      score: result.score,
      success: result.success,
      perfect: !!result.stats.perfectLanding,
      correct: result.stats.questionsCorrect,
      asked: result.stats.questionsAsked,
      targetsHit: result.stats.targetsHit
    });
    store.flights = store.flights.slice(0, 60);

    const newlyEarned = evaluateBadges(store);
    saveStore(store);
    return newlyEarned;
  }

  // ==================== SINIF DEĞİŞTİRME (5 / 6 / 7 / 8) ====================
  function setActiveGrade(gradeId, keepSelectedUnits = false) {
    const g = String(gradeId);
    if (!['5', '6', '7', '8'].includes(g)) return;
    appState.grade = g;
    appState.academyUnitIdx = 0;
    appState.academyQIdx = 0;
    appState.academyDynamicQ = null;
    if (!keepSelectedUnits) {
      appState.selectedUnits = getUnits(g).map((u) => u.id);
    }

    // Sync Grade Tabs everywhere (Top Bar + Opening Guide Modal)
    document.querySelectorAll('[data-grade]').forEach((b) => {
      b.classList.toggle('active', b.dataset.grade === g);
    });
    document.querySelectorAll('[data-guide-grade]').forEach((b) => {
      b.classList.toggle('active', b.dataset.guideGrade === g);
    });

    const gInfo = getGradeInfo(g);
    document.getElementById('gradeBarSub').textContent = gInfo.subtitle;
    document.getElementById('heroGradeTag').textContent = `${g}. SINIF MATEMATİK YAZILI PRO`;
    document.getElementById('academySidebarTitle').textContent = `${g}. Sınıf Kazanımları (${getUnits(g).length})`;
    document.getElementById('archiveMasteryTitle').textContent = `${g}. Sınıf Kazanım Başarı Durumu`;
    document.getElementById('formulaModalTitle').textContent = `📘 ${g}. Sınıf Hızlı Formül & Kurallar Kartı`;

    renderFormulaCheatSheet();
    if (appState.screen === 'hangar') renderHangar();
    if (appState.screen === 'academy') renderAcademy();
    if (appState.screen === 'archive') renderArchive();
  }

  // ==================== AYARLAR (SES, MÜZİK, JİROSKOP, SOLAK) ====================
  function applySettingsToRuntime(s) {
    AUDIO.setEnabled(s.masterSound);
    AUDIO.setVolumes(s.engineVol / 100, s.sfxVol / 100, (s.musicVol !== undefined ? s.musicVol : 22) / 100);
    AUDIO.setAtcVoice(s.atcVoice);

    const ctrl = document.getElementById('cockpitControls');
    if (ctrl) ctrl.classList.toggle('left-handed', !!s.leftHanded);

    document.getElementById('chkMasterSound').checked = !!s.masterSound;
    document.getElementById('rngEngineVol').value = s.engineVol;
    document.getElementById('lblEngineVol').textContent = `${s.engineVol}%`;
    document.getElementById('rngSfxVol').value = s.sfxVol;
    document.getElementById('lblSfxVol').textContent = `${s.sfxVol}%`;
    const mVol = s.musicVol !== undefined ? s.musicVol : 22;
    document.getElementById('rngMusicVol').value = mVol;
    document.getElementById('lblMusicVol').textContent = `${mVol}%`;
    document.getElementById('chkAtcVoice').checked = !!s.atcVoice;
    document.getElementById('chkAutoFire').checked = s.autoFire !== false;
    document.getElementById('chkGyro').checked = !!s.gyro;
    document.getElementById('chkLeftHanded').checked = !!s.leftHanded;

    if (appState.sim) appState.sim.setAutoFire(s.autoFire !== false);
    const afBtn = document.getElementById('btnToggleAutoFire');
    if (afBtn) {
      const on = s.autoFire !== false;
      afBtn.classList.toggle('active-on', on);
      afBtn.textContent = on ? '⚡ Oto-Ateş: AÇIK' : '⚡ Oto-Ateş: KAPALI';
    }
  }

  function updateSetting(patch) {
    const store = loadStore();
    store.settings = { ...store.settings, ...patch };
    saveStore(store);
    applySettingsToRuntime(store.settings);
  }

  // ==================== EKRAN GEÇİŞLERİ ====================
  function showScreen(name) {
    const shell = document.getElementById('appShell');
    if (appState.screen === 'cockpit' && name !== 'cockpit' && appState.sim) {
      appState.sim.stop();
    }
    appState.screen = name;
    shell.classList.toggle('in-flight', name === 'cockpit');

    document.querySelectorAll('.screen').forEach((el) => {
      el.classList.toggle('active', el.id === `screen-${name}`);
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.screen === name);
    });

    if (name === 'hangar') renderHangar();
    if (name === 'upgrades') renderUpgradesScreen();
    if (name === 'academy') renderAcademy();
    if (name === 'archive') renderArchive();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== 1. HANGAR ====================
  function renderHangar() {
    const store = loadStore();
    const rank = getRankInfo(store.careerPoints).current;
    const units = getUnits();

    document.getElementById('heroRankPill').textContent = `${rank.icon} ${rank.name} (${store.careerPoints} P)`;
    document.getElementById('heroBankPill').textContent = `💰 ${store.bankPoints} Hangar Puanı`;

    const savedPilot = localStorage.getItem(PILOT_KEY) || '';
    const pilotInp = document.getElementById('inpPilotName');
    if (savedPilot && !pilotInp.value) pilotInp.value = savedPilot;

    if (!isAircraftUnlocked(CORE.aircrafts[appState.aircraftIdx], store)) {
      appState.aircraftIdx = 0;
    }

    const acGrid = document.getElementById('aircraftGrid');
    acGrid.innerHTML = CORE.aircrafts.map((ac, idx) => {
      const unlocked = isAircraftUnlocked(ac, store);
      const bars = Object.entries(ac.stats).map(([k, v]) => `
        <div class="stat-row">
          <span>${k}</span>
          <div class="stat-track"><div class="stat-fill" style="width:${v}%"></div></div>
          <span>${v}</span>
        </div>
      `).join('');
      return `
        <button type="button" class="select-card ${idx === appState.aircraftIdx ? 'selected' : ''} ${!unlocked ? 'locked' : ''}" data-ac="${idx}">
          <div class="ac-preview">${ac.svg}</div>
          <div class="card-title-row">
            <span class="card-title">${ac.name}</span>
            <span class="card-pill ${ac.id === 'kaan' ? 'amber' : ''}">${ac.role}</span>
          </div>
          <p class="card-desc">${ac.desc}</p>
          ${!unlocked ? `<div class="lock-tag">🔒 ${ac.unlockPts} Puan veya ${ac.unlockBadges} Rozet (Mevcut: ${store.careerPoints} P / ${store.badges.length} Rozet)</div>` : ''}
          <div class="stat-bars">${bars}</div>
        </button>
      `;
    }).join('');

    acGrid.querySelectorAll('[data-ac]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.ac);
        if (!isAircraftUnlocked(CORE.aircrafts[idx], loadStore())) { AUDIO.playWrong(); return; }
        AUDIO.playClick();
        appState.aircraftIdx = idx;
        renderHangar();
      });
    });

    const livEl = document.getElementById('liveryChips');
    livEl.innerHTML = CORE.liveries.map((lv) => {
      const unlocked = store.careerPoints >= lv.unlockPts;
      return `
        <button type="button" class="chip-btn ${appState.liveryId === lv.id ? 'active' : ''} ${!unlocked ? 'locked' : ''}" data-livery="${lv.id}">
          <span class="swatch-dot" style="background:${lv.swatch}"></span>
          <span>${lv.name}${!unlocked ? ` (🔒 ${lv.unlockPts} P)` : ''}</span>
        </button>
      `;
    }).join('');
    livEl.querySelectorAll('[data-livery]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lv = CORE.liveries.find((l) => l.id === btn.dataset.livery);
        if (!lv || loadStore().careerPoints < lv.unlockPts) { AUDIO.playWrong(); return; }
        AUDIO.playClick();
        appState.liveryId = lv.id;
        renderHangar();
      });
    });

    const mapGrid = document.getElementById('mapGrid');
    mapGrid.innerHTML = CORE.maps.map((mp, idx) => {
      const grad = `linear-gradient(135deg, ${mp.theme.water} 0%, ${mp.theme.shallow} 45%, ${mp.theme.land} 72%, ${mp.theme.peak} 100%)`;
      return `
        <button type="button" class="select-card ${idx === appState.mapIdx ? 'selected' : ''}" data-map="${idx}">
          <div class="map-banner" style="background:${grad}">${mp.airports.length} Havalimanı • TCG Anadolu</div>
          <div class="card-title">${mp.name}</div>
          <p class="card-desc">${mp.subtitle}</p>
        </button>
      `;
    }).join('');
    mapGrid.querySelectorAll('[data-map]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        appState.mapIdx = Number(btn.dataset.map);
        appState.originIdx = 0;
        appState.destIdx = Math.min(2, CORE.maps[appState.mapIdx].airports.length - 1);
        renderHangar();
      });
    });

    const airports = CORE.maps[appState.mapIdx].airports;
    if (appState.originIdx >= airports.length) appState.originIdx = 0;
    if (appState.destIdx >= airports.length || appState.destIdx === appState.originIdx) {
      appState.destIdx = (appState.originIdx + 1) % airports.length;
    }
    document.getElementById('selOrigin').innerHTML = airports.map((ap, i) => `<option value="${i}" ${i === appState.originIdx ? 'selected' : ''}>${ap.code} — ${ap.name}</option>`).join('');
    document.getElementById('selDest').innerHTML = airports.map((ap, i) => `<option value="${i}" ${i === appState.destIdx ? 'selected' : ''}>${ap.code} — ${ap.name}</option>`).join('');

    const msGrid = document.getElementById('missionGrid');
    msGrid.innerHTML = CORE.missionTypes.map((ms, idx) => `
      <button type="button" class="select-card ${idx === appState.missionIdx ? 'selected' : ''}" data-ms="${idx}">
        <div class="card-title-row">
          <span class="card-title">${ms.name}</span>
          <span class="card-pill ${ms.bossMode ? 'emerald' : 'amber'}">${ms.badge}</span>
        </div>
        <p class="card-desc">${ms.desc}</p>
        <div class="mission-meta">
          <span class="meta-chip">⛽ %${ms.startFuel}</span>
          <span class="meta-chip">${ms.mode === 'fire' ? '🔥' : '🎯'} ${ms.targets} Görev</span>
          <span class="meta-chip">📍 ${ms.waypoints} Kapı</span>
          ${ms.noHints ? '<span class="meta-chip">🚫 İpuçsuz</span>' : ''}
        </div>
      </button>
    `).join('');
    msGrid.querySelectorAll('[data-ms]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        appState.missionIdx = Number(btn.dataset.ms);
        renderHangar();
      });
    });

    // Topic Filter Chips for active grade
    const topicEl = document.getElementById('topicFilterChips');
    topicEl.innerHTML = units.map((u) => {
      const on = appState.selectedUnits.includes(u.id);
      return `<button type="button" class="chip-btn ${on ? 'active' : ''}" data-topic="${u.id}">${on ? '✔ ' : ''}${u.shortTitle}</button>`;
    }).join('');
    topicEl.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        const id = btn.dataset.topic;
        if (appState.selectedUnits.includes(id)) {
          if (appState.selectedUnits.length > 1) {
            appState.selectedUnits = appState.selectedUnits.filter((x) => x !== id);
          }
        } else {
          appState.selectedUnits.push(id);
        }
        renderHangar();
      });
    });

    updateLaunchSummary();
  }

  function updateLaunchSummary() {
    const ac = CORE.aircrafts[appState.aircraftIdx];
    const mp = CORE.maps[appState.mapIdx];
    const o = mp.airports[appState.originIdx];
    const d = mp.airports[appState.destIdx];
    const ms = CORE.missionTypes[appState.missionIdx];
    const totalU = getUnits().length;
    const tLbl = appState.timeOfDay === 'night' ? '🌙 Gece' : appState.timeOfDay === 'sunset' ? '🌇 Gün Batımı' : '☀️ Gündüz';
    const raceLbl = document.getElementById('chkRaceMode').checked ? ' • 🏁 2P Yarış' : '';
    document.getElementById('launchSummaryText').textContent =
      `${appState.grade}. Sınıf (${appState.selectedUnits.length}/${totalU} Konu) • ${ac.name} • ${o.code} ➜ ${d.code} • ${tLbl} • ${ms.name}${raceLbl}`;
  }

  // ==================== 2. FİLO YÜKSELTMELERİ & ROZETLER ====================
  function renderUpgradesScreen() {
    const store = loadStore();
    const { current, next } = getRankInfo(store.careerPoints);

    document.getElementById('rankBannerTitle').textContent = `${current.icon} ${current.name}`;
    document.getElementById('upgradesBankVal').textContent = `${store.bankPoints} P`;

    if (next) {
      const span = next.minPts - current.minPts;
      const done = store.careerPoints - current.minPts;
      const pct = Math.max(0, Math.min(100, Math.round((done / span) * 100)));
      document.getElementById('rankProgressFill').style.width = `${pct}%`;
      document.getElementById('rankProgressText').textContent =
        `Kariyer Puanı: ${store.careerPoints} P • Sonraki rütbe: ${next.icon} ${next.name} (${next.minPts} P — %${pct})`;
    } else {
      document.getElementById('rankProgressFill').style.width = '100%';
      document.getElementById('rankProgressText').textContent = `Kariyer Puanı: ${store.careerPoints} P • En yüksek rütbeye ulaştın!`;
    }

    const upEl = document.getElementById('upgradesGrid');
    upEl.innerHTML = CORE.upgrades.map((up) => {
      const owned = !!store.upgrades[up.id];
      const canBuy = !owned && store.bankPoints >= up.cost;
      return `
        <div class="upgrade-card ${owned ? 'owned' : ''}">
          <div class="upgrade-ico">${up.icon}</div>
          <div class="card-title">${up.name}</div>
          <p class="card-desc">${up.desc}</p>
          <div style="margin-top:auto;padding-top:8px;">
            ${owned
              ? '<span class="card-pill emerald">✔ AKTİF & KURULU</span>'
              : `<button type="button" class="btn-launch" style="width:100%;padding:10px" data-buy="${up.id}" ${!canBuy ? 'disabled' : ''}>💰 ${up.cost} Puanla Satın Al</button>`
            }
          </div>
        </div>
      `;
    }).join('');
    upEl.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const up = CORE.upgrades.find((u) => u.id === btn.dataset.buy);
        const st = loadStore();
        if (!up || st.upgrades[up.id] || st.bankPoints < up.cost) { AUDIO.playWrong(); return; }
        st.bankPoints -= up.cost;
        st.upgrades[up.id] = true;
        saveStore(st);
        AUDIO.playBadgeUnlock();
        renderUpgradesScreen();
      });
    });

    const bdEl = document.getElementById('badgesGrid');
    bdEl.innerHTML = CORE.badges.map((b) => {
      const earned = store.badges.includes(b.id);
      return `
        <div class="badge-card ${earned ? 'earned' : 'locked'}">
          <div class="badge-ico">${b.icon}</div>
          <div class="card-title">${b.name}</div>
          <p class="card-desc">${b.desc}</p>
          <span class="card-pill ${earned ? 'amber' : ''}">${earned ? '✔ KAZANILDI' : '🔒 KİLİTLİ'}</span>
        </div>
      `;
    }).join('');
  }

  // ==================== ETKİLEŞİMLİ SORU RENDER MOTORU ====================
  function renderInteractiveQuestion(container, q, opts) {
    const type = q.type || 'mcq';

    if (type === 'keypad') {
      let digits = '';
      container.innerHTML = `
        <div class="keypad-box">
          <div class="keypad-screen" id="kpDisplay">_ _ _</div>
          <div class="keypad-grid">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Temizle', '0', '⌫'].map((k) => {
              const cls = (k === 'Temizle' || k === '⌫') ? 'kp-btn warn' : 'kp-btn';
              return `<button type="button" class="${cls}" data-kp="${k}">${k}</button>`;
            }).join('')}
            <button type="button" class="kp-btn submit" id="kpSubmit">📡 KULE KODUNU ONAYLA</button>
          </div>
        </div>
      `;
      const disp = container.querySelector('#kpDisplay');
      const refresh = () => { disp.textContent = digits ? QGEN.formatDigits(digits) : '_ _ _'; };
      container.querySelectorAll('[data-kp]').forEach((b) => {
        b.addEventListener('click', () => {
          AUDIO.playClick();
          const k = b.dataset.kp;
          if (k === 'Temizle') digits = '';
          else if (k === '⌫') digits = digits.slice(0, -1);
          else if (digits.length < 10) digits += k;
          refresh();
        });
      });
      container.querySelector('#kpSubmit').addEventListener('click', () => {
        if (!digits) { AUDIO.playWrong(); return; }
        container.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        opts.onAnswer(digits === String(q.expectedDigits), QGEN.formatDigits(digits));
      });
      return;
    }

    if (type === 'grid-draw') {
      const maxR = q.maxRows || 6, maxC = q.maxCols || 8;
      let selR = 2, selC = 3;
      container.innerHTML = `
        <div class="grid-draw-box">
          <div class="grid-draw-controls">
            <div class="stepper"><span>Satır:</span><button type="button" class="step-btn" data-step="r-">-</button><strong id="gdRows">${selR}</strong><button type="button" class="step-btn" data-step="r+">+</button></div>
            <div class="stepper"><span>Sütun:</span><button type="button" class="step-btn" data-step="c-">-</button><strong id="gdCols">${selC}</strong><button type="button" class="step-btn" data-step="c+">+</button></div>
          </div>
          <div id="gdReadout" class="grid-live-readout"></div>
          <div id="gdBoard" class="unit-grid-board" style="grid-template-columns:repeat(${maxC}, auto)"></div>
          <button type="button" id="gdSubmit" class="btn-launch" style="padding:10px 24px">✔ DİKDÖRTGENİ ONAYLA</button>
        </div>
      `;
      const board = container.querySelector('#gdBoard');
      const readout = container.querySelector('#gdReadout');
      const renderBoard = () => {
        container.querySelector('#gdRows').textContent = selR;
        container.querySelector('#gdCols').textContent = selC;
        readout.textContent = `Seçili Pist: ${selR} × ${selC}  •  Alan = ${selR * selC} br²  •  Çevre = ${2 * (selR + selC)} br`;
        const cells = [];
        for (let r = 1; r <= maxR; r++) {
          for (let c = 1; c <= maxC; c++) {
            cells.push(`<div class="unit-cell ${r <= selR && c <= selC ? 'active' : ''}" data-gr="${r}" data-gc="${c}"></div>`);
          }
        }
        board.innerHTML = cells.join('');
        board.querySelectorAll('.unit-cell').forEach((cell) => {
          cell.addEventListener('click', () => {
            if (container.querySelector('#gdSubmit').disabled) return;
            AUDIO.playClick();
            selR = Number(cell.dataset.gr); selC = Number(cell.dataset.gc);
            renderBoard();
          });
        });
      };
      container.querySelectorAll('[data-step]').forEach((b) => {
        b.addEventListener('click', () => {
          AUDIO.playClick();
          const st = b.dataset.step;
          if (st === 'r-') selR = Math.max(1, selR - 1);
          if (st === 'r+') selR = Math.min(maxR, selR + 1);
          if (st === 'c-') selC = Math.max(1, selC - 1);
          if (st === 'c+') selC = Math.min(maxC, selC + 1);
          renderBoard();
        });
      });
      container.querySelector('#gdSubmit').addEventListener('click', () => {
        container.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        const ok = (selR * selC === q.targetArea) && (!q.targetPerimeter || 2 * (selR + selC) === q.targetPerimeter);
        opts.onAnswer(ok, `${selR}×${selC}`);
      });
      renderBoard();
      return;
    }

    const chosen = opts.preAnsweredPick;
    container.innerHTML = `
      <div class="q-options-grid">
        ${q.options.map((opt, idx) => {
          let cls = '';
          if (chosen !== undefined) {
            if (idx === q.answer) cls = 'correct';
            else if (idx === chosen) cls = 'wrong';
          }
          return `
            <button type="button" class="q-opt-btn ${cls}" data-opt="${idx}" ${chosen !== undefined ? 'disabled' : ''}>
              <span class="opt-letter">${LETTERS[idx]}</span>
              <span>${opt}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    if (chosen === undefined) {
      container.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pick = Number(btn.dataset.opt);
          const isCorrect = pick === q.answer;
          container.querySelectorAll('[data-opt]').forEach((b) => {
            const i = Number(b.dataset.opt);
            b.disabled = true;
            if (i === q.answer) b.classList.add('correct');
            else if (i === pick) b.classList.add('wrong');
          });
          opts.onAnswer(isCorrect, pick);
        });
      });
    }
  }

  // ==================== 3. AKADEMİ ====================
  function renderAcademy() {
    const store = loadStore();
    const units = getUnits();
    if (appState.academyUnitIdx >= units.length) appState.academyUnitIdx = 0;

    const listEl = document.getElementById('academyUnitList');
    listEl.innerHTML = units.map((u, idx) => {
      const st = store.mastery[u.id] || { correct: 0, wrong: 0 };
      const total = st.correct + st.wrong;
      const pct = total ? Math.round((st.correct / total) * 100) : 0;
      return `
        <button type="button" class="unit-nav-item ${idx === appState.academyUnitIdx ? 'active' : ''}" data-unit="${idx}">
          <div class="unit-nav-top">
            <span>${u.code}</span>
            <span>${total ? `%${pct} (${st.correct}/${total})` : 'Yeni'}</span>
          </div>
          <div class="unit-nav-title">${u.shortTitle}</div>
        </button>
      `;
    }).join('');
    listEl.querySelectorAll('[data-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        appState.academyUnitIdx = Number(btn.dataset.unit);
        appState.academyQIdx = 0;
        appState.academyDynamicQ = null;
        renderAcademy();
      });
    });

    const u = units[appState.academyUnitIdx];
    const isDynamic = !!appState.academyDynamicQ;
    const q = isDynamic ? appState.academyDynamicQ : u.questions[appState.academyQIdx];
    const ansKey = isDynamic ? `dyn_${u.id}_${appState.academyDynamicQ._uid}` : `${u.id}_${appState.academyQIdx}`;
    const savedRes = appState.academyAnswered[ansKey];

    const paper = document.getElementById('academyCard');
    paper.innerHTML = `
      <div class="study-header">
        <span class="study-code-badge" style="background:${u.accent}">${appState.grade}. SINIF • ${u.area}</span>
        <h2>${u.title}</h2>
        <p class="study-outcome"><strong>Kazanım:</strong> ${u.outcome}</p>
      </div>
      <div class="study-diagram-box">${u.diagramSvg}</div>
      <div class="study-prose">${u.summary.map((p) => `<p>${p}</p>`).join('')}</div>
      <div class="formula-callout" style="border-left-color:${u.accent}">
        <div class="callout-lbl">ALTIN FORMÜL / TEMEL İLKE</div>
        <div class="callout-val">${u.formula}</div>
      </div>
      <div class="study-two-col">
        <div class="info-box rules"><h3>📌 Temel Kurallar</h3><ul>${u.rules.map((r) => `<li>${r}</li>`).join('')}</ul></div>
        <div class="info-box notes"><h3>⭐ Yıldıray Hoca'dan Kritik Notlar</h3><ul>${u.notes.map((n) => `<li>${n}</li>`).join('')}</ul></div>
      </div>
      <div class="worked-example-box">
        <h3>✏️ Adım Adım Çözümlü Yazılı Örneği</h3>
        <p class="worked-problem">${u.workedExample.problem}</p>
        <ol class="worked-steps">${u.workedExample.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      </div>
      <div class="practice-zone">
        <div class="practice-head">
          <h3>🎯 Yazılı Soruları ${isDynamic ? '(Dinamik Üretim)' : `(${appState.academyQIdx + 1} / ${u.questions.length})`}</h3>
          <div class="practice-tools">
            <button type="button" id="btnGenDynamicQ" class="btn-tool">🎲 Yeni Dinamik Soru Üret</button>
            <div class="q-pager">
              ${u.questions.map((_, i) => {
                const k = `${u.id}_${i}`;
                const st = appState.academyAnswered[k];
                const cls = (!isDynamic && i === appState.academyQIdx) ? 'active' : (st && st.ok ? 'done-ok' : '');
                return `<button type="button" class="q-page-btn ${cls}" data-qpage="${i}">${i + 1}</button>`;
              }).join('')}
            </div>
          </div>
        </div>
        <div class="q-card-inline">
          <div class="q-meta-pills"><span class="q-level-pill">${q.level || 'Yazılı Sorusu'}</span></div>
          ${q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : ''}
          <p class="q-prompt-text">${q.prompt}</p>
          <div id="academyInteractiveHost"></div>
          ${savedRes ? `
            <div class="q-feedback-box ${savedRes.ok ? 'ok' : 'err'}">
              <strong>${savedRes.ok ? '✔ Harika! Doğru Cevap (+50 Kariyer Puanı).' : '✘ Yanlış Cevap (Kara Kutuya Eklendi) — Çözümü İncele:'}</strong> ${q.explanation}
            </div>
          ` : `<div class="q-hint-box"><strong>💡 İpucu:</strong> ${q.hint}</div>`}
        </div>
      </div>
    `;

    paper.querySelector('#btnGenDynamicQ').addEventListener('click', () => {
      AUDIO.playClick();
      const dq = QGEN.generateForUnit(u.id);
      if (dq) {
        dq._uid = Date.now() + Math.random();
        appState.academyDynamicQ = dq;
        renderAcademy();
      }
    });
    paper.querySelectorAll('[data-qpage]').forEach((b) => {
      b.addEventListener('click', () => {
        AUDIO.playClick();
        appState.academyDynamicQ = null;
        appState.academyQIdx = Number(b.dataset.qpage);
        renderAcademy();
      });
    });

    const host = paper.querySelector('#academyInteractiveHost');
    renderInteractiveQuestion(host, q, {
      preAnsweredPick: savedRes ? savedRes.pick : undefined,
      onAnswer: (isCorrect, pick) => {
        appState.academyAnswered[ansKey] = { ok: isCorrect, pick };
        recordAnswerInStore(u, q, isCorrect, true);
        if (isCorrect) AUDIO.playCorrect();
        else AUDIO.playWrong();
        renderAcademy();
      }
    });
  }

  // ==================== 4. UÇUŞ SORU KUYRUĞU & KARALAMA TAHTASI ====================
  function buildQuestionQueue(mission) {
    const store = loadStore();
    const units = getUnits();
    const list = [];

    if (mission.blackboxFocus) {
      const gradeBB = store.blackbox.filter((b) => b.grade === appState.grade);
      gradeBB.forEach((bb) => {
        const u = units.find((x) => x.id === bb.unitId);
        if (u) {
          const matchQ = u.questions.find((qq) => qq.prompt === bb.prompt) || u.questions[0];
          list.push({ unit: u, question: matchQ });
        }
      });
    }

    if (!list.length) {
      const activeIds = appState.selectedUnits.length ? appState.selectedUnits : units.map((u) => u.id);
      const chosenUnits = units.filter((u) => activeIds.includes(u.id));
      (chosenUnits.length ? chosenUnits : units).forEach((u) => {
        u.questions.forEach((q) => list.push({ unit: u, question: q }));
        const dq = QGEN.generateForUnit(u.id);
        if (dq) list.push({ unit: u, question: dq });
      });
    }

    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    appState.questionQueue = list;
  }

  function nextFlightQuestion() {
    const ms = CORE.missionTypes[appState.missionIdx];
    if (!appState.questionQueue.length) buildQuestionQueue(ms);
    return appState.questionQueue.pop();
  }

  const scratchpad = {
    canvas: null, ctx: null, drawing: false, ink: '#0f172a', eraser: false,
    init() {
      this.canvas = document.getElementById('scratchCanvas');
      this.ctx = this.canvas.getContext('2d');
      const getPos = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      };
      this.canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
        this.drawing = true;
        const p = getPos(e);
        this.ctx.beginPath();
        this.ctx.moveTo(p.x, p.y);
      });
      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.drawing) return;
        e.preventDefault();
        const p = getPos(e);
        this.ctx.lineCap = 'round'; this.ctx.lineJoin = 'round';
        if (this.eraser) {
          this.ctx.globalCompositeOperation = 'destination-out';
          this.ctx.lineWidth = 18;
        } else {
          this.ctx.globalCompositeOperation = 'source-over';
          this.ctx.strokeStyle = this.ink;
          this.ctx.lineWidth = 2.6;
        }
        this.ctx.lineTo(p.x, p.y);
        this.ctx.stroke();
      });
      const stop = () => { this.drawing = false; };
      this.canvas.addEventListener('pointerup', stop);
      this.canvas.addEventListener('pointercancel', stop);
    },
    resizeAndClear() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.canvas.width = Math.max(240, Math.floor(rect.width * dpr));
      this.canvas.height = Math.max(150, Math.floor(rect.height * dpr));
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.clear();
    },
    clear() { if (this.ctx) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height); }
  };

  function openFlightQuestion(contextType, titleLabel) {
    const item = nextFlightQuestion();
    appState.activeQuestion = item;
    appState.activeQuestionContext = contextType;

    const modal = document.getElementById('questionModal');
    document.getElementById('qModalContext').textContent = titleLabel.toUpperCase();
    document.getElementById('qModalLevel').textContent = `${appState.grade}. Sınıf • ${item.question.level || 'Yeni Nesil'}`;
    document.getElementById('qModalUnitTitle').textContent = `${item.unit.code}: ${item.unit.shortTitle}`;
    document.getElementById('qModalSvg').innerHTML = item.question.svg || '';
    document.getElementById('qModalPrompt').textContent = item.question.prompt;

    document.getElementById('scratchpadBox').classList.add('hidden');
    document.getElementById('btnShowHint').classList.toggle('hidden', !!appState.activeNoHints);
    const hintBox = document.getElementById('qModalHintBox');
    hintBox.textContent = `💡 İpucu: ${item.question.hint}`;
    hintBox.classList.add('hidden');

    const fbBox = document.getElementById('qModalFeedback');
    fbBox.classList.add('hidden');
    fbBox.classList.remove('ok', 'err');
    document.getElementById('btnQuestionContinue').classList.add('hidden');

    const host = document.getElementById('qModalInteractive');
    renderInteractiveQuestion(host, item.question, {
      onAnswer: (isCorrect) => {
        recordAnswerInStore(item.unit, item.question, isCorrect, false);
        if (isCorrect) AUDIO.playCorrect();
        else AUDIO.playWrong();

        fbBox.classList.remove('hidden');
        fbBox.classList.add(isCorrect ? 'ok' : 'err');
        let note = isCorrect ? 'Tam puan onaylandı!' : '−60 puan kesildi ve Kara Kutuya eklendi.';
        if (contextType === 'depot') {
          note = isCorrect ? 'Depoya +60% yakıt ve bonus puan eklendi!' : 'Acil +25% yedek yakıt verildi (−60 puan).';
        } else if (contextType === 'turbulence') {
          note = isCorrect ? 'Uçak dengelendi! Fırtınadan güvenle çıktın (+180 puan).' : 'Türbülans hasarı (−60 puan / −%7 yakıt).';
        } else if (contextType === 'boss') {
          note = isCorrect ? 'Zeplin kalkanı kırıldı! (+250 puan)' : 'Kalkan kırılmadı, tekrar ateş et! (−60 puan)';
        }
        fbBox.innerHTML = `<strong>${isCorrect ? '✔ DOĞRU CEVAP!' : '✘ YANLIŞ CEVAP'}</strong> — ${note}<br/>${item.question.explanation}`;

        if (appState.sim) appState.sim.applyQuestionResult(isCorrect, contextType);
        document.getElementById('btnQuestionContinue').classList.remove('hidden');
      }
    });

    modal.classList.add('open');
  }

  function startFlightMission(isRaceSecondTurn = false) {
    AUDIO.unlockSpeech();
    AUDIO.playClick();
    const store = loadStore();

    if (!isRaceSecondTurn) {
      appState.raceMode = document.getElementById('chkRaceMode').checked;
      appState.raceTurn = 0;
      appState.raceResults = [];
    }

    const p1 = document.getElementById('inpPilotName').value.trim() || '1. Pilot';
    const p2 = document.getElementById('inpPilot2Name').value.trim() || '2. Pilot';
    if (p1 && p1 !== '1. Pilot') localStorage.setItem(PILOT_KEY, p1);
    const activePilot = appState.raceMode ? (appState.raceTurn === 0 ? p1 : p2) : p1;

    const ms = CORE.missionTypes[appState.missionIdx];
    appState.activeNoHints = !!ms.noHints;
    buildQuestionQueue(ms);
    showScreen('cockpit');

    const canvas = document.getElementById('simCanvas');
    if (!appState.sim) {
      appState.sim = new window.FlightSimEngine(canvas, {
        onHudUpdate: updateCockpitHud,
        onAtcMessage: showAtcTicker,
        onRequestQuestion: (ctxType, title) => openFlightQuestion(ctxType, title),
        onFlightEnd: handleFlightEnd
      });
    }

    const mp = CORE.maps[appState.mapIdx];
    const livery = CORE.liveries.find((l) => l.id === appState.liveryId) || CORE.liveries[0];

    appState.sim.start({
      aircraft: CORE.aircrafts[appState.aircraftIdx],
      livery,
      upgrades: store.upgrades,
      timeOfDay: appState.timeOfDay,
      weather: appState.weather,
      autoFire: store.settings.autoFire !== false,
      pilotName: activePilot,
      map: mp,
      mission: ms,
      origin: mp.airports[appState.originIdx],
      dest: mp.airports[appState.destIdx]
    });

    document.getElementById('rngThrottle').value = 72;
    document.getElementById('lblThrottle').textContent = '72%';
  }

  let atcPulseTimer = null;
  function showAtcTicker(msg, urgent = false) {
    const ticker = document.getElementById('atcTicker');
    ticker.classList.toggle('urgent', !!urgent);
    document.getElementById('atcText').textContent = msg;
    ticker.classList.remove('pulse');
    void ticker.offsetWidth;
    ticker.classList.add('pulse');
    clearTimeout(atcPulseTimer);
    atcPulseTimer = setTimeout(() => ticker.classList.remove('pulse'), 1400);
  }

  function updateCockpitHud(h) {
    const prefix = appState.raceMode ? `[P${appState.raceTurn + 1}] ` : '';
    document.getElementById('hudScore').textContent = `${prefix}${h.score}`;
    document.getElementById('hudFuelText').textContent = `${h.fuel}%`;
    const pct = Math.min(100, Math.round((h.fuel / (h.maxFuel || 100)) * 100));
    document.getElementById('hudFuelBar').style.width = `${pct}%`;
    document.getElementById('hudFuelBox').classList.toggle('low-fuel', h.fuel < 25);
    document.getElementById('hudRoute').textContent = `${h.routePct}%`;
    document.getElementById('hudSpeed').textContent = `${h.speedKts} KTS`;
    document.getElementById('hudTargets').textContent = `${h.targetsTotal - h.targetsRemaining}/${h.targetsTotal}`;
    document.getElementById('hudNextBadge').textContent = `SONRAKİ: ${h.nextLabel}`;

    const wp = document.getElementById('hudWindPill');
    if (h.windStatus === 'tailwind') {
      wp.classList.remove('hidden', 'headwind');
      wp.textContent = '💨 ARKA RÜZGÂR';
    } else if (h.windStatus === 'headwind') {
      wp.classList.remove('hidden');
      wp.classList.add('headwind');
      wp.textContent = '🌬️ KARŞI RÜZGÂR';
    } else {
      wp.classList.add('hidden');
    }

    const appBanner = document.getElementById('approachBanner');
    appBanner.classList.toggle('hidden', !h.approachActive);
    if (h.approachActive) {
      const tChk = document.getElementById('chkApproachThrottle');
      const aChk = document.getElementById('chkApproachAlign');
      tChk.textContent = `${h.approachThrottleOk ? '✅' : '⬜'} Gaz ≤ %50`;
      tChk.classList.toggle('ok', h.approachThrottleOk);
      aChk.textContent = `${h.approachAlignedOk ? '✅' : '⬜'} Pist Ekseni Hizası`;
      aChk.classList.toggle('ok', h.approachAlignedOk);
    }

    const ms = CORE.missionTypes[appState.missionIdx];
    const fireBtn = document.getElementById('btnSimFire');
    fireBtn.classList.toggle('locked', h.hasLock);
    document.getElementById('txtSimFire').textContent = ms.mode === 'fire'
      ? (h.hasLock ? '💧 SU BOŞALT!' : 'SU AT')
      : (h.hasLock ? 'KİLİTLİ — ATEŞ!' : 'HEDEF VUR');

    const refuelBtn = document.getElementById('btnSimRefuel');
    refuelBtn.classList.toggle('ready', h.canRefuel);
    document.getElementById('txtSimRefuel').textContent = h.canRefuel ? 'İKMAL HAZIR!' : 'YAKIT İKMAL';

    const afBtn = document.getElementById('btnToggleAutoFire');
    if (afBtn) {
      afBtn.classList.toggle('active-on', !!h.autoFire);
      afBtn.textContent = h.autoFire ? '⚡ Oto-Ateş: AÇIK' : '⚡ Oto-Ateş: KAPALI';
    }
  }

  function handleFlightEnd(result) {
    const p1 = document.getElementById('inpPilotName').value.trim() || '1. Pilot';
    const p2 = document.getElementById('inpPilot2Name').value.trim() || '2. Pilot';
    const activePilot = appState.raceMode ? (appState.raceTurn === 0 ? p1 : p2) : p1;
    const newlyEarned = saveFlightRecord(result, activePilot);
    if (newlyEarned.length) AUDIO.playBadgeUnlock();

    const raceBox = document.getElementById('debriefRaceBox');
    const retryBtn = document.getElementById('btnDebriefRetry');

    if (appState.raceMode && appState.raceTurn === 0) {
      appState.raceResults.push({ pilot: p1, score: result.score, correct: result.stats.questionsCorrect, asked: result.stats.questionsAsked });
      raceBox.classList.remove('hidden');
      raceBox.innerHTML = `🏁 <strong>${p1}</strong> turunu <strong>${result.score} puanla</strong> tamamladı! Şimdi cihazı <strong>${p2}</strong> adlı pilota ver ve 2. tura başla.`;
      retryBtn.textContent = `✈️ ${p2} İle 2. Tura Başla`;
    } else if (appState.raceMode && appState.raceTurn === 1) {
      appState.raceResults.push({ pilot: p2, score: result.score, correct: result.stats.questionsCorrect, asked: result.stats.questionsAsked });
      const r1 = appState.raceResults[0], r2 = appState.raceResults[1];
      const winner = r1.score > r2.score ? `🏆 KAZANAN: ${r1.pilot}` : (r2.score > r1.score ? `🏆 KAZANAN: ${r2.pilot}` : '🤝 BERABERE!');
      raceBox.classList.remove('hidden');
      raceBox.innerHTML = `${winner}<br/>${r1.pilot}: ${r1.score} P (${r1.correct}/${r1.asked}) &nbsp;|&nbsp; ${r2.pilot}: ${r2.score} P (${r2.correct}/${r2.asked})`;
      retryBtn.textContent = '🔄 Yeni 2P Yarış';
    } else {
      raceBox.classList.add('hidden');
      retryBtn.textContent = '🔄 Tekrar Uç';
    }

    const badge = document.getElementById('debriefBadge');
    badge.textContent = result.success ? (result.stats.perfectLanding ? '🌟 KUSURSUZ İNİŞ!' : 'GÖREV TAMAMLANDI') : 'ACİL İNİŞ';
    badge.classList.toggle('fail', !result.success);
    document.getElementById('debriefTitle').textContent = result.success ? `Tebrikler ${activePilot}!` : 'Yakıt Tükendi!';
    document.getElementById('debriefReason').textContent = result.reason;

    const nbEl = document.getElementById('debriefNewBadges');
    if (newlyEarned.length) {
      nbEl.classList.remove('hidden');
      nbEl.textContent = `🏅 YENİ ROZET KAZANDIN: ${newlyEarned.map((b) => `${b.icon} ${b.name}`).join(' • ')}`;
    } else {
      nbEl.classList.add('hidden');
    }

    const acc = result.stats.questionsAsked ? Math.round((result.stats.questionsCorrect / result.stats.questionsAsked) * 100) : 100;
    document.getElementById('debriefStats').innerHTML = `
      <div class="debrief-stat"><span>TOPLAM PUAN</span><strong>${result.score}</strong></div>
      <div class="debrief-stat"><span>SORU BAŞARISI</span><strong>${result.stats.questionsCorrect}/${result.stats.questionsAsked} (%${acc})</strong></div>
      <div class="debrief-stat"><span>TAMAMLANAN GÖREV</span><strong>${result.stats.targetsHit}</strong></div>
      <div class="debrief-stat"><span>ROTA KAPISI</span><strong>${result.stats.waypointsCleared}</strong></div>
    `;

    document.getElementById('debriefModal').classList.add('open');
  }

  // ==================== 5. ARŞİV, KARA KUTU & SERTİFİKA ====================
  function triggerCertificateDownload() {
    AUDIO.playClick();
    const store = loadStore();
    const rank = getRankInfo(store.careerPoints).current;
    const pilotName = (document.getElementById('inpPilotName').value || '').trim() || localStorage.getItem(PILOT_KEY) || 'Kaptan Pilot';
    const bestScore = store.flights.reduce((m, f) => Math.max(m, f.score || 0), 0);
    let totC = 0, totW = 0;
    const unitStats = getUnits().map((u) => {
      const m = store.mastery[u.id] || { correct: 0, wrong: 0 };
      totC += m.correct; totW += m.wrong;
      const total = m.correct + m.wrong;
      return { code: u.code, shortTitle: u.shortTitle, correct: m.correct, total, pct: total ? Math.round((m.correct / total) * 100) : 0 };
    });
    const accuracy = totC + totW ? Math.round((totC / (totC + totW)) * 100) : 0;

    CERT.download({
      grade: appState.grade,
      pilotName,
      rankName: rank.name,
      rankIcon: rank.icon,
      careerPoints: store.careerPoints,
      bestScore,
      accuracy,
      badgeCount: store.badges.length,
      totalBadges: CORE.badges.length,
      unitStats
    });
  }

  function renderArchive() {
    const store = loadStore();
    const rank = getRankInfo(store.careerPoints).current;
    const units = getUnits();
    const bestScore = store.flights.reduce((m, f) => Math.max(m, f.score || 0), 0);
    let totC = 0, totW = 0;
    units.forEach((u) => {
      const m = store.mastery[u.id] || { correct: 0, wrong: 0 };
      totC += m.correct; totW += m.wrong;
    });
    const acc = totC + totW > 0 ? Math.round((totC / (totC + totW)) * 100) : 0;

    document.getElementById('archiveStatsGrid').innerHTML = `
      <div class="kpi-card"><span>RÜTBE & KARİYER</span><strong>${rank.icon} ${store.careerPoints} P</strong></div>
      <div class="kpi-card"><span>EN YÜKSEK UÇUŞ</span><strong>${bestScore} P</strong></div>
      <div class="kpi-card"><span>ROZETLER</span><strong>${store.badges.length} / ${CORE.badges.length}</strong></div>
      <div class="kpi-card"><span>${appState.grade}. SINIF BAŞARI</span><strong>%${acc} (${totC} Doğru)</strong></div>
    `;

    // Kara Kutu list for active grade
    const bbEl = document.getElementById('blackboxList');
    const gradeBB = store.blackbox.filter((b) => b.grade === appState.grade);
    bbEl.innerHTML = gradeBB.length
      ? gradeBB.slice(0, 12).map((b, idx) => `
          <div class="blackbox-item">
            <div style="flex:1;min-width:220px;">
              <strong>[${b.unitTitle}] ${b.prompt}</strong>
              <div class="history-meta">Çözüm: ${b.explanation}</div>
            </div>
            <button type="button" class="btn-outline" style="padding:6px 10px;font-size:0.78rem" data-bb-del="${idx}">✔ Öğrendim</button>
          </div>
        `).join('')
      : `<p style="color:#6ee7b7;margin:4px 0;font-weight:700;">✔ ${appState.grade}. Sınıf Kara Kutu tertemiz! Yanlış yaptığın sorular burada toplanır.</p>`;

    bbEl.querySelectorAll('[data-bb-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        const target = gradeBB[Number(btn.dataset.bbDel)];
        const st = loadStore();
        st.blackbox = st.blackbox.filter((x) => !(x.grade === target.grade && x.prompt === target.prompt));
        saveStore(st);
        renderArchive();
      });
    });

    const masteryEl = document.getElementById('masteryList');
    masteryEl.innerHTML = units.map((u, idx) => {
      const m = store.mastery[u.id] || { correct: 0, wrong: 0 };
      const tot = m.correct + m.wrong;
      const pct = tot ? Math.round((m.correct / tot) * 100) : 0;
      return `
        <div class="mastery-row">
          <div class="mastery-head">
            <span>${u.code}: ${u.shortTitle}</span>
            <span>${tot ? `${m.correct} Doğru / ${m.wrong} Yanlış (%${pct})` : 'Henüz çözülmedi'}</span>
          </div>
          <div class="mastery-bar"><div class="mastery-fill" style="width:${pct}%"></div></div>
          <div><button type="button" class="btn-outline" style="padding:5px 10px;font-size:0.78rem" data-study-unit="${idx}">📘 Konuyu Tekrar Et →</button></div>
        </div>
      `;
    }).join('');
    masteryEl.querySelectorAll('[data-study-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        appState.academyUnitIdx = Number(btn.dataset.studyUnit);
        appState.academyQIdx = 0;
        appState.academyDynamicQ = null;
        showScreen('academy');
      });
    });

    const histEl = document.getElementById('flightHistoryList');
    histEl.innerHTML = store.flights.length
      ? store.flights.slice(0, 20).map((f) => `
          <div class="history-item">
            <div>
              <strong>${f.pilot} • [${f.grade || '5'}. Sınıf] ${f.route}</strong> ${f.perfect ? '🌟' : ''} (${f.mission})
              <div class="history-meta">${f.aircraft} • ${f.map} • Soru: ${f.correct}/${f.asked} • ${f.date}</div>
            </div>
            <div class="history-score">${f.score} P</div>
          </div>
        `).join('')
      : '<p style="color:#94a3b8;margin:4px 0;">Henüz tamamlanmış bir uçuş yok. Hangar sekmesinden ilk uçuşunu başlat!</p>';
  }

  // ==================== TEK LİNKLE ÖDEV PAYLAŞIMI (URL PARAMS) ====================
  function buildHomeworkUrl() {
    const base = `${window.location.origin}${window.location.pathname}`;
    const p = new URLSearchParams();
    p.set('sinif', appState.grade);
    p.set('harita', CORE.maps[appState.mapIdx].id);
    p.set('saat', appState.timeOfDay);
    p.set('gorev', CORE.missionTypes[appState.missionIdx].id);
    if (appState.selectedUnits.length < getUnits().length) {
      p.set('konu', appState.selectedUnits.join(','));
    }
    return `${base}?${p.toString()}`;
  }

  function applyUrlParams() {
    const p = new URLSearchParams(window.location.search);
    const g = p.get('sinif');
    if (g && ['5', '6', '7', '8'].includes(g)) appState.grade = g;
    const h = p.get('harita');
    if (h) {
      const mi = CORE.maps.findIndex((m) => m.id === h);
      if (mi >= 0) appState.mapIdx = mi;
    }
    const saat = p.get('saat');
    if (saat && ['day', 'sunset', 'night'].includes(saat)) appState.timeOfDay = saat;
    const grv = p.get('gorev');
    if (grv) {
      const msi = CORE.missionTypes.findIndex((m) => m.id === grv);
      if (msi >= 0) appState.missionIdx = msi;
    }
    const konu = p.get('konu');
    const allIds = getUnits(appState.grade).map((u) => u.id);
    if (konu) {
      const valid = konu.split(',').filter((id) => allIds.includes(id));
      appState.selectedUnits = valid.length ? valid : allIds;
    } else {
      appState.selectedUnits = allIds;
    }
    document.querySelectorAll('#segTimeOfDay .seg-btn').forEach((x) => {
      x.classList.toggle('active', x.dataset.time === appState.timeOfDay);
    });
  }

  // ==================== SANAL JOYSTICK, GAMEPAD & JİROSKOP ====================
  function setupJoystick() {
    const zone = document.getElementById('joystickZone');
    const knob = document.getElementById('joystickKnob');
    const maxR = 38;
    let activeId = null;

    const updateStick = (clientX, clientY) => {
      const rect = zone.querySelector('.joystick-ring').getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      if (appState.sim) appState.sim.setJoystick(dx / maxR, dy / maxR, true);
    };

    const resetStick = () => {
      activeId = null;
      knob.style.transform = 'translate(0px, 0px)';
      if (appState.sim) appState.sim.setJoystick(0, 0, false);
    };

    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      activeId = e.pointerId;
      try { zone.setPointerCapture(e.pointerId); } catch (_) {}
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activeId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointerup', (e) => { if (e.pointerId === activeId) resetStick(); });
    zone.addEventListener('pointercancel', resetStick);
  }

  function setupHardwareInputs() {
    // Gyroscope (Tilt Steering)
    window.addEventListener('deviceorientation', (e) => {
      const st = loadStore();
      if (!st.settings.gyro || appState.screen !== 'cockpit' || !appState.sim || !appState.sim.running || appState.sim.paused) return;
      const gx = Math.max(-1, Math.min(1, (e.gamma || 0) / 28));
      const gy = Math.max(-1, Math.min(1, ((e.beta || 45) - 45) / 28));
      if (Math.hypot(gx, gy) > 0.14) appState.sim.setJoystick(gx, gy, true);
    });

    // Bluetooth Gamepad API polling (works seamlessly on iPadOS & Desktop!)
    let gpFireLatch = false;
    let gpFuelLatch = false;
    setInterval(() => {
      if (appState.screen !== 'cockpit' || !appState.sim || !appState.sim.running || appState.sim.paused) return;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const gp = pads && pads[0];
      if (!gp) return;
      const ax = gp.axes[0] || 0;
      const ay = gp.axes[1] || 0;
      if (Math.hypot(ax, ay) > 0.20) {
        appState.sim.setJoystick(ax, ay, true);
      }
      const firePressed = !!(gp.buttons[0]?.pressed || gp.buttons[7]?.pressed);
      if (firePressed && !gpFireLatch) appState.sim.fireMissile();
      gpFireLatch = firePressed;

      const fuelPressed = !!(gp.buttons[1]?.pressed || gp.buttons[2]?.pressed);
      if (fuelPressed && !gpFuelLatch) appState.sim.triggerRefuel();
      gpFuelLatch = fuelPressed;
    }, 50);
  }

  function renderFormulaCheatSheet() {
    document.getElementById('formulaCheatList').innerHTML = getUnits().map((u) => `
      <div class="cheat-item" style="border-left-color:${u.accent}">
        <strong>${u.code} — ${u.shortTitle}</strong>
        <span><strong>Formül:</strong> ${u.formula}<br/><strong>Not:</strong> ${u.notes[0]}</span>
      </div>
    `).join('');
  }

  // ==================== OLAY BAĞLANTILARI ====================
  function bindEvents() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => { AUDIO.playClick(); showScreen(btn.dataset.screen); });
    });

    // Grade Tabs (Top Bar + Opening Guide Modal)
    document.querySelectorAll('[data-grade]').forEach((btn) => {
      btn.addEventListener('click', () => { AUDIO.playClick(); setActiveGrade(btn.dataset.grade); });
    });
    document.querySelectorAll('[data-guide-grade]').forEach((btn) => {
      btn.addEventListener('click', () => { AUDIO.playClick(); setActiveGrade(btn.dataset.guideGrade); });
    });

    // 2P Race Mode toggle
    document.getElementById('chkRaceMode').addEventListener('change', (e) => {
      AUDIO.playClick();
      document.getElementById('inpPilot2Name').classList.toggle('hidden', !e.target.checked);
      updateLaunchSummary();
    });

    // Guide Modal
    document.getElementById('btnCloseGuide').addEventListener('click', () => {
      AUDIO.unlockSpeech();
      AUDIO.playClick();
      document.getElementById('guideModal').classList.remove('open');
    });
    document.getElementById('btnGuideToAcademy').addEventListener('click', () => {
      AUDIO.unlockSpeech();
      AUDIO.playClick();
      document.getElementById('guideModal').classList.remove('open');
      showScreen('academy');
    });
    document.getElementById('btnOpenGuide').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('guideModal').classList.add('open');
    });

    // Homework Link Modal
    document.getElementById('btnOpenHomework').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('txtHomeworkUrl').value = buildHomeworkUrl();
      document.getElementById('hwCopyMsg').classList.add('hidden');
      document.getElementById('homeworkModal').classList.add('open');
    });
    const closeHw = () => { AUDIO.playClick(); document.getElementById('homeworkModal').classList.remove('open'); };
    document.getElementById('btnCloseHomework').addEventListener('click', closeHw);
    document.getElementById('btnCloseHomework2').addEventListener('click', closeHw);
    document.getElementById('btnCopyHomework').addEventListener('click', () => {
      const box = document.getElementById('txtHomeworkUrl');
      box.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(box.value).catch(() => {});
      }
      AUDIO.playCorrect();
      document.getElementById('hwCopyMsg').classList.remove('hidden');
    });

    // Settings Modal
    const openSettings = () => {
      AUDIO.playClick();
      if (appState.screen === 'cockpit' && appState.sim && !appState.sim.paused) {
        appState.sim.setPaused(true);
        appState.pausedBySettings = true;
      }
      document.getElementById('settingsModal').classList.add('open');
    };
    const closeSettings = () => {
      AUDIO.playClick();
      document.getElementById('settingsModal').classList.remove('open');
      if (appState.pausedBySettings && appState.sim && appState.screen === 'cockpit') {
        appState.sim.setPaused(false);
        appState.pausedBySettings = false;
      }
    };
    document.getElementById('btnOpenSettings').addEventListener('click', openSettings);
    document.getElementById('btnFlightSettings').addEventListener('click', openSettings);
    document.getElementById('btnCloseSettings').addEventListener('click', closeSettings);
    document.getElementById('btnSaveSettingsClose').addEventListener('click', closeSettings);

    document.getElementById('chkMasterSound').addEventListener('change', (e) => updateSetting({ masterSound: e.target.checked }));
    document.getElementById('rngEngineVol').addEventListener('input', (e) => updateSetting({ engineVol: Number(e.target.value) }));
    document.getElementById('rngSfxVol').addEventListener('input', (e) => updateSetting({ sfxVol: Number(e.target.value) }));
    document.getElementById('rngMusicVol').addEventListener('input', (e) => updateSetting({ musicVol: Number(e.target.value) }));
    document.getElementById('chkAtcVoice').addEventListener('change', (e) => {
      AUDIO.unlockSpeech();
      updateSetting({ atcVoice: e.target.checked });
      if (e.target.checked) AUDIO.speakATC('Kule sesli anons sistemi aktif edildi.');
    });
    document.getElementById('chkAutoFire').addEventListener('change', (e) => updateSetting({ autoFire: e.target.checked }));
    document.getElementById('chkGyro').addEventListener('change', (e) => {
      if (e.target.checked && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().catch(() => {});
      }
      updateSetting({ gyro: e.target.checked });
    });
    document.getElementById('chkLeftHanded').addEventListener('change', (e) => updateSetting({ leftHanded: e.target.checked }));

    // Hangar Controls
    document.querySelectorAll('#segTimeOfDay .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        AUDIO.playClick();
        appState.timeOfDay = b.dataset.time;
        document.querySelectorAll('#segTimeOfDay .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        updateLaunchSummary();
      });
    });
    document.querySelectorAll('#segWeather .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        AUDIO.playClick();
        appState.weather = b.dataset.weather;
        document.querySelectorAll('#segWeather .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        updateLaunchSummary();
      });
    });
    document.getElementById('btnSelectAllTopics').addEventListener('click', () => {
      AUDIO.playClick();
      appState.selectedUnits = getUnits().map((u) => u.id);
      renderHangar();
    });

    document.getElementById('selOrigin').addEventListener('change', (e) => {
      AUDIO.playClick();
      const val = Number(e.target.value);
      appState.originIdx = val;
      if (appState.destIdx === val) {
        appState.destIdx = (val + 1) % CORE.maps[appState.mapIdx].airports.length;
        document.getElementById('selDest').value = appState.destIdx;
      }
      updateLaunchSummary();
    });
    document.getElementById('selDest').addEventListener('change', (e) => {
      AUDIO.playClick();
      const val = Number(e.target.value);
      appState.destIdx = val;
      if (appState.originIdx === val) {
        appState.originIdx = (val + 1) % CORE.maps[appState.mapIdx].airports.length;
        document.getElementById('selOrigin').value = appState.originIdx;
      }
      updateLaunchSummary();
    });
    document.getElementById('btnSwapRoute').addEventListener('click', () => {
      AUDIO.playClick();
      [appState.originIdx, appState.destIdx] = [appState.destIdx, appState.originIdx];
      renderHangar();
    });

    document.getElementById('btnStartFlight').addEventListener('click', () => startFlightMission(false));
    document.getElementById('btnGoAcademyFromHangar').addEventListener('click', () => { AUDIO.playClick(); showScreen('academy'); });

    // Launch Black Box Flight directly from Archive
    document.getElementById('btnLaunchBlackbox').addEventListener('click', () => {
      const bbIdx = CORE.missionTypes.findIndex((m) => m.blackboxFocus);
      if (bbIdx >= 0) appState.missionIdx = bbIdx;
      startFlightMission(false);
    });

    // Cockpit Multi-Touch Controls
    const bindInstantAction = (el, fn) => {
      let lastTap = 0;
      const run = (e) => {
        e.preventDefault(); e.stopPropagation();
        const now = performance.now();
        if (now - lastTap < 160) return;
        lastTap = now;
        AUDIO.unlockSpeech();
        fn();
      };
      el.addEventListener('pointerdown', run, { passive: false });
      el.addEventListener('click', (e) => { e.preventDefault(); });
    };
    bindInstantAction(document.getElementById('btnSimFire'), () => { if (appState.sim) appState.sim.fireMissile(); });
    bindInstantAction(document.getElementById('btnSimRefuel'), () => { if (appState.sim) appState.sim.triggerRefuel(); });

    const simCanvasEl = document.getElementById('simCanvas');
    let canvasPtrId = null;
    simCanvasEl.addEventListener('pointerdown', (e) => {
      if (appState.screen !== 'cockpit' || !appState.sim) return;
      e.preventDefault();
      AUDIO.unlockSpeech();
      canvasPtrId = e.pointerId;
      try { simCanvasEl.setPointerCapture(e.pointerId); } catch (_) {}
      appState.sim.handleCanvasTouchStart(e.clientX, e.clientY);
    }, { passive: false });
    simCanvasEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== canvasPtrId || !appState.sim) return;
      e.preventDefault();
      appState.sim.handleCanvasTouchMove(e.clientX, e.clientY);
    }, { passive: false });
    const endCanvasTouch = (e) => {
      if (e.pointerId !== canvasPtrId) return;
      canvasPtrId = null;
      if (appState.sim) appState.sim.handleCanvasTouchEnd();
    };
    simCanvasEl.addEventListener('pointerup', endCanvasTouch);
    simCanvasEl.addEventListener('pointercancel', endCanvasTouch);

    document.getElementById('btnToggleAutoFire').addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      AUDIO.playClick();
      const st = loadStore();
      updateSetting({ autoFire: !(st.settings.autoFire !== false) });
    }, { passive: false });
    document.getElementById('btnCallAtc').addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      AUDIO.unlockSpeech();
      if (appState.sim) appState.sim.requestAtcReport();
    }, { passive: false });

    document.getElementById('rngThrottle').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('lblThrottle').textContent = `${v}%`;
      if (appState.sim) appState.sim.setThrottle(v / 100);
    });
    document.getElementById('btnFlightExit').addEventListener('click', () => { AUDIO.playClick(); showScreen('hangar'); });

    // Formula Modal
    document.getElementById('btnFlightFormula').addEventListener('click', () => {
      AUDIO.playClick();
      if (appState.sim) appState.sim.setPaused(true);
      document.getElementById('formulaModal').classList.add('open');
    });
    const closeFormula = () => {
      AUDIO.playClick();
      document.getElementById('formulaModal').classList.remove('open');
      if (appState.sim && appState.screen === 'cockpit') appState.sim.setPaused(false);
    };
    document.getElementById('btnCloseFormula').addEventListener('click', closeFormula);
    document.getElementById('btnResumeFromFormula').addEventListener('click', closeFormula);

    // Question Modal & Scratchpad
    document.getElementById('btnShowHint').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('qModalHintBox').classList.remove('hidden');
    });
    document.getElementById('btnToggleScratchpad').addEventListener('click', () => {
      AUDIO.playClick();
      const box = document.getElementById('scratchpadBox');
      const willOpen = box.classList.contains('hidden');
      box.classList.toggle('hidden');
      if (willOpen) requestAnimationFrame(() => scratchpad.resizeAndClear());
    });
    document.querySelectorAll('.swatch-btn').forEach((b) => {
      b.addEventListener('click', () => {
        scratchpad.eraser = false;
        scratchpad.ink = b.dataset.ink;
        document.querySelectorAll('.swatch-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });
    document.getElementById('btnScratchEraser').addEventListener('click', () => { scratchpad.eraser = !scratchpad.eraser; });
    document.getElementById('btnScratchClear').addEventListener('click', () => { AUDIO.playClick(); scratchpad.clear(); });
    document.getElementById('btnQuestionContinue').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('questionModal').classList.remove('open');
      if (appState.sim) appState.sim.setPaused(false);
    });

    // Debrief Modal (supports 2P Race Turn 2!)
    document.getElementById('btnDebriefRetry').addEventListener('click', () => {
      document.getElementById('debriefModal').classList.remove('open');
      if (appState.raceMode && appState.raceTurn === 0) {
        appState.raceTurn = 1;
        startFlightMission(true);
      } else {
        startFlightMission(false);
      }
    });
    document.getElementById('btnDebriefCert').addEventListener('click', triggerCertificateDownload);
    document.getElementById('btnDebriefArchive').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('debriefModal').classList.remove('open');
      showScreen('archive');
    });
    document.getElementById('btnDebriefHangar').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('debriefModal').classList.remove('open');
      showScreen('hangar');
    });

    // Archive Export / Import / Clear
    document.getElementById('btnDownloadCert').addEventListener('click', triggerCertificateDownload);
    document.getElementById('btnExportArchive').addEventListener('click', () => {
      AUDIO.playClick();
      const payload = { app: 'Görevimiz: Uçuş Simülatörü v5 PRO', credit: CORE.credit, exportedAt: new Date().toISOString(), data: loadStore() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'yildiray-hoca-ortaokul-ucus-arsiv-v5.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });
    document.getElementById('inpImportArchive').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const incoming = parsed.data || parsed;
          if (incoming && Array.isArray(incoming.flights)) {
            const merged = { ...defaultStore(), ...incoming };
            saveStore(merged);
            applySettingsToRuntime(merged.settings);
            AUDIO.playCorrect();
            renderArchive();
          }
        } catch (_) { AUDIO.playWrong(); }
      };
      reader.readAsText(f);
      e.target.value = '';
    });
    document.getElementById('btnClearArchive').addEventListener('click', () => {
      if (!confirm('Tüm uçuş geçmişi, Kara Kutu, rozetler ve yükseltmeler silinsin mi?')) return;
      AUDIO.playClick();
      localStorage.removeItem(STORAGE_KEY);
      renderArchive();
      renderHangar();
    });

    // Keyboard
    window.addEventListener('keydown', (e) => {
      if (appState.screen !== 'cockpit' || !appState.sim) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      appState.sim.setKey(e.code, true);
      if (e.code === 'Space') appState.sim.fireMissile();
      if (e.code === 'KeyE') appState.sim.triggerRefuel();
    });
    window.addEventListener('keyup', (e) => { if (appState.sim) appState.sim.setKey(e.code, false); });
    window.addEventListener('resize', () => { if (appState.sim && appState.screen === 'cockpit') appState.sim.resize(); });
  }

  // ==================== BAŞLATMA ====================
  applyUrlParams();
  const initialStore = loadStore();
  applySettingsToRuntime(initialStore.settings);
  scratchpad.init();
  setupJoystick();
  setupHardwareInputs();
  bindEvents();
  setActiveGrade(appState.grade, true);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
