/**
 * Pure Web Audio API Beatbox, Lo-Fi, 808 & 8-Bit synthesizer with master compressor
 * and live AnalyserNode for the mini OP-1 waveform visualizer.
 */

export const KITS = {
  beatbox: {
    label: "Beatbox",
    defaultBpm: 105,
    pads: [
      { id: 0, key: "1", syllable: "B", name: "Boots Kick", color: "#ff4f44" },
      { id: 1, key: "2", syllable: "Ksh", name: "Rim Snare", color: "#ff8c26" },
      { id: 2, key: "3", syllable: "Ts", name: "Crisp Hat", color: "#22c58b" },
      { id: 3, key: "4", syllable: "Pff", name: "Lip Snare", color: "#3b82f6" },
      { id: 4, key: "Q", syllable: "Sub", name: "Throat 808", color: "#ff4f44" },
      { id: 5, key: "W", syllable: "Wicka", name: "Scratch", color: "#f59e0b" },
      { id: 6, key: "E", syllable: "Pop", name: "Mouth Pop", color: "#06b6d4" },
      { id: 7, key: "R", syllable: "Roll", name: "Hat Roll", color: "#10b981" },
      { id: 8, key: "A", syllable: "Hey!", name: "Vocal Stab", color: "#ec4899" },
      { id: 9, key: "S", syllable: "Bzz", name: "Bass Growl", color: "#8b5cf6" },
      { id: 10, key: "D", syllable: "Drop", name: "Laser", color: "#6366f1" },
      { id: 11, key: "F", syllable: "Clap", name: "Crisp Clap", color: "#f97316" },
    ],
    presets: [
      {
        0: [0, 6, 8, 10],
        1: [4, 12],
        2: [2, 6, 10, 14],
        3: [15],
        8: [0],
      },
      {
        0: [0, 3, 8, 11],
        1: [4, 12],
        2: [0, 2, 4, 6, 8, 10, 12, 14],
        6: [7],
        9: [14],
      },
      {
        0: [0, 10],
        3: [4, 12],
        2: [2, 6, 10, 14],
        5: [13, 15],
        11: [4, 12],
        4: [0, 8],
      },
    ],
  },
  lofi: {
    label: "Lo-Fi",
    defaultBpm: 84,
    pads: [
      { id: 0, key: "1", syllable: "Kick", name: "Tape Kick", color: "#ff6b6b" },
      { id: 1, key: "2", syllable: "Snr", name: "Brush Snare", color: "#f59e0b" },
      { id: 2, key: "3", syllable: "Hat", name: "Dusty Hat", color: "#10b981" },
      { id: 3, key: "4", syllable: "Rim", name: "Wood Rim", color: "#3b82f6" },
      { id: 4, key: "Q", syllable: "Fm7", name: "Warm Chord", color: "#a855f7" },
      { id: 5, key: "W", syllable: "Bb9", name: "Rhodes II", color: "#ec4899" },
      { id: 6, key: "E", syllable: "Ebm7", name: "Rhodes III", color: "#06b6d4" },
      { id: 7, key: "R", syllable: "Ab13", name: "Rhodes IV", color: "#14b8a6" },
      { id: 8, key: "A", syllable: "Bass", name: "Sub Warm", color: "#ef4444" },
      { id: 9, key: "S", syllable: "Bell", name: "Vibe Bell", color: "#eab308" },
      { id: 10, key: "D", syllable: "Vinyl", name: "Tape Snap", color: "#6366f1" },
      { id: 11, key: "F", syllable: "Shk", name: "Shaker", color: "#f97316" },
    ],
    presets: [
      {
        0: [0, 7, 10],
        1: [4, 12],
        2: [0, 2, 4, 6, 8, 10, 12, 14],
        4: [0],
        5: [8],
      },
      {
        0: [0, 6, 11],
        3: [4, 12],
        11: [2, 6, 10, 14],
        6: [0],
        7: [8],
        9: [14],
      },
      {
        0: [0, 8],
        1: [4, 12],
        2: [2, 6, 10, 14],
        4: [0],
        5: [6],
        8: [0, 8],
      },
    ],
  },
  808: {
    label: "808",
    defaultBpm: 132,
    pads: [
      { id: 0, key: "1", syllable: "808", name: "Deep Boom", color: "#ff3b30" },
      { id: 1, key: "2", syllable: "Snr", name: "Trap Snare", color: "#ff9500" },
      { id: 2, key: "3", syllable: "Clp", name: "Crisp Clap", color: "#ff2d55" },
      { id: 3, key: "4", syllable: "Hat", name: "Tight Hat", color: "#34c759" },
      { id: 4, key: "Q", syllable: "SubC", name: "808 Slide", color: "#af52de" },
      { id: 5, key: "W", syllable: "SubF", name: "808 Fifth", color: "#5856d6" },
      { id: 6, key: "E", syllable: "Roll", name: "Triplet Hat", color: "#00c7be" },
      { id: 7, key: "R", syllable: "OHat", name: "Open Hat", color: "#32ade6" },
      { id: 8, key: "A", syllable: "Cow", name: "808 Cowbell", color: "#ffcc00" },
      { id: 9, key: "S", syllable: "Zap", name: "808 Tom", color: "#ff6482" },
      { id: 10, key: "D", syllable: "Brs", name: "Brass Hit", color: "#ff7a00" },
      { id: 11, key: "F", syllable: "Rim", name: "Hard Rim", color: "#30b0c7" },
    ],
    presets: [
      {
        0: [0, 6, 10],
        2: [4, 12],
        3: [0, 2, 4, 6, 8, 10, 12, 14],
        6: [7, 15],
        8: [3, 11],
      },
      {
        0: [0, 3, 10],
        1: [4, 12],
        3: [0, 2, 4, 6, 8, 10, 12, 14],
        4: [0],
        5: [10],
        7: [14],
      },
      {
        0: [0, 8],
        2: [4, 12],
        1: [4, 12],
        3: [0, 2, 4, 6, 8, 10, 12, 14],
        10: [0],
        11: [15],
      },
    ],
  },
  "8bit": {
    label: "8-Bit",
    defaultBpm: 120,
    pads: [
      { id: 0, key: "1", syllable: "Kick", name: "Chip Kick", color: "#ff4757" },
      { id: 1, key: "2", syllable: "Snr", name: "Noise Snare", color: "#ffa502" },
      { id: 2, key: "3", syllable: "Tic", name: "Chip Hat", color: "#2ed573" },
      { id: 3, key: "4", syllable: "Clp", name: "Bit Clap", color: "#1e90ff" },
      { id: 4, key: "Q", syllable: "C5", name: "Arp Note 1", color: "#ff6b81" },
      { id: 5, key: "W", syllable: "E5", name: "Arp Note 2", color: "#eccc68" },
      { id: 6, key: "E", syllable: "G5", name: "Arp Note 3", color: "#7bed9f" },
      { id: 7, key: "R", syllable: "B5", name: "Arp Note 4", color: "#70a1ff" },
      { id: 8, key: "A", syllable: "Coin", name: "Power Coin", color: "#ffd32a" },
      { id: 9, key: "S", syllable: "Jump", name: "Jump Blip", color: "#ff4d6d" },
      { id: 10, key: "D", syllable: "Pew", name: "Laser Pew", color: "#9b5de5" },
      { id: 11, key: "F", syllable: "Bass", name: "Sq Bass", color: "#00bbf9" },
    ],
    presets: [
      {
        0: [0, 8],
        1: [4, 12],
        2: [2, 6, 10, 14],
        4: [0, 6],
        5: [2, 10],
        6: [4, 12],
        11: [0, 3, 8, 11],
      },
      {
        0: [0, 6, 8, 14],
        1: [4, 12],
        2: [0, 2, 4, 6, 8, 10, 12, 14],
        8: [0],
        9: [12],
        10: [15],
      },
      {
        0: [0, 4, 8, 12],
        3: [4, 12],
        2: [2, 6, 10, 14],
        7: [0, 8],
        5: [4, 12],
        11: [2, 6, 10, 14],
      },
    ],
  },
};

