import { KITS, BeatboxSynth } from "./synth.js";

const appEl = document.getElementById("app");
const padGridEl = document.getElementById("pad-grid");
const stepLedsEl = document.getElementById("step-leds");
const vizCanvas = document.getElementById("viz-canvas");
const vizCtx = vizCanvas.getContext("2d");

const tlClose = document.getElementById("tl-close");
const tlMin = document.getElementById("tl-min");
const tlZoom = document.getElementById("tl-zoom");
const btnMute = document.getElementById("btn-mute");

const kitPills = Array.from(document.querySelectorAll(".kit-pill"));
const btnPlay = document.getElementById("btn-play");
const btnRec = document.getElementById("btn-rec");
const btnUndo = document.getElementById("btn-undo");
const btnBeat = document.getElementById("btn-beat");
const btnBpmDown = document.getElementById("btn-bpm-down");
const btnBpmUp = document.getElementById("btn-bpm-up");
const bpmValEl = document.getElementById("bpm-val");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

const synth = new BeatboxSynth();

const state = {
  kitId: "beatbox",
  bpm: 105,
  playing: false,
  recording: false,
  muted: false,
  presetIdx: -1,
  currentStep: -1,
  nextNoteTime: 0,
  schedulerTimer: null,
  // pattern[step] = Set<padId>
  pattern: Array.from({ length: 16 }, () => new Set()),
  // undoStack holds recorded actions { step, padId } or snapshots
  undoLayers: [],
  activeLayer: null,
  lastUndoTapMs: 0,
};

let padEls = [];
let ledEls = [];
let keyMap = new Map();

function buildStepLeds() {
  stepLedsEl.innerHTML = "";
  ledEls = [];
  for (let i = 0; i < 16; i++) {
    const d = document.createElement("div");
    d.className = "step-led" + (i % 4 === 0 ? " is-beat" : "");
    stepLedsEl.appendChild(d);
    ledEls.push(d);
  }
}

function updateLedNotes() {
  for (let i = 0; i < 16; i++) {
    ledEls[i]?.classList.toggle("is-has-note", state.pattern[i].size > 0);
  }
}

function flashPad(padId) {
  const el = padEls[padId];
  if (!el) return;
  el.classList.add("is-hit");
  clearTimeout(el._hitTimer);
  el._hitTimer = setTimeout(() => el.classList.remove("is-hit"), 120);
}

function triggerPadLive(padId) {
  synth.playPad(state.kitId, padId);
  flashPad(padId);

  if (state.recording && state.playing) {
    const step = state.currentStep >= 0 ? state.currentStep : 0;
    state.pattern[step].add(padId);
    if (!state.activeLayer) state.activeLayer = [];
    state.activeLayer.push({ step, padId });
    updateLedNotes();
  }
}

function buildPadGrid() {
  const kit = KITS[state.kitId];
  padGridEl.innerHTML = "";
  padEls = [];
  keyMap.clear();

  for (const pad of kit.pads) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pad";
    btn.style.setProperty("--pad-color", pad.color);
    btn.innerHTML = `
      <div class="pad-top">
        <span class="pad-led"></span>
        <span class="pad-key">${pad.key}</span>
      </div>
      <div class="pad-bottom">
        <span class="pad-syllable">${pad.syllable}</span>
        <span class="pad-name">${pad.name}</span>
      </div>
    `;

    // Use pointerdown with touch-action: none so multi-touch chords work with zero lag
    btn.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      triggerPadLive(pad.id);
    });

    padGridEl.appendChild(btn);
    padEls[pad.id] = btn;
    keyMap.set(pad.key.toLowerCase(), pad.id);
  }
}

function getStepDurationSec() {
  return 60 / state.bpm / 4; // 16th-note step
}

function scheduleStep(step, time) {
  const pads = state.pattern[step];
  if (pads && pads.size > 0) {
    for (const padId of pads) {
      synth.playPad(state.kitId, padId, time);
      const delayMs = Math.max(0, (time - synth.currentTime) * 1000);
      setTimeout(() => {
        if (state.playing) flashPad(padId);
      }, delayMs);
    }
  }

  const uiDelay = Math.max(0, (time - synth.currentTime) * 1000);
  setTimeout(() => {
    if (!state.playing) return;
    ledEls.forEach((el, idx) => el.classList.toggle("is-now", idx === step));
  }, uiDelay);
}

function lookaheadScheduler() {
  if (!state.playing) return;
  const lookaheadSec = 0.1;
  while (state.nextNoteTime < synth.currentTime + lookaheadSec) {
    state.currentStep = (state.currentStep + 1) % 16;
    scheduleStep(state.currentStep, state.nextNoteTime);
    state.nextNoteTime += getStepDurationSec();
  }
}

function startPlayback() {
  const c = synth.ensureContext();
  if (!c) return;
  state.playing = true;
  state.currentStep = -1;
  state.nextNoteTime = c.currentTime + 0.03;
  clearInterval(state.schedulerTimer);
  state.schedulerTimer = setInterval(lookaheadScheduler, 25);
  btnPlay.classList.add("is-playing");
  btnPlay.textContent = "⏹";
}

function stopPlayback() {
  state.playing = false;
  state.recording = false;
  clearInterval(state.schedulerTimer);
  state.schedulerTimer = null;
  state.currentStep = -1;
  btnPlay.classList.remove("is-playing");
  btnPlay.textContent = "▶";
  btnRec.classList.remove("is-recording");
  ledEls.forEach((el) => el.classList.remove("is-now"));
}

