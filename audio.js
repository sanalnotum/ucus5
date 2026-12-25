(function () {
  class FlightAudio {
    constructor() {
      this.ctx = null;
      this.engineBus = null;
      this.sfxBus = null;
      this.enabled = true;
      this.engineVolume = 0.55;
      this.sfxVolume = 0.85;
      this.atcVoiceEnabled = false;
      this.noiseBuffer = null;
      this.engineNodes = null;
      this.engineType = 'jet';
      this.lastAlarmTime = 0;
      this.lastThunderTime = 0;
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

        this.noiseBuffer = this._createPinkNoiseBuffer(2.0);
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
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      }
      return buffer;
    }

    setVolumes(engineVol, sfxVol) {
      this.engineVolume = Math.max(0, Math.min(1, engineVol));
      this.sfxVolume = Math.max(0, Math.min(1, sfxVol));
      if (this.engineBus && this.ctx) {
        this.engineBus.gain.setTargetAtTime(this.enabled ? this.engineVolume : 0, this.ctx.currentTime, 0.05);
      }
      if (this.sfxBus && this.ctx) {
        this.sfxBus.gain.setTargetAtTime(this.enabled ? this.sfxVolume : 0, this.ctx.currentTime, 0.05);
      }
    }

    setAtcVoice(flag) {
      this.atcVoiceEnabled = !!flag;
      if (!this.atcVoiceEnabled && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    speakATC(text) {
      if (!this.enabled || !this.atcVoiceEnabled || !window.speechSynthesis) return;
      try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = 'tr-TR';
        utt.rate = 1.04;
        utt.pitch = 0.96;
        utt.volume = Math.min(1, this.sfxVolume);
        window.speechSynthesis.speak(utt);
      } catch (_) {}
    }

    setEnabled(val) {
      this.enabled = !!val;
      if (!this.enabled) {
        this.stopEngine();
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

    startEngine(type = 'jet') {
      if (!this.enabled || this.engineVolume <= 0.01 || !this.init()) return;
      if (this.engineNodes && this.engineType === type) return;
      this.stopEngine();
      this.engineType = type;

      const t = this.ctx.currentTime;
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      const noiseGain = this.ctx.createGain();
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      let lfo = null;
      let lfoGain = null;

      if (type === 'prop' || type === 'turboprop') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(220, t);
        filter.Q.setValueAtTime(1.4, t);
        noiseGain.gain.setValueAtTime(0.22, t);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(type === 'prop' ? 62 : 92, t);
        oscGain.gain.setValueAtTime(0.055, t);

        lfo = this.ctx.createOscillator();
        lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(type === 'prop' ? 14 : 21, t);
        lfoGain.gain.setValueAtTime(0.032, t);
        lfo.connect(lfoGain);
        lfoGain.connect(oscGain.gain);
        lfo.start(t);
      } else {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(type === 'supersonic' ? 420 : 300, t);
        filter.Q.setValueAtTime(0.85, t);
        noiseGain.gain.setValueAtTime(0.26, t);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(type === 'supersonic' ? 360 : 240, t);
        oscGain.gain.setValueAtTime(0.022, t);
      }

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.engineBus);

      osc.connect(oscGain);
      oscGain.connect(this.engineBus);

      noise.start(t);
      osc.start(t);

      this.engineNodes = { noise, filter, noiseGain, osc, oscGain, lfo, lfoGain };
    }

    updateEngine(throttleRatio) {
      if (!this.engineNodes || !this.ctx || !this.enabled) return;
      const r = Math.max(0.1, Math.min(1.2, throttleRatio));
      const t = this.ctx.currentTime;
      const n = this.engineNodes;

      if (this.engineType === 'prop' || this.engineType === 'turboprop') {
        n.filter.frequency.setTargetAtTime(160 + r * 240, t, 0.12);
        n.osc.frequency.setTargetAtTime((this.engineType === 'prop' ? 54 : 80) + r * 42, t, 0.12);
        if (n.lfo) n.lfo.frequency.setTargetAtTime((this.engineType === 'prop' ? 11 : 17) + r * 14, t, 0.12);
        n.noiseGain.gain.setTargetAtTime(0.14 + r * 0.16, t, 0.12);
      } else {
        const baseF = this.engineType === 'supersonic' ? 340 : 220;
        n.filter.frequency.setTargetAtTime(baseF + r * 460, t, 0.12);
        n.osc.frequency.setTargetAtTime((this.engineType === 'supersonic' ? 280 : 190) + r * 240, t, 0.12);
        n.noiseGain.gain.setTargetAtTime(0.16 + r * 0.24, t, 0.12);
      }
    }

    stopEngine() {
      if (!this.engineNodes) return;
      const n = this.engineNodes;
      try { n.noise.stop(); } catch (_) {}
      try { n.osc.stop(); } catch (_) {}
      if (n.lfo) { try { n.lfo.stop(); } catch (_) {} }
      this.engineNodes = null;
    }

    playClick() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, t);
      osc.frequency.exponentialRampToValueAtTime(280, t + 0.032);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.04);
    }

    playRadarLock() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([920, 1380], 0.06, 0.07, 'sine', 0.08);
    }

    playMissile() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.6;
      filter.frequency.setValueAtTime(1750, t);
      filter.frequency.exponentialRampToValueAtTime(260, t + 0.28);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, t);
      gain.gain.linearRampToValueAtTime(0.35, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.30);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      src.start(t);
      src.stop(t + 0.32);
    }

    playExplosion() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, t);
      filter.frequency.exponentialRampToValueAtTime(65, t + 0.48);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.55, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.50);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      src.start(t);
      src.stop(t + 0.52);

      const sub = this.ctx.createOscillator();
      const subG = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(115, t);
      sub.frequency.exponentialRampToValueAtTime(34, t + 0.36);
      subG.gain.setValueAtTime(0.28, t);
      subG.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      sub.connect(subG);
      subG.connect(this.sfxBus);
      sub.start(t);
      sub.stop(t + 0.4);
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
      filter.frequency.setValueAtTime(260, t);
      filter.frequency.exponentialRampToValueAtTime(55, t + 0.9);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.45, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.95);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      src.start(t);
      src.stop(t + 1.0);
    }

    playWaypoint() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 783.99], 0.08, 0.14, 'triangle', 0.12);
    }

    playFuelPickup() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([493.88, 659.25, 987.77], 0.06, 0.11, 'sine', 0.12);
    }

    playRefuelComplete() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 659.25, 783.99, 1046.5], 0.07, 0.18, 'triangle', 0.13);
    }

    playLowFuelAlarm() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      const now = performance.now();
      if (now - this.lastAlarmTime < 2400) return;
      this.lastAlarmTime = now;
      this._playNotes([880, 880], 0.14, 0.09, 'sine', 0.11);
    }

    playCorrect() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 659.25, 783.99], 0.075, 0.18, 'triangle', 0.13);
    }

    playWrong() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([311.13, 233.08], 0.13, 0.18, 'triangle', 0.12);
    }

    playBadgeUnlock() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([587.33, 739.99, 880, 1174.66], 0.08, 0.22, 'triangle', 0.14);
    }

    playEngineFail() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this.stopEngine();
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.75);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.78);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.8);
    }

    playLandingVictory() {
      if (!this.enabled || this.sfxVolume <= 0.01 || !this.init()) return;
      this._playNotes([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.09, 0.24, 'triangle', 0.14);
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
    if (window.flightAudio.enabled) window.flightAudio.init();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('touchstart', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });
})();
