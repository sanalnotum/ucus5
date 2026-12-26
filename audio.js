(function () {
  class FlightAudio {
    constructor() {
      this.ctx = null;
      this.engineBus = null;
      this.sfxBus = null;
      this.musicBus = null;
      this.enabled = true;
      this.engineVolume = 0.45;
      this.sfxVolume = 0.88;
      this.musicVolume = 0.22;
      this.musicTimer = null;
      this.atcVoiceEnabled = true; // Varsayılan AÇIK!
      this.noiseBuffer = null;
      this.engineNodes = null;
      this.engineType = 'jet';
      this.lastAlarmTime = 0;
      this.lastThunderTime = 0;
      this.lastLockTime = 0;
      this.trVoice = null;
      this.speechUnlocked = false;
      this._initVoices();
    }

    _initVoices() {
      if (typeof window === 'undefined' || !window.speechSynthesis) return;
      const pickVoice = () => {
        try {
          const voices = window.speechSynthesis.getVoices() || [];
          // Prefer high-quality Turkish voices (iOS Yelda / Cem, or any tr-TR)
          this.trVoice =
            voices.find((v) => /tr/i.test(v.lang) && /yelda|cem|enhanced|premium/i.test(v.name)) ||
            voices.find((v) => /^tr(-|_)?TR/i.test(v.lang)) ||
            voices.find((v) => /^tr/i.test(v.lang)) ||
            null;
        } catch (_) {}
      };
      pickVoice();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }
    }

    unlockSpeech() {
      if (this.speechUnlocked || !window.speechSynthesis) return;
      try {
        // Silent tiny utterance inside user gesture unlocks iOS Safari speechSynthesis
        const u = new SpeechSynthesisUtterance(' ');
        u.lang = 'tr-TR';
        u.volume = 0.01;
        window.speechSynthesis.speak(u);
        this.speechUnlocked = true;
      } catch (_) {}
    }

    init() {
      if (!this.enabled) return false;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.engineBus = this.ctx.createGain();
        this.engineBus.gain.value = this.engineVolume;
        this.engineBus.connect(this.ctx.destination);

        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = this.sfxVolume;
        this.sfxBus.connect(this.ctx.destination);

        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.value = this.musicVolume;
        this.musicBus.connect(this.ctx.destination);

        this.noiseBuffer = this._createPinkNoiseBuffer(2.5);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    _createPinkNoiseBuffer(seconds) {
      const sr = this.ctx.sampleRate;
      const length = Math.floor(sr * seconds);
      const buffer = this.ctx.createBuffer(1, length, sr);
      const out = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.048;
        b6 = white * 0.115926;
      }
      return buffer;
    }

    setVolumes(engineVol, sfxVol, musicVol) {
      this.engineVolume = Math.max(0, Math.min(1, engineVol));
      this.sfxVolume = Math.max(0, Math.min(1, sfxVol));
      if (musicVol !== undefined) this.musicVolume = Math.max(0, Math.min(1, musicVol));
      if (this.engineBus && this.ctx) {
        this.engineBus.gain.setTargetAtTime(this.enabled ? this.engineVolume : 0, this.ctx.currentTime, 0.05);
      }
      if (this.sfxBus && this.ctx) {
        this.sfxBus.gain.setTargetAtTime(this.enabled ? this.sfxVolume : 0, this.ctx.currentTime, 0.05);
      }
      if (this.musicBus && this.ctx) {
        this.musicBus.gain.setTargetAtTime(this.enabled ? this.musicVolume : 0, this.ctx.currentTime, 0.08);
      }
    }

    startMusic() {
      this.stopMusic();
      if (!this.enabled || this.musicVolume <= 0.01 || !this.init()) return;
      const chordSeq = [
        [220.0, 329.63, 440.0],
        [196.0, 293.66, 392.0],
        [174.61, 261.63, 349.23],
        [196.0, 293.66, 392.0]
      ];
      let step = 0;
      this.musicTimer = setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || this.musicVolume <= 0.01) return;
        const notes = chordSeq[step % chordSeq.length];
        const t = this.ctx.currentTime;
        notes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = idx === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(idx === 0 ? 0.05 : 0.025, t + 0.25);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 1.55);
          osc.connect(gain);
          gain.connect(this.musicBus);
          osc.start(t);
          osc.stop(t + 1.6);
        });
        step++;
      }, 1700);
    }

    stopMusic() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }

    playWaterDrop() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1200, t);
      bp.frequency.exponentialRampToValueAtTime(380, t + 0.55);
      bp.Q.value = 0.9;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.02, t);
      g.gain.linearRampToValueAtTime(0.45, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      src.connect(bp); bp.connect(g); g.connect(this.sfxBus);
      src.start(t); src.stop(t + 0.62);
    }

    setAtcVoice(flag) {
      this.atcVoiceEnabled = !!flag;
      if (!this.atcVoiceEnabled && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    // Authentic VHF Radio Squelch + Aviation Chime before every Tower callout
    playRadioChime(urgent = false) {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;

      // Short VHF radio squelch burst ("kshh")
      const sq = this.ctx.createBufferSource();
      sq.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2100, t);
      bp.Q.setValueAtTime(2.6, t);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.001, t);
      sg.gain.linearRampToValueAtTime(0.18, t + 0.012);
      sg.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      sq.connect(bp);
      bp.connect(sg);
      sg.connect(this.sfxBus);
      sq.start(t);
      sq.stop(t + 0.08);

      // Cockpit chime tone
      if (urgent) {
        this._playNotes([987.77, 783.99, 987.77], 0.08, 0.11, 'sine', 0.13);
      } else {
        this._playNotes([783.99, 1046.5], 0.08, 0.14, 'sine', 0.10);
      }
    }

    speakATC(text, urgent = false) {
      if (!this.enabled) return;
      this.playRadioChime(urgent);
      if (!this.atcVoiceEnabled || !window.speechSynthesis) return;
      try {
        window.speechSynthesis.cancel();
        // Clean emojis/symbols for natural Turkish pronunciation
        const cleanText = String(text)
          .replace(/[⚡⛽🎯✈️🛬🛫💨🌬️🌟📍🎙️]/g, '')
          .replace(/WP-(\d+)/g, 'Rota kapısı $1')
          .replace(/\bIST\b/g, 'İstanbul')
          .replace(/\bSAW\b/g, 'Sabiha Gökçen')
          .replace(/\bADB\b/g, 'İzmir')
          .replace(/\bAYT\b/g, 'Antalya')
          .replace(/\bESB\b/g, 'Ankara')
          .replace(/\bkm\b/gi, 'kilometre')
          .trim();
        const utt = new SpeechSynthesisUtterance(cleanText);
        utt.lang = 'tr-TR';
        if (this.trVoice) utt.voice = this.trVoice;
        utt.rate = 1.03;
        utt.pitch = 0.96;
        utt.volume = Math.min(1, Math.max(0.45, this.sfxVolume));
        // Slight delay so radio chime finishes cleanly first
        setTimeout(() => {
          try { window.speechSynthesis.speak(utt); } catch (_) {}
        }, 160);
      } catch (_) {}
    }

    setEnabled(val) {
      this.enabled = !!val;
      if (!this.enabled) {
        this.stopEngine();
        this.stopMusic();
        if (window.speechSynthesis) {
          try { window.speechSynthesis.cancel(); } catch (_) {}
        }
      }
      this.setVolumes(this.engineVolume, this.sfxVolume);
    }

    toggle() {
      this.setEnabled(!this.enabled);
      if (this.enabled) this.playClick();
      return this.enabled;
    }

    // Realistic Multi-Layer Aircraft Engine Synthesizer
    startEngine(type = 'jet') {
      if (!this.enabled || this.engineVolume <= 0.01 || !this.init()) return;
      if (this.engineNodes && this.engineType === type) return;
      this.stopEngine();
      this.engineType = type;

      const t = this.ctx.currentTime;
      const nodesToStop = [];

      if (type === 'prop' || type === 'turboprop') {
        // Layer 1: Warm deep propeller rumble
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        noise.loop = true;
        const airFilter = this.ctx.createBiquadFilter();
        airFilter.type = 'lowpass';
        airFilter.frequency.setValueAtTime(240, t);
        const airGain = this.ctx.createGain();
        airGain.gain.setValueAtTime(0.24, t);
        noise.connect(airFilter);
        airFilter.connect(airGain);
        airGain.connect(this.engineBus);
        noise.start(t);
        nodesToStop.push(noise);

        // Layer 2: Multi-harmonic piston/blade thrum
        const osc1 = this.ctx.createOscillator();
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(type === 'prop' ? 56 : 84, t);
        const osc2 = this.ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(type === 'prop' ? 112 : 168, t);

        const bodyLP = this.ctx.createBiquadFilter();
        bodyLP.type = 'lowpass';
        bodyLP.frequency.setValueAtTime(210, t);
        const bodyGain = this.ctx.createGain();
        bodyGain.gain.setValueAtTime(0.065, t);

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(type === 'prop' ? 16 : 24, t);
        lfoGain.gain.setValueAtTime(0.032, t);
        lfo.connect(lfoGain);
        lfoGain.connect(bodyGain.gain);

        osc1.connect(bodyLP);
        osc2.connect(bodyLP);
        bodyLP.connect(bodyGain);
        bodyGain.connect(this.engineBus);

        osc1.start(t);
        osc2.start(t);
        lfo.start(t);
        nodesToStop.push(osc1, osc2, lfo);

        this.engineNodes = {
          mode: 'prop', nodesToStop, airFilter, airGain, osc1, osc2, bodyLP, lfo
        };
      } else {
        // JET / SUPERSONIC: 3 realistic layers!
        // Layer 1: Deep low-end jet wash rumble
        const lowNoise = this.ctx.createBufferSource();
        lowNoise.buffer = this.noiseBuffer;
        lowNoise.loop = true;
        const lowLP = this.ctx.createBiquadFilter();
        lowLP.type = 'lowpass';
        lowLP.frequency.setValueAtTime(175, t);
        const lowGain = this.ctx.createGain();
        lowGain.gain.setValueAtTime(0.32, t);
        lowNoise.connect(lowLP);
        lowLP.connect(lowGain);
        lowGain.connect(this.engineBus);
        lowNoise.start(t);
        nodesToStop.push(lowNoise);

        // Layer 2: Mid-high roaring turbine exhaust airflow
        const midNoise = this.ctx.createBufferSource();
        midNoise.buffer = this.noiseBuffer;
        midNoise.loop = true;
        const midBP = this.ctx.createBiquadFilter();
        midBP.type = 'bandpass';
        midBP.frequency.setValueAtTime(type === 'supersonic' ? 620 : 480, t);
        midBP.Q.setValueAtTime(0.75, t);
        const midGain = this.ctx.createGain();
        midGain.gain.setValueAtTime(0.22, t);
        midNoise.connect(midBP);
        midBP.connect(midGain);
        midGain.connect(this.engineBus);
        midNoise.start(t);
        nodesToStop.push(midNoise);

        // Layer 3: Subtle authentic compressor turbine whine
        const whine1 = this.ctx.createOscillator();
        whine1.type = 'sine';
        whine1.frequency.setValueAtTime(type === 'supersonic' ? 680 : 520, t);
        const whine2 = this.ctx.createOscillator();
        whine2.type = 'sine';
        whine2.frequency.setValueAtTime(type === 'supersonic' ? 1360 : 1040, t);
        const whineGain = this.ctx.createGain();
        whineGain.gain.setValueAtTime(0.011, t);

        whine1.connect(whineGain);
        whine2.connect(whineGain);
        whineGain.connect(this.engineBus);
        whine1.start(t);
        whine2.start(t);
        nodesToStop.push(whine1, whine2);

        this.engineNodes = {
          mode: 'jet', nodesToStop, lowLP, lowGain, midBP, midGain, whine1, whine2, whineGain
        };
      }
    }

    updateEngine(throttleRatio) {
      if (!this.engineNodes || !this.ctx || !this.enabled) return;
      const r = Math.max(0.15, Math.min(1.15, throttleRatio));
      const t = this.ctx.currentTime;
      const n = this.engineNodes;

      if (n.mode === 'prop') {
        const base = this.engineType === 'prop' ? 48 : 74;
        n.airFilter.frequency.setTargetAtTime(160 + r * 260, t, 0.14);
        n.airGain.gain.setTargetAtTime(0.16 + r * 0.18, t, 0.14);
        n.osc1.frequency.setTargetAtTime(base + r * 36, t, 0.14);
        n.osc2.frequency.setTargetAtTime((base + r * 36) * 2, t, 0.14);
        n.lfo.frequency.setTargetAtTime((this.engineType === 'prop' ? 12 : 18) + r * 14, t, 0.14);
      } else {
        const isSuper = this.engineType === 'supersonic';
        n.lowLP.frequency.setTargetAtTime(125 + r * 150, t, 0.14);
        n.lowGain.gain.setTargetAtTime(0.22 + r * 0.24, t, 0.14);
        n.midBP.frequency.setTargetAtTime((isSuper ? 440 : 340) + r * 680, t, 0.14);
        n.midGain.gain.setTargetAtTime(0.14 + r * 0.22, t, 0.14);
        const wf = (isSuper ? 560 : 420) + r * 420;
        n.whine1.frequency.setTargetAtTime(wf, t, 0.16);
        n.whine2.frequency.setTargetAtTime(wf * 2, t, 0.16);
        n.whineGain.gain.setTargetAtTime(0.007 + r * 0.011, t, 0.16);
      }
    }

    stopEngine() {
      if (!this.engineNodes) return;
      (this.engineNodes.nodesToStop || []).forEach((node) => {
        try { node.stop(); } catch (_) {}
      });
      this.engineNodes = null;
    }

    playClick() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1050, t);
      osc.frequency.exponentialRampToValueAtTime(320, t + 0.032);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.036);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.04);
    }

    playRadarLock() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const now = performance.now();
      if (now - this.lastLockTime < 900) return;
      this.lastLockTime = now;
      this._playNotes([1046.5, 1567.98], 0.055, 0.08, 'sine', 0.09);
    }

    playMissile() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;

      // Sharp ignition pop
      const pop = this.ctx.createOscillator();
      const popG = this.ctx.createGain();
      pop.type = 'triangle';
      pop.frequency.setValueAtTime(420, t);
      pop.frequency.exponentialRampToValueAtTime(70, t + 0.06);
      popG.gain.setValueAtTime(0.24, t);
      popG.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
      pop.connect(popG);
      popG.connect(this.sfxBus);
      pop.start(t);
      pop.stop(t + 0.07);

      // Sweeping rocket motor roar
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.3;
      filter.frequency.setValueAtTime(2400, t);
      filter.frequency.exponentialRampToValueAtTime(320, t + 0.36);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.02, t);
      gain.gain.linearRampToValueAtTime(0.42, t + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      src.start(t);
      src.stop(t + 0.4);
    }

    playExplosion() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;

      // Debris & blast roar
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, t);
      filter.frequency.exponentialRampToValueAtTime(55, t + 0.62);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.65, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      src.start(t);
      src.stop(t + 0.68);

      // Deep shockwave sub-boom
      const sub = this.ctx.createOscillator();
      const subG = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(125, t);
      sub.frequency.exponentialRampToValueAtTime(28, t + 0.44);
      subG.gain.setValueAtTime(0.36, t);
      subG.gain.exponentialRampToValueAtTime(0.001, t + 0.46);
      sub.connect(subG);
      subG.connect(this.sfxBus);
      sub.start(t);
      sub.stop(t + 0.48);
    }

    playThunder() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const now = performance.now();
      if (now - this.lastThunderTime < 2800) return;
      this.lastThunderTime = now;

      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, t);
      filter.frequency.exponentialRampToValueAtTime(48, t + 1.15);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.55, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      src.start(t);
      src.stop(t + 1.25);
    }

    playWaypoint() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([587.33, 880], 0.075, 0.14, 'triangle', 0.12);
    }

    playFuelPickup() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 659.25, 1046.5], 0.055, 0.11, 'sine', 0.13);
    }

    playRefuelComplete() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 659.25, 783.99, 1046.5], 0.07, 0.18, 'triangle', 0.14);
    }

    playLowFuelAlarm() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const now = performance.now();
      if (now - this.lastAlarmTime < 2800) return;
      this.lastAlarmTime = now;
      this._playNotes([880, 660], 0.13, 0.10, 'sine', 0.11);
    }

    playCorrect() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 659.25, 783.99], 0.075, 0.18, 'triangle', 0.14);
    }

    playWrong() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([311.13, 233.08], 0.13, 0.18, 'triangle', 0.12);
    }

    playBadgeUnlock() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([587.33, 739.99, 880, 1174.66], 0.08, 0.22, 'triangle', 0.15);
    }

    playEngineFail() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this.stopEngine();
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.85);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, t);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.88);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.9);
    }

    playLandingVictory() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;
      // Tire touchdown chirp
      const chirp = this.ctx.createOscillator();
      const cg = this.ctx.createGain();
      chirp.type = 'sine';
      chirp.frequency.setValueAtTime(1400, t);
      chirp.frequency.exponentialRampToValueAtTime(520, t + 0.07);
      cg.gain.setValueAtTime(0.12, t);
      cg.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      chirp.connect(cg);
      cg.connect(this.sfxBus);
      chirp.start(t);
      chirp.stop(t + 0.09);

      // Fanfare
      setTimeout(() => {
        this._playNotes([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.09, 0.25, 'triangle', 0.14);
      }, 110);
    }

    _playNotes(freqs, step, dur, type, vol) {
      const t = this.ctx.currentTime;
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        const start = t + idx * step;
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(vol, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(this.sfxBus);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
    }
  }

  window.flightAudio = new FlightAudio();

  const unlock = () => {
    if (window.flightAudio.enabled) {
      window.flightAudio.init();
      window.flightAudio.unlockSpeech();
    }
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('touchstart', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });
})();
