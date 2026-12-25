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

      this.running = false;
      this.paused = false;
      this.rafId = null;
      this.lastTime = 0;

      this.aircraft = null;
      this.map = null;
      this.mission = null;
      this.originAirport = null;
      this.destAirport = null;

      this.plane = null;
      this.camera = { x: 0, y: 0 };
      this.throttle = 0.72;
      this.joyVec = { x: 0, y: 0, active: false };
      this.keys = {};

      this.waypoints = [];
      this.activeWaypointIdx = 0;
      this.targets = [];
      this.depots = [];
      this.canisters = [];
      this.missiles = [];
      this.particles = [];
      this.clouds = [];
      this.trails = [];
      this.popups = [];

      this.lockedTarget = null;
      this.nearbyDepot = null;
      this.offRouteTimer = 0;
      this.score = 0;
      this.combo = 0;
      this.stats = {
        targetsHit: 0,
        waypointsCleared: 0,
        canistersCollected: 0,
        depotsUsed: 0,
        questionsAsked: 0,
        questionsCorrect: 0,
        distanceKm: 0
      };
      this.radarSweep = 0;
      this.elapsed = 0;
      this.ended = false;
    }

    start(config) {
      this.aircraft = config.aircraft;
      this.map = config.map;
      this.mission = config.mission;
      this.originAirport = config.origin;
      this.destAirport = config.dest;

      this.score = 0;
      this.combo = 0;
      this.throttle = 0.72;
      this.offRouteTimer = 0;
      this.elapsed = 0;
      this.ended = false;
      this.paused = false;
      this.running = true;

      this.stats = {
        targetsHit: 0,
        waypointsCleared: 0,
        canistersCollected: 0,
        depotsUsed: 0,
        questionsAsked: 0,
        questionsCorrect: 0,
        distanceKm: 0
      };

      this.missiles = [];
      this.particles = [];
      this.trails = [];
      this.popups = [];
      this.lockedTarget = null;
      this.nearbyDepot = null;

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
        speed: this.aircraft.speed * 0.7,
        fuel: this.mission.startFuel,
        maxFuel: 100,
        propPhase: 0
      };

      this.camera.x = this.plane.x;
      this.camera.y = this.plane.y;

      this.resize();
      if (window.flightAudio) {
        window.flightAudio.startEngine(this.aircraft.engineType);
      }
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
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (window.flightAudio) window.flightAudio.stopEngine();
    }

    setPaused(flag) {
      this.paused = !!flag;
      if (window.flightAudio) {
        if (this.paused) {
          window.flightAudio.stopEngine();
        } else if (this.running && !this.ended && this.plane && this.plane.fuel > 0) {
          window.flightAudio.startEngine(this.aircraft.engineType);
        }
      }
    }

    setThrottle(val) {
      this.throttle = clamp(val, 0.35, 1.0);
    }

    setJoystick(x, y, active) {
      this.joyVec.x = x;
      this.joyVec.y = y;
      this.joyVec.active = active;
    }

    setKey(code, isDown) {
      this.keys[code] = isDown;
    }

    addScore(delta, label, color) {
      this.score = Math.max(0, this.score + delta);
      if (label && this.plane) {
        this.popups.push({
          x: this.plane.x,
          y: this.plane.y - 28,
          text: label,
          color: color || (delta >= 0 ? '#34d399' : '#fb7185'),
          life: 1.5,
          maxLife: 1.5
        });
      }
      this._emitHud();
    }

    applyRefuelResult(isCorrect) {
      const amount = isCorrect ? 55 : 18;
      this.plane.fuel = Math.min(this.plane.maxFuel, this.plane.fuel + amount);
      if (this.nearbyDepot) {
        this.nearbyDepot.cooldown = 16;
      }
      this.stats.depotsUsed += 1;
      if (isCorrect) {
        this.combo += 1;
        const pts = 200 + this.combo * 30;
        this.addScore(pts, `+${amount}% YAKIT • +${pts} PUAN`, '#2dd4bf');
        if (window.flightAudio) window.flightAudio.playRefuelComplete();
      } else {
        this.combo = 0;
        this.addScore(-60, `+${amount}% YEDEK YAKIT • -60 PUAN`, '#fbbf24');
      }
      this._spawnBurst(this.plane.x, this.plane.y, '#2dd4bf', 18);
      this._emitHud();
    }

    applyQuestionResult(isCorrect, contextType) {
      this.stats.questionsAsked += 1;
      if (isCorrect) {
        this.stats.questionsCorrect += 1;
      }
      if (contextType === 'depot') {
        this.applyRefuelResult(isCorrect);
        return;
      }
      if (isCorrect) {
        this.combo += 1;
        const pts = 200 + this.combo * 40;
        this.addScore(pts, `DOĞRU! +${pts} PUAN (x${this.combo})`, '#34d399');
      } else {
        this.combo = 0;
        this.addScore(-60, `YANLIŞ CEVAP -60 PUAN`, '#fb7185');
      }
      this._emitHud();
    }

    fireMissile() {
      if (!this.running || this.paused || this.ended) return;
      if (this.lockedTarget && this.lockedTarget.alive) {
        if (window.flightAudio) window.flightAudio.playMissile();
        this.missiles.push({
          x: this.plane.x + Math.cos(this.plane.angle) * 20,
          y: this.plane.y + Math.sin(this.plane.angle) * 20,
          angle: this.plane.angle,
          speed: 9.2,
          target: this.lockedTarget,
          life: 2.2
        });
      } else {
        if (window.flightAudio) window.flightAudio.playWrong();
        this.addScore(-20, 'KİLİTLİ HEDEF YOK (-20)', '#fb7185');
      }
    }

    triggerRefuel() {
      if (!this.running || this.paused || this.ended) return false;
      if (this.nearbyDepot && this.nearbyDepot.cooldown <= 0) {
        if (window.flightAudio) window.flightAudio.playClick();
        if (this.cb.onRequestQuestion) {
          this.setPaused(true);
          this.cb.onRequestQuestion('depot', 'Yakıt İstasyonu İkmali');
        }
        return true;
      }
      if (window.flightAudio) window.flightAudio.playWrong();
      this.addScore(0, 'YAKIT DEPOSUNA YAKLAŞ!', '#fbbf24');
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
    }

    _buildTerrain(map) {
      const tctx = this.terrainCanvas.getContext('2d');
      const W = this.worldW;
      const H = this.worldH;
      const th = map.theme;
      const rand = seededRandom(map.seed);

      // Deep ocean / base background
      const bgGrad = tctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, th.water);
      bgGrad.addColorStop(0.5, th.shallow);
      bgGrad.addColorStop(1, th.water);
      tctx.fillStyle = bgGrad;
      tctx.fillRect(0, 0, W, H);

      // Subtle bathymetry waves
      tctx.strokeStyle = 'rgba(255,255,255,0.04)';
      tctx.lineWidth = 2;
      for (let y = 40; y < H; y += 55) {
        tctx.beginPath();
        for (let x = 0; x <= W; x += 60) {
          const wy = y + Math.sin(x * 0.008 + y * 0.02) * 8;
          if (x === 0) tctx.moveTo(x, wy);
          else tctx.lineTo(x, wy);
        }
        tctx.stroke();
      }

      // Generate organic islands / continents ensuring airports sit on solid land
      const blobs = [];
      map.airports.forEach((ap) => {
        blobs.push({
          x: ap.x * W,
          y: ap.y * H,
          rx: 210 + rand() * 110,
          ry: 150 + rand() * 90,
          rot: rand() * Math.PI
        });
      });
      for (let i = 0; i < 16; i++) {
        blobs.push({
          x: 150 + rand() * (W - 300),
          y: 150 + rand() * (H - 300),
          rx: 120 + rand() * 220,
          ry: 90 + rand() * 170,
          rot: rand() * Math.PI
        });
      }

      const drawBlobLayer = (scale, fill) => {
        tctx.fillStyle = fill;
        blobs.forEach((b) => {
          tctx.save();
          tctx.translate(b.x, b.y);
          tctx.rotate(b.rot);
          tctx.beginPath();
          const steps = 18;
          for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            const wobble = 0.85 + 0.22 * Math.sin(a * 3 + b.x * 0.01) + 0.1 * Math.cos(a * 5 + b.y * 0.01);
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

      drawBlobLayer(1.18, th.shallow);
      drawBlobLayer(1.04, th.sand);
      drawBlobLayer(0.96, th.land);
      drawBlobLayer(0.66, th.hill);
      drawBlobLayer(0.36, th.peak);

      // Aviation navigation grid
      tctx.strokeStyle = th.grid;
      tctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 200) {
        tctx.beginPath();
        tctx.moveTo(x, 0);
        tctx.lineTo(x, H);
        tctx.stroke();
      }
      for (let y = 0; y <= H; y += 200) {
        tctx.beginPath();
        tctx.moveTo(0, y);
        tctx.lineTo(W, y);
        tctx.stroke();
      }

      // Draw all map airports nicely on terrain
      map.airports.forEach((ap) => {
        const ax = ap.x * W;
        const ay = ap.y * H;
        const isOrigin = ap.code === this.originAirport.code;
        const isDest = ap.code === this.destAirport.code;
        this._drawRunwayOnTerrain(tctx, ax, ay, ap, isOrigin, isDest);
      });
    }

    _drawRunwayOnTerrain(ctx, x, y, ap, isOrigin, isDest) {
      ctx.save();
      ctx.translate(x, y);

      // Apron pad
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.strokeStyle = isDest ? '#34d399' : isOrigin ? '#38bdf8' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = isOrigin || isDest ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(-78, -24, 156, 48, 10);
      ctx.fill();
      ctx.stroke();

      // Asphalt runway
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-68, -14, 136, 28);

      // Threshold piano keys
      ctx.fillStyle = '#f8fafc';
      for (let i = -9; i <= 9; i += 6) {
        ctx.fillRect(-64, i - 1.5, 10, 3);
        ctx.fillRect(54, i - 1.5, 10, 3);
      }

      // Centerline dashes
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(-46, 0);
      ctx.lineTo(46, 0);
      ctx.stroke();
      ctx.setLineDash([]);

      // Airport label badge
      const tag = isOrigin ? `${ap.code} • KALKIŞ` : isDest ? `${ap.code} • VARIŞ` : ap.code;
      ctx.font = '800 13px -apple-system, BlinkMacSystemFont, sans-serif';
      const tw = ctx.measureText(tag).width + 18;
      ctx.fillStyle = isDest ? '#065f46' : isOrigin ? '#0c4a6e' : 'rgba(15,23,42,0.82)';
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -46, tw, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(tag, 0, -32);

      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(ap.name, 0, 38);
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

      // Waypoints along curved flight corridor
      this.waypoints = [];
      this.activeWaypointIdx = 0;
      const wpCount = this.mission.waypoints;
      for (let i = 1; i <= wpCount; i++) {
        const t = i / (wpCount + 1);
        const curve = Math.sin(t * Math.PI) * ((i % 2 === 0 ? 1 : -1) * 150);
        this.waypoints.push({
          x: clamp(ox + (dx - ox) * t + perpX * curve, 150, this.worldW - 150),
          y: clamp(oy + (dy - oy) * t + perpY * curve, 150, this.worldH - 150),
          cleared: false,
          label: `WP-${i}`
        });
      }

      // Radar Targets near the flight corridor
      this.targets = [];
      for (let i = 0; i < this.mission.targets; i++) {
        const t = (i + 0.65) / (this.mission.targets + 0.4);
        const side = (i % 2 === 0 ? 1 : -1) * (110 + rand() * 140);
        const bx = clamp(ox + (dx - ox) * t + perpX * side, 160, this.worldW - 160);
        const by = clamp(oy + (dy - oy) * t + perpY * side, 160, this.worldH - 160);
        this.targets.push({
          baseX: bx,
          baseY: by,
          x: bx,
          y: by,
          orbitR: 25 + rand() * 35,
          orbitSpd: (rand() > 0.5 ? 1 : -1) * (0.6 + rand() * 0.7),
          phase: rand() * Math.PI * 2,
          alive: true,
          id: i + 1
        });
      }

      // Main Fuel Depots (Question-powered refuel stations)
      this.depots = [];
      for (let i = 0; i < this.mission.depots; i++) {
        const t = (i + 1) / (this.mission.depots + 1);
        const side = (i % 2 === 0 ? -1 : 1) * (160 + rand() * 80);
        this.depots.push({
          x: clamp(ox + (dx - ox) * t + perpX * side, 180, this.worldW - 180),
          y: clamp(oy + (dy - oy) * t + perpY * side, 180, this.worldH - 180),
          cooldown: 0,
          name: `DEPO-${i + 1}`
        });
      }

      // Floating Fuel Canisters
      this.canisters = [];
      for (let i = 0; i < this.mission.canisters; i++) {
        const t = (i + 0.4) / (this.mission.canisters + 0.3);
        const side = (rand() - 0.5) * 320;
        this.canisters.push({
          x: clamp(ox + (dx - ox) * t + perpX * side, 140, this.worldW - 140),
          y: clamp(oy + (dy - oy) * t + perpY * side, 140, this.worldH - 140),
          collected: false,
          bob: rand() * Math.PI * 2
        });
      }

      // Parallax drifting clouds
      this.clouds = [];
      for (let i = 0; i < 24; i++) {
        this.clouds.push({
          x: rand() * this.worldW,
          y: rand() * this.worldH,
          r: 45 + rand() * 65,
          speed: 8 + rand() * 14,
          alpha: 0.16 + rand() * 0.16
        });
      }
    }

    _spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 140;
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          r: 2.5 + Math.random() * 4.5,
          color,
          life: 0.5 + Math.random() * 0.45,
          maxLife: 0.95
        });
      }
    }

    _update(dt) {
      this.elapsed += dt;
      this.radarSweep = (this.radarSweep + dt * 2.2) % (Math.PI * 2);

      // Steering input (Joystick or Keyboard)
      let desiredAngle = null;
      if (this.joyVec.active && Math.hypot(this.joyVec.x, this.joyVec.y) > 0.14) {
        desiredAngle = Math.atan2(this.joyVec.y, this.joyVec.x);
      } else {
        let kx = 0, ky = 0;
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) kx -= 1;
        if (this.keys['ArrowRight'] || this.keys['KeyD']) kx += 1;
        if (this.keys['ArrowUp'] || this.keys['KeyW']) ky -= 1;
        if (this.keys['ArrowDown'] || this.keys['KeyS']) ky += 1;
        if (kx !== 0 || ky !== 0) {
          desiredAngle = Math.atan2(ky, kx);
        }
      }

      if (desiredAngle !== null) {
        const diff = angleDiff(this.plane.angle, desiredAngle);
        const turnRate = this.aircraft.handling * 60 * dt;
        const step = clamp(diff, -turnRate, turnRate);
        this.plane.angle += step;
        this.plane.bank = clamp(diff * 0.7, -0.55, 0.55);
      } else {
        this.plane.bank *= 0.9;
      }

      const targetSpeed = this.aircraft.speed * (0.45 + this.throttle * 0.75);
      this.plane.speed += (targetSpeed - this.plane.speed) * Math.min(1, dt * 4);
      const moveDist = this.plane.speed * 60 * dt;

      const prevX = this.plane.x;
      const prevY = this.plane.y;
      this.plane.x = clamp(this.plane.x + Math.cos(this.plane.angle) * moveDist, 40, this.worldW - 40);
      this.plane.y = clamp(this.plane.y + Math.sin(this.plane.angle) * moveDist, 40, this.worldH - 40);
      this.plane.propPhase += dt * (22 + this.throttle * 26);
      this.stats.distanceKm += Math.hypot(this.plane.x - prevX, this.plane.y - prevY) * 0.045;

      // Wingtip contrails
      if (Math.random() < 0.75) {
        const wingOff = 15;
        const lx = this.plane.x + Math.cos(this.plane.angle - Math.PI / 2) * wingOff - Math.cos(this.plane.angle) * 6;
        const ly = this.plane.y + Math.sin(this.plane.angle - Math.PI / 2) * wingOff - Math.sin(this.plane.angle) * 6;
        const rx = this.plane.x + Math.cos(this.plane.angle + Math.PI / 2) * wingOff - Math.cos(this.plane.angle) * 6;
        const ry = this.plane.y + Math.sin(this.plane.angle + Math.PI / 2) * wingOff - Math.sin(this.plane.angle) * 6;
        this.trails.push({ x: lx, y: ly, life: 0.75 });
        this.trails.push({ x: rx, y: ry, life: 0.75 });
      }
      this.trails.forEach((tr) => { tr.life -= dt; });
      this.trails = this.trails.filter((tr) => tr.life > 0);

      // Fuel burn
      const burn = this.aircraft.fuelBurn * (0.55 + this.throttle * 0.85) * 60 * dt;
      this.plane.fuel = Math.max(0, this.plane.fuel - burn);

      if (window.flightAudio) {
        window.flightAudio.updateEngine(this.throttle);
        if (this.plane.fuel > 0 && this.plane.fuel < 25) {
          window.flightAudio.playLowFuelAlarm();
        }
      }

      if (this.plane.fuel <= 0 && !this.ended) {
        this.ended = true;
        this.running = false;
        if (window.flightAudio) window.flightAudio.playEngineFail();
        this.addScore(-150, 'YAKIT BİTTİ! -150', '#fb7185');
        if (this.cb.onFlightEnd) {
          this.cb.onFlightEnd({
            success: false,
            reason: 'Yakıt tükendiği için acil iniş yapıldı.',
            score: this.score,
            stats: this.stats
          });
        }
        return;
      }

      // Camera smooth follow
      this.camera.x += (this.plane.x - this.camera.x) * Math.min(1, dt * 6);
      this.camera.y += (this.plane.y - this.camera.y) * Math.min(1, dt * 6);

      // Update clouds
      this.clouds.forEach((c) => {
        c.x += c.speed * dt;
        if (c.x - c.r > this.worldW) c.x = -c.r;
      });

      // Waypoint detection
      if (this.activeWaypointIdx < this.waypoints.length) {
        const wp = this.waypoints[this.activeWaypointIdx];
        if (Math.hypot(this.plane.x - wp.x, this.plane.y - wp.y) < 58) {
          wp.cleared = true;
          this.activeWaypointIdx += 1;
          this.stats.waypointsCleared += 1;
          if (window.flightAudio) window.flightAudio.playWaypoint();
          this._spawnBurst(wp.x, wp.y, '#38bdf8', 18);
          this.addScore(100, `${wp.label} GEÇİLDİ +100`, '#38bdf8');
        }
      }

      // Route corridor deviation check (gentle warning if very far off)
      const nextPt = this._getNextNavPoint();
      const distFromNav = Math.hypot(this.plane.x - nextPt.x, this.plane.y - nextPt.y);
      if (distFromNav > 950) {
        this.offRouteTimer += dt;
        if (this.offRouteTimer > 4.5) {
          this.offRouteTimer = 0;
          this.addScore(-15, 'ROTADAN UZAKLAŞTIN -15', '#fbbf24');
        }
      } else {
        this.offRouteTimer = 0;
      }

      // Floating Fuel Canisters
      this.canisters.forEach((c) => {
        if (c.collected) return;
        c.bob += dt * 3;
        if (Math.hypot(this.plane.x - c.x, this.plane.y - c.y) < this.aircraft.pickupRadius) {
          c.collected = true;
          this.plane.fuel = Math.min(this.plane.maxFuel, this.plane.fuel + 18);
          this.stats.canistersCollected += 1;
          if (window.flightAudio) window.flightAudio.playFuelPickup();
          this._spawnBurst(c.x, c.y, '#34d399', 14);
          this.addScore(40, '+18% YAKIT • +40', '#34d399');
        }
      });

      // Fuel Depots proximity
      let foundDepot = null;
      this.depots.forEach((d) => {
        if (d.cooldown > 0) d.cooldown = Math.max(0, d.cooldown - dt);
        if (Math.hypot(this.plane.x - d.x, this.plane.y - d.y) < 88) {
          foundDepot = d;
        }
      });
      this.nearbyDepot = foundDepot;

      // Targets motion & radar lock
      let closestTarget = null;
      let closestDist = this.aircraft.lockRange;
      this.targets.forEach((tg) => {
        if (!tg.alive) return;
        tg.phase += tg.orbitSpd * dt;
        tg.x = tg.baseX + Math.cos(tg.phase) * tg.orbitR;
        tg.y = tg.baseY + Math.sin(tg.phase) * tg.orbitR;
        const d = Math.hypot(this.plane.x - tg.x, this.plane.y - tg.y);
        if (d < closestDist) {
          closestDist = d;
          closestTarget = tg;
        }
      });
      if (closestTarget && closestTarget !== this.lockedTarget) {
        if (window.flightAudio) window.flightAudio.playRadarLock();
      }
      this.lockedTarget = closestTarget;

      // Update missiles
      this.missiles.forEach((m) => {
        m.life -= dt;
        if (m.target && m.target.alive) {
          const desired = Math.atan2(m.target.y - m.y, m.target.x - m.x);
          m.angle += angleDiff(m.angle, desired) * Math.min(1, dt * 11);
        }
        m.x += Math.cos(m.angle) * m.speed * 60 * dt;
        m.y += Math.sin(m.angle) * m.speed * 60 * dt;
        this.particles.push({
          x: m.x,
          y: m.y,
          vx: (Math.random() - 0.5) * 18,
          vy: (Math.random() - 0.5) * 18,
          r: 2.8,
          color: '#fbbf24',
          life: 0.25,
          maxLife: 0.25
        });

        if (m.target && m.target.alive && Math.hypot(m.x - m.target.x, m.y - m.target.y) < 28) {
          m.target.alive = false;
          m.life = 0;
          this.stats.targetsHit += 1;
          if (window.flightAudio) window.flightAudio.playExplosion();
          this._spawnBurst(m.target.x, m.target.y, '#f97316', 28);
          this._spawnBurst(m.target.x, m.target.y, '#fef08a', 14);
          this.addScore(150, 'HEDEF İMHA! +150', '#fbbf24');
          if (this.cb.onRequestQuestion) {
            this.setPaused(true);
            this.cb.onRequestQuestion('target', `Hedef #${m.target.id} İmha Kontrolü`);
          }
        }
      });
      this.missiles = this.missiles.filter((m) => m.life > 0);

      // Particles & Popups
      this.particles.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      });
      this.particles = this.particles.filter((p) => p.life > 0);

      this.popups.forEach((p) => {
        p.y -= 26 * dt;
        p.life -= dt;
      });
      this.popups = this.popups.filter((p) => p.life > 0);

      // Destination Landing Check (once all waypoints are cleared)
      const destX = this.destAirport.x * this.worldW;
      const destY = this.destAirport.y * this.worldH;
      const allWaypointsDone = this.activeWaypointIdx >= this.waypoints.length;
      if (allWaypointsDone && Math.hypot(this.plane.x - destX, this.plane.y - destY) < 68 && !this.ended) {
        this.ended = true;
        this.running = false;
        if (window.flightAudio) {
          window.flightAudio.stopEngine();
          window.flightAudio.playLandingVictory();
        }
        const fuelBonus = Math.round(this.plane.fuel * 3);
        const totalLanding = 300 + fuelBonus;
        this.score += totalLanding;
        if (this.cb.onFlightEnd) {
          this.cb.onFlightEnd({
            success: true,
            reason: `${this.destAirport.name} pistine güvenli iniş yapıldı! (+300 İniş + ${fuelBonus} Yakıt Bonusu)`,
            score: this.score,
            stats: this.stats,
            fuelLeft: Math.round(this.plane.fuel)
          });
        }
        return;
      }

      this._emitHud();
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

      this.cb.onHudUpdate({
        score: this.score,
        fuel: Math.round(this.plane.fuel),
        speedKts: Math.round(this.plane.speed * 115),
        routePct,
        targetsRemaining: aliveTargets,
        targetsTotal: this.targets.length,
        waypointsDone: this.stats.waypointsCleared,
        waypointsTotal: this.waypoints.length,
        hasLock: !!(this.lockedTarget && this.lockedTarget.alive),
        canRefuel: !!(this.nearbyDepot && this.nearbyDepot.cooldown <= 0),
        nextLabel: this._getNextNavPoint().label
      });
    }

    _render() {
      const ctx = this.ctx;
      const vw = this.viewW;
      const vh = this.viewH;
      if (!this.plane) return;

      const camX = clamp(this.camera.x - vw / 2, 0, Math.max(0, this.worldW - vw));
      const camY = clamp(this.camera.y - vh / 2, 0, Math.max(0, this.worldH - vh));

      ctx.clearRect(0, 0, vw, vh);
      ctx.save();
      ctx.translate(-camX, -camY);

      // 1. Pre-rendered terrain map
      ctx.drawImage(this.terrainCanvas, 0, 0);

      // 2. Flight corridor route path
      const ox = this.originAirport.x * this.worldW;
      const oy = this.originAirport.y * this.worldH;
      const dx = this.destAirport.x * this.worldW;
      const dy = this.destAirport.y * this.worldH;

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 12]);
      ctx.lineDashOffset = -this.elapsed * 32;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      this.waypoints.forEach((wp) => ctx.lineTo(wp.x, wp.y));
      ctx.lineTo(dx, dy);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Destination pulsing landing halo (when all waypoints cleared)
      if (this.activeWaypointIdx >= this.waypoints.length) {
        const pulse = 44 + Math.sin(this.elapsed * 5) * 9;
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(dx, dy, pulse, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Waypoints
      this.waypoints.forEach((wp, idx) => {
        if (wp.cleared) {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
          ctx.beginPath();
          ctx.arc(wp.x, wp.y, 16, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        const isNext = idx === this.activeWaypointIdx;
        const r = isNext ? 30 + Math.sin(this.elapsed * 6) * 5 : 22;
        ctx.strokeStyle = isNext ? '#38bdf8' : 'rgba(148, 163, 184, 0.55)';
        ctx.lineWidth = isNext ? 3.5 : 2;
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = isNext ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.45)';
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(wp.label, wp.x, wp.y + 4);
      });

      // 5. Fuel Depots
      this.depots.forEach((d) => {
        const ready = d.cooldown <= 0;
        const near = d === this.nearbyDepot;
        ctx.save();
        ctx.translate(d.x, d.y);

        // Outer interactive ring
        ctx.strokeStyle = ready ? (near ? '#2dd4bf' : 'rgba(45, 212, 191, 0.55)') : 'rgba(148,163,184,0.35)';
        ctx.lineWidth = near ? 4 : 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Pad body
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = ready ? '#2dd4bf' : '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-26, -26, 52, 52, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ready ? '#2dd4bf' : '#94a3b8';
        ctx.font = '800 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⛽', 0, 6);

        ctx.font = '800 11px sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(ready ? (near ? 'İKMAL HAZIR!' : 'YAKIT DEPOSU') : `DOLUM ${Math.ceil(d.cooldown)}s`, 0, 40);
        ctx.restore();
      });

      // 6. Floating Fuel Canisters
      this.canisters.forEach((c) => {
        if (c.collected) return;
        const yOff = Math.sin(c.bob) * 4;
        ctx.save();
        ctx.translate(c.x, c.y + yOff);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#10b981';
        ctx.strokeStyle = '#d1fae5';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-10, -12, 20, 24, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#052e16';
        ctx.font = '900 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('F+', 0, 4);
        ctx.restore();
      });

      // 7. Radar Targets
      this.targets.forEach((tg) => {
        if (!tg.alive) return;
        const isLocked = tg === this.lockedTarget;
        ctx.save();
        ctx.translate(tg.x, tg.y);

        // Glow ring
        ctx.fillStyle = isLocked ? 'rgba(244, 63, 94, 0.26)' : 'rgba(245, 158, 11, 0.20)';
        ctx.beginPath();
        ctx.arc(0, 0, isLocked ? 30 : 24, 0, Math.PI * 2);
        ctx.fill();

        // Drone / target diamond
        ctx.rotate(this.elapsed * 1.4);
        ctx.fillStyle = isLocked ? '#f43f5e' : '#f59e0b';
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(14, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(-14, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.rotate(-this.elapsed * 1.4);
        if (isLocked) {
          // Animated targeting reticle brackets
          const br = 24 + Math.sin(this.elapsed * 12) * 3;
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 3;
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
            ctx.beginPath();
            ctx.moveTo(sx * br, sy * (br - 8));
            ctx.lineTo(sx * br, sy * br);
            ctx.lineTo(sx * (br - 8), sy * br);
            ctx.stroke();
          });
          ctx.fillStyle = '#fecdd3';
          ctx.font = '800 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('KİLİTLENDİ!', 0, -32);
        } else {
          ctx.fillStyle = '#fde68a';
          ctx.font = '800 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`HEDEF ${tg.id}`, 0, -22);
        }
        ctx.restore();
      });

      // 8. Contrails & Particles
      this.trails.forEach((tr) => {
        ctx.fillStyle = `rgba(224, 242, 254, ${tr.life * 0.45})`;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      this.missiles.forEach((m) => {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.angle);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.roundRect(-9, -2.5, 18, 5, 2.5);
        ctx.fill();
        ctx.restore();
      });

      this.particles.forEach((p) => {
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 9. Aircraft (Drop Shadow + Detailed Fuselage)
      this._drawAircraft(ctx);

      // 10. Drifting Parallax Clouds
      this.clouds.forEach((c) => {
        // Cloud shadow on terrain
        ctx.fillStyle = `rgba(2, 6, 23, ${c.alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(c.x + 26, c.y + 32, c.r * 0.85, 0, Math.PI * 2);
        ctx.fill();

        // Cloud puffs
        ctx.fillStyle = `rgba(241, 245, 249, ${c.alpha})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r * 0.72, 0, Math.PI * 2);
        ctx.arc(c.x + c.r * 0.48, c.y + 6, c.r * 0.56, 0, Math.PI * 2);
        ctx.arc(c.x - c.r * 0.45, c.y + 8, c.r * 0.52, 0, Math.PI * 2);
        ctx.fill();
      });

      // 11. Floating World Popups
      this.popups.forEach((p) => {
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.font = '800 14px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#020617';
        ctx.fillText(p.text, p.x + 1.5, p.y + 1.5);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      ctx.restore();

      // 12. Screen-space Edge Indicators & Live Mini-Radar
      this._drawEdgePointer(ctx, camX, camY, vw, vh, this._getNextNavPoint());
      if (this.plane.fuel < 42 && this.depots.length) {
        let bestD = this.depots[0];
        let bestDist = Infinity;
        this.depots.forEach((d) => {
          const dist = Math.hypot(d.x - this.plane.x, d.y - this.plane.y);
          if (d.cooldown <= 0 && dist < bestDist) { bestDist = dist; bestD = d; }
        });
        this._drawEdgePointer(ctx, camX, camY, vw, vh, { x: bestD.x, y: bestD.y, label: '⛽ YAKIT', color: '#2dd4bf' });
      }
      this._drawMiniRadar(ctx, vw, vh);
    }

    _drawAircraft(ctx) {
      const p = this.plane;
      const ac = this.aircraft;
      const bankScaleY = 1 - Math.abs(p.bank) * 0.22;

      // Altitude shadow
      ctx.save();
      ctx.translate(p.x + 18, p.y + 24);
      ctx.rotate(p.angle);
      ctx.scale(0.85, 0.85 * bankScaleY);
      ctx.fillStyle = 'rgba(2, 6, 23, 0.36)';
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(-4, -22);
      ctx.lineTo(-14, -22);
      ctx.lineTo(-10, -5);
      ctx.lineTo(-22, -10);
      ctx.lineTo(-22, 10);
      ctx.lineTo(-10, 5);
      ctx.lineTo(-14, 22);
      ctx.lineTo(-4, 22);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Main aircraft body
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, bankScaleY);

      // Afterburner flames for jets
      if (ac.engineType === 'jet' || ac.engineType === 'supersonic') {
        const flameLen = 10 + this.throttle * 16 + Math.sin(this.elapsed * 45) * 3;
        const grad = ctx.createLinearGradient(-18, 0, -18 - flameLen, 0);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.35, ac.engineType === 'supersonic' ? '#2dd4bf' : '#38bdf8');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-17, -4);
        ctx.lineTo(-17 - flameLen, 0);
        ctx.lineTo(-17, 4);
        ctx.closePath();
        ctx.fill();
      }

      if (ac.id === 'anadolu') {
        // Cargo twin-prop
        ctx.fillStyle = ac.colorSecondary;
        ctx.beginPath();
        ctx.roundRect(-8, -28, 13, 56, 4);
        ctx.fill();
        ctx.fillStyle = ac.colorPrimary;
        ctx.strokeStyle = '#ecfdf5';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-24, -7, 48, 14, 7);
        ctx.fill();
        ctx.stroke();
        // Tailplane
        ctx.fillStyle = ac.colorSecondary;
        ctx.fillRect(-25, -13, 7, 26);
        // Spinning propellers
        const propH = 8 + Math.abs(Math.sin(p.propPhase)) * 5;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
        ctx.fillRect(4, -15 - propH / 2, 3, propH);
        ctx.fillRect(4, 15 - propH / 2, 3, propH);
      } else if (ac.id === 'simsek') {
        // Delta wing stealth supersonic
        ctx.fillStyle = ac.colorPrimary;
        ctx.strokeStyle = '#99f6e4';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(28, 0);
        ctx.lineTo(-14, -24);
        ctx.lineTo(-19, -18);
        ctx.lineTo(-16, 0);
        ctx.lineTo(-19, 18);
        ctx.lineTo(-14, 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Swept fighter / recon jet
        ctx.fillStyle = ac.colorSecondary;
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(-8, -25);
        ctx.lineTo(-15, -24);
        ctx.lineTo(-7, 0);
        ctx.lineTo(-15, 24);
        ctx.lineTo(-8, 25);
        ctx.closePath();
        ctx.fill();

        // Tail fins
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(-22, -11);
        ctx.lineTo(-25, -9);
        ctx.lineTo(-20, 0);
        ctx.lineTo(-25, 9);
        ctx.lineTo(-22, 11);
        ctx.closePath();
        ctx.fill();

        // Fuselage
        ctx.fillStyle = ac.colorPrimary;
        ctx.strokeStyle = ac.colorAccent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(26, 0);
        ctx.quadraticCurveTo(10, -6.5, -20, -4.5);
        ctx.lineTo(-22, 0);
        ctx.lineTo(-20, 4.5);
        ctx.quadraticCurveTo(10, 6.5, 26, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        if (ac.engineType === 'turboprop') {
          const propH = 10 + Math.abs(Math.sin(p.propPhase)) * 6;
          ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
          ctx.fillRect(25, -propH / 2, 2.5, propH);
        }
      }

      // Cockpit canopy glass
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(7, 0, 7, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    _drawEdgePointer(ctx, camX, camY, vw, vh, target) {
      const sx = target.x - camX;
      const sy = target.y - camY;
      if (sx > 40 && sx < vw - 40 && sy > 40 && sy < vh - 40) return;

      const cx = vw / 2;
      const cy = vh / 2;
      const ang = Math.atan2(sy - cy, sx - cx);
      const pad = 42;
      const ex = clamp(cx + Math.cos(ang) * (vw / 2 - pad), pad, vw - pad);
      const ey = clamp(cy + Math.sin(ang) * (vh / 2 - pad), 72, vh - 110);
      const km = Math.round(Math.hypot(target.x - this.plane.x, target.y - this.plane.y) * 0.045);

      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.strokeStyle = target.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-42, -16, 84, 32, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = target.color;
      ctx.font = '800 10.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${target.label} ${km}km`, 0, 4);
      ctx.restore();
    }

    _drawMiniRadar(ctx, vw, vh) {
      const r = vw < 520 ? 44 : 58;
      const cx = vw - r - 14;
      const cy = 76 + r;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(7, 18, 36, 0.84)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.clip();

      // Concentric rings
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.lineWidth = 1;
      [0.35, 0.68].forEach((k) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r * k, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Sweep line
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(this.radarSweep) * r, cy + Math.sin(this.radarSweep) * r);
      ctx.stroke();

      const scaleX = (r * 1.8) / this.worldW;
      const scaleY = (r * 1.8) / this.worldH;
      const toRx = (wx) => cx - r * 0.9 + wx * scaleX;
      const toRy = (wy) => cy - r * 0.9 + wy * scaleY;

      // Waypoints
      this.waypoints.forEach((wp) => {
        if (wp.cleared) return;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(toRx(wp.x), toRy(wp.y), 2.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Destination
      ctx.fillStyle = '#34d399';
      ctx.fillRect(toRx(this.destAirport.x * this.worldW) - 3.5, toRy(this.destAirport.y * this.worldH) - 3.5, 7, 7);

      // Fuel Depots
      this.depots.forEach((d) => {
        ctx.fillStyle = '#2dd4bf';
        ctx.beginPath();
        ctx.arc(toRx(d.x), toRy(d.y), 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Targets
      this.targets.forEach((tg) => {
        if (!tg.alive) return;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(toRx(tg.x), toRy(tg.y), 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Plane blip
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(toRx(this.plane.x), toRy(this.plane.y), 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  window.FlightSimEngine = FlightSimEngine;
})();