function clearPattern() {
  state.pattern.forEach((s) => s.clear());
  state.undoLayers = [];
  state.activeLayer = null;
  state.presetIdx = -1;
  updateLedNotes();
}

function toggleRec() {
  if (!state.playing) startPlayback();
  state.recording = !state.recording;
  if (state.recording) {
    state.activeLayer = [];
  } else if (state.activeLayer && state.activeLayer.length > 0) {
    state.undoLayers.push(state.activeLayer);
    state.activeLayer = null;
  }
  btnRec.classList.toggle("is-recording", state.recording);
}

function loadNextPreset() {
  const kit = KITS[state.kitId];
  state.presetIdx = (state.presetIdx + 1) % kit.presets.length;
  const preset = kit.presets[state.presetIdx];

  state.pattern.forEach((s) => s.clear());
  for (const [padKey, steps] of Object.entries(preset)) {
    const padId = Number(padKey);
    for (const st of steps) {
      state.pattern[st % 16].add(padId);
    }
  }
  updateLedNotes();
  if (!state.playing) startPlayback();
}

// ===== Event Bindings =====
kitPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const nextKit = pill.dataset.kit;
    if (!KITS[nextKit]) return;
    state.kitId = nextKit;
    state.bpm = KITS[nextKit].defaultBpm;
    bpmValEl.textContent = String(state.bpm);
    kitPills.forEach((p) => p.classList.toggle("is-active", p === pill));
    buildPadGrid();
    if (state.presetIdx >= 0) {
      state.presetIdx -= 1;
      loadNextPreset();
    }
  });
});

btnPlay.addEventListener("click", () => {
  if (state.playing) stopPlayback();
  else startPlayback();
});

btnRec.addEventListener("click", toggleRec);

btnUndo.addEventListener("click", () => {
  const now = performance.now();
  if (now - state.lastUndoTapMs < 380) {
    clearPattern();
    state.lastUndoTapMs = 0;
    return;
  }
  state.lastUndoTapMs = now;

  if (state.activeLayer && state.activeLayer.length > 0) {
    for (const { step, padId } of state.activeLayer) {
      state.pattern[step].delete(padId);
    }
    state.activeLayer = null;
  } else if (state.undoLayers.length > 0) {
    const layer = state.undoLayers.pop();
    for (const { step, padId } of layer) {
      state.pattern[step].delete(padId);
    }
  } else {
    clearPattern();
  }
  updateLedNotes();
});

btnBeat.addEventListener("click", loadNextPreset);

btnBpmDown.addEventListener("click", () => {
  state.bpm = Math.max(70, state.bpm - 5);
  bpmValEl.textContent = String(state.bpm);
});
btnBpmUp.addEventListener("click", () => {
  state.bpm = Math.min(150, state.bpm + 5);
  bpmValEl.textContent = String(state.bpm);
});

btnMute.addEventListener("click", () => {
  state.muted = !state.muted;
  synth.setMuted(state.muted);
  btnMute.textContent = state.muted ? "🔇" : "🔊";
  btnMute.classList.toggle("is-muted", state.muted);
});

tlClose.addEventListener("click", () => {
  stopPlayback();
  clearPattern();
});
tlMin.addEventListener("click", () => appEl.classList.toggle("is-compact"));
tlZoom.addEventListener("click", () => {
  const docEl = document.documentElement;
  if (!document.fullscreenElement) {
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if (req) req.call(docEl).catch?.(() => {});
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) exit.call(document).catch?.(() => {});
  }
});

window.addEventListener("keydown", (ev) => {
  if (ev.repeat) return;
  if (ev.code === "Space") {
    ev.preventDefault();
    if (state.playing) stopPlayback();
    else startPlayback();
    return;
  }
  const id = keyMap.get(ev.key.toLowerCase());
  if (id !== undefined) triggerPadLive(id);
});

// Mini live waveform visualizer inside titlebar
const vizData = new Uint8Array(64);
function drawViz() {
  requestAnimationFrame(drawViz);
  const w = vizCanvas.width;
  const h = vizCanvas.height;
  vizCtx.fillStyle = "#1d1e22";
  vizCtx.fillRect(0, 0, w, h);

  if (!synth.analyser) {
    vizCtx.strokeStyle = "#3e424c";
    vizCtx.lineWidth = 1.4;
    vizCtx.beginPath();
    vizCtx.moveTo(2, h * 0.5);
    vizCtx.lineTo(w - 2, h * 0.5);
    vizCtx.stroke();
    return;
  }

  synth.analyser.getByteTimeDomainData(vizData);
  vizCtx.strokeStyle = "#34e0a1";
  vizCtx.lineWidth = 1.6;
  vizCtx.beginPath();
  const slice = w / vizData.length;
  for (let i = 0; i < vizData.length; i++) {
    const v = vizData[i] / 128 - 1;
    const y = h * 0.5 + v * (h * 0.44);
    const x = i * slice;
    if (i === 0) vizCtx.moveTo(x, y);
    else vizCtx.lineTo(x, y);
  }
  vizCtx.stroke();
}

buildStepLeds();
buildPadGrid();
requestAnimationFrame(drawViz);
