if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    const rad = Math.min(typeof r === 'number' ? r : (Array.isArray(r) ? r[0] : 0), Math.abs(w) / 2, Math.abs(h) / 2);
    this.moveTo(x + rad, y);
    this.arcTo(x + w, y, x + w, y + h, rad);
    this.arcTo(x + w, y + h, x, y + h, rad);
    this.arcTo(x, y + h, x, y, rad);
    this.arcTo(x, y, x + w, y, rad);
    this.closePath();
    return this;
  };
}

(function () {
  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function angleDiff(a, b) {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  class FlightSimEngine {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cb = callbacks || {};

      this.worldW = 2400;
      this.worldH = 1500;
      this.terrainCanvas = document.createElement('canvas');
      this.terrainCanvas.width = this.worldW;
      this.terrainCanvas.height = this.worldH;

      this.aircraftSprite = document.createElement('canvas');
      this.aircraftSprite.width = 180;
      this.aircraftSprite.height = 180;

      this.aircraftShadowSprite = document.createElement('canvas');
      this.aircraftShadowSprite.width = 180;
      this.aircraftShadowSprite.height = 180;

      this.nightCanvas = document.createElement('canvas');
      this.nightCtx = this.nightCanvas.getContext('2d');

      this.running = false;
      this.paused = false;
      this.rafId = null;
      this.lastTime = 0;

      this.aircraft = null;
      this.livery = null;
      this.upgrades = {};
      this.timeOfDay = 'day';
      this.weather = 'dynamic';
      this.autoFire = true;
      this.map = null;
      this.mission = null;
      this.originAirport = null;
      this.destAirport = null;
      this.pilotName = 'Kaptan';

      this.plane = null;
      this.camera = { x: 0, y: 0 };
      this.camViewX = 0;
      this.camViewY = 0;
      this.throttle = 0.72;
      this.joyVec = { x: 0, y: 0, active: false };
      this.touchSteer = { x: 0, y: 0, active: false, pulse: 0 };
      this.keys = {};

      this.waypoints = [];
      this.activeWaypointIdx = 0;
      this.targets = [];
      this.depots = [];
      this.canisters = [];
      this.windZones = [];
      this.stormCells = [];
      this.missiles = [];
      this.particles = [];
      this.clouds = [];
      this.trails = [];
      this.popups = [];
      this.waterGlints = [];
      this.towers = [];
      this.carrier = null;
      this.aiTraffic = [];
      this.trafficWarnCd = 0;
      this.boss = null;

      this.lockedTarget = null;
      this.lockHoldTime = 0;
      this.nearbyDepot = null;
      this.fuelGuideTimer = 0;
      this.activeWindStatus = 'normal';
      this.shakeMag = 0;
      this.stormExposure = 0;
      this.stormCooldown = 0;
      this.offRouteTimer = 0;
      this.midFuelAtcSent = false;
      this.lowFuelAtcSent = false;
      this.approachAtcSent = false;
      this.windAtcCooldown = 0;
      this.atcPeriodicTimer = 11;
      this.lastAtcLineIdx = -1;
      this.fireCooldown = 0;

      this.score = 0;
      this.combo = 0;
      this.stats = {};
      this.radarSweep = 0;
      this.elapsed = 0;
      this.ended = false;
    }

    start(config) {
      this.aircraft = { ...config.aircraft };
      this.livery = config.livery || null;
      this.upgrades = config.upgrades || {};
      this.timeOfDay = config.timeOfDay || 'day';
      this.weather = config.weather || 'dynamic';
      this.autoFire = config.autoFire !== undefined ? !!config.autoFire : true;
      this.pilotName = config.pilotName || 'Kaptan';
      this.map = config.map;
      this.mission = config.mission;
      this.originAirport = config.origin;
      this.destAirport = config.dest;

      if (this.livery && this.livery.primary) {
        this.aircraft.colorPrimary = this.livery.primary;
        this.aircraft.colorSecondary = this.livery.secondary;
        this.aircraft.colorAccent = this.livery.accent;
      }

      const maxFuel = this.upgrades.extra_tank ? 120 : 100;
      const startFuel = Math.min(maxFuel, this.mission.startFuel + (this.upgrades.extra_tank ? 20 : 0));
      this.effectiveLockRange = Math.round(this.aircraft.lockRange * (this.upgrades.long_radar ? 1.35 : 1.0));
      this.hasTwinMissile = !!this.upgrades.twin_missile;

      this.score = 0;
      this.combo = 0;
      this.throttle = 0.72;
      this.offRouteTimer = 0;
      this.stormExposure = 0;
      this.stormCooldown = 0;
      this.shakeMag = 0;
      this.midFuelAtcSent = false;
      this.lowFuelAtcSent = false;
      this.approachAtcSent = false;
      this.windAtcCooldown = 0;
      this.atcPeriodicTimer = 12;
      this.fireCooldown = 0;
      this.fuelGuideTimer = 0;
      this.lockHoldTime = 0;
      this.elapsed = 0;
      this.ended = false;
      this.paused = false;
      this.running = true;
      this.touchSteer.active = false;

      this.stats = {
        targetsHit: 0,
        waypointsCleared: 0,
        canistersCollected: 0,
        depotsUsed: 0,
        questionsAsked: 0,
        questionsCorrect: 0,
        stormsSurvived: 0,
        perfectLanding: false,
        carrierLanded: false,
        firesExtinguished: 0,
        bossDefeated: false,
        distanceKm: 0,
        timeOfDay: this.timeOfDay,
        weather: this.weather
      };

      this.missiles = [];
      this.particles = [];
      this.trails = [];
      this.popups = [];
      this.lockedTarget = null;
      this.nearbyDepot = null;

      this._buildAircraftSprite();
      this._buildTerrain(this.map);
      this._buildWorldEntities();

      const ox = this.originAirport.x * this.worldW;
      const oy = this.originAirport.y * this.worldH;
      const dx = this.destAirport.x * this.worldW;
      const dy = this.destAirport.y * this.worldH;
      const startAngle = Math.atan2(dy - oy, dx - ox);

      this.plane = {
        x: ox,
        y: oy,
        angle: startAngle,
        bank: 0,
        speed: this.aircraft.speed * 0.72,
        fuel: startFuel,
        maxFuel,
        propPhase: 0
      };

      this.camera.x = this.plane.x;
      this.camera.y = this.plane.y;

      this.resize();
      if (window.flightAudio) {
        window.flightAudio.startEngine(this.aircraft.engineType);
        window.flightAudio.startMusic();
      }

      const firstWp = this.waypoints.length ? this.waypoints[0].label : this.destAirport.name;
      this._emitATC(`${this.originAirport.name} Kule'den ${this.pilotName}'a: Kalkış serbest! ${firstWp} yönüne tırman, iyi uçuşlar!`);
      this._emitHud();

      this.lastTime = performance.now();
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min(0.05, (now - this.lastTime) / 1000);
        this.lastTime = now;
        if (!this.paused) {
          this._update(dt);
        }
        this._render();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      this.paused = false;
      this.touchSteer.active = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (window.flightAudio) { window.flightAudio.stopEngine(); window.flightAudio.stopMusic(); }
    }

    setPaused(flag) {
      this.paused = !!flag;
      if (this.paused) this.touchSteer.active = false;
      if (window.flightAudio) {
        if (this.paused) {
          window.flightAudio.stopEngine();
          window.flightAudio.stopMusic();
        } else if (this.running && !this.ended && this.plane && this.plane.fuel > 0) {
          window.flightAudio.startEngine(this.aircraft.engineType);
          window.flightAudio.startMusic();
        }
      }
    }

    setAutoFire(flag) {
      this.autoFire = !!flag;
      this._emitHud();
    }

    setThrottle(val) {
      this.throttle = clamp(val, 0.30, 1.0);
    }

    setJoystick(x, y, active) {
      this.joyVec.x = x;
      this.joyVec.y = y;
      this.joyVec.active = active;
      if (active) this.touchSteer.active = false;
    }

    setKey(code, isDown) {
      this.keys[code] = isDown;
    }

    // Direct touch-to-fly & tap-to-engage on canvas!
    handleCanvasTouchStart(clientX, clientY) {
      if (!this.running || this.paused || this.ended || !this.plane) return;
      const rect = this.canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const wx = sx + this.camViewX;
      const wy = sy + this.camViewY;

      // 1. Did user tap directly on a Radar Target?
      for (const tg of this.targets) {
        if (!tg.alive) continue;
        if (Math.hypot(wx - tg.x, wy - tg.y) < 58) {
          this.lockedTarget = tg;
          const dist = Math.hypot(this.plane.x - tg.x, this.plane.y - tg.y);
          if (dist < Math.max(580, this.effectiveLockRange + 150)) {
            this.fireMissile(tg);
          } else {
            this.touchSteer = { x: tg.x, y: tg.y, active: true, pulse: 1 };
            this.addScore(0, `HEDEF ${tg.id} ROTADA!`, '#fbbf24');
          }
          return;
        }
      }

      // 2. Did user tap directly on a Fuel Depot?
      for (const d of this.depots) {
        if (Math.hypot(wx - d.x, wy - d.y) < 76) {
          const dist = Math.hypot(this.plane.x - d.x, this.plane.y - d.y);
          if (d.cooldown <= 0 && dist < 270) {
            this.nearbyDepot = d;
            this.triggerRefuel();
          } else {
            this.touchSteer = { x: d.x, y: d.y, active: true, pulse: 1 };
            this.fuelGuideTimer = 10;
            this.addScore(0, '⛽ YAKIT DEPOSUNA YÖNELİNDİ', '#2dd4bf');
          }
          return;
        }
      }

      // 3. Direct Touch-to-Fly steering toward finger!
      this.touchSteer = { x: wx, y: wy, active: true, pulse: 1 };
    }

    handleCanvasTouchMove(clientX, clientY) {
      if (!this.touchSteer.active || !this.running || this.paused) return;
      const rect = this.canvas.getBoundingClientRect();
      this.touchSteer.x = (clientX - rect.left) + this.camViewX;
      this.touchSteer.y = (clientY - rect.top) + this.camViewY;
    }

    handleCanvasTouchEnd() {
      this.touchSteer.active = false;
    }

    requestAtcReport() {
      if (!this.running || !this.plane) return;
      const next = this._getNextNavPoint();
      const km = Math.round(Math.hypot(next.x - this.plane.x, next.y - this.plane.y) * 0.045);
      const aliveT = this.targets.filter((t) => t.alive).length;
      const fuel = Math.round(this.plane.fuel);
      const depot = this._findNearestDepot();
      let msg = `${this.originAirport.code} Kule Raporu: ${next.label} yönüne ${km} km kaldı. Yakıt yüzde ${fuel}.`;
      if (aliveT > 0) msg += ` Havada ${aliveT} hedef var.`;
      if (fuel < 50 && depot) {
        this.fuelGuideTimer = 12;
        msg += ` En yakın yakıt deposu ${Math.round(depot.dist * 0.045)} km mesafede, turkuaz oku takip et!`;
      }
      this._emitATC(msg, fuel < 25);
    }

    _emitATC(msg, urgent = false) {
      if (this.cb.onAtcMessage) this.cb.onAtcMessage(msg, urgent);
      if (window.flightAudio) window.flightAudio.speakATC(msg, urgent);
    }

    addScore(delta, label, color) {
      this.score = Math.max(0, this.score + delta);
      if (label && this.plane) {
        this.popups.push({
          x: this.plane.x,
          y: this.plane.y - 34,
          text: label,
          color: color || (delta >= 0 ? '#34d399' : '#fb7185'),
          life: 1.65,
          maxLife: 1.65
        });
      }
      this._emitHud();
    }

    applyQuestionResult(isCorrect, contextType) {
      this.stats.questionsAsked += 1;
      if (isCorrect) this.stats.questionsCorrect += 1;

      if (contextType === 'depot') {
        const amount = isCorrect ? 60 : 25;
        this.plane.fuel = Math.min(this.plane.maxFuel, this.plane.fuel + amount);
        if (this.nearbyDepot) this.nearbyDepot.cooldown = 18;
        this.stats.depotsUsed += 1;
        this.lowFuelAtcSent = false;
        this.midFuelAtcSent = false;
        if (isCorrect) {
          this.combo += 1;
          const pts = 200 + this.combo * 30;
          this.addScore(pts, `+${amount}% YAKIT • +${pts} PUAN`, '#2dd4bf');
          if (window.flightAudio) window.flightAudio.playRefuelComplete();
          this._emitATC(`Kule: İkmal başarılı! Yakıt yüzde ${Math.round(this.plane.fuel)} seviyesinde, uçuşa devam.`);
        } else {
          this.combo = 0;
          this.addScore(-60, `+${amount}% YEDEK YAKIT • -60`, '#fbbf24');
          this._emitATC('Kule: Acil yedek yakıt aktarıldı, rotaya dön Kaptan.');
        }
        this._spawnBurst(this.plane.x, this.plane.y, '#2dd4bf', 20);
        this._emitHud();
        return;
      }

      if (contextType === 'turbulence') {
        this.stormCooldown = 16;
        this.stormExposure = 0;
        if (isCorrect) {
          this.combo += 1;
          this.stats.stormsSurvived += 1;
          const pts = 180 + this.combo * 25;
          this.addScore(pts, `TÜRBÜLANS ATLATILDI! +${pts}`, '#38bdf8');
          this._emitATC('Kule: Müthiş pilotaj! Fırtınadan güvenle çıktın.');
        } else {
          this.combo = 0;
          this.plane.fuel = Math.max(1, this.plane.fuel - 7);
          this.addScore(-60, 'TÜRBÜLANS SARSINTISI -60', '#fb7185');
          this._emitATC('Kule: Fırtına sarsıntısı yaşandı, hemen açık havaya yönel!', true);
        }
        this._emitHud();
        return;
      }

      if (contextType === 'boss' && this.boss && this.boss.alive) {
        if (isCorrect) {
          this.boss.shields = Math.max(0, this.boss.shields - 1);
          this.combo += 1;
          const pts = 250 + this.combo * 40;
          if (this.boss.shields <= 0) {
            this.boss.alive = false;
            this.stats.bossDefeated = true;
            this._spawnBurst(this.boss.x, this.boss.y, '#f97316', 44);
            this._spawnBurst(this.boss.x, this.boss.y, '#fef08a', 26);
            this.addScore(pts + 300, `🎈 ZEPLİN İMHA! +${pts + 300}`, '#fbbf24');
            this._emitATC('Kule: Muhteşem! Yazılı Zeplini imha edildi, varış pisti artık serbest!');
          } else {
            this.addScore(pts, `🛡️ KALKAN KIRILDI! (${this.boss.shields} KALDI) +${pts}`, '#38bdf8');
            this._emitATC(`Kule: Harika! Zeplinin ${this.boss.shields} kalkanı kaldı, tekrar kilitlen!`);
          }
        } else {
          this.combo = 0;
          this.addScore(-60, 'KALKAN DAYANDI! -60 PUAN', '#fb7185');
          this._emitATC('Kule: Zeplin kalkanı kırılmadı, tekrar ateş et!');
        }
        this._emitHud();
        return;
      }

      if (isCorrect) {
        this.combo += 1;
        const pts = 200 + this.combo * 40;
        this.addScore(pts, `DOĞRU! +${pts} PUAN (x${this.combo})`, '#34d399');
        this._emitATC(`Kule: Harika isabet ve doğru çözüm Kaptan! Artı ${pts} puan.`);
      } else {
        this.combo = 0;
        this.addScore(-60, 'YANLIŞ CEVAP -60 PUAN', '#fb7185');
      }
      this._emitHud();
    }

    // Smart Fire: NEVER punishes, always fires an exciting guided/seeking missile!
    fireMissile(explicitTarget = null, isAuto = false) {
      if (!this.running || this.paused || this.ended || this.fireCooldown > 0) return;
      this.fireCooldown = 0.35;

      // Pick explicit, locked, or nearest alive target within generous 520px
      let tgt = explicitTarget || (this.lockedTarget && this.lockedTarget.alive ? this.lockedTarget : null);
      if (!tgt) {
        let bestD = Math.max(520, this.effectiveLockRange + 80);
        for (const t of this.targets) {
          if (!t.alive) continue;
          const d = Math.hypot(this.plane.x - t.x, this.plane.y - t.y);
          if (d < bestD) { bestD = d; tgt = t; }
        }
      }

      const isFireMode = this.mission.mode === 'fire';
      if (window.flightAudio) {
        if (isFireMode) window.flightAudio.playWaterDrop();
        else window.flightAudio.playMissile();
      }
      const offsets = this.hasTwinMissile ? [-12, 12] : [0];
      offsets.forEach((off) => {
        const px = this.plane.x + Math.cos(this.plane.angle) * 24 + Math.cos(this.plane.angle + Math.PI / 2) * off;
        const py = this.plane.y + Math.sin(this.plane.angle) * 24 + Math.sin(this.plane.angle + Math.PI / 2) * off;
        this.missiles.push({
          x: px,
          y: py,
          angle: tgt ? Math.atan2(tgt.y - py, tgt.x - px) : this.plane.angle,
          speed: this.hasTwinMissile ? 11.4 : 10.2,
          target: tgt,
          life: 2.6
        });
      });

      if (isAuto && tgt) {
        this.addScore(0, '⚡ OTO-KİLİT FÜZE ATEŞLENDİ!', '#fbbf24');
      } else if (!tgt) {
        this.addScore(0, '🚀 FÜZE ATEŞLENDİ (HEDEF ARANIYOR)', '#38bdf8');
      }
    }

    // Effortless Refuel: works up to 270px away, or guides you to nearest depot if far!
    triggerRefuel() {
      if (!this.running || this.paused || this.ended) return false;
      const nearest = this._findNearestDepot();
      if (nearest && nearest.dist < 270) {
        this.nearbyDepot = nearest.depot;
        if (window.flightAudio) window.flightAudio.playClick();
        this._emitATC('Kule: İkmal bağlantısı kuruldu! Yakıt sorusunu çözerek deponu doldur.');
        if (this.cb.onRequestQuestion) {
          this.setPaused(true);
          this.cb.onRequestQuestion('depot', '⛽ Yakıt İstasyonu İkmali');
        }
        return true;
      }

      // Far from depot: activate guide arrow & helpful ATC callout instead of error buzz!
      this.fuelGuideTimer = 14;
      if (nearest) {
        const km = Math.round(nearest.dist * 0.045);
        this.addScore(0, `⛽ EN YAKIN DEPO ${km} km — TURKUAZ OKU TAKİP ET`, '#2dd4bf');
        this._emitATC(`Kule: En yakın yakıt deposu ${km} km mesafede. Uçağın etrafındaki turkuaz oku takip et!`);
      } else {
        this.addScore(0, '⛽ DEPOLAR HAZIRLANIYOR...', '#fbbf24');
      }
      return false;
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.viewW = Math.max(320, rect.width);
      this.viewH = Math.max(220, rect.height);
      this.canvas.width = Math.floor(this.viewW * dpr);
      this.canvas.height = Math.floor(this.viewH * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      this.nightCanvas.width = Math.floor(this.viewW);
      this.nightCanvas.height = Math.floor(this.viewH);
    }

    // ==================== REALISTIC LAYERED AIRCRAFT SPRITE BUILDER ====================
    _buildAircraftSprite() {
      const s = this.aircraftSprite;
      const ctx = s.getContext('2d');
      const ac = this.aircraft;
      ctx.clearRect(0, 0, s.width, s.height);
      ctx.save();
      ctx.translate(s.width / 2, s.height / 2);
      // Sprite faces RIGHT (+X direction) with high-res 1.5x detail
      ctx.scale(1.28, 1.28);

      const c1 = ac.colorPrimary;
      const c2 = ac.colorSecondary;
      const cA = ac.colorAccent;

      if (ac.id === 'anadolu') {
        // C-130 Heavy 4-Engine Cargo Turboprop
        const wGrad = ctx.createLinearGradient(0, -44, 0, 44);
        wGrad.addColorStop(0, c2); wGrad.addColorStop(0.5, c1); wGrad.addColorStop(1, c2);

        // Main wings
        ctx.fillStyle = wGrad;
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(10, -43); ctx.lineTo(-4, -42); ctx.lineTo(-10, -8); ctx.lineTo(-10, 8);
        ctx.lineTo(-4, 42); ctx.lineTo(10, 43); ctx.lineTo(12, 8); ctx.lineTo(12, -8);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Tailplane
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.moveTo(-24, -18); ctx.lineTo(-34, -15); ctx.lineTo(-34, 15); ctx.lineTo(-24, 18);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // 4 Engine Nacelles
        [-28, -16, 16, 28].forEach((ey) => {
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.roundRect(-2, ey - 3.2, 17, 6.4, 2.5);
          ctx.fill(); ctx.stroke();
        });

        // Metallic Cargo Fuselage
        const fGrad = ctx.createLinearGradient(0, -9, 0, 9);
        fGrad.addColorStop(0, c2); fGrad.addColorStop(0.38, '#ecfdf5'); fGrad.addColorStop(0.6, c1); fGrad.addColorStop(1, c2);
        ctx.fillStyle = fGrad;
        ctx.strokeStyle = '#d1fae5';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(35, 0);
        ctx.quadraticCurveTo(32, -8.5, 16, -8.5);
        ctx.lineTo(-22, -7.5);
        ctx.lineTo(-36, -2.5);
        ctx.lineTo(-36, 2.5);
        ctx.lineTo(-22, 7.5);
        ctx.lineTo(16, 8.5);
        ctx.quadraticCurveTo(32, 8.5, 35, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Cockpit flight-deck windows
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(26, -5); ctx.quadraticCurveTo(31, 0, 26, 5); ctx.lineTo(22, 3.8); ctx.quadraticCurveTo(25, 0, 22, -3.8);
        ctx.closePath();
        ctx.fill();

        // Dorsal vertical fin spine
        ctx.fillStyle = cA;
        ctx.fillRect(-35, -1.2, 16, 2.4);

        // Roundels
        [-24, 24].forEach((ry) => {
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(2, ry, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      } else if (ac.id === 'kaan') {
        // KAAN-5X 5th-Gen Stealth Twin-Engine Fighter
        const wGrad = ctx.createLinearGradient(-20, -34, 20, 34);
        wGrad.addColorStop(0, c2); wGrad.addColorStop(0.5, c1); wGrad.addColorStop(1, c2);

        // Diamond stealth wings
        ctx.fillStyle = wGrad;
        ctx.strokeStyle = cA;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(16, -6); ctx.lineTo(-2, -35); ctx.lineTo(-14, -31); ctx.lineTo(-14, -9);
        ctx.lineTo(-14, 9); ctx.lineTo(-14, 31); ctx.lineTo(-2, 35); ctx.lineTo(16, 6);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Twin canted stealth tailplanes
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.moveTo(-16, -8); ctx.lineTo(-28, -21); ctx.lineTo(-34, -15); ctx.lineTo(-24, -6);
        ctx.lineTo(-24, 6); ctx.lineTo(-34, 15); ctx.lineTo(-28, 21); ctx.lineTo(-16, 8);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Twin Exhaust Nozzles
        [-5, 5].forEach((ny) => {
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(-33, ny - 2.8, 7, 5.6, 1.5); ctx.fill(); ctx.stroke();
        });

        // Stealth Chine Fuselage
        const fGrad = ctx.createLinearGradient(0, -10, 0, 10);
        fGrad.addColorStop(0, c2); fGrad.addColorStop(0.42, cA); fGrad.addColorStop(0.58, c1); fGrad.addColorStop(1, c2);
        ctx.fillStyle = fGrad;
        ctx.strokeStyle = cA;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(38, 0); ctx.lineTo(16, -9); ctx.lineTo(-26, -8.5); ctx.lineTo(-29, 0);
        ctx.lineTo(-26, 8.5); ctx.lineTo(16, 9);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Panel lines
        ctx.strokeStyle = 'rgba(15,23,42,0.35)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(-18, -7); ctx.lineTo(-4, -28); ctx.moveTo(-18, 7); ctx.lineTo(-4, 28); ctx.stroke();

        // Roundels
        [-20, 20].forEach((ry) => {
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(-4, ry, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // Gold-tinted Stealth Canopy
        const gGrad = ctx.createLinearGradient(6, -4, 22, 4);
        gGrad.addColorStop(0, '#0f172a'); gGrad.addColorStop(0.5, '#f59e0b'); gGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = gGrad; ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(25, 0); ctx.quadraticCurveTo(16, -4.4, 5, 0); ctx.quadraticCurveTo(16, 4.4, 25, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      } else if (ac.id === 'simsek') {
        // Supersonic Delta Interceptor with Canards
        const wGrad = ctx.createLinearGradient(-15, -34, 15, 34);
        wGrad.addColorStop(0, c2); wGrad.addColorStop(0.5, c1); wGrad.addColorStop(1, c2);

        // Front Canards
        ctx.fillStyle = c1; ctx.strokeStyle = cA; ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(20, -4); ctx.lineTo(10, -14); ctx.lineTo(6, -12); ctx.lineTo(11, -4);
        ctx.lineTo(11, 4); ctx.lineTo(6, 12); ctx.lineTo(10, 14); ctx.lineTo(20, 4);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Huge Delta Wing
        ctx.fillStyle = wGrad; ctx.strokeStyle = cA; ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(14, -5); ctx.lineTo(-22, -33); ctx.lineTo(-28, -28); ctx.lineTo(-22, -6);
        ctx.lineTo(-22, 6); ctx.lineTo(-28, 28); ctx.lineTo(-22, 33); ctx.lineTo(14, 5);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Exhaust nozzle
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(-33, -3.5, 7, 7, 1.5); ctx.fill(); ctx.stroke();

        // Sleek Supersonic Needle Fuselage
        const fGrad = ctx.createLinearGradient(0, -7, 0, 7);
        fGrad.addColorStop(0, c2); fGrad.addColorStop(0.45, '#ecfeff'); fGrad.addColorStop(0.65, c1); fGrad.addColorStop(1, c2);
        ctx.fillStyle = fGrad; ctx.strokeStyle = '#ccfbf1'; ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(38, 0); ctx.quadraticCurveTo(18, -6.5, -28, -5.5); ctx.lineTo(-29, 5.5); ctx.quadraticCurveTo(18, 6.5, 38, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Canopy
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#99f6e4'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.ellipse(14, 0, 9, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(19, -1.2); ctx.lineTo(10, -1.2); ctx.stroke();
      } else {
        // Kartal-F5 Fighter Jet OR Kizil-Yildiz Recon Turboprop
        const isProp = ac.engineType === 'turboprop';
        const wGrad = ctx.createLinearGradient(0, -34, 0, 34);
        wGrad.addColorStop(0, c2); wGrad.addColorStop(0.5, c1); wGrad.addColorStop(1, c2);

        // Wingtip missiles for Kartal
        if (!isProp) {
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(-14, -34, 13, 2.2);
          ctx.fillRect(-14, 31.8, 13, 2.2);
        }

        // Main Wings
        ctx.fillStyle = wGrad; ctx.strokeStyle = cA; ctx.lineWidth = 1.1;
        ctx.beginPath();
        if (isProp) {
          ctx.moveTo(9, -32); ctx.lineTo(-3, -30); ctx.lineTo(-6, -5); ctx.lineTo(-6, 5);
          ctx.lineTo(-3, 30); ctx.lineTo(9, 32); ctx.lineTo(11, 5); ctx.lineTo(11, -5);
        } else {
          ctx.moveTo(14, -5); ctx.lineTo(-8, -33); ctx.lineTo(-17, -31); ctx.lineTo(-9, -6);
          ctx.lineTo(-9, 6); ctx.lineTo(-17, 31); ctx.lineTo(-8, 33); ctx.lineTo(14, 5);
        }
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Horizontal tail stabilizers
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.moveTo(-16, -4); ctx.lineTo(-29, -15); ctx.lineTo(-33, -12); ctx.lineTo(-26, -3);
        ctx.lineTo(-26, 3); ctx.lineTo(-33, 12); ctx.lineTo(-29, 15); ctx.lineTo(-16, 4);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Air intakes (Kartal)
        if (!isProp) {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, -8.5, 11, 3);
          ctx.fillRect(0, 5.5, 11, 3);
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 0.9;
          ctx.beginPath(); ctx.roundRect(-33, -3.2, 6, 6.4, 1.5); ctx.fill(); ctx.stroke();
        }

        // Metallic Fuselage
        const fGrad = ctx.createLinearGradient(0, -7, 0, 7);
        fGrad.addColorStop(0, c2); fGrad.addColorStop(0.42, '#f8fafc'); fGrad.addColorStop(0.62, c1); fGrad.addColorStop(1, c2);
        ctx.fillStyle = fGrad; ctx.strokeStyle = cA; ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(34, 0);
        ctx.quadraticCurveTo(16, -7, -28, -5);
        ctx.lineTo(-31, 0);
        ctx.lineTo(-28, 5);
        ctx.quadraticCurveTo(16, 7, 34, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Roundels
        [-19, 19].forEach((ry) => {
          ctx.fillStyle = isProp ? '#fef08a' : '#dc2626';
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(isProp ? 3 : -4, ry, 3.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // Glossy Canopy
        const cGrad = ctx.createLinearGradient(2, -3.5, 20, 3.5);
        cGrad.addColorStop(0, '#0f172a'); cGrad.addColorStop(0.5, '#38bdf8'); cGrad.addColorStop(1, '#020617');
        ctx.fillStyle = cGrad; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.ellipse(10, 0, 9.5, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(15, -1.4); ctx.lineTo(6, -1.4); ctx.stroke();
      }

      ctx.restore();

      // Build 100% iOS-Safari-compatible silhouette shadow sprite
      const shCtx = this.aircraftShadowSprite.getContext('2d');
      shCtx.clearRect(0, 0, s.width, s.height);
      shCtx.globalCompositeOperation = 'source-over';
      shCtx.drawImage(s, 0, 0);
      shCtx.globalCompositeOperation = 'source-in';
      shCtx.fillStyle = '#020617';
      shCtx.fillRect(0, 0, s.width, s.height);
      shCtx.globalCompositeOperation = 'source-over';
    }

    // ==================== REALISTIC SATELLITE TERRAIN BUILDER ====================
    _buildTerrain(map) {
      const tctx = this.terrainCanvas.getContext('2d');
      const W = this.worldW;
      const H = this.worldH;
      const th = map.theme;
      const rand = seededRandom(map.seed);

      // Deep ocean bathymetry gradient
      const bgGrad = tctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, th.water);
      bgGrad.addColorStop(0.45, th.shallow);
      bgGrad.addColorStop(1, th.water);
      tctx.fillStyle = bgGrad;
      tctx.fillRect(0, 0, W, H);

      // Subtle ocean depth waves
      tctx.strokeStyle = 'rgba(255,255,255,0.045)';
      tctx.lineWidth = 1.8;
      for (let y = 30; y < H; y += 44) {
        tctx.beginPath();
        for (let x = 0; x <= W; x += 50) {
          const wy = y + Math.sin(x * 0.009 + y * 0.025) * 7;
          if (x === 0) tctx.moveTo(x, wy);
          else tctx.lineTo(x, wy);
        }
        tctx.stroke();
      }

      // Generate organic islands / landmasses
      const blobs = [];
      map.airports.forEach((ap) => {
        blobs.push({ x: ap.x * W, y: ap.y * H, rx: 225 + rand() * 110, ry: 165 + rand() * 90, rot: rand() * Math.PI, isAirport: true });
      });
      for (let i = 0; i < 18; i++) {
        blobs.push({ x: 140 + rand() * (W - 280), y: 140 + rand() * (H - 280), rx: 120 + rand() * 230, ry: 90 + rand() * 175, rot: rand() * Math.PI, isAirport: false });
      }

      const drawBlobLayer = (scale, fill, ox = 0, oy = 0) => {
        tctx.fillStyle = fill;
        blobs.forEach((b) => {
          tctx.save();
          tctx.translate(b.x + ox, b.y + oy);
          tctx.rotate(b.rot);
          tctx.beginPath();
          const steps = 24;
          for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            const wobble = 0.84 + 0.18 * Math.sin(a * 3 + b.x * 0.01) + 0.10 * Math.cos(a * 5 + b.y * 0.01) + 0.05 * Math.sin(a * 7);
            const px = Math.cos(a) * b.rx * scale * wobble;
            const py = Math.sin(a) * b.ry * scale * wobble;
            if (i === 0) tctx.moveTo(px, py);
            else tctx.lineTo(px, py);
          }
          tctx.closePath();
          tctx.fill();
          tctx.restore();
        });
      };

      // Shallow turquoise coastal shelf -> white surf foam -> beach -> lush land -> hills -> mountain relief -> snow peaks
      drawBlobLayer(1.22, 'rgba(56, 189, 248, 0.22)');
      drawBlobLayer(1.07, 'rgba(241, 245, 249, 0.28)'); // Coastal surf foam
      drawBlobLayer(1.03, th.sand);
      drawBlobLayer(0.96, th.land);
      drawBlobLayer(0.70, 'rgba(15, 23, 42, 0.16)', 8, 9); // Directional terrain shadow
      drawBlobLayer(0.68, th.hill);
      drawBlobLayer(0.38, 'rgba(15, 23, 42, 0.18)', 7, 8);
      drawBlobLayer(0.36, th.peak);

      // Subtle snow caps on non-airport high peaks (Toros / Anadolu / Marmara)
      if (map.id === 'akdeniz' || map.id === 'anadolu') {
        tctx.fillStyle = 'rgba(248, 250, 252, 0.45)';
        blobs.filter((b) => !b.isAirport && b.rx > 210).forEach((b) => {
          tctx.beginPath();
          tctx.ellipse(b.x - 4, b.y - 4, b.rx * 0.16, b.ry * 0.12, b.rot, 0, Math.PI * 2);
          tctx.fill();
        });
      }

      // Forest texture tree clusters on land (natural satellite look)
      blobs.forEach((b) => {
        const count = b.isAirport ? 12 : 28;
        for (let k = 0; k < count; k++) {
          const ang = rand() * Math.PI * 2;
          const rad = (0.35 + rand() * 0.5) * Math.min(b.rx, b.ry);
          const tx = b.x + Math.cos(ang) * rad;
          const ty = b.y + Math.sin(ang) * rad;
          if (b.isAirport && Math.hypot(tx - b.x, ty - b.y) < 115) continue;
          tctx.fillStyle = rand() > 0.5 ? 'rgba(15, 46, 28, 0.26)' : 'rgba(134, 239, 172, 0.12)';
          tctx.beginPath();
          tctx.arc(tx, ty, 5 + rand() * 9, 0, Math.PI * 2);
          tctx.fill();
        }
      });

      // Subtle Aviation Navigation Grid
      tctx.strokeStyle = th.grid;
      tctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 200) { tctx.beginPath(); tctx.moveTo(x, 0); tctx.lineTo(x, H); tctx.stroke(); }
      for (let y = 0; y <= H; y += 200) { tctx.beginPath(); tctx.moveTo(0, y); tctx.lineTo(W, y); tctx.stroke(); }

      // Detailed Airports with Hangars, Taxiways & Control Tower
      this.towers = [];
      map.airports.forEach((ap) => {
        const ax = ap.x * W;
        const ay = ap.y * H;
        const isOrigin = ap.code === this.originAirport.code;
        const isDest = ap.code === this.destAirport.code;
        this._drawDetailedAirport(tctx, ax, ay, ap, isOrigin, isDest);
        this.towers.push({ x: ax + 46, y: ay - 38 });
      });
    }

    _drawDetailedAirport(ctx, x, y, ap, isOrigin, isDest) {
      ctx.save();
      ctx.translate(x, y);

      // Concrete tarmac apron + taxiway pad
      ctx.fillStyle = 'rgba(30, 41, 59, 0.86)';
      ctx.strokeStyle = isDest ? '#34d399' : isOrigin ? '#38bdf8' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = isOrigin || isDest ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(-94, -44, 188, 76, 12);
      ctx.fill();
      ctx.stroke();

      // Hangar buildings with 3D roof shadows
      ctx.fillStyle = 'rgba(2,6,23,0.45)';
      ctx.fillRect(-74, -36, 46, 18);
      ctx.fillStyle = '#475569';
      ctx.fillRect(-76, -38, 46, 16);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-76, -38, 46, 8);

      ctx.fillStyle = '#334155';
      ctx.fillRect(-18, -36, 36, 14);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-18, -36, 36, 3);

      // Control Tower base
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(46, -30, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.arc(46, -30, 4.5, 0, Math.PI * 2); ctx.fill();

      // Yellow taxiway lines
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-54, -20); ctx.lineTo(-54, -10);
      ctx.moveTo(0, -20); ctx.lineTo(0, -10);
      ctx.stroke();

      // Main Asphalt Runway
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-84, -10, 168, 30);

      // Runway edge lines
      ctx.strokeStyle = 'rgba(248,250,252,0.65)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-82, -8, 164, 26);

      // Piano-key threshold markings
      ctx.fillStyle = '#f8fafc';
      for (let i = -5; i <= 15; i += 5) {
        ctx.fillRect(-79, i - 1, 11, 2.5);
        ctx.fillRect(68, i - 1, 11, 2.5);
      }

      // Runway numbers 09 / 27
      ctx.fillStyle = 'rgba(248,250,252,0.8)';
      ctx.font = '800 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('09', -58, 8);
      ctx.fillText('27', 58, 8);

      // Centerline dashes
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(-44, 5);
      ctx.lineTo(44, 5);
      ctx.stroke();
      ctx.setLineDash([]);

      // Airport Tag
      const tag = isOrigin ? `${ap.code} • KALKIŞ` : isDest ? `${ap.code} • VARIŞ` : ap.code;
      ctx.font = '800 13px -apple-system, BlinkMacSystemFont, sans-serif';
      const tw = ctx.measureText(tag).width + 18;
      ctx.fillStyle = isDest ? '#065f46' : isOrigin ? '#0c4a6e' : 'rgba(15,23,42,0.85)';
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -66, tw, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(tag, 0, -52);

      ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = '#f1f5f9';
      ctx.fillText(ap.name, 0, 46);
      ctx.restore();
    }

    _buildWorldEntities() {
      const ox = this.originAirport.x * this.worldW;
      const oy = this.originAirport.y * this.worldH;
      const dx = this.destAirport.x * this.worldW;
      const dy = this.destAirport.y * this.worldH;
      const rand = seededRandom(this.map.seed + Math.floor(ox + dy));

      const routeAngle = Math.atan2(dy - oy, dx - ox);
      const perpX = -Math.sin(routeAngle);
      const perpY = Math.cos(routeAngle);

      // Water sun glints
      this.waterGlints = [];
      for (let i = 0; i < 45; i++) {
        this.waterGlints.push({
          x: rand() * this.worldW,
          y: rand() * this.worldH,
          phase: rand() * Math.PI * 2,
          len: 10 + rand() * 18
        });
      }

      // Waypoints
      this.waypoints = [];
      this.activeWaypointIdx = 0;
      const wpCount = this.mission.waypoints;
      for (let i = 1; i <= wpCount; i++) {
        const t = i / (wpCount + 1);
        const curve = Math.sin(t * Math.PI) * ((i % 2 === 0 ? 1 : -1) * 130);
        this.waypoints.push({
          x: clamp(ox + (dx - ox) * t + perpX * curve, 160, this.worldW - 160),
          y: clamp(oy + (dy - oy) * t + perpY * curve, 160, this.worldH - 160),
          cleared: false,
          label: `WP-${i}`
        });
      }

      // Targets placed naturally along the corridor so player encounters them smoothly!
      this.targets = [];
      for (let i = 0; i < this.mission.targets; i++) {
        const t = (i + 0.55) / (this.mission.targets + 0.35);
        const side = (i % 2 === 0 ? 1 : -1) * (85 + rand() * 115);
        const bx = clamp(ox + (dx - ox) * t + perpX * side, 160, this.worldW - 160);
        const by = clamp(oy + (dy - oy) * t + perpY * side, 160, this.worldH - 160);
        this.targets.push({
          baseX: bx, baseY: by, x: bx, y: by,
          orbitR: 20 + rand() * 28,
          orbitSpd: (rand() > 0.5 ? 1 : -1) * (0.55 + rand() * 0.6),
          phase: rand() * Math.PI * 2,
          alive: true, id: i + 1
        });
      }

      // Fuel Depots placed cleanly accessible along route
      this.depots = [];
      for (let i = 0; i < this.mission.depots; i++) {
        const t = (i + 1) / (this.mission.depots + 1);
        const side = (i % 2 === 0 ? -1 : 1) * (120 + rand() * 70);
        this.depots.push({
          x: clamp(ox + (dx - ox) * t + perpX * side, 180, this.worldW - 180),
          y: clamp(oy + (dy - oy) * t + perpY * side, 180, this.worldH - 180),
          cooldown: 0, name: `DEPO-${i + 1}`
        });
      }

      // Parachute Fuel Canisters
      this.canisters = [];
      for (let i = 0; i < this.mission.canisters; i++) {
        const t = (i + 0.35) / (this.mission.canisters + 0.25);
        const side = (rand() - 0.5) * 260;
        this.canisters.push({
          x: clamp(ox + (dx - ox) * t + perpX * side, 140, this.worldW - 140),
          y: clamp(oy + (dy - oy) * t + perpY * side, 140, this.worldH - 140),
          collected: false, bob: rand() * Math.PI * 2
        });
      }

      // Dynamic Weather
      this.windZones = [];
      this.stormCells = [];
      if (this.weather === 'dynamic') {
        for (let i = 0; i < 3; i++) {
          const t = (i + 0.5) / 3.2;
          const side = (i % 2 === 0 ? -1 : 1) * (80 + rand() * 130);
          this.windZones.push({
            x: clamp(ox + (dx - ox) * t + perpX * side, 220, this.worldW - 220),
            y: clamp(oy + (dy - oy) * t + perpY * side, 220, this.worldH - 220),
            r: 135,
            angle: routeAngle + (i === 1 ? Math.PI : 0) + (rand() - 0.5) * 0.4
          });
        }
        for (let i = 0; i < 2; i++) {
          const t = (i + 1) / 3;
          const side = (i % 2 === 0 ? 1 : -1) * (175 + rand() * 85);
          this.stormCells.push({
            x: clamp(ox + (dx - ox) * t + perpX * side, 200, this.worldW - 200),
            y: clamp(oy + (dy - oy) * t + perpY * side, 200, this.worldH - 200),
            r: 92, flash: 0
          });
        }
      }

      // TCG Anadolu Aircraft Carrier cruising in open water
      this.carrier = {
        baseX: this.worldW * 0.50,
        baseY: this.worldH * 0.86,
        x: this.worldW * 0.50,
        y: this.worldH * 0.86,
        angle: 0,
        landed: false
      };

      // AI Civil Air Traffic (3 airliners cruising across airspace)
      this.aiTraffic = [];
      for (let i = 0; i < 3; i++) {
        this.aiTraffic.push({
          x: 260 + rand() * (this.worldW - 520),
          y: 220 + rand() * (this.worldH - 440),
          angle: rand() * Math.PI * 2,
          speed: 1.45 + rand() * 0.45,
          callsign: `THY-${104 + i * 37}`
        });
      }
      this.trafficWarnCd = 0;

      // Boss Zeppelin (when Boss Final mode is active)
      if (this.mission.bossMode) {
        this.boss = {
          baseX: clamp(dx - Math.cos(routeAngle) * 185, 220, this.worldW - 220),
          baseY: clamp(dy - Math.sin(routeAngle) * 185, 220, this.worldH - 220),
          x: 0, y: 0,
          shields: 3,
          alive: true,
          phase: 0
        };
        this.boss.x = this.boss.baseX;
        this.boss.y = this.boss.baseY;
      } else {
        this.boss = null;
      }

      // Volumetric Soft Cumulus Clouds
      this.clouds = [];
      for (let i = 0; i < 20; i++) {
        this.clouds.push({
          x: rand() * this.worldW,
          y: rand() * this.worldH,
          r: 55 + rand() * 75,
          speed: 7 + rand() * 12,
          alpha: 0.20 + rand() * 0.16
        });
      }
    }

    _spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 165;
        this.particles.push({
          x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
          r: 2.5 + Math.random() * 5, color, life: 0.45 + Math.random() * 0.5, maxLife: 0.95
        });
      }
    }

    _update(dt) {
      this.elapsed += dt;
      this.radarSweep = (this.radarSweep + dt * 2.4) % (Math.PI * 2);
      if (this.stormCooldown > 0) this.stormCooldown = Math.max(0, this.stormCooldown - dt);
      if (this.windAtcCooldown > 0) this.windAtcCooldown = Math.max(0, this.windAtcCooldown - dt);
      if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
      if (this.fuelGuideTimer > 0) this.fuelGuideTimer = Math.max(0, this.fuelGuideTimer - dt);
      this.shakeMag *= 0.88;

      // 1. Periodic Lively Tower ATC Radio Check-ins (every ~14 seconds!)
      this.atcPeriodicTimer -= dt;
      if (this.atcPeriodicTimer <= 0) {
        this.atcPeriodicTimer = 14 + Math.random() * 4;
        this._firePeriodicATC();
      }

      // 2. Steering (Direct Touch-to-Fly OR Virtual Joystick OR Keyboard)
      let desiredAngle = null;
      if (this.joyVec.active && Math.hypot(this.joyVec.x, this.joyVec.y) > 0.12) {
        desiredAngle = Math.atan2(this.joyVec.y, this.joyVec.x);
      } else if (this.touchSteer.active) {
        const dTouch = Math.hypot(this.touchSteer.x - this.plane.x, this.touchSteer.y - this.plane.y);
        if (dTouch > 18) {
          desiredAngle = Math.atan2(this.touchSteer.y - this.plane.y, this.touchSteer.x - this.plane.x);
        }
      } else {
        let kx = 0, ky = 0;
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) kx -= 1;
        if (this.keys['ArrowRight'] || this.keys['KeyD']) kx += 1;
        if (this.keys['ArrowUp'] || this.keys['KeyW']) ky -= 1;
        if (this.keys['ArrowDown'] || this.keys['KeyS']) ky += 1;
        if (kx !== 0 || ky !== 0) desiredAngle = Math.atan2(ky, kx);
      }

      if (desiredAngle !== null) {
        const diff = angleDiff(this.plane.angle, desiredAngle);
        const turnRate = this.aircraft.handling * 60 * dt;
        const step = clamp(diff, -turnRate, turnRate);
        this.plane.angle += step;
        this.plane.bank = clamp(diff * 0.72, -0.58, 0.58);
      } else {
        this.plane.bank *= 0.88;
      }

      // 3. Wind Corridors
      let windSpeedMul = 1.0;
      let windFuelMul = 1.0;
      let windStatus = 'normal';
      for (const wz of this.windZones) {
        if (Math.hypot(this.plane.x - wz.x, this.plane.y - wz.y) < wz.r) {
          const align = Math.cos(angleDiff(this.plane.angle, wz.angle));
          if (align > 0.35) { windSpeedMul = 1.24; windFuelMul = 0.65; windStatus = 'tailwind'; }
          else if (align < -0.35) { windSpeedMul = 0.84; windFuelMul = 1.24; windStatus = 'headwind'; }
          break;
        }
      }
      if (windStatus !== this.activeWindStatus && this.windAtcCooldown <= 0) {
        if (windStatus === 'tailwind') {
          this._emitATC('Kule: Arka rüzgâr koridorundasın! Hız arttı, yakıt tasarrufu devrede.');
          this.windAtcCooldown = 11;
        } else if (windStatus === 'headwind') {
          this._emitATC('Kule: Karşı rüzgâr bölgesindesin, gazı dengeli kullan.');
          this.windAtcCooldown = 11;
        }
      }
      this.activeWindStatus = windStatus;

      // 4. Storm Cells
      let inStorm = false;
      for (const st of this.stormCells) {
        st.flash = Math.max(0, st.flash - dt * 3);
        if (Math.random() < dt * 0.45) st.flash = 1.0;
        if (Math.hypot(this.plane.x - st.x, this.plane.y - st.y) < st.r) {
          inStorm = true;
          this.shakeMag = Math.max(this.shakeMag, 6.5);
          if (window.flightAudio) window.flightAudio.playThunder();
          if (this.stormCooldown <= 0) {
            this.stormExposure += dt;
            if (this.stormExposure > 0.9) {
              this.stormExposure = 0;
              this.stormCooldown = 16;
              this._emitATC('Kule: Şiddetli türbülans tespit edildi! Denge sorusunu çözerek fırtınadan çık!', true);
              if (this.cb.onRequestQuestion) {
                this.setPaused(true);
                this.cb.onRequestQuestion('turbulence', '⚡ Türbülans Kurtarma Sorusu');
                return;
              }
            }
          }
        }
      }
      if (!inStorm) this.stormExposure = Math.max(0, this.stormExposure - dt * 1.5);

      // 5. Move Aircraft
      const targetSpeed = this.aircraft.speed * (0.42 + this.throttle * 0.78) * windSpeedMul;
      this.plane.speed += (targetSpeed - this.plane.speed) * Math.min(1, dt * 4.5);
      const moveDist = this.plane.speed * 60 * dt;

      const prevX = this.plane.x;
      const prevY = this.plane.y;
      this.plane.x = clamp(this.plane.x + Math.cos(this.plane.angle) * moveDist, 40, this.worldW - 40);
      this.plane.y = clamp(this.plane.y + Math.sin(this.plane.angle) * moveDist, 40, this.worldH - 40);
      this.plane.propPhase += dt * (24 + this.throttle * 28);
      this.stats.distanceKm += Math.hypot(this.plane.x - prevX, this.plane.y - prevY) * 0.045;

      // Realistic wingtip vapor contrails
      if (Math.random() < 0.8) {
        const wingOff = this.aircraft.id === 'anadolu' ? 32 : 24;
        const backOff = 10;
        const cosA = Math.cos(this.plane.angle), sinA = Math.sin(this.plane.angle);
        const px = -sinA * wingOff, py = cosA * wingOff;
        this.trails.push({ x: this.plane.x + px - cosA * backOff, y: this.plane.y + py - sinA * backOff, life: 0.85 });
        this.trails.push({ x: this.plane.x - px - cosA * backOff, y: this.plane.y - py - sinA * backOff, life: 0.85 });
      }
      this.trails.forEach((tr) => { tr.life -= dt; });
      this.trails = this.trails.filter((tr) => tr.life > 0);

      // 6. Fuel Burn & ATC Fuel Callouts
      const burn = this.aircraft.fuelBurn * (0.50 + this.throttle * 0.82) * windFuelMul * 60 * dt;
      this.plane.fuel = Math.max(0, this.plane.fuel - burn);

      if (window.flightAudio) {
        window.flightAudio.updateEngine(this.throttle);
        if (this.plane.fuel <= 50 && this.plane.fuel > 25 && !this.midFuelAtcSent) {
          this.midFuelAtcSent = true;
          this._emitATC('Kule: Yakıt yarıya indi Kaptan. Rota üzerindeki yakıt bidonlarını ve ikmal deposunu takip et.');
        }
        if (this.plane.fuel > 0 && this.plane.fuel < 25) {
          window.flightAudio.playLowFuelAlarm();
          if (!this.lowFuelAtcSent) {
            this.lowFuelAtcSent = true;
            this.fuelGuideTimer = 18;
            const nearest = this._findNearestDepot();
            const kmText = nearest ? ` En yakın ikmal deposu ${Math.round(nearest.dist * 0.045)} km mesafede!` : '';
            this._emitATC(`Kule: ACİL YAKIT UYARISI!${kmText} Turkuaz oku takip et!`, true);
          }
        }
      }

      if (this.plane.fuel <= 0 && !this.ended) {
        this.ended = true;
        this.running = false;
        if (window.flightAudio) window.flightAudio.playEngineFail();
        this.addScore(-150, 'YAKIT BİTTİ! -150', '#fb7185');
        this._emitATC('Kule: Motorlar durdu! Acil iniş prosedürü uygulanıyor.', true);
        if (this.cb.onFlightEnd) {
          this.cb.onFlightEnd({
            success: false,
            reason: 'Yakıt tükendiği için acil iniş yapıldı.',
            score: this.score, stats: this.stats, fuelLeft: 0
          });
        }
        return;
      }

      this.camera.x += (this.plane.x - this.camera.x) * Math.min(1, dt * 6);
      this.camera.y += (this.plane.y - this.camera.y) * Math.min(1, dt * 6);

      this.clouds.forEach((c) => {
        c.x += c.speed * dt;
        if (c.x - c.r > this.worldW) c.x = -c.r;
      });

      // TCG Anadolu Carrier slow cruise & touchdown bonus
      if (this.carrier) {
        const prevCx = this.carrier.x;
        this.carrier.x = this.carrier.baseX + Math.sin(this.elapsed * 0.14) * 260;
        this.carrier.angle = this.carrier.x >= prevCx ? 0 : Math.PI;
        if (!this.carrier.landed && Math.hypot(this.plane.x - this.carrier.x, this.plane.y - this.carrier.y) < 74) {
          this.carrier.landed = true;
          this.stats.carrierLanded = true;
          this.plane.fuel = Math.min(this.plane.maxFuel, this.plane.fuel + 35);
          if (window.flightAudio) window.flightAudio.playRefuelComplete();
          this._spawnBurst(this.carrier.x, this.carrier.y, '#fbbf24', 24);
          this.addScore(200, '⚓ TCG ANADOLU İNİŞ! +200 • +35% YAKIT', '#fbbf24');
          this._emitATC('TCG Anadolu Kule: Güverteye harika dokunuş Kaptan! İkmal yapıldı, kalkış serbest.');
        }
      }

      // AI Civil Air Traffic cruise + proximity advisory
      if (this.trafficWarnCd > 0) this.trafficWarnCd = Math.max(0, this.trafficWarnCd - dt);
      for (const tr of this.aiTraffic) {
        tr.x = (tr.x + Math.cos(tr.angle) * tr.speed * 50 * dt + this.worldW) % this.worldW;
        tr.y = (tr.y + Math.sin(tr.angle) * tr.speed * 50 * dt + this.worldH) % this.worldH;
        if (this.trafficWarnCd <= 0 && Math.hypot(this.plane.x - tr.x, this.plane.y - tr.y) < 125) {
          this.trafficWarnCd = 14;
          this._emitATC(`Kule: Trafik uyarısı! ${tr.callsign} yolcu uçağı yakınında, dikkatli geç Kaptan.`);
        }
      }

      // 7. Waypoints (Generous 78px capture!)
      if (this.activeWaypointIdx < this.waypoints.length) {
        const wp = this.waypoints[this.activeWaypointIdx];
        if (Math.hypot(this.plane.x - wp.x, this.plane.y - wp.y) < 78) {
          wp.cleared = true;
          this.activeWaypointIdx += 1;
          this.stats.waypointsCleared += 1;
          if (window.flightAudio) window.flightAudio.playWaypoint();
          this._spawnBurst(wp.x, wp.y, '#38bdf8', 20);
          this.addScore(100, `${wp.label} GEÇİLDİ +100`, '#38bdf8');
          const next = this._getNextNavPoint();
          this._emitATC(`Kule: ${wp.label} başarıyla geçildi! Yeni yön: ${next.label}.`);
        }
      }

      // 8. Magnetic Fuel Canisters
      this.canisters.forEach((c) => {
        if (c.collected) return;
        c.bob += dt * 3;
        const d = Math.hypot(this.plane.x - c.x, this.plane.y - c.y);
        // Magnetic pull toward aircraft!
        if (d < Math.max(130, this.aircraft.pickupRadius + 45)) {
          const pull = 280 * dt;
          c.x += ((this.plane.x - c.x) / Math.max(1, d)) * pull;
          c.y += ((this.plane.y - c.y) / Math.max(1, d)) * pull;
        }
        if (d < 48) {
          c.collected = true;
          this.plane.fuel = Math.min(this.plane.maxFuel, this.plane.fuel + 20);
          this.stats.canistersCollected += 1;
          if (window.flightAudio) window.flightAudio.playFuelPickup();
          this._spawnBurst(c.x, c.y, '#34d399', 16);
          this.addScore(45, '+20% YAKIT • +45', '#34d399');
        }
      });

      // 9. Fuel Depots (Generous 270px button range + 108px FLY-THROUGH AUTO-REFUEL!)
      let foundDepot = null;
      for (const d of this.depots) {
        if (d.cooldown > 0) d.cooldown = Math.max(0, d.cooldown - dt);
        const dist = Math.hypot(this.plane.x - d.x, this.plane.y - d.y);
        if (dist < 270 && d.cooldown <= 0) {
          foundDepot = d;
        }
        // Fly-through automatic refuel trigger if fuel < 94%!
        if (dist < 105 && d.cooldown <= 0 && this.plane.fuel < this.plane.maxFuel - 6) {
          this.nearbyDepot = d;
          this.triggerRefuel();
          return;
        }
      }
      this.nearbyDepot = foundDepot;

      // 10. Radar Targets: Lock-on, Auto-Fire, and Close Fly-Over Engagement!
      let closestTarget = null;
      let closestDist = this.effectiveLockRange;
      if (this.boss && this.boss.alive) {
        this.boss.phase += dt * 0.7;
        this.boss.x = this.boss.baseX + Math.cos(this.boss.phase) * 48;
        this.boss.y = this.boss.baseY + Math.sin(this.boss.phase * 1.4) * 32;
        const db = Math.hypot(this.plane.x - this.boss.x, this.plane.y - this.boss.y);
        if (db < closestDist + 80) {
          closestDist = db;
          closestTarget = this.boss;
        }
      }
      for (const tg of this.targets) {
        if (!tg.alive) continue;
        tg.phase += tg.orbitSpd * dt;
        tg.x = tg.baseX + Math.cos(tg.phase) * tg.orbitR;
        tg.y = tg.baseY + Math.sin(tg.phase) * tg.orbitR;
        const d = Math.hypot(this.plane.x - tg.x, this.plane.y - tg.y);

        // Close fly-over instant missile hit so flying right onto target always feels awesome!
        if (d < 56 && this.fireCooldown <= 0) {
          this.lockedTarget = tg;
          this.fireMissile(tg, true);
        }
        if (d < closestDist) {
          closestDist = d;
          closestTarget = tg;
        }
      }

      if (closestTarget && closestTarget !== this.lockedTarget) {
        this.lockHoldTime = 0;
        if (window.flightAudio) window.flightAudio.playRadarLock();
        if (Math.random() < 0.55) {
          this._emitATC(`Kule: Hedef ${closestTarget.id} radarda kilitlendi! Ateş serbest.`);
        }
      }
      this.lockedTarget = closestTarget;

      // Auto-fire after brief 0.7s lock if Auto-Fire is ON and no missile already chasing it
      if (this.autoFire && this.lockedTarget && this.lockedTarget.alive) {
        const alreadyChased = this.missiles.some((m) => m.target === this.lockedTarget);
        if (!alreadyChased) {
          this.lockHoldTime += dt;
          if (this.lockHoldTime >= 0.72) {
            this.lockHoldTime = 0;
            this.fireMissile(this.lockedTarget, true);
          }
        }
      } else {
        this.lockHoldTime = 0;
      }

      // 11. Missiles (Smart auto-seeking!)
      for (const m of this.missiles) {
        m.life -= dt;
        // If dumbfire missile passes near any alive target, acquire it!
        if (!m.target || !m.target.alive) {
          let bestT = null, bestD = 290;
          for (const t of this.targets) {
            if (!t.alive) continue;
            const d = Math.hypot(m.x - t.x, m.y - t.y);
            if (d < bestD) { bestD = d; bestT = t; }
          }
          if (bestT) m.target = bestT;
        }
        if (m.target && m.target.alive) {
          const desired = Math.atan2(m.target.y - m.y, m.target.x - m.x);
          m.angle += angleDiff(m.angle, desired) * Math.min(1, dt * 15);
        }
        m.x += Math.cos(m.angle) * m.speed * 60 * dt;
        m.y += Math.sin(m.angle) * m.speed * 60 * dt;

        // Smoke & flame trail
        this.particles.push({
          x: m.x, y: m.y, vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20,
          r: 3.2, color: Math.random() > 0.4 ? '#fbbf24' : '#e2e8f0', life: 0.32, maxLife: 0.32
        });

        const hitRad = (m.target === this.boss) ? 58 : 38;
        if (m.target && m.target.alive && Math.hypot(m.x - m.target.x, m.y - m.target.y) < hitRad) {
          m.life = 0;
          if (m.target === this.boss) {
            if (window.flightAudio) window.flightAudio.playExplosion();
            this._spawnBurst(m.target.x, m.target.y, '#38bdf8', 26);
            this.shakeMag = Math.max(this.shakeMag, 5);
            if (this.cb.onRequestQuestion) {
              this.setPaused(true);
              this.cb.onRequestQuestion('boss', `🎈 Yazılı Zeplini Kalkanı (${this.boss.shields}/3)`);
              break;
            }
          } else {
            m.target.alive = false;
            this.stats.targetsHit += 1;
            const isFire = this.mission.mode === 'fire';
            if (isFire) {
              this.stats.firesExtinguished += 1;
              if (window.flightAudio) window.flightAudio.playWaterDrop();
              this._spawnBurst(m.target.x, m.target.y, '#38bdf8', 32);
              this._spawnBurst(m.target.x, m.target.y, '#e0f2fe', 20);
              this.addScore(150, '💧 YANGIN SÖNDÜRÜLDÜ! +150', '#38bdf8');
            } else {
              if (window.flightAudio) window.flightAudio.playExplosion();
              this._spawnBurst(m.target.x, m.target.y, '#f97316', 32);
              this._spawnBurst(m.target.x, m.target.y, '#fef08a', 18);
              this._spawnBurst(m.target.x, m.target.y, '#94a3b8', 12);
              this.shakeMag = Math.max(this.shakeMag, 5);
              this.addScore(150, '🎯 HEDEF İMHA! +150', '#fbbf24');
            }
            if (this.cb.onRequestQuestion) {
              this.setPaused(true);
              this.cb.onRequestQuestion(
                isFire ? 'target' : 'target',
                isFire ? `🔥 Yangın #${m.target.id} Söndürme Raporu` : `🎯 Hedef #${m.target.id} İmha Kontrolü`
              );
              break;
            }
          }
        }
      }
      this.missiles = this.missiles.filter((m) => m.life > 0);

      // 12. Particles & Popups
      this.particles.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; });
      this.particles = this.particles.filter((p) => p.life > 0);
      this.popups.forEach((p) => { p.y -= 28 * dt; p.life -= dt; });
      this.popups = this.popups.filter((p) => p.life > 0);

      // 13. Final Approach & Landing (Generous 85px touchdown zone!)
      const destX = this.destAirport.x * this.worldW;
      const destY = this.destAirport.y * this.worldH;
      const allWaypointsDone = this.activeWaypointIdx >= this.waypoints.length;
      const distToDest = Math.hypot(this.plane.x - destX, this.plane.y - destY);

      if (allWaypointsDone && distToDest < 380 && !this.approachAtcSent) {
        this.approachAtcSent = true;
        this._emitATC(`${this.destAirport.name} Kule: Son yaklaşmadasın ${this.pilotName}! Kusursuz iniş için gazı yüzde elli altına çek ve piste yatay hizalan.`);
      }

      if (allWaypointsDone && distToDest < 84 && !this.ended) {
        this.ended = true;
        this.running = false;
        if (window.flightAudio) {
          window.flightAudio.stopEngine();
          window.flightAudio.playLandingVictory();
        }
        const throttleOk = this.throttle <= 0.54;
        const alignedOk = Math.abs(Math.sin(this.plane.angle)) < 0.56;
        const perfect = throttleOk && alignedOk;
        this.stats.perfectLanding = perfect;

        const fuelBonus = Math.round(this.plane.fuel * 3);
        const perfectBonus = perfect ? 250 : 0;
        this.score += 300 + fuelBonus + perfectBonus;

        const landingMsg = perfect
          ? `${this.destAirport.name} pistine KUSURSUZ İNİŞ yapıldı! (+300 İniş + 250 Kusursuz Bonus + ${fuelBonus} Yakıt Bonusu)`
          : `${this.destAirport.name} pistine güvenli iniş yapıldı! (+300 İniş + ${fuelBonus} Yakıt Bonusu)`;

        this._emitATC(perfect ? `${this.destAirport.name} Kule: Kusursuz iniş ${this.pilotName}! Tebrikler!` : `${this.destAirport.name} Kule: Pisttesin ${this.pilotName}, hoş geldin!`);
        if (this.cb.onFlightEnd) {
          this.cb.onFlightEnd({
            success: true,
            reason: landingMsg,
            score: this.score,
            stats: this.stats,
            fuelLeft: Math.round(this.plane.fuel)
          });
        }
        return;
      }

      this._emitHud();
    }

    _firePeriodicATC() {
      if (!this.plane || this.paused || this.ended) return;
      const next = this._getNextNavPoint();
      const km = Math.round(Math.hypot(next.x - this.plane.x, next.y - this.plane.y) * 0.045);
      const aliveT = this.targets.filter((t) => t.alive).length;
      const fuel = Math.round(this.plane.fuel);
      const speedKts = Math.round(this.plane.speed * 115);
      const altFt = 2800 + Math.round(this.throttle * 1400);

      const candidates = [
        `${this.originAirport.code} Kule: ${this.pilotName}, irtifa ${altFt} feet, hız ${speedKts} knot. ${next.label} yönüne ${km} km kaldı.`,
        `Kule: Radar temiz ${this.pilotName}! Yakıt seviyesi yüzde ${fuel}, rota çizgisinde harika ilerliyorsun.`,
        aliveT > 0
          ? `Kule: Bölgede ${aliveT} aktif radar hedefi tespit edildi. Altın oku takip edip hedefleri imha edebilirsin!`
          : `Kule: Tüm hedefler temizlendi! Şimdi ${this.destAirport.name} pistine doğru güvenle alçalabilirsin.`,
        fuel < 60
          ? `Kule: Yakıt yüzde ${fuel}. İkmal deposunun üzerinden uçarak deponu doldurabilirsin.`
          : `Kule: ${this.map.name} hava sahası sakin. ${this.destAirport.name} pisti iniş için hazır bekliyor.`
      ];

      let idx = Math.floor(Math.random() * candidates.length);
      if (idx === this.lastAtcLineIdx) idx = (idx + 1) % candidates.length;
      this.lastAtcLineIdx = idx;
      this._emitATC(candidates[idx], false);
    }

    _findNearestDepot() {
      let best = null, bestD = Infinity;
      for (const d of this.depots) {
        if (d.cooldown > 0) continue;
        const dist = Math.hypot(d.x - this.plane.x, d.y - this.plane.y);
        if (dist < bestD) { bestD = dist; best = { depot: d, dist }; }
      }
      return best;
    }

    _findNearestTarget() {
      let best = null, bestD = Infinity;
      for (const t of this.targets) {
        if (!t.alive) continue;
        const dist = Math.hypot(t.x - this.plane.x, t.y - this.plane.y);
        if (dist < bestD) { bestD = dist; best = { target: t, dist }; }
      }
      return best;
    }

    _getNextNavPoint() {
      if (this.activeWaypointIdx < this.waypoints.length) {
        return {
          x: this.waypoints[this.activeWaypointIdx].x,
          y: this.waypoints[this.activeWaypointIdx].y,
          label: this.waypoints[this.activeWaypointIdx].label,
          color: '#38bdf8'
        };
      }
      return {
        x: this.destAirport.x * this.worldW,
        y: this.destAirport.y * this.worldH,
        label: `${this.destAirport.code} İNİŞ`,
        color: '#34d399'
      };
    }

    _emitHud() {
      if (!this.cb.onHudUpdate || !this.plane) return;
      const totalSteps = this.waypoints.length + 1;
      const ox = this.originAirport.x * this.worldW;
      const oy = this.originAirport.y * this.worldH;
      const dx = this.destAirport.x * this.worldW;
      const dy = this.destAirport.y * this.worldH;
      const totalDist = Math.max(1, Math.hypot(dx - ox, dy - oy));
      const remDist = Math.hypot(dx - this.plane.x, dy - this.plane.y);
      const routePct = clamp(Math.round(((this.stats.waypointsCleared / totalSteps) * 0.65 + (1 - remDist / totalDist) * 0.35) * 100), 0, 100);
      const aliveTargets = this.targets.filter((t) => t.alive).length;
      const allWpDone = this.activeWaypointIdx >= this.waypoints.length;

      this.cb.onHudUpdate({
        score: this.score,
        fuel: Math.round(this.plane.fuel),
        maxFuel: this.plane.maxFuel,
        speedKts: Math.round(this.plane.speed * 115),
        routePct,
        targetsRemaining: aliveTargets,
        targetsTotal: this.targets.length,
        waypointsDone: this.stats.waypointsCleared,
        waypointsTotal: this.waypoints.length,
        hasLock: !!(this.lockedTarget && this.lockedTarget.alive),
        canRefuel: !!(this.nearbyDepot && this.nearbyDepot.cooldown <= 0),
        autoFire: this.autoFire,
        nextLabel: this._getNextNavPoint().label,
        windStatus: this.activeWindStatus,
        approachActive: allWpDone && remDist < 380,
        approachThrottleOk: this.throttle <= 0.54,
        approachAlignedOk: Math.abs(Math.sin(this.plane.angle)) < 0.56
      });
    }

    // ==================== RENDER PIPELINE ====================
    _render() {
      const ctx = this.ctx;
      const vw = this.viewW;
      const vh = this.viewH;
      if (!this.plane) return;

      const shakeX = this.shakeMag > 0.2 ? (Math.random() - 0.5) * this.shakeMag : 0;
      const shakeY = this.shakeMag > 0.2 ? (Math.random() - 0.5) * this.shakeMag : 0;
      const camX = clamp(this.camera.x - vw / 2, 0, Math.max(0, this.worldW - vw)) + shakeX;
      const camY = clamp(this.camera.y - vh / 2, 0, Math.max(0, this.worldH - vh)) + shakeY;
      this.camViewX = camX;
      this.camViewY = camY;

      ctx.clearRect(0, 0, vw, vh);
      ctx.save();
      ctx.translate(-camX, -camY);

      // 1. Satellite Terrain
      ctx.drawImage(this.terrainCanvas, 0, 0);

      // 2. Animated Ocean Sun Sparkles
      if (this.timeOfDay !== 'night') {
        ctx.strokeStyle = this.timeOfDay === 'sunset' ? 'rgba(253, 186, 116, 0.28)' : 'rgba(224, 242, 254, 0.22)';
        ctx.lineWidth = 1.6;
        for (const g of this.waterGlints) {
          const alpha = 0.5 + 0.5 * Math.sin(this.elapsed * 2.5 + g.phase);
          if (alpha > 0.72) {
            ctx.beginPath();
            ctx.moveTo(g.x - g.len * 0.5, g.y);
            ctx.lineTo(g.x + g.len * 0.5, g.y);
            ctx.stroke();
          }
        }
      }

      // 3. Live Rotating Airport Control Tower Radar Dishes
      this.towers.forEach((tw) => {
        ctx.save();
        ctx.translate(tw.x, tw.y + 8);
        ctx.rotate(this.elapsed * 2.5);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.stroke();
        ctx.restore();
      });

      // 4. Wind Corridors
      this.windZones.forEach((wz) => {
        ctx.save();
        ctx.translate(wz.x, wz.y);
        ctx.rotate(wz.angle);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.11)';
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.arc(0, 0, wz.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);

        const shift = (this.elapsed * 58) % 44;
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.52)';
        ctx.lineWidth = 2.4;
        for (let row = -50; row <= 50; row += 50) {
          for (let col = -80; col <= 60; col += 44) {
            const x = col + shift;
            ctx.beginPath();
            ctx.moveTo(x - 10, row - 9); ctx.lineTo(x + 2, row); ctx.lineTo(x - 10, row + 9);
            ctx.stroke();
          }
        }
        ctx.restore();
      });

      // 5. Flight Corridor Path
      const ox = this.originAirport.x * this.worldW;
      const oy = this.originAirport.y * this.worldH;
      const dx = this.destAirport.x * this.worldW;
      const dy = this.destAirport.y * this.worldH;

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 12]);
      ctx.lineDashOffset = -this.elapsed * 34;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      this.waypoints.forEach((wp) => ctx.lineTo(wp.x, wp.y));
      ctx.lineTo(dx, dy);
      ctx.stroke();
      ctx.setLineDash([]);

      // 6. Blinking Runway Approach Lights
      const allWpDone = this.activeWaypointIdx >= this.waypoints.length;
      const blinkOn = Math.sin(this.elapsed * 9) > 0;
      if (this.timeOfDay === 'night' || allWpDone) {
        const aps = allWpDone ? [this.destAirport] : [this.originAirport, this.destAirport];
        aps.forEach((ap) => {
          const ax = ap.x * this.worldW;
          const ay = ap.y * this.worldH + 5;
          for (let side of [-1, 1]) {
            for (let k = 1; k <= 4; k++) {
              const lx = ax + side * (88 + k * 24);
              const activePulse = Math.floor(this.elapsed * 8) % 4 === (4 - k);
              ctx.fillStyle = activePulse ? '#34d399' : (blinkOn ? 'rgba(52,211,153,0.45)' : 'rgba(255,255,255,0.25)');
              ctx.beginPath(); ctx.arc(lx, ay, activePulse ? 5.2 : 3.2, 0, Math.PI * 2); ctx.fill();
            }
          }
        });
      }

      if (allWpDone) {
        const pulse = 52 + Math.sin(this.elapsed * 5) * 10;
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(dx, dy, pulse, 0, Math.PI * 2); ctx.stroke();
      }

      // 7. Waypoints
      this.waypoints.forEach((wp, idx) => {
        if (wp.cleared) {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
          ctx.beginPath(); ctx.arc(wp.x, wp.y, 18, 0, Math.PI * 2); ctx.fill();
          return;
        }
        const isNext = idx === this.activeWaypointIdx;
        const r = isNext ? 36 + Math.sin(this.elapsed * 6) * 5 : 24;
        ctx.strokeStyle = isNext ? '#38bdf8' : 'rgba(148, 163, 184, 0.55)';
        ctx.lineWidth = isNext ? 3.5 : 2;
        ctx.beginPath(); ctx.arc(wp.x, wp.y, r, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = isNext ? 'rgba(56, 189, 248, 0.25)' : 'rgba(15, 23, 42, 0.45)';
        ctx.beginPath(); ctx.arc(wp.x, wp.y, 18, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(wp.label, wp.x, wp.y + 4);
      });

      // 8. Realistic Fuel Depot Platforms (Large Clear Auto-Refuel Zone!)
      this.depots.forEach((d) => {
        const ready = d.cooldown <= 0;
        const near = d === this.nearbyDepot;
        ctx.save();
        ctx.translate(d.x, d.y);

        // Large glowing fly-through capture zone
        ctx.fillStyle = ready ? (near ? 'rgba(45, 212, 191, 0.16)' : 'rgba(45, 212, 191, 0.08)') : 'rgba(148,163,184,0.06)';
        ctx.beginPath(); ctx.arc(0, 0, 102, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = ready ? (near ? '#2dd4bf' : 'rgba(45, 212, 191, 0.65)') : 'rgba(148,163,184,0.35)';
        ctx.lineWidth = near ? 3.8 : 2.2;
        ctx.setLineDash([10, 7]);
        ctx.lineDashOffset = -this.elapsed * 24;
        ctx.beginPath(); ctx.arc(0, 0, 102, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        // Circular concrete/steel aviation platform
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = ready ? '#2dd4bf' : '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Twin cylindrical fuel silos
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.arc(-16, -15, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(16, -15, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath(); ctx.arc(-16, -15, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(16, -15, 4, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = ready ? '#2dd4bf' : '#94a3b8';
        ctx.font = '800 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⛽', 0, 14);

        ctx.font = '800 11.5px sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(ready ? 'YAKIT İKMAL ALANI (ÜZERİNDEN UÇ!)' : `DOLUM HAZIRLANIYOR ${Math.ceil(d.cooldown)}s`, 0, 52);
        ctx.restore();
      });

      // 9. Air-Dropped Parachute Fuel Pods
      this.canisters.forEach((c) => {
        if (c.collected) return;
        const yOff = Math.sin(c.bob) * 5;
        ctx.save();
        ctx.translate(c.x, c.y + yOff);

        // Soft beacon glow
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();

        // Mini white parachute dome
        ctx.fillStyle = 'rgba(248, 250, 252, 0.88)';
        ctx.beginPath(); ctx.arc(0, -14, 12, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(226,232,240,0.7)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(-4, -5); ctx.moveTo(10, -14); ctx.lineTo(4, -5); ctx.stroke();

        // Fuel pod
        ctx.fillStyle = '#10b981'; ctx.strokeStyle = '#d1fae5'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-10, -6, 20, 20, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#052e16'; ctx.font = '900 10.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('F+', 0, 8);
        ctx.restore();
      });

      // 10. Realistic Radar Targets + Animated Laser Lock-On Beam!
      if (this.lockedTarget && this.lockedTarget.alive) {
        ctx.save();
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -this.elapsed * 40;
        ctx.beginPath();
        ctx.moveTo(this.plane.x, this.plane.y);
        ctx.lineTo(this.lockedTarget.x, this.lockedTarget.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // TCG Anadolu Aircraft Carrier
      if (this.carrier) {
        ctx.save();
        ctx.translate(this.carrier.x, this.carrier.y);
        // Sea wake foam
        ctx.fillStyle = 'rgba(224, 242, 254, 0.22)';
        ctx.beginPath();
        ctx.ellipse(-60, 0, 42, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        // Hull & flight deck
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = this.carrier.landed ? '#34d399' : '#fbbf24';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-66, -20, 132, 40, 10);
        ctx.fill(); ctx.stroke();
        // Deck stripe & island superstructure
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1.6; ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.moveTo(-54, 0); ctx.lineTo(54, 0); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#64748b'; ctx.fillRect(10, -20, 24, 9);
        ctx.fillStyle = '#fef08a'; ctx.font = '900 10.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(this.carrier.landed ? '⚓ TCG ANADOLU (TAMAM)' : '⚓ TCG ANADOLU (+200)', 0, 34);
        ctx.restore();
      }

      // AI Civil Air Traffic
      this.aiTraffic.forEach((tr) => {
        ctx.save();
        ctx.translate(tr.x, tr.y);
        ctx.rotate(tr.angle);
        ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
        ctx.beginPath();
        ctx.moveTo(16, 0); ctx.lineTo(-4, -15); ctx.lineTo(-8, -14); ctx.lineTo(-3, 0);
        ctx.lineTo(-8, 14); ctx.lineTo(-4, 15); ctx.closePath();
        ctx.fill();
        ctx.rotate(-tr.angle);
        ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
        ctx.font = '700 9.5px monospace'; ctx.textAlign = 'center';
        ctx.fillText(tr.callsign, 0, -18);
        ctx.restore();
      });

      // Giant Yazılı Zeplini (Boss)
      if (this.boss && this.boss.alive) {
        const b = this.boss;
        const isL = b === this.lockedTarget;
        ctx.save();
        ctx.translate(b.x, b.y);
        // Energy Shield Rings (1 per remaining shield)
        for (let s = 1; s <= b.shields; s++) {
          ctx.strokeStyle = isL ? 'rgba(244, 63, 94, 0.75)' : 'rgba(56, 189, 248, 0.65)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 44 + s * 9 + Math.sin(this.elapsed * 5 + s) * 2, 0, Math.PI * 2);
          ctx.stroke();
        }
        // Armored Zeppelin Hull
        const zg = ctx.createLinearGradient(-44, -22, 44, 22);
        zg.addColorStop(0, '#7c3aed'); zg.addColorStop(0.5, '#c084fc'); zg.addColorStop(1, '#4c1d95');
        ctx.fillStyle = zg; ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.ellipse(0, 0, 46, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 11.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(`🎈 ZEPLİN (${b.shields} KALKAN)`, 0, 4);
        ctx.restore();
      }

      this.targets.forEach((tg) => {
        if (!tg.alive) return;
        const isLocked = tg === this.lockedTarget;
        const isFire = this.mission.mode === 'fire';
        ctx.save();
        ctx.translate(tg.x, tg.y);
        if (isFire) {
          const fl = 28 + Math.sin(this.elapsed * 11 + tg.id) * 5;
          ctx.fillStyle = isLocked ? 'rgba(239, 68, 68, 0.34)' : 'rgba(249, 115, 22, 0.28)';
          ctx.beginPath(); ctx.arc(0, 0, fl, 0, Math.PI * 2); ctx.fill();
          ctx.font = '24px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('🔥', 0, 8);
          ctx.fillStyle = '#fde68a'; ctx.font = '900 11px sans-serif';
          ctx.fillText(isLocked ? 'SU BOŞALT!' : `YANGIN ${tg.id}`, 0, -24);
          ctx.restore();
          return;
        }

        // Radar ring
        ctx.fillStyle = isLocked ? 'rgba(244, 63, 94, 0.28)' : 'rgba(245, 158, 11, 0.22)';
        ctx.beginPath(); ctx.arc(0, 0, isLocked ? 34 : 26, 0, Math.PI * 2); ctx.fill();

        // Realistic Target Drone / Floating Radar Buoy
        ctx.rotate(this.elapsed * 1.8);
        ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.moveTo(0, -16); ctx.lineTo(0, 16); ctx.stroke();
        ctx.fillStyle = isLocked ? '#e11d48' : '#d97706';
        ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();

        ctx.rotate(-this.elapsed * 1.8);
        if (isLocked) {
          const br = 28 + Math.sin(this.elapsed * 12) * 3;
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 3.2;
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
            ctx.beginPath();
            ctx.moveTo(sx * br, sy * (br - 9)); ctx.lineTo(sx * br, sy * br); ctx.lineTo(sx * (br - 9), sy * br);
            ctx.stroke();
          });
          ctx.fillStyle = '#fecdd3'; ctx.font = '900 11.5px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(this.autoFire ? 'KİLİTLENDİ • OTO-ATEŞ!' : 'KİLİTLENDİ • ATEŞ ET!', 0, -36);
        } else {
          ctx.fillStyle = '#fde68a'; ctx.font = '800 11px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(`HEDEF ${tg.id}`, 0, -25);
        }
        ctx.restore();
      });

      // 11. Direct Touch-to-Fly Indicator Vector
      if (this.touchSteer.active) {
        ctx.save();
        ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(this.plane.x, this.plane.y);
        ctx.lineTo(this.touchSteer.x, this.touchSteer.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#2dd4bf';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(this.touchSteer.x, this.touchSteer.y, 16 + Math.sin(this.elapsed * 10) * 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 12. Contrails, Missiles, Particles
      this.trails.forEach((tr) => {
        ctx.fillStyle = `rgba(241, 245, 249, ${tr.life * 0.42})`;
        ctx.beginPath(); ctx.arc(tr.x, tr.y, 2.6, 0, Math.PI * 2); ctx.fill();
      });

      this.missiles.forEach((m) => {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.angle);
        // Missile body + flame
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.roundRect(-10, -2.5, 20, 5, 2.5); ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.moveTo(-10, -3); ctx.lineTo(-20, 0); ctx.lineTo(-10, 3); ctx.closePath(); ctx.fill();
        ctx.restore();
      });

      this.particles.forEach((p) => {
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 13. On-Plane Aviation Compass Ring (Crystal Clear Directional Guidance!)
      this._drawPlaneCompassRing(ctx);

      // 14. Realistic Layered Aircraft + Dynamic Afterburners & Props
      this._drawAircraft(ctx);

      // 15. Soft Volumetric Cumulus Clouds & Storm Cells
      this.clouds.forEach((c) => {
        // Soft ground shadow
        const sh = ctx.createRadialGradient(c.x + 28, c.y + 34, 4, c.x + 28, c.y + 34, c.r * 0.9);
        sh.addColorStop(0, `rgba(2, 6, 23, ${c.alpha * 0.45})`);
        sh.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = sh;
        ctx.beginPath(); ctx.arc(c.x + 28, c.y + 34, c.r * 0.9, 0, Math.PI * 2); ctx.fill();

        // Fluffy radial cloud puffs
        const rgb = this.timeOfDay === 'sunset' ? '254, 215, 170' : '248, 250, 252';
        [[0, 0, 0.78], [0.42, 0.08, 0.58], [-0.42, 0.1, 0.54], [0.1, -0.32, 0.52]].forEach(([ox, oy, sr]) => {
          const px = c.x + ox * c.r;
          const py = c.y + oy * c.r;
          const rad = c.r * sr;
          const cg = ctx.createRadialGradient(px, py, rad * 0.1, px, py, rad);
          cg.addColorStop(0, `rgba(${rgb}, ${c.alpha})`);
          cg.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
        });
      });

      this.stormCells.forEach((st) => {
        ctx.save();
        ctx.translate(st.x, st.y);
        const sg = ctx.createRadialGradient(0, 0, 15, 0, 0, st.r);
        sg.addColorStop(0, st.flash > 0.2 ? 'rgba(254, 240, 138, 0.55)' : 'rgba(15, 23, 42, 0.82)');
        sg.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(0, 0, st.r, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = st.flash > 0.2 ? '#fef08a' : 'rgba(250, 204, 21, 0.55)';
        ctx.lineWidth = st.flash > 0.2 ? 3.5 : 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.arc(0, 0, st.r, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#fde047'; ctx.font = '900 18px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('⚡', 0, 4);
        ctx.font = '800 11px sans-serif';
        ctx.fillText('FIRTINA', 0, 22);
        ctx.restore();
      });

      // 16. World Popups
      this.popups.forEach((p) => {
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.font = '900 14.5px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#020617';
        ctx.fillText(p.text, p.x + 1.5, p.y + 1.5);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      ctx.restore();

      // 17. Atmospheric Time-of-Day Lighting
      if (this.timeOfDay === 'sunset') {
        const sg = ctx.createLinearGradient(0, 0, 0, vh);
        sg.addColorStop(0, 'rgba(249, 115, 22, 0.20)');
        sg.addColorStop(1, 'rgba(88, 28, 135, 0.24)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, vw, vh);
      } else if (this.timeOfDay === 'night') {
        this._renderNightMask(ctx, camX, camY, vw, vh);
      }

      // 18. Screen Edge Pointers & Mini-Radar
      this._drawEdgePointer(ctx, camX, camY, vw, vh, this._getNextNavPoint());
      if (this.plane.fuel < 52 || this.fuelGuideTimer > 0) {
        const nearest = this._findNearestDepot();
        if (nearest) {
          this._drawEdgePointer(ctx, camX, camY, vw, vh, { x: nearest.depot.x, y: nearest.depot.y, label: '⛽ YAKIT', color: '#2dd4bf' });
        }
      }
      this._drawMiniRadar(ctx, vw, vh);
    }

    _drawPlaneCompassRing(ctx) {
      const p = this.plane;
      const ringR = 64;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, ringR, 0, Math.PI * 2); ctx.stroke();

      const drawChevron = (tx, ty, color, size = 8) => {
        const dist = Math.hypot(tx - p.x, ty - p.y);
        if (dist < 85) return;
        const ang = Math.atan2(ty - p.y, tx - p.x);
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(ringR + size, 0);
        ctx.lineTo(ringR - 3, -size * 0.72);
        ctx.lineTo(ringR - 1, 0);
        ctx.lineTo(ringR - 3, size * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      // Blue/Green: Next Waypoint / Runway
      const nav = this._getNextNavPoint();
      drawChevron(nav.x, nav.y, nav.color, 9);

      // Gold: Nearest Radar Target
      const nt = this._findNearestTarget();
      if (nt) drawChevron(nt.target.x, nt.target.y, '#fbbf24', 7.5);

      // Turquoise: Nearest Fuel Depot when fuel < 60% or guide requested
      if (p.fuel < 60 || this.fuelGuideTimer > 0) {
        const nd = this._findNearestDepot();
        if (nd) drawChevron(nd.depot.x, nd.depot.y, '#2dd4bf', 9.5);
      }

      ctx.restore();
    }

    _drawAircraft(ctx) {
      const p = this.plane;
      const ac = this.aircraft;
      const bankScaleY = 1 - Math.abs(p.bank) * 0.22;

      // Soft Altitude Drop Shadow
      ctx.save();
      const sOff = this.timeOfDay === 'sunset' ? 32 : 22;
      ctx.translate(p.x + sOff, p.y + sOff + 6);
      ctx.rotate(p.angle);
      ctx.scale(0.78, 0.78 * bankScaleY);
      ctx.globalAlpha = 0.30;
      ctx.drawImage(this.aircraftShadowSprite, -90, -90);
      ctx.globalAlpha = 1;
      ctx.restore();

      // Main Sprite + Live Animated Engines/Props/Lights
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, bankScaleY);

      // Realistic Afterburner Plasma with Mach Shock Diamonds
      if (ac.engineType === 'jet' || ac.engineType === 'supersonic') {
        const flameLen = 14 + this.throttle * 26 + Math.sin(this.elapsed * 55) * 4;
        const nozzles = ac.id === 'kaan' ? [-6.5, 6.5] : [0];
        nozzles.forEach((ny) => {
          const grad = ctx.createLinearGradient(-40, ny, -40 - flameLen, ny);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.28, ac.id === 'kaan' ? '#fde047' : '#38bdf8');
          grad.addColorStop(0.65, '#f97316');
          grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(-39, ny - 4.2);
          ctx.lineTo(-39 - flameLen, ny);
          ctx.lineTo(-39, ny + 4.2);
          ctx.closePath();
          ctx.fill();

          // Inner Mach diamond core
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.moveTo(-40, ny - 2);
          ctx.lineTo(-40 - flameLen * 0.45, ny);
          ctx.lineTo(-40, ny + 2);
          ctx.closePath();
          ctx.fill();
        });
      }

      // Draw pre-rendered high-detail metallic aircraft sprite
      ctx.drawImage(this.aircraftSprite, -90, -90);

      // Spinning Translucent Propeller Discs (C-130 4-prop or Kizil nose prop)
      if (ac.id === 'anadolu') {
        const propH = 14 + Math.abs(Math.sin(p.propPhase)) * 5;
        [-36, -20.5, 20.5, 36].forEach((py) => {
          ctx.fillStyle = 'rgba(254, 240, 138, 0.52)';
          ctx.beginPath();
          ctx.ellipse(20, py, 2.2, propH * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (ac.engineType === 'turboprop') {
        const propH = 18 + Math.abs(Math.sin(p.propPhase)) * 6;
        ctx.fillStyle = 'rgba(254, 240, 138, 0.58)';
        ctx.beginPath();
        ctx.ellipse(45, 0, 2.4, propH * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Navigation & Anti-Collision Strobe Lights
      const wingSpan = ac.id === 'anadolu' ? 54 : 42;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(-8, -wingSpan, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.arc(-8, wingSpan, 2.6, 0, Math.PI * 2); ctx.fill();

      if (Math.floor(this.elapsed * 3.2) % 3 === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.beginPath(); ctx.arc(-36, 0, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    _renderNightMask(ctx, camX, camY, vw, vh) {
      const nctx = this.nightCtx;
      nctx.clearRect(0, 0, vw, vh);
      nctx.globalCompositeOperation = 'source-over';
      nctx.fillStyle = 'rgba(2, 6, 20, 0.76)';
      nctx.fillRect(0, 0, vw, vh);

      nctx.globalCompositeOperation = 'destination-out';
      const px = this.plane.x - camX;
      const py = this.plane.y - camY;

      const halo = nctx.createRadialGradient(px, py, 16, px, py, 135);
      halo.addColorStop(0, 'rgba(0,0,0,1)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      nctx.fillStyle = halo;
      nctx.beginPath(); nctx.arc(px, py, 135, 0, Math.PI * 2); nctx.fill();

      // Forward headlight cone
      nctx.save();
      nctx.translate(px, py);
      nctx.rotate(this.plane.angle);
      const beam = nctx.createRadialGradient(20, 0, 12, 200, 0, 310);
      beam.addColorStop(0, 'rgba(0,0,0,0.98)');
      beam.addColorStop(1, 'rgba(0,0,0,0)');
      nctx.fillStyle = beam;
      nctx.beginPath();
      nctx.moveTo(16, -9); nctx.lineTo(360, -125); nctx.lineTo(360, 125); nctx.lineTo(16, 9);
      nctx.closePath();
      nctx.fill();
      nctx.restore();

      const beacons = [
        { x: this.originAirport.x * this.worldW, y: this.originAirport.y * this.worldH, r: 130 },
        { x: this.destAirport.x * this.worldW, y: this.destAirport.y * this.worldH, r: 150 }
      ];
      this.depots.forEach((d) => beacons.push({ x: d.x, y: d.y, r: 105 }));
      if (this.activeWaypointIdx < this.waypoints.length) {
        const wp = this.waypoints[this.activeWaypointIdx];
        beacons.push({ x: wp.x, y: wp.y, r: 85 });
      }
      beacons.forEach((b) => {
        const bx = b.x - camX, by = b.y - camY;
        const g = nctx.createRadialGradient(bx, by, 8, bx, by, b.r);
        g.addColorStop(0, 'rgba(0,0,0,0.92)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        nctx.fillStyle = g;
        nctx.beginPath(); nctx.arc(bx, by, b.r, 0, Math.PI * 2); nctx.fill();
      });

      ctx.drawImage(this.nightCanvas, 0, 0, vw, vh);
    }

    _drawEdgePointer(ctx, camX, camY, vw, vh, target) {
      const sx = target.x - camX;
      const sy = target.y - camY;
      if (sx > 40 && sx < vw - 40 && sy > 40 && sy < vh - 40) return;

      const cx = vw / 2, cy = vh / 2;
      const ang = Math.atan2(sy - cy, sx - cx);
      const pad = 48;
      const ex = clamp(cx + Math.cos(ang) * (vw / 2 - pad), pad, vw - pad);
      const ey = clamp(cy + Math.sin(ang) * (vh / 2 - pad), 108, vh - 122);
      const km = Math.round(Math.hypot(target.x - this.plane.x, target.y - this.plane.y) * 0.045);

      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = target.color;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-46, -16, 92, 32, 16); ctx.fill(); ctx.stroke();

      ctx.fillStyle = target.color;
      ctx.font = '800 10.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${target.label} ${km}km`, 0, 4);
      ctx.restore();
    }

    _drawMiniRadar(ctx, vw, vh) {
      const r = vw < 520 ? 44 : 58;
      const cx = vw - r - 14;
      const cy = 104 + r;

      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(7, 18, 36, 0.88)'; ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.clip();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.20)'; ctx.lineWidth = 1;
      [0.35, 0.68].forEach((k) => { ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, Math.PI * 2); ctx.stroke(); });

      ctx.strokeStyle = 'rgba(45, 212, 191, 0.65)';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(this.radarSweep) * r, cy + Math.sin(this.radarSweep) * r); ctx.stroke();

      const scaleX = (r * 1.8) / this.worldW;
      const scaleY = (r * 1.8) / this.worldH;
      const toRx = (wx) => cx - r * 0.9 + wx * scaleX;
      const toRy = (wy) => cy - r * 0.9 + wy * scaleY;

      this.stormCells.forEach((st) => {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
        ctx.beginPath(); ctx.arc(toRx(st.x), toRy(st.y), 5.5, 0, Math.PI * 2); ctx.fill();
      });
      this.waypoints.forEach((wp) => {
        if (wp.cleared) return;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(toRx(wp.x), toRy(wp.y), 2.8, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#34d399';
      ctx.fillRect(toRx(this.destAirport.x * this.worldW) - 3.5, toRy(this.destAirport.y * this.worldH) - 3.5, 7, 7);
      this.depots.forEach((d) => {
        ctx.fillStyle = '#2dd4bf';
        ctx.beginPath(); ctx.arc(toRx(d.x), toRy(d.y), 3.4, 0, Math.PI * 2); ctx.fill();
      });
      this.targets.forEach((tg) => {
        if (!tg.alive) return;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(toRx(tg.x), toRy(tg.y), 3, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(toRx(this.plane.x), toRy(this.plane.y), 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  window.FlightSimEngine = FlightSimEngine;
})();