export class BeatboxSynth {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.analyser = null;
    this.noiseBuffer = null;
    this.muted = false;
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 18;
      comp.ratio.value = 5;
      comp.attack.value = 0.003;
      comp.release.value = 0.16;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.88;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;

      comp.connect(this.master);
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      this.inputNode = comp;

      // Shared 1-second white noise buffer
      const len = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.88, this.ctx.currentTime, 0.015);
    }
  }

  get currentTime() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  playPad(kitId, padId, when = null) {
    const c = this.ensureContext();
    if (!c) return;
    const t = when ?? c.currentTime;

    if (kitId === "beatbox") this.triggerBeatbox(c, padId, t);
    else if (kitId === "lofi") this.triggerLofi(c, padId, t);
    else if (kitId === "808") this.trigger808(c, padId, t);
    else this.trigger8Bit(c, padId, t);
  }

  oscBurst(c, t, type, f0, f1, dur, vol = 0.4) {
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.inputNode);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  noiseHit(c, t, filterType, freq0, freq1, q, dur, vol = 0.35) {
    const src = c.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = c.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq0, t);
    if (freq1 !== freq0) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(80, freq1), t + dur);
    }
    filter.Q.value = q;

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.inputNode);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  playChord(c, t, freqs, type, cutoff, dur, vol = 0.16) {
    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, t);
    filter.frequency.exponentialRampToValueAtTime(cutoff * 0.45, t + dur);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    filter.connect(g);
    g.connect(this.inputNode);

    for (const f of freqs) {
      const osc = c.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(f, t);
      osc.detune.value = (Math.random() - 0.5) * 12;
      osc.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    }
  }

  triggerBeatbox(c, padId, t) {
    switch (padId) {
      case 0: // B (Boots Kick)
        this.oscBurst(c, t, "sine", 165, 44, 0.2, 0.78);
        this.noiseHit(c, t, "lowpass", 620, 260, 1.2, 0.035, 0.35);
        break;
      case 1: // Ksh (Rim Snare)
        this.oscBurst(c, t, "triangle", 240, 120, 0.09, 0.38);
        this.noiseHit(c, t, "bandpass", 2800, 1900, 1.6, 0.14, 0.46);
        break;
      case 2: // Ts (Crisp Hat)
        this.noiseHit(c, t, "highpass", 6800, 7400, 1.0, 0.055, 0.32);
        break;
      case 3: // Pff (Lip Snare)
        this.oscBurst(c, t, "sine", 320, 95, 0.06, 0.36);
        this.noiseHit(c, t, "bandpass", 1500, 950, 2.2, 0.16, 0.44);
        break;
      case 4: // Sub (Throat 808)
        this.oscBurst(c, t, "sine", 110, 48, 0.42, 0.74);
        this.oscBurst(c, t, "triangle", 110, 55, 0.25, 0.2);
        break;
      case 5: // Wicka (Scratch)
        this.noiseHit(c, t, "bandpass", 950, 2900, 3.8, 0.075, 0.38);
        this.noiseHit(c, t + 0.075, "bandpass", 2800, 780, 3.8, 0.085, 0.36);
        break;
      case 6: // Pop (Mouth Pop)
        this.oscBurst(c, t, "sine", 340, 940, 0.06, 0.44);
        break;
      case 7: // Roll (Hat Roll)
        this.noiseHit(c, t, "highpass", 7200, 7200, 1.0, 0.04, 0.28);
        this.noiseHit(c, t + 0.055, "highpass", 7800, 7800, 1.0, 0.04, 0.24);
        this.noiseHit(c, t + 0.11, "highpass", 8200, 8200, 1.0, 0.05, 0.28);
        break;
      case 8: { // Hey! (Vocal Formant Stab)
        const osc = c.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(295, t);
        osc.frequency.exponentialRampToValueAtTime(340, t + 0.08);
        osc.frequency.exponentialRampToValueAtTime(240, t + 0.24);

        const f1 = c.createBiquadFilter();
        f1.type = "bandpass";
        f1.frequency.setValueAtTime(750, t);
        f1.Q.value = 3.5;

        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.45, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);

        osc.connect(f1);
        f1.connect(g);
        g.connect(this.inputNode);
        osc.start(t);
        osc.stop(t + 0.27);
        break;
      }
      case 9: // Bzz (Throat Bass Growl)
        this.oscBurst(c, t, "sawtooth", 86, 78, 0.28, 0.34);
        this.noiseHit(c, t, "bandpass", 650, 480, 3.0, 0.24, 0.18);
        break;
      case 10: // Drop (Laser)
        this.oscBurst(c, t, "sawtooth", 920, 95, 0.24, 0.34);
        break;
      case 11: // Clap
        this.noiseHit(c, t, "bandpass", 1750, 1750, 1.3, 0.03, 0.36);
        this.noiseHit(c, t + 0.016, "bandpass", 1850, 1850, 1.3, 0.03, 0.34);
        this.noiseHit(c, t + 0.032, "bandpass", 1650, 1300, 1.1, 0.14, 0.42);
        break;
    }
  }

  triggerLofi(c, padId, t) {
    switch (padId) {
      case 0: this.oscBurst(c, t, "sine", 125, 48, 0.24, 0.72); break;
      case 1: this.noiseHit(c, t, "bandpass", 1350, 950, 1.2, 0.14, 0.35); this.oscBurst(c, t, "triangle", 190, 130, 0.08, 0.22); break;
      case 2: this.noiseHit(c, t, "bandpass", 5200, 4600, 1.4, 0.05, 0.24); break;
      case 3: this.oscBurst(c, t, "triangle", 620, 480, 0.045, 0.35); break;
      case 4: this.playChord(c, t, [174.6, 207.65, 261.63, 311.13], "triangle", 1400, 0.62, 0.2); break;
      case 5: this.playChord(c, t, [233.08, 293.66, 349.23, 415.3], "triangle", 1500, 0.62, 0.2); break;
      case 6: this.playChord(c, t, [155.56, 185.0, 233.08, 277.18], "triangle", 1350, 0.62, 0.2); break;
      case 7: this.playChord(c, t, [207.65, 261.63, 311.13, 349.23], "triangle", 1550, 0.62, 0.2); break;
      case 8: this.oscBurst(c, t, "triangle", 87.3, 87.3, 0.35, 0.45); break;
      case 9: this.oscBurst(c, t, "sine", 698.46, 698.46, 0.45, 0.24); break;
      case 10: this.noiseHit(c, t, "bandpass", 3400, 1800, 2.5, 0.025, 0.22); break;
      case 11: this.noiseHit(c, t, "highpass", 4200, 4600, 1.1, 0.06, 0.2); break;
    }
  }

  trigger808(c, padId, t) {
    switch (padId) {
      case 0: this.oscBurst(c, t, "sine", 140, 40, 0.52, 0.85); break;
      case 1: this.oscBurst(c, t, "triangle", 220, 125, 0.1, 0.42); this.noiseHit(c, t, "highpass", 1800, 1600, 0.9, 0.16, 0.42); break;
      case 2: this.noiseHit(c, t, "bandpass", 1850, 1450, 1.2, 0.15, 0.46); break;
      case 3: this.noiseHit(c, t, "highpass", 7800, 7800, 1.0, 0.045, 0.28); break;
      case 4: this.oscBurst(c, t, "sine", 78, 52, 0.58, 0.8); break;
      case 5: this.oscBurst(c, t, "sine", 65.4, 77.8, 0.5, 0.78); break;
      case 6:
        this.noiseHit(c, t, "highpass", 8200, 8200, 1.0, 0.035, 0.26);
        this.noiseHit(c, t + 0.05, "highpass", 8200, 8200, 1.0, 0.035, 0.24);
        this.noiseHit(c, t + 0.1, "highpass", 8200, 8200, 1.0, 0.035, 0.26);
        break;
      case 7: this.noiseHit(c, t, "highpass", 6500, 6200, 0.9, 0.26, 0.3); break;
      case 8: this.oscBurst(c, t, "square", 540, 540, 0.18, 0.18); this.oscBurst(c, t, "square", 805, 805, 0.18, 0.16); break;
      case 9: this.oscBurst(c, t, "sine", 240, 92, 0.22, 0.55); break;
      case 10: this.playChord(c, t, [130.8, 196.0, 261.6], "sawtooth", 1800, 0.34, 0.2); break;
      case 11: this.oscBurst(c, t, "triangle", 980, 620, 0.04, 0.4); break;
    }
  }

  trigger8Bit(c, padId, t) {
    switch (padId) {
      case 0: this.oscBurst(c, t, "square", 210, 48, 0.14, 0.35); break;
      case 1: this.noiseHit(c, t, "bandpass", 2400, 900, 1.2, 0.12, 0.34); break;
      case 2: this.noiseHit(c, t, "highpass", 7500, 7500, 1.0, 0.035, 0.24); break;
      case 3: this.noiseHit(c, t, "bandpass", 1900, 1400, 1.0, 0.11, 0.34); break;
      case 4: this.oscBurst(c, t, "square", 523.25, 523.25, 0.16, 0.22); break;
      case 5: this.oscBurst(c, t, "square", 659.25, 659.25, 0.16, 0.22); break;
      case 6: this.oscBurst(c, t, "square", 783.99, 783.99, 0.16, 0.22); break;
      case 7: this.oscBurst(c, t, "square", 987.77, 987.77, 0.16, 0.22); break;
      case 8:
        this.oscBurst(c, t, "square", 987.77, 987.77, 0.07, 0.22);
        this.oscBurst(c, t + 0.065, "square", 1318.5, 1318.5, 0.22, 0.22);
        break;
      case 9: this.oscBurst(c, t, "square", 260, 740, 0.14, 0.24); break;
      case 10: this.oscBurst(c, t, "sawtooth", 1100, 180, 0.16, 0.24); break;
      case 11: this.oscBurst(c, t, "square", 130.81, 130.81, 0.2, 0.26); break;
    }
  }
}
