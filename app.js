(function () {
  const DATA = window.FLIGHT_DATA;
  const AUDIO = window.flightAudio;
  const STORAGE_KEY = 'yildiray_ucus_5sinif_archive_v2';
  const PILOT_KEY = 'yildiray_ucus_pilot_name_v2';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const appState = {
    screen: 'hangar',
    aircraftIdx: 0,
    mapIdx: 0,
    originIdx: 0,
    destIdx: 2,
    missionIdx: 0,
    academyUnitIdx: 0,
    academyQIdx: 0,
    academyAnswered: {},
    questionQueue: [],
    activeQuestion: null,
    activeQuestionContext: null,
    sim: null
  };

  // ==================== ARŞİV YÖNETİMİ ====================
  function loadStore() {
    const empty = { flights: [], mastery: {} };
    DATA.units.forEach((u) => { empty.mastery[u.id] = { correct: 0, wrong: 0 }; });
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) return empty;
      const mergedMastery = { ...empty.mastery, ...(raw.mastery || {}) };
      DATA.units.forEach((u) => {
        if (!mergedMastery[u.id]) mergedMastery[u.id] = { correct: 0, wrong: 0 };
      });
      return {
        flights: Array.isArray(raw.flights) ? raw.flights : [],
        mastery: mergedMastery
      };
    } catch (_) {
      return empty;
    }
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function recordAnswerInStore(unitId, isCorrect) {
    const store = loadStore();
    if (!store.mastery[unitId]) store.mastery[unitId] = { correct: 0, wrong: 0 };
    if (isCorrect) store.mastery[unitId].correct += 1;
    else store.mastery[unitId].wrong += 1;
    saveStore(store);
  }

  function saveFlightRecord(result) {
    const store = loadStore();
    const ac = DATA.aircrafts[appState.aircraftIdx];
    const mp = DATA.maps[appState.mapIdx];
    const origin = mp.airports[appState.originIdx];
    const dest = mp.airports[appState.destIdx];
    const ms = DATA.missionTypes[appState.missionIdx];
    const pilotName = (document.getElementById('inpPilotName').value || '').trim() || 'Kaptan Pilot';

    store.flights.unshift({
      id: Date.now(),
      date: new Date().toLocaleString('tr-TR'),
      pilot: pilotName,
      aircraft: ac.name,
      map: mp.name,
      route: `${origin.code} → ${dest.code}`,
      mission: ms.name,
      score: result.score,
      success: result.success,
      correct: result.stats.questionsCorrect,
      asked: result.stats.questionsAsked,
      targetsHit: result.stats.targetsHit
    });
    store.flights = store.flights.slice(0, 60);
    saveStore(store);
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

    if (name === 'academy') renderAcademy();
    if (name === 'archive') renderArchive();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== 1. HANGAR ====================
  function renderHangar() {
    // Pilot name
    const savedPilot = localStorage.getItem(PILOT_KEY) || '';
    const pilotInp = document.getElementById('inpPilotName');
    if (savedPilot && !pilotInp.value) pilotInp.value = savedPilot;

    // Aircrafts
    const acGrid = document.getElementById('aircraftGrid');
    acGrid.innerHTML = DATA.aircrafts.map((ac, idx) => {
      const bars = Object.entries(ac.stats).map(([k, v]) => `
        <div class="stat-row">
          <span>${k}</span>
          <div class="stat-track"><div class="stat-fill" style="width:${v}%"></div></div>
          <span>${v}</span>
        </div>
      `).join('');
      return `
        <button type="button" class="select-card ${idx === appState.aircraftIdx ? 'selected' : ''}" data-ac="${idx}">
          <div class="ac-preview">${ac.svg}</div>
          <div class="card-title-row">
            <span class="card-title">${ac.name}</span>
            <span class="card-pill">${ac.role}</span>
          </div>
          <p class="card-desc">${ac.desc}</p>
          <div class="stat-bars">${bars}</div>
        </button>
      `;
    }).join('');

    acGrid.querySelectorAll('[data-ac]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        appState.aircraftIdx = Number(btn.dataset.ac);
        renderHangar();
      });
    });

    // Maps
    const mapGrid = document.getElementById('mapGrid');
    mapGrid.innerHTML = DATA.maps.map((mp, idx) => {
      const grad = `linear-gradient(135deg, ${mp.theme.water} 0%, ${mp.theme.shallow} 45%, ${mp.theme.land} 72%, ${mp.theme.peak} 100%)`;
      return `
        <button type="button" class="select-card ${idx === appState.mapIdx ? 'selected' : ''}" data-map="${idx}">
          <div class="map-banner" style="background:${grad}">${mp.airports.length} Havalimanı</div>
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
        appState.destIdx = Math.min(2, DATA.maps[appState.mapIdx].airports.length - 1);
        renderHangar();
      });
    });

    // Route airports
    const airports = DATA.maps[appState.mapIdx].airports;
    if (appState.originIdx >= airports.length) appState.originIdx = 0;
    if (appState.destIdx >= airports.length || appState.destIdx === appState.originIdx) {
      appState.destIdx = (appState.originIdx + 1) % airports.length;
    }

    const selOrigin = document.getElementById('selOrigin');
    const selDest = document.getElementById('selDest');
    selOrigin.innerHTML = airports.map((ap, i) => `<option value="${i}" ${i === appState.originIdx ? 'selected' : ''}>${ap.code} — ${ap.name}</option>`).join('');
    selDest.innerHTML = airports.map((ap, i) => `<option value="${i}" ${i === appState.destIdx ? 'selected' : ''}>${ap.code} — ${ap.name}</option>`).join('');

    // Missions
    const msGrid = document.getElementById('missionGrid');
    msGrid.innerHTML = DATA.missionTypes.map((ms, idx) => `
      <button type="button" class="select-card ${idx === appState.missionIdx ? 'selected' : ''}" data-ms="${idx}">
        <div class="card-title-row">
          <span class="card-title">${ms.name}</span>
          <span class="card-pill amber">${ms.badge}</span>
        </div>
        <p class="card-desc">${ms.desc}</p>
        <div class="mission-meta">
          <span class="meta-chip">⛽ %${ms.startFuel}</span>
          <span class="meta-chip">🎯 ${ms.targets} Hedef</span>
          <span class="meta-chip">📍 ${ms.waypoints} Kapı</span>
          <span class="meta-chip">🛢 ${ms.depots} Depo</span>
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

    updateLaunchSummary();
  }

  function updateLaunchSummary() {
    const ac = DATA.aircrafts[appState.aircraftIdx];
    const mp = DATA.maps[appState.mapIdx];
    const o = mp.airports[appState.originIdx];
    const d = mp.airports[appState.destIdx];
    const ms = DATA.missionTypes[appState.missionIdx];
    document.getElementById('launchSummaryText').textContent =
      `${ac.name}  •  ${mp.name} (${o.code} ➜ ${d.code})  •  ${ms.name}`;
  }

  // ==================== 2. AKADEMİ ====================
  function renderAcademy() {
    const store = loadStore();
    const listEl = document.getElementById('academyUnitList');

    listEl.innerHTML = DATA.units.map((u, idx) => {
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
        renderAcademy();
      });
    });

    const u = DATA.units[appState.academyUnitIdx];
    const qIdx = appState.academyQIdx;
    const q = u.questions[qIdx];
    const ansKey = `${u.id}_${qIdx}`;
    const chosen = appState.academyAnswered[ansKey];

    const paper = document.getElementById('academyCard');
    paper.innerHTML = `
      <div class="study-header">
        <span class="study-code-badge" style="background:${u.accent}">${u.code}</span>
        <h2>${u.title}</h2>
        <p class="study-outcome"><strong>Kazanım:</strong> ${u.outcome}</p>
      </div>

      <div class="study-diagram-box">${u.diagramSvg}</div>

      <div class="study-prose">
        ${u.summary.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <div class="formula-callout" style="border-left-color:${u.accent}">
        <div class="callout-lbl">ALTIN FORMÜL / TEMEL İLKE</div>
        <div class="callout-val">${u.formula}</div>
      </div>

      <div class="study-two-col">
        <div class="info-box rules">
          <h3>📌 Temel Kurallar</h3>
          <ul>${u.rules.map((r) => `<li>${r}</li>`).join('')}</ul>
        </div>
        <div class="info-box notes">
          <h3>⭐ Yıldıray Hoca'dan Kritik Notlar</h3>
          <ul>${u.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="worked-example-box">
        <h3>✏️ Adım Adım Çözümlü Yazılı Örneği</h3>
        <p class="worked-problem">${u.workedExample.problem}</p>
        <ol class="worked-steps">${u.workedExample.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      </div>

      <div class="practice-zone">
        <div class="practice-head">
          <h3>🎯 Yazılı Pratik Soruları (${qIdx + 1} / ${u.questions.length})</h3>
          <div class="q-pager">
            ${u.questions.map((_, i) => {
              const k = `${u.id}_${i}`;
              const cls = i === qIdx ? 'active' : (appState.academyAnswered[k] === u.questions[i].answer ? 'done-ok' : '');
              return `<button type="button" class="q-page-btn ${cls}" data-qpage="${i}">${i + 1}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="q-card-inline">
          ${q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : ''}
          <p class="q-prompt-text">${q.prompt}</p>
          <div class="q-options-grid">
            ${q.options.map((opt, oi) => {
              let cls = '';
              if (chosen !== undefined) {
                if (oi === q.answer) cls = 'correct';
                else if (oi === chosen) cls = 'wrong';
              }
              return `
                <button type="button" class="q-opt-btn ${cls}" data-acopt="${oi}" ${chosen !== undefined ? 'disabled' : ''}>
                  <span class="opt-letter">${LETTERS[oi]}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${chosen !== undefined ? `
            <div class="q-feedback-box ${chosen === q.answer ? 'ok' : 'err'}">
              <strong>${chosen === q.answer ? '✔ Harika! Doğru Cevap.' : '✘ Yanlış Cevap — Çözümü İncele:'}</strong> ${q.explanation}
            </div>
          ` : `<div class="q-hint-box"><strong>💡 İpucu:</strong> ${q.hint}</div>`}
        </div>
      </div>
    `;

    paper.querySelectorAll('[data-qpage]').forEach((b) => {
      b.addEventListener('click', () => {
        AUDIO.playClick();
        appState.academyQIdx = Number(b.dataset.qpage);
        renderAcademy();
      });
    });

    paper.querySelectorAll('[data-acopt]').forEach((b) => {
      b.addEventListener('click', () => {
        const pick = Number(b.dataset.acopt);
        appState.academyAnswered[ansKey] = pick;
        const ok = pick === q.answer;
        recordAnswerInStore(u.id, ok);
        if (ok) AUDIO.playCorrect();
        else AUDIO.playWrong();
        renderAcademy();
      });
    });
  }

  // ==================== 3. UÇUŞ & SORU KUYRUĞU ====================
  function buildQuestionQueue() {
    const list = [];
    DATA.units.forEach((u) => {
      u.questions.forEach((q) => {
        list.push({ unit: u, question: q });
      });
    });
    // Fisher-Yates shuffle ensuring balanced coverage
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    appState.questionQueue = list;
  }

  function nextFlightQuestion() {
    if (!appState.questionQueue.length) buildQuestionQueue();
    return appState.questionQueue.pop();
  }

  function openFlightQuestion(contextType, titleLabel) {
    const item = nextFlightQuestion();
    appState.activeQuestion = item;
    appState.activeQuestionContext = contextType;

    const modal = document.getElementById('questionModal');
    document.getElementById('qModalContext').textContent = titleLabel.toUpperCase();
    document.getElementById('qModalUnitTitle').textContent = `${item.unit.code}: ${item.unit.shortTitle}`;
    document.getElementById('qModalSvg').innerHTML = item.question.svg || '';
    document.getElementById('qModalPrompt').textContent = item.question.prompt;

    const hintBox = document.getElementById('qModalHintBox');
    hintBox.textContent = `💡 İpucu: ${item.question.hint}`;
    hintBox.classList.add('hidden');

    const fbBox = document.getElementById('qModalFeedback');
    fbBox.classList.add('hidden');
    fbBox.classList.remove('ok', 'err');

    document.getElementById('btnQuestionContinue').classList.add('hidden');

    const optContainer = document.getElementById('qModalOptions');
    optContainer.innerHTML = item.question.options.map((opt, idx) => `
      <button type="button" class="q-opt-btn" data-fopt="${idx}">
        <span class="opt-letter">${LETTERS[idx]}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    optContainer.querySelectorAll('[data-fopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = Number(btn.dataset.fopt);
        const isCorrect = pick === item.question.answer;

        optContainer.querySelectorAll('[data-fopt]').forEach((b) => {
          const i = Number(b.dataset.fopt);
          b.disabled = true;
          if (i === item.question.answer) b.classList.add('correct');
          else if (i === pick) b.classList.add('wrong');
        });

        recordAnswerInStore(item.unit.id, isCorrect);
        if (isCorrect) AUDIO.playCorrect();
        else AUDIO.playWrong();

        fbBox.classList.remove('hidden');
        fbBox.classList.add(isCorrect ? 'ok' : 'err');
        const bonusNote = contextType === 'depot'
          ? (isCorrect ? 'Depoya +55% yakıt ve bonus puan eklendi!' : 'Acil +18% yedek yakıt verildi (−60 puan).')
          : (isCorrect ? 'Hedef görevi tam puanla onaylandı!' : '−60 puan kesildi, çözümü dikkatlice oku!');
        fbBox.innerHTML = `<strong>${isCorrect ? '✔ DOĞRU CEVAP!' : '✘ YANLIŞ CEVAP'}</strong> — ${bonusNote}<br/>${item.question.explanation}`;

        if (appState.sim) {
          appState.sim.applyQuestionResult(isCorrect, contextType);
        }
        document.getElementById('btnQuestionContinue').classList.remove('hidden');
      });
    });

    modal.classList.add('open');
  }

  function startFlightMission() {
    AUDIO.playClick();
    const pilotVal = document.getElementById('inpPilotName').value.trim();
    if (pilotVal) localStorage.setItem(PILOT_KEY, pilotVal);

    buildQuestionQueue();
    showScreen('cockpit');

    const canvas = document.getElementById('simCanvas');
    if (!appState.sim) {
      appState.sim = new window.FlightSimEngine(canvas, {
        onHudUpdate: updateCockpitHud,
        onRequestQuestion: (ctxType, title) => openFlightQuestion(ctxType, title),
        onFlightEnd: handleFlightEnd
      });
    }

    const mp = DATA.maps[appState.mapIdx];
    appState.sim.start({
      aircraft: DATA.aircrafts[appState.aircraftIdx],
      map: mp,
      mission: DATA.missionTypes[appState.missionIdx],
      origin: mp.airports[appState.originIdx],
      dest: mp.airports[appState.destIdx]
    });

    document.getElementById('rngThrottle').value = 72;
    document.getElementById('lblThrottle').textContent = '72%';
  }

  function updateCockpitHud(h) {
    document.getElementById('hudScore').textContent = h.score;
    document.getElementById('hudFuelText').textContent = `${h.fuel}%`;
    document.getElementById('hudFuelBar').style.width = `${h.fuel}%`;
    document.getElementById('hudFuelBox').classList.toggle('low-fuel', h.fuel < 25);
    document.getElementById('hudRoute').textContent = `${h.routePct}%`;
    document.getElementById('hudSpeed').textContent = `${h.speedKts} KTS`;
    document.getElementById('hudTargets').textContent = `${h.targetsTotal - h.targetsRemaining}/${h.targetsTotal}`;
    document.getElementById('hudNextBadge').textContent = `SONRAKİ: ${h.nextLabel}`;

    const fireBtn = document.getElementById('btnSimFire');
    fireBtn.classList.toggle('locked', h.hasLock);
    document.getElementById('txtSimFire').textContent = h.hasLock ? 'KİLİTLİ — ATEŞ!' : 'HEDEF VUR';

    const refuelBtn = document.getElementById('btnSimRefuel');
    refuelBtn.classList.toggle('ready', h.canRefuel);
    document.getElementById('txtSimRefuel').textContent = h.canRefuel ? 'İKMAL HAZIR!' : 'YAKIT İKMAL';
  }

  function handleFlightEnd(result) {
    saveFlightRecord(result);

    const badge = document.getElementById('debriefBadge');
    badge.textContent = result.success ? 'GÖREV TAMAMLANDI' : 'ACİL İNİŞ';
    badge.classList.toggle('fail', !result.success);

    document.getElementById('debriefTitle').textContent = result.success ? 'Tebrikler, Güvenli İniş!' : 'Yakıt Tükendi!';
    document.getElementById('debriefReason').textContent = result.reason;

    const acc = result.stats.questionsAsked
      ? Math.round((result.stats.questionsCorrect / result.stats.questionsAsked) * 100)
      : 100;

    document.getElementById('debriefStats').innerHTML = `
      <div class="debrief-stat"><span>TOPLAM PUAN</span><strong>${result.score}</strong></div>
      <div class="debrief-stat"><span>SORU BAŞARISI</span><strong>${result.stats.questionsCorrect}/${result.stats.questionsAsked} (%${acc})</strong></div>
      <div class="debrief-stat"><span>VURULAN HEDEF</span><strong>${result.stats.targetsHit}</strong></div>
      <div class="debrief-stat"><span>ROTA KAPISI</span><strong>${result.stats.waypointsCleared}</strong></div>
    `;

    document.getElementById('debriefModal').classList.add('open');
  }

  // ==================== 4. ARŞİV ====================
  function renderArchive() {
    const store = loadStore();
    const totalFlights = store.flights.length;
    const bestScore = store.flights.reduce((m, f) => Math.max(m, f.score || 0), 0);
    let totC = 0, totW = 0;
    Object.values(store.mastery).forEach((m) => { totC += m.correct; totW += m.wrong; });
    const acc = totC + totW > 0 ? Math.round((totC / (totC + totW)) * 100) : 0;

    document.getElementById('archiveStatsGrid').innerHTML = `
      <div class="kpi-card"><span>TOPLAM UÇUŞ</span><strong>${totalFlights}</strong></div>
      <div class="kpi-card"><span>EN YÜKSEK PUAN</span><strong>${bestScore}</strong></div>
      <div class="kpi-card"><span>TOPLAM DOĞRU SORU</span><strong>${totC}</strong></div>
      <div class="kpi-card"><span>GENEL BAŞARI ORANI</span><strong>%${acc}</strong></div>
    `;

    const masteryEl = document.getElementById('masteryList');
    masteryEl.innerHTML = DATA.units.map((u, idx) => {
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
          <div>
            <button type="button" class="btn-outline" style="padding:5px 10px;font-size:0.78rem" data-study-unit="${idx}">📘 Konuyu Tekrar Et →</button>
          </div>
        </div>
      `;
    }).join('');

    masteryEl.querySelectorAll('[data-study-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        appState.academyUnitIdx = Number(btn.dataset.studyUnit);
        appState.academyQIdx = 0;
        showScreen('academy');
      });
    });

    const histEl = document.getElementById('flightHistoryList');
    if (!store.flights.length) {
      histEl.innerHTML = '<p style="color:#94a3b8;margin:4px 0;">Henüz tamamlanmış bir uçuş yok. Hangar sekmesinden ilk uçuşunu başlat!</p>';
    } else {
      histEl.innerHTML = store.flights.map((f) => `
        <div class="history-item">
          <div>
            <strong>${f.pilot} • ${f.route}</strong> (${f.mission})
            <div class="history-meta">${f.aircraft} • ${f.map} • Soru: ${f.correct}/${f.asked} • Hedef: ${f.targetsHit} • ${f.date}</div>
          </div>
          <div class="history-score">${f.score} P</div>
        </div>
      `).join('');
    }
  }

  // ==================== SANAL JOYSTICK & KONTROLLER ====================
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
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      if (appState.sim) {
        appState.sim.setJoystick(dx / maxR, dy / maxR, true);
      }
    };

    const resetStick = () => {
      activeId = null;
      knob.style.transform = 'translate(0px, 0px)';
      if (appState.sim) appState.sim.setJoystick(0, 0, false);
    };

    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      activeId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });

    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activeId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    });

    zone.addEventListener('pointerup', (e) => {
      if (e.pointerId !== activeId) return;
      resetStick();
    });
    zone.addEventListener('pointercancel', resetStick);
  }

  function renderFormulaCheatSheet() {
    document.getElementById('formulaCheatList').innerHTML = DATA.units.map((u) => `
      <div class="cheat-item" style="border-left-color:${u.accent}">
        <strong>${u.code} — ${u.shortTitle}</strong>
        <span><strong>Formül:</strong> ${u.formula}<br/><strong>Not:</strong> ${u.notes[0]}</span>
      </div>
    `).join('');
  }

  function syncSoundIcons() {
    const ico = AUDIO.enabled ? '🔊' : '🔇';
    document.getElementById('btnGlobalSound').textContent = ico;
    document.getElementById('btnFlightSound').textContent = ico;
  }

  // ==================== OLAY BAĞLANTILARI ====================
  function bindEvents() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        showScreen(btn.dataset.screen);
      });
    });

    // Guide modal (always shown on initial load)
    document.getElementById('btnCloseGuide').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('guideModal').classList.remove('open');
    });
    document.getElementById('btnGuideToAcademy').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('guideModal').classList.remove('open');
      showScreen('academy');
    });
    document.getElementById('btnOpenGuide').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('guideModal').classList.add('open');
    });

    // Sound toggle
    document.getElementById('btnGlobalSound').addEventListener('click', () => {
      AUDIO.toggle();
      syncSoundIcons();
    });
    document.getElementById('btnFlightSound').addEventListener('click', () => {
      AUDIO.toggle();
      if (AUDIO.enabled && appState.sim && appState.sim.running && !appState.sim.paused) {
        AUDIO.startEngine(DATA.aircrafts[appState.aircraftIdx].engineType);
      }
      syncSoundIcons();
    });

    // Route selects
    document.getElementById('selOrigin').addEventListener('change', (e) => {
      AUDIO.playClick();
      const val = Number(e.target.value);
      appState.originIdx = val;
      if (appState.destIdx === val) {
        appState.destIdx = (val + 1) % DATA.maps[appState.mapIdx].airports.length;
        document.getElementById('selDest').value = appState.destIdx;
      }
      updateLaunchSummary();
    });
    document.getElementById('selDest').addEventListener('change', (e) => {
      AUDIO.playClick();
      const val = Number(e.target.value);
      appState.destIdx = val;
      if (appState.originIdx === val) {
        appState.originIdx = (val + 1) % DATA.maps[appState.mapIdx].airports.length;
        document.getElementById('selOrigin').value = appState.originIdx;
      }
      updateLaunchSummary();
    });
    document.getElementById('btnSwapRoute').addEventListener('click', () => {
      AUDIO.playClick();
      const tmp = appState.originIdx;
      appState.originIdx = appState.destIdx;
      appState.destIdx = tmp;
      renderHangar();
    });

    // Hangar launch & academy shortcut
    document.getElementById('btnStartFlight').addEventListener('click', startFlightMission);
    document.getElementById('btnGoAcademyFromHangar').addEventListener('click', () => {
      AUDIO.playClick();
      showScreen('academy');
    });

    // Cockpit actions
    document.getElementById('btnSimFire').addEventListener('click', () => {
      if (appState.sim) appState.sim.fireMissile();
    });
    document.getElementById('btnSimRefuel').addEventListener('click', () => {
      if (appState.sim) appState.sim.triggerRefuel();
    });
    document.getElementById('rngThrottle').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('lblThrottle').textContent = `${v}%`;
      if (appState.sim) appState.sim.setThrottle(v / 100);
    });
    document.getElementById('btnFlightExit').addEventListener('click', () => {
      AUDIO.playClick();
      showScreen('hangar');
    });

    // Mid-flight Formula modal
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

    // Question modal hint & continue
    document.getElementById('btnShowHint').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('qModalHintBox').classList.remove('hidden');
    });
    document.getElementById('btnQuestionContinue').addEventListener('click', () => {
      AUDIO.playClick();
      document.getElementById('questionModal').classList.remove('open');
      if (appState.sim) appState.sim.setPaused(false);
    });

    // Debrief modal
    document.getElementById('btnDebriefRetry').addEventListener('click', () => {
      document.getElementById('debriefModal').classList.remove('open');
      startFlightMission();
    });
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
    document.getElementById('btnExportArchive').addEventListener('click', () => {
      AUDIO.playClick();
      const payload = {
        app: 'Görevimiz: Uçuş Simülatörü (5. Sınıf)',
        credit: DATA.credit,
        exportedAt: new Date().toISOString(),
        data: loadStore()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'yildiray-hoca-5sinif-ucus-arsiv.json';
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
            saveStore({
              flights: incoming.flights,
              mastery: incoming.mastery || loadStore().mastery
            });
            AUDIO.playCorrect();
            renderArchive();
          }
        } catch (_) {
          AUDIO.playWrong();
        }
      };
      reader.readAsText(f);
      e.target.value = '';
    });

    document.getElementById('btnClearArchive').addEventListener('click', () => {
      if (!confirm('Tüm uçuş geçmişi ve kazanım istatistikleri silinsin mi?')) return;
      AUDIO.playClick();
      localStorage.removeItem(STORAGE_KEY);
      renderArchive();
    });

    // Keyboard controls for desktop/iPad hardware keyboard
    window.addEventListener('keydown', (e) => {
      if (appState.screen !== 'cockpit' || !appState.sim) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      appState.sim.setKey(e.code, true);
      if (e.code === 'Space') appState.sim.fireMissile();
      if (e.code === 'KeyE') appState.sim.triggerRefuel();
    });
    window.addEventListener('keyup', (e) => {
      if (appState.sim) appState.sim.setKey(e.code, false);
    });

    window.addEventListener('resize', () => {
      if (appState.sim && appState.screen === 'cockpit') appState.sim.resize();
    });
  }

  // ==================== BAŞLATMA ====================
  renderHangar();
  renderFormulaCheatSheet();
  setupJoystick();
  bindEvents();
  syncSoundIcons();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
