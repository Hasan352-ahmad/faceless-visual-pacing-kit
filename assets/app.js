(() => {
  "use strict";

  /* ------------------------------------------------------------------
   * Inline fallback snapshots so the showcase still renders cleanly
   * if opened directly over file:// without a local HTTP server.
   * Over HTTP(S) (e.g. GitHub Pages), real repo files are fetched below.
   * ------------------------------------------------------------------ */
  const REPO_FILES = {
    rules: { path: "templates/5sec-pacing-rules.json", filename: "5sec-pacing-rules.json" },
    captions: { path: "templates/auto-caption-presets.json", filename: "auto-caption-presets.json" },
    timeline: { path: "examples/sample-script-timeline.json", filename: "sample-script-timeline.json" },
    cutaway: { path: "templates/cutaway-diagram-base.tsx", filename: "cutaway-diagram-base.tsx" }
  };

  const FALLBACK_RULES = {
    name: "5sec-pacing-rules",
    version: "1.0.0",
    timing: {
      targetFps: 30,
      minHoldSeconds: 1.5,
      targetBeatSeconds: 3.8,
      maxHoldSeconds: 5.0,
      introHookMaxHoldSeconds: 2.5,
      patternInterruptIntervalSeconds: 15.0
    },
    antiRepetition: {
      forbidConsecutiveSameShotType: true,
      forbidConsecutiveSameTransition: true,
      forbidPingPongLoops: true,
      maxLoopRepeatsPerClip: 1,
      minBeatsBeforeAssetReuse: 4
    }
  };

  const FALLBACK_CAPTIONS = {
    name: "auto-caption-presets",
    version: "1.0.0",
    presets: {
      "editorial-serif": {
        id: "editorial-serif",
        label: "Editorial Documentary",
        font: { family: "'Newsreader', Georgia, serif", weight: 500, sizePx: 48, lineHeight: 1.24, letterSpacingEm: 0.005, textTransform: "none" },
        colors: { text: "#F6F2E9", inactiveWord: "rgba(246,242,233,0.58)", activeWord: "#F5B841", emphasisWord: "#FFFFFF", background: "rgba(12,13,16,0.68)", stroke: "none" },
        container: { padding: "10px 22px", borderRadiusPx: 6, backdropBlurPx: 8, border: "1px solid rgba(246,242,233,0.16)", textAlign: "center" },
        animation: { activeWordHighlight: "color_shift", activeWordScale: 1.0 }
      },
      "technical-hud": {
        id: "technical-hud",
        label: "Technical Blueprint HUD",
        font: { family: "'JetBrains Mono', monospace", weight: 600, sizePx: 38, lineHeight: 1.28, letterSpacingEm: 0.04, textTransform: "uppercase" },
        colors: { text: "#E7F4F6", inactiveWord: "rgba(195,224,230,0.52)", activeWord: "#38BDF8", emphasisWord: "#F97316", background: "rgba(9,14,20,0.86)", stroke: "none" },
        container: { padding: "9px 18px", borderRadiusPx: 4, backdropBlurPx: 10, border: "1px solid rgba(56,189,248,0.38)", textAlign: "left" },
        animation: { activeWordHighlight: "underline_bar", activeWordScale: 1.02 }
      },
      "bold-kinetic": {
        id: "bold-kinetic",
        label: "Kinetic Retention",
        font: { family: "'Space Grotesk', sans-serif", weight: 800, sizePx: 58, lineHeight: 1.12, letterSpacingEm: -0.02, textTransform: "uppercase" },
        colors: { text: "#FFFFFF", inactiveWord: "rgba(255,255,255,0.7)", activeWord: "#111318", emphasisWord: "#F59E0B", activeWordPill: "#F59E0B", background: "transparent", stroke: "2px #090A0D" },
        container: { padding: "4px 12px", borderRadiusPx: 10, backdropBlurPx: 0, border: "none", textAlign: "center" },
        animation: { activeWordHighlight: "pill_bg", activeWordScale: 1.08 }
      },
      "minimal-subtitle": {
        id: "minimal-subtitle",
        label: "Minimal Cinema",
        font: { family: "'Inter', system-ui, sans-serif", weight: 500, sizePx: 42, lineHeight: 1.32, letterSpacingEm: 0.01, textTransform: "none" },
        colors: { text: "#F8FAFC", inactiveWord: "#F8FAFC", activeWord: "#F8FAFC", emphasisWord: "#FCD34D", background: "rgba(0,0,0,0.54)", stroke: "none" },
        container: { padding: "7px 16px", borderRadiusPx: 4, backdropBlurPx: 4, border: "none", textAlign: "center" },
        animation: { activeWordHighlight: "none", activeWordScale: 1.0 }
      }
    }
  };

  const FALLBACK_TIMELINE = {
    project: "mechanical-watch-heartbeat",
    title: "How a Mechanical Watch Keeps Time Without a Battery",
    totalDurationSec: 40.0,
    scenes: [
      { id: "S01", startSec: 0, endSec: 3.5, durationSec: 3.5, phase: "hook", narration: "No battery. No microchip. Just steel springs slicing time into tiny clicks.", emphasisWords: ["No battery", "steel springs"], shotType: "macro_detail", visualAsset: "watch_balance_macro", cutawayPreset: "escapement", transitionIn: "hard_cut", cameraMove: "slow_push_in", captionPreset: "bold-kinetic", sfxCue: "crisp_tick_riser", patternInterrupt: true, loopCount: 0, notes: "Open immediately on motion at frame 0. Zero logo intro." },
      { id: "S02", startSec: 3.5, endSec: 8.0, durationSec: 4.5, phase: "hook", narration: "Inside every mechanical watch sits four layers working in perfect mechanical tension.", emphasisWords: ["four layers"], shotType: "cutaway_exploded", visualAsset: "escapement_exploded_stack", cutawayPreset: "escapement", transitionIn: "zoom_punch", cameraMove: "orbit_tilt_up", captionPreset: "technical-hud", sfxCue: "blueprint_whoosh", patternInterrupt: false, loopCount: 0, notes: "Trigger Remotion CutawayDiagramBase explodeStartFrame at frame 12." },
      { id: "S03", startSec: 8.0, endSec: 12.5, durationSec: 4.5, phase: "hook", narration: "When you turn the crown, you wind a coiled ribbon of steel called the mainspring.", emphasisWords: ["mainspring"], shotType: "blueprint_diagram", visualAsset: "mainspring_coil_diagram", cutawayPreset: "piston", transitionIn: "layer_wipe", cameraMove: "pan_right", captionPreset: "technical-hud", sfxCue: "ratchet_click_soft", patternInterrupt: false, loopCount: 0, notes: "Highlight torque arrow animating outward from barrel center." },
      { id: "S04", startSec: 12.5, endSec: 17.5, durationSec: 5.0, phase: "build", narration: "Left alone, that spring would unwind in one chaotic burst in under a second.", emphasisWords: ["chaotic burst"], shotType: "data_comparison", visualAsset: "torque_discharge_curve", cutawayPreset: "turbine", transitionIn: "whip_pan", cameraMove: "zoom_out_reveal", captionPreset: "editorial-serif", sfxCue: "tension_brake_drop", patternInterrupt: true, loopCount: 0, notes: "Pattern interrupt at 12.5s: stark contrast burst vs steady release." },
      { id: "S05", startSec: 17.5, endSec: 22.0, durationSec: 4.5, phase: "build", narration: "So engineers added a gatekeeper: the escapement wheel locks and unlocks every tooth.", emphasisWords: ["gatekeeper"], shotType: "cross_section", visualAsset: "escape_tooth_cross_section", cutawayPreset: "escapement", transitionIn: "match_cut", cameraMove: "lateral_track", captionPreset: "technical-hud", sfxCue: "metallic_latch", patternInterrupt: false, loopCount: 0, notes: "Show ruby pallet stones arresting a single tooth at a time." },
      { id: "S06", startSec: 22.0, endSec: 26.5, durationSec: 4.5, phase: "build", narration: "Above it, the balance wheel swings back and forth like a miniature pendulum.", emphasisWords: ["balance wheel"], shotType: "top_down_schematic", visualAsset: "hairspring_oscillation_top", cutawayPreset: "optics", transitionIn: "iris_focus", cameraMove: "slow_rotate", captionPreset: "editorial-serif", sfxCue: "soft_tick_bed", patternInterrupt: false, loopCount: 0, notes: "Clean orthographic view prevents consecutive cutaway fatigue." },
      { id: "S07", startSec: 26.5, endSec: 31.0, durationSec: 4.5, phase: "climax", narration: "At twenty-eight thousand vibrations an hour, each swing releases exactly one precise beat.", emphasisWords: ["twenty-eight thousand"], shotType: "split_screen", visualAsset: "vph_counter_split", cutawayPreset: "escapement", transitionIn: "slide_reveal", cameraMove: "counter_punch", captionPreset: "bold-kinetic", sfxCue: "tick_metronome_peak", patternInterrupt: true, loopCount: 0, notes: "Split frame: tooth release on left, 28,800 VPH readout on right." },
      { id: "S08", startSec: 31.0, endSec: 35.5, durationSec: 4.5, phase: "climax", narration: "A simple gear train multiplies those beats into seconds, minutes, and hours on the dial.", emphasisWords: ["gear train"], shotType: "kinetic_typography", visualAsset: "gear_ratio_cascade", cutawayPreset: "turbine", transitionIn: "hard_cut", cameraMove: "step_zoom_out", captionPreset: "minimal-subtitle", sfxCue: "chime_step_triplet", patternInterrupt: false, loopCount: 0, notes: "Gear ratio callout: 1 -> 60 -> 3600 -> 43,200 ticks per 12h cycle." },
      { id: "S09", startSec: 35.5, endSec: 40.0, durationSec: 4.5, phase: "outro", narration: "Physics trapped in brass — still keeping time two centuries later.", emphasisWords: ["two centuries"], shotType: "wide_establishing", visualAsset: "assembled_case_hero", cutawayPreset: "escapement", transitionIn: "dip_to_black", cameraMove: "slow_pull_back", captionPreset: "editorial-serif", sfxCue: "warm_resonance_fade", patternInterrupt: false, loopCount: 0, notes: "Close on assembled watch silhouette; clean fade out." }
    ]
  };

  /* ------------------------------------------------------------------
   * Cutaway Diagram Presets (mirrors CutawayDiagramBase props)
   * ------------------------------------------------------------------ */
  const CUTAWAY_PRESETS = {
    escapement: {
      id: "escapement",
      tabLabel: "Watch Escapement",
      title: "Mechanical Escapement",
      subtitle: "WATCH MOVEMENT // 28,800 VPH",
      description: "Four stacked steel and brass layers releasing stored mainspring torque eight beats per second.",
      accentColor: "#F59E0B",
      layers: [
        { id: "mainplate", label: "Brass Mainplate", color: "#334155", thickness: 30, explodeOffsetY: 0, scale: 1.0, shape: "plate" },
        { id: "escape_wheel", label: "Escape Wheel", color: "#B45309", thickness: 20, explodeOffsetY: 56, scale: 0.72, shape: "ring" },
        { id: "pallet_fork", label: "Pallet Fork", color: "#475569", thickness: 15, explodeOffsetY: 112, scale: 0.54, shape: "disc" },
        { id: "balance_wheel", label: "Balance Wheel", color: "#D97706", thickness: 18, explodeOffsetY: 168, scale: 0.86, shape: "ring" }
      ],
      callouts: [
        { layerId: "balance_wheel", title: "Balance Wheel", detail: "8 BEATS / SEC", side: "right" },
        { layerId: "escape_wheel", title: "Escape Wheel", detail: "RELEASES TORQUE", side: "left" },
        { layerId: "mainplate", title: "Mainplate", detail: "RIGID CHASSIS", side: "right" }
      ]
    },
    turbine: {
      id: "turbine",
      tabLabel: "Turbofan Core",
      title: "Turbofan Jet Core",
      subtitle: "PROPULSION // BYPASS RATIO 10:1",
      description: "High-compression cutaway showing intake cowl, dual fan stages, combustor chamber, and exhaust nozzle.",
      accentColor: "#38BDF8",
      layers: [
        { id: "nozzle", label: "Exhaust Nozzle", color: "#1E293B", thickness: 26, explodeOffsetY: 0, scale: 0.78, shape: "ring" },
        { id: "turbine", label: "Turbine Stage", color: "#0369A1", thickness: 22, explodeOffsetY: 56, scale: 0.86, shape: "ring" },
        { id: "combustor", label: "Combustor Ring", color: "#EA580C", thickness: 24, explodeOffsetY: 114, scale: 0.74, shape: "ring" },
        { id: "intake_fan", label: "Bypass Fan", color: "#38BDF8", thickness: 18, explodeOffsetY: 174, scale: 1.0, shape: "disc" }
      ],
      callouts: [
        { layerId: "intake_fan", title: "Bypass Fan", detail: "PULLS COLD AIR", side: "right" },
        { layerId: "combustor", title: "Combustor", detail: "1,700°C IGNITION", side: "left" },
        { layerId: "nozzle", title: "Core Nozzle", detail: "JET THRUST EXIT", side: "right" }
      ]
    },
    piston: {
      id: "piston",
      tabLabel: "Piston Assembly",
      title: "Combustion Cylinder Stack",
      subtitle: "THERMODYNAMICS // 4-STROKE CYCLE",
      description: "Stacked engine cutaway isolating crankcase base, forged piston crown, compression rings, and valve head.",
      accentColor: "#FB7185",
      layers: [
        { id: "crankcase", label: "Crankcase Base", color: "#27272A", thickness: 32, explodeOffsetY: 0, scale: 0.96, shape: "plate" },
        { id: "sleeve", label: "Cylinder Liner", color: "#475569", thickness: 24, explodeOffsetY: 54, scale: 0.68, shape: "ring" },
        { id: "piston_head", label: "Forged Piston", color: "#94A3B8", thickness: 22, explodeOffsetY: 114, scale: 0.56, shape: "disc" },
        { id: "valve_cover", label: "Valve Head", color: "#E11D48", thickness: 20, explodeOffsetY: 174, scale: 0.88, shape: "plate" }
      ],
      callouts: [
        { layerId: "valve_cover", title: "Valve Head", detail: "INTAKE + EXHAUST", side: "left" },
        { layerId: "piston_head", title: "Forged Piston", detail: "SEALS COMPRESSION", side: "right" },
        { layerId: "crankcase", title: "Crankcase", detail: "ROTARY CONVERSION", side: "left" }
      ]
    },
    optics: {
      id: "optics",
      tabLabel: "Fiber Optic Stack",
      title: "Subsea Fiber Cable",
      subtitle: "PHOTONICS // TOTAL INTERNAL REFLECTION",
      description: "Exploded cross-section from armored steel jacket inward to cladding and light-carrying silica glass core.",
      accentColor: "#10B981",
      layers: [
        { id: "sheath", label: "Polyethylene Sheath", color: "#1E293B", thickness: 28, explodeOffsetY: 0, scale: 1.0, shape: "ring" },
        { id: "armor", label: "Steel Armor", color: "#475569", thickness: 22, explodeOffsetY: 56, scale: 0.84, shape: "ring" },
        { id: "cladding", label: "Fluorine Cladding", color: "#0F766E", thickness: 18, explodeOffsetY: 114, scale: 0.64, shape: "ring" },
        { id: "glass_core", label: "Silica Core", color: "#34D399", thickness: 16, explodeOffsetY: 170, scale: 0.42, shape: "disc" }
      ],
      callouts: [
        { layerId: "glass_core", title: "Silica Core", detail: "9 µm LIGHT GUIDE", side: "right" },
        { layerId: "cladding", title: "Cladding", detail: "TRAPS PHOTONS", side: "left" },
        { layerId: "sheath", title: "Outer Jacket", detail: "OCEAN SHIELDING", side: "right" }
      ]
    }
  };

  /* ------------------------------------------------------------------
   * App State
   * ------------------------------------------------------------------ */
  const state = {
    rawFiles: {
      rules: JSON.stringify(FALLBACK_RULES, null, 2),
      captions: JSON.stringify(FALLBACK_CAPTIONS, null, 2),
      timeline: JSON.stringify(FALLBACK_TIMELINE, null, 2),
      cutaway: "// Run over HTTP(S) or GitHub Pages to view full templates/cutaway-diagram-base.tsx"
    },
    rules: FALLBACK_RULES,
    captions: FALLBACK_CAPTIONS,
    timeline: FALLBACK_TIMELINE,
    maxHoldRule: 5.0,
    currentTime: 0,
    isPlaying: false,
    speed: 1.0,
    captionMode: "scene-default",
    activeSceneIndex: 0,
    lastSceneIndex: -1,
    activeVaultFile: "rules",
    cutawayPresetId: "escapement",
    explodePct: 78,
    tiltPct: 100,
    showCallouts: true,
    showSection: true,
    showXray: false,
    animateBreathe: true,
    rafId: null,
    lastFrameTs: 0,
    clockSec: 0
  };

  /* ------------------------------------------------------------------
   * DOM Refs
   * ------------------------------------------------------------------ */
  const el = {
    stageCanvas: document.getElementById("stage-canvas"),
    cutawayCanvas: document.getElementById("cutaway-canvas"),
    transitionFx: document.getElementById("transition-fx"),
    hudSceneId: document.getElementById("hud-scene-id"),
    hudPhase: document.getElementById("hud-phase"),
    hudTransition: document.getElementById("hud-transition"),
    hudBeatTimer: document.getElementById("hud-beat-timer"),
    captionBox: document.getElementById("caption-box"),
    stageProgress: document.getElementById("stage-progress-fill"),
    timecode: document.getElementById("timecode-readout"),
    btnPlay: document.getElementById("btn-play"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnRestart: document.getElementById("btn-restart"),
    captionSelect: document.getElementById("caption-preset-select"),
    speedSelect: document.getElementById("speed-select"),
    maxHoldSlider: document.getElementById("max-hold-slider"),
    maxHoldValue: document.getElementById("max-hold-value"),
    auditBadge: document.getElementById("timeline-audit-badge"),
    activeRulePill: document.getElementById("active-rule-pill"),
    inspectorTitle: document.getElementById("inspector-title"),
    inspectorNarration: document.getElementById("inspector-narration"),
    metaShot: document.getElementById("meta-shot"),
    metaTransition: document.getElementById("meta-transition"),
    metaCamera: document.getElementById("meta-camera"),
    metaSfx: document.getElementById("meta-sfx"),
    metaAsset: document.getElementById("meta-asset"),
    metaLoop: document.getElementById("meta-loop"),
    inspectorNote: document.getElementById("inspector-note"),
    ruler: document.getElementById("timeline-ruler"),
    blocks: document.getElementById("timeline-blocks"),
    cutawayTabs: document.getElementById("cutaway-preset-tabs"),
    explodeSlider: document.getElementById("explode-slider"),
    explodeValue: document.getElementById("explode-value"),
    tiltSlider: document.getElementById("tilt-slider"),
    tiltValue: document.getElementById("tilt-value"),
    toggleCallouts: document.getElementById("toggle-callouts"),
    toggleSection: document.getElementById("toggle-section"),
    toggleXray: document.getElementById("toggle-xray"),
    toggleBreathe: document.getElementById("toggle-breathe"),
    cutawaySubtitle: document.getElementById("cutaway-subtitle"),
    cutawayTitle: document.getElementById("cutaway-title"),
    cutawayDesc: document.getElementById("cutaway-desc"),
    layerList: document.getElementById("layer-list"),
    presetLayerCount: document.getElementById("preset-layer-count"),
    presetJsonCode: document.getElementById("preset-json-code"),
    copyPresetJson: document.getElementById("copy-preset-json"),
    heroCopyRules: document.getElementById("hero-copy-rules"),
    vaultTabs: document.getElementById("vault-tabs"),
    vaultCode: document.getElementById("vault-code"),
    vaultFileMeta: document.getElementById("vault-file-meta"),
    vaultCopyBtn: document.getElementById("vault-copy-btn"),
    vaultDownloadBtn: document.getElementById("vault-download-btn"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------
   * Utilities
   * ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 1900);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`Copied ${label}`);
    }
  }

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${filename}`);
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function humanize(snake) {
    return String(snake || "").replace(/_/g, " ").toUpperCase();
  }

  function getSceneViolation(scene, idx, scenes) {
    const issues = [];
    if (scene.durationSec > state.maxHoldRule) {
      issues.push(`Hold ${scene.durationSec.toFixed(1)}s > ${state.maxHoldRule.toFixed(1)}s`);
    }
    if (idx > 0 && scene.shotType === scenes[idx - 1].shotType) {
      issues.push("Repeated shotType");
    }
    if (scene.loopCount > 1) {
      issues.push("Loop limit exceeded");
    }
    return issues;
  }

  /* ------------------------------------------------------------------
   * Shared Isometric Cutaway Canvas Renderer
   * ------------------------------------------------------------------ */
  function drawCutawayScene(ctx, width, height, preset, opts) {
    const {
      explode = 0.78,
      tilt = 1.0,
      showCallouts = true,
      showSection = true,
      xray = false,
      timeSec = 0,
      cameraScale = 1.0,
      panX = 0,
      panY = 0,
      showHeader = true
    } = opts;

    ctx.clearRect(0, 0, width, height);

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#090d14");
    bgGrad.addColorStop(1, "#0d131d");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Architectural grid
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
    ctx.lineWidth = 1;
    const step = 38;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();

    // Accent ambient glow
    const glow = ctx.createRadialGradient(
      width * 0.5, height * 0.54, 16,
      width * 0.5, height * 0.54, width * 0.34
    );
    glow.addColorStop(0, hexToRgba(preset.accentColor, 0.2));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Optional canvas header
    if (showHeader) {
      ctx.save();
      ctx.fillStyle = preset.accentColor;
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.fillText(preset.subtitle, 28, 34);
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 22px 'Space Grotesk', sans-serif";
      ctx.fillText(preset.title, 28, 60);
      ctx.restore();
    }

    const cx = width * 0.5 + panX;
    const baseY = height * 0.67 + panY;
    const baseRx = Math.min(width, height) * 0.255 * cameraScale;
    const baseRy = baseRx * 0.38 * tilt;

    // Alignment axis
    ctx.save();
    ctx.strokeStyle = hexToRgba(preset.accentColor, 0.38 * Math.max(0.2, explode));
    ctx.setLineDash([5, 6]);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(cx, baseY - 250 * cameraScale);
    ctx.lineTo(cx, baseY + 62 * cameraScale);
    ctx.stroke();
    ctx.restore();

    // Compute animated positions
    const positions = new Map();
    let stackY = 0;
    preset.layers.forEach((layer, i) => {
      const floatWave = Math.sin(timeSec * 1.4 + i * 0.55) * 3.5 * explode;
      const y = baseY - stackY - layer.explodeOffsetY * explode * (height / 500) + floatWave;
      positions.set(layer.id, y);
      stackY += layer.thickness * 0.45 * cameraScale;
    });

    // Draw layers bottom-to-top
    preset.layers.forEach((layer) => {
      const y = positions.get(layer.id);
      const s = layer.scale ?? 1;
      const rx = baseRx * s;
      const ry = baseRy * s;
      const h = layer.thickness * (height / 500) * cameraScale;
      const stroke = xray ? preset.accentColor : "rgba(255,255,255,0.28)";

      ctx.save();
      ctx.lineWidth = xray ? 1.5 : 1.2;
      ctx.strokeStyle = stroke;

      if (layer.shape === "plate") {
        // Left face
        ctx.fillStyle = xray ? hexToRgba(layer.color, 0.14) : hexToRgba(layer.color, 0.88);
        ctx.beginPath();
        ctx.moveTo(cx - rx, y);
        ctx.lineTo(cx, y + ry);
        ctx.lineTo(cx, y + ry + h);
        ctx.lineTo(cx - rx, y + h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Right face
        ctx.fillStyle = xray ? hexToRgba(layer.color, 0.08) : hexToRgba(layer.color, 0.65);
        ctx.beginPath();
        ctx.moveTo(cx + rx, y);
        ctx.lineTo(cx, y + ry);
        ctx.lineTo(cx, y + ry + h);
        ctx.lineTo(cx + rx, y + h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Top face
        ctx.fillStyle = xray ? hexToRgba(preset.accentColor, 0.08) : layer.color;
        ctx.beginPath();
        ctx.moveTo(cx, y - ry);
        ctx.lineTo(cx + rx, y);
        ctx.lineTo(cx, y + ry);
        ctx.lineTo(cx - rx, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Cylinder side skirt
        ctx.fillStyle = xray ? hexToRgba(layer.color, 0.14) : hexToRgba(layer.color, 0.78);
        ctx.beginPath();
        ctx.moveTo(cx - rx, y);
        ctx.lineTo(cx - rx, y + h);
        ctx.ellipse(cx, y + h, rx, ry, 0, Math.PI, 0, true);
        ctx.lineTo(cx + rx, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Top ellipse
        ctx.fillStyle = xray ? hexToRgba(preset.accentColor, 0.08) : layer.color;
        ctx.beginPath();
        ctx.ellipse(cx, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Subtle animated radial highlight ticks on top disc
        ctx.save();
        ctx.strokeStyle = hexToRgba("#FFFFFF", xray ? 0.28 : 0.18);
        ctx.lineWidth = 1;
        for (let k = 0; k < 6; k++) {
          const ang = timeSec * 0.4 + (k * Math.PI) / 3;
          const x1 = cx + Math.cos(ang) * rx * 0.62;
          const y1 = y + Math.sin(ang) * ry * 0.62;
          const x2 = cx + Math.cos(ang) * rx * 0.92;
          const y2 = y + Math.sin(ang) * ry * 0.92;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.restore();

        // Inner cutaway bore for rings
        if (layer.shape === "ring") {
          ctx.fillStyle = xray ? "rgba(8,12,18,0.45)" : "#0b1018";
          ctx.strokeStyle = hexToRgba(preset.accentColor, 0.72);
          ctx.beginPath();
          ctx.ellipse(cx, y, rx * 0.54, ry * 0.54, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();
    });

    // Section-cut plane line
    if (showSection) {
      ctx.save();
      ctx.strokeStyle = hexToRgba(preset.accentColor, 0.52);
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 1.4;
      const lineY = baseY + 46 * cameraScale;
      ctx.beginPath();
      ctx.moveTo(cx - baseRx * 1.24, lineY);
      ctx.lineTo(cx + baseRx * 1.24, lineY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = hexToRgba(preset.accentColor, 0.75);
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText("SECTION A-A", cx - baseRx * 1.24, lineY - 7);
      ctx.restore();
    }

    // Callout leader lines
    if (showCallouts && explode > 0.16) {
      const alpha = Math.min(1, (explode - 0.16) / 0.35);
      ctx.save();
      ctx.globalAlpha = alpha;
      preset.callouts.forEach((c) => {
        const y = positions.get(c.layerId);
        const layer = preset.layers.find((l) => l.id === c.layerId);
        if (y === undefined || !layer) return;
        const isLeft = c.side === "left";
        const anchorX = cx + (isLeft ? -baseRx * (layer.scale ?? 1) * 0.88 : baseRx * (layer.scale ?? 1) * 0.88);
        const elbowX = cx + (isLeft ? -baseRx * 1.46 : baseRx * 1.46);
        const labelX = isLeft ? elbowX - 10 : elbowX + 10;

        ctx.fillStyle = preset.accentColor;
        ctx.beginPath();
        ctx.arc(anchorX, y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = preset.accentColor;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(anchorX, y);
        ctx.lineTo(elbowX, y);
        ctx.stroke();

        ctx.textAlign = isLeft ? "right" : "left";
        ctx.fillStyle = "#F8FAFC";
        ctx.font = "700 13px 'Space Grotesk', sans-serif";
        ctx.fillText(c.title, labelX, y - 4);
        ctx.fillStyle = "#94A3B8";
        ctx.font = "500 10px 'JetBrains Mono', monospace";
        ctx.fillText(c.detail, labelX, y + 12);
      });
      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------
   * Caption Renderer (mirrors auto-caption-presets.json)
   * ------------------------------------------------------------------ */
  function renderCaption(scene, beatProgress) {
    const mode = state.captionMode === "scene-default"
      ? (scene.captionPreset || "technical-hud")
      : state.captionMode;
    const preset = state.captions.presets?.[mode] || FALLBACK_CAPTIONS.presets["technical-hud"];

    const words = scene.narration.split(/\s+/);
    const activeIdx = Math.min(words.length - 1, Math.floor(beatProgress * words.length));
    const chunkSize = 7;
    const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
    const visibleWords = words.slice(chunkStart, chunkStart + chunkSize);

    const box = el.captionBox;
    const f = preset.font;
    const c = preset.colors;
    const ct = preset.container;

    box.style.fontFamily = f.family;
    box.style.fontWeight = String(f.weight);
    box.style.fontSize = `${Math.max(15, Math.round(f.sizePx * 0.42))}px`;
    box.style.lineHeight = String(f.lineHeight);
    box.style.letterSpacing = `${f.letterSpacingEm}em`;
    box.style.textTransform = f.textTransform;
    box.style.background = c.background;
    box.style.padding = ct.padding;
    box.style.borderRadius = `${ct.borderRadiusPx}px`;
    box.style.border = ct.border;
    box.style.textAlign = ct.textAlign;
    box.style.backdropFilter = ct.backdropBlurPx ? `blur(${ct.backdropBlurPx}px)` : "none";
    box.style.textShadow = c.stroke !== "none" ? "0 2px 6px rgba(0,0,0,0.92)" : "none";

    box.innerHTML = "";
    visibleWords.forEach((word, offset) => {
      const globalIdx = chunkStart + offset;
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = word;

      const isActive = globalIdx === activeIdx;
      const hl = preset.animation?.activeWordHighlight;

      if (isActive && hl === "pill_bg") {
        span.style.color = c.activeWord;
        span.style.background = c.activeWordPill || "#F59E0B";
        span.style.padding = "1px 7px";
        span.style.borderRadius = "5px";
        span.style.transform = `scale(${preset.animation.activeWordScale || 1.06})`;
      } else if (isActive && hl === "underline_bar") {
        span.style.color = c.activeWord;
        span.style.borderBottom = `2px solid ${c.activeWord}`;
      } else if (isActive && hl === "color_shift") {
        span.style.color = c.activeWord;
      } else {
        span.style.color = globalIdx <= activeIdx ? c.text : c.inactiveWord;
      }
      box.appendChild(span);
    });
  }

  /* ------------------------------------------------------------------
   * Timeline UI + Rule Audit
   * ------------------------------------------------------------------ */
  function buildTimelineTrack() {
    const scenes = state.timeline.scenes;
    const total = state.timeline.totalDurationSec || scenes[scenes.length - 1].endSec;

    // Ruler ticks every 5 seconds
    el.ruler.innerHTML = "";
    for (let t = 0; t <= total; t += 5) {
      const tick = document.createElement("span");
      tick.className = "ruler-tick";
      tick.style.left = `${(t / total) * 100}%`;
      tick.textContent = `${t}s`;
      el.ruler.appendChild(tick);
    }

    // Scene blocks
    el.blocks.innerHTML = "";
    let passCount = 0;

    scenes.forEach((scene, idx) => {
      const issues = getSceneViolation(scene, idx, scenes);
      const isWarn = issues.length > 0;
      if (!isWarn) passCount++;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `beat-block${idx === state.activeSceneIndex ? " active" : ""}${isWarn ? " warn" : ""}`;
      btn.style.flexGrow = String(scene.durationSec);
      btn.setAttribute("role", "listitem");
      btn.title = isWarn ? `${scene.id}: ${issues.join(", ")}` : `${scene.id}: PASS (${scene.durationSec}s)`;

      btn.innerHTML = `
        <div class="beat-top">
          <span>${scene.id}</span>
          ${scene.patternInterrupt ? '<span class="beat-interrupt" title="Pattern interrupt">◆</span>' : ""}
        </div>
        <div class="beat-bottom">
          <span class="beat-shot">${humanize(scene.shotType)}</span>
          <span class="beat-dur">${scene.durationSec.toFixed(1)}s</span>
        </div>
      `;

      btn.addEventListener("click", () => {
        state.currentTime = scene.startSec + 0.01;
        state.activeSceneIndex = idx;
        updateTimelineFrame(true);
      });

      el.blocks.appendChild(btn);
    });

    el.auditBadge.textContent = `${passCount}/${scenes.length} scenes pass`;
    el.auditBadge.className = `status-badge ${passCount === scenes.length ? "status-pass" : "status-warn"}`;
  }

  function updateInspector(scene, idx) {
    const issues = getSceneViolation(scene, idx, state.timeline.scenes);
    el.inspectorTitle.textContent = `${scene.id} — ${humanize(scene.phase)} Beat`;
    el.inspectorNarration.textContent = `“${scene.narration}”`;
    el.metaShot.textContent = scene.shotType;
    el.metaTransition.textContent = scene.transitionIn;
    el.metaCamera.textContent = scene.cameraMove;
    el.metaSfx.textContent = scene.sfxCue;
    el.metaAsset.textContent = scene.visualAsset;
    el.metaLoop.textContent = scene.loopCount === 0 ? "0 loops (clean)" : `${scene.loopCount} loop(s)`;
    el.inspectorNote.textContent = issues.length ? `⚠ Rule flag: ${issues.join(" · ")}` : scene.notes;

    el.activeRulePill.textContent = issues.length ? "WARN" : "PASS";
    el.activeRulePill.className = `scene-rule-pill ${issues.length ? "warn" : "pass"}`;
  }

  function triggerTransitionFx() {
    el.transitionFx.classList.add("flash");
    setTimeout(() => el.transitionFx.classList.remove("flash"), 190);
  }

  function updateTimelineFrame(forceTransition = false) {
    const scenes = state.timeline.scenes;
    const total = state.timeline.totalDurationSec || scenes[scenes.length - 1].endSec;

    let idx = scenes.findIndex((s) => state.currentTime >= s.startSec && state.currentTime < s.endSec);
    if (idx === -1) idx = scenes.length - 1;
    state.activeSceneIndex = idx;

    const scene = scenes[idx];
    const beatElapsed = Math.max(0, Math.min(scene.durationSec, state.currentTime - scene.startSec));
    const beatProgress = scene.durationSec > 0 ? beatElapsed / scene.durationSec : 0;

    if (idx !== state.lastSceneIndex || forceTransition) {
      state.lastSceneIndex = idx;
      triggerTransitionFx();
      updateInspector(scene, idx);
      Array.from(el.blocks.children).forEach((node, i) => {
        node.classList.toggle("active", i === idx);
      });
    }

    el.hudSceneId.textContent = scene.id;
    el.hudPhase.textContent = scene.phase;
    el.hudTransition.textContent = humanize(scene.transitionIn);
    el.hudBeatTimer.textContent = `${beatElapsed.toFixed(1)}s / ${scene.durationSec.toFixed(1)}s`;
    el.timecode.textContent = `${state.currentTime.toFixed(1)}s / ${total.toFixed(1)}s`;
    el.stageProgress.style.width = `${(state.currentTime / total) * 100}%`;

    renderCaption(scene, beatProgress);

    // Draw stage canvas with active scene's cutaway preset + motion variation
    const preset = CUTAWAY_PRESETS[scene.cutawayPreset] || CUTAWAY_PRESETS.escapement;
    const stageCtx = el.stageCanvas.getContext("2d");
    const explodeCurve = scene.shotType === "macro_detail"
      ? 0.25 + beatProgress * 0.5
      : scene.shotType === "wide_establishing"
        ? 0.9 - beatProgress * 0.72
        : 0.35 + Math.sin(Math.min(1, beatProgress * 1.45) * Math.PI * 0.5) * 0.62;

    const panX = scene.cameraMove.includes("pan_right")
      ? (beatProgress - 0.5) * 38
      : scene.cameraMove.includes("lateral")
        ? Math.sin(beatProgress * Math.PI) * 26
        : 0;
    const camScale = scene.cameraMove.includes("push_in")
      ? 0.95 + beatProgress * 0.14
      : scene.cameraMove.includes("pull_back") || scene.cameraMove.includes("zoom_out")
        ? 1.09 - beatProgress * 0.12
        : 1.0;

    drawCutawayScene(stageCtx, el.stageCanvas.width, el.stageCanvas.height, preset, {
      explode: explodeCurve,
      tilt: scene.shotType === "top_down_schematic" ? 1.45 : 1.0,
      showCallouts: scene.shotType !== "macro_detail",
      showSection: scene.shotType === "cross_section" || scene.shotType === "blueprint_diagram",
      xray: scene.shotType === "blueprint_diagram" || scene.shotType === "cross_section",
      timeSec: state.clockSec,
      cameraScale: camScale,
      panX,
      panY: -8,
      showHeader: false
    });
  }

  /* ------------------------------------------------------------------
   * Cutaway Lab UI
   * ------------------------------------------------------------------ */
  function buildCutawayTabs() {
    el.cutawayTabs.innerHTML = "";
    Object.values(CUTAWAY_PRESETS).forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-tab${preset.id === state.cutawayPresetId ? " active" : ""}`;
      btn.textContent = preset.tabLabel;
      btn.addEventListener("click", () => {
        state.cutawayPresetId = preset.id;
        Array.from(el.cutawayTabs.children).forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        updateCutawayMeta();
      });
      el.cutawayTabs.appendChild(btn);
    });
  }

  function updateCutawayMeta() {
    const preset = CUTAWAY_PRESETS[state.cutawayPresetId];
    el.cutawaySubtitle.textContent = preset.subtitle;
    el.cutawayTitle.textContent = preset.title;
    el.cutawayDesc.textContent = preset.description;
    el.presetLayerCount.textContent = `${preset.layers.length} layers`;

    el.layerList.innerHTML = "";
    preset.layers.slice().reverse().forEach((layer) => {
      const li = document.createElement("li");
      li.className = "layer-item";
      li.innerHTML = `
        <div class="layer-item-left">
          <span class="swatch" style="background:${layer.color}"></span>
          <span>${layer.label}</span>
        </div>
        <span class="layer-meta">${layer.shape} · ${layer.thickness}px</span>
      `;
      el.layerList.appendChild(li);
    });

    const propsSnippet = {
      title: preset.title,
      subtitle: preset.subtitle,
      accentColor: preset.accentColor,
      layers: preset.layers,
      callouts: preset.callouts
    };
    el.presetJsonCode.textContent = JSON.stringify(propsSnippet, null, 2);
  }

  /* ------------------------------------------------------------------
   * Config Vault
   * ------------------------------------------------------------------ */
  function renderVault() {
    const key = state.activeVaultFile;
    const info = REPO_FILES[key];
    el.vaultFileMeta.textContent = info.path;
    el.vaultCode.textContent = state.rawFiles[key] || "// Unable to load file";

    Array.from(el.vaultTabs.children).forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.file === key);
    });
  }

  /* ------------------------------------------------------------------
   * Lightweight Optional Three.js Wireframe Backdrop
   * ------------------------------------------------------------------ */
  function initThreeBackdrop() {
    if (!window.THREE) return;
    const canvas = document.getElementById("bg-three");
    if (!canvas) return;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 12);

      const group = new THREE.Group();
      const ringGeo = new THREE.TorusGeometry(4.2, 0.025, 8, 72);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, wireframe: true, transparent: true, opacity: 0.25 });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = 1.15;
      group.add(ring1);

      const icoGeo = new THREE.IcosahedronGeometry(2.6, 1);
      const icoMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.14 });
      const ico = new THREE.Mesh(icoGeo, icoMat);
      group.add(ico);

      group.position.set(3.2, 0.4, 0);
      scene.add(group);

      const resize = () => {
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", resize);
      resize();

      const animate = () => {
        requestAnimationFrame(animate);
        group.rotation.y += 0.0014;
        ring1.rotation.z -= 0.0011;
        renderer.render(scene, camera);
      };
      animate();
    } catch {
      // Gracefully fall back to static CSS grid if WebGL is unavailable.
    }
  }

  /* ------------------------------------------------------------------
   * Main Animation Loop
   * ------------------------------------------------------------------ */
  function loop(ts) {
    if (!state.lastFrameTs) state.lastFrameTs = ts;
    const dt = Math.min(0.1, (ts - state.lastFrameTs) / 1000);
    state.lastFrameTs = ts;
    state.clockSec += dt;

    if (state.isPlaying) {
      const total = state.timeline.totalDurationSec || 40;
      state.currentTime += dt * state.speed;
      if (state.currentTime >= total) {
        state.currentTime = 0;
      }
    }

    updateTimelineFrame(false);

    // Cutaway Lab canvas render
    const preset = CUTAWAY_PRESETS[state.cutawayPresetId];
    const baseExplode = state.explodePct / 100;
    const breathe = state.animateBreathe ? Math.sin(state.clockSec * 1.1) * 0.08 : 0;
    const cutawayCtx = el.cutawayCanvas.getContext("2d");
    drawCutawayScene(cutawayCtx, el.cutawayCanvas.width, el.cutawayCanvas.height, preset, {
      explode: Math.max(0, Math.min(1, baseExplode + breathe)),
      tilt: state.tiltPct / 100,
      showCallouts: state.showCallouts,
      showSection: state.showSection,
      xray: state.showXray,
      timeSec: state.animateBreathe ? state.clockSec : 0.4,
      cameraScale: 1.0,
      showHeader: true
    });

    state.rafId = requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------
   * Fetch Real Repo Files (HTTP/HTTPS / GitHub Pages)
   * ------------------------------------------------------------------ */
  async function loadRepositoryFiles() {
    const entries = Object.entries(REPO_FILES);
    await Promise.all(
      entries.map(async ([key, info]) => {
        try {
          const res = await fetch(info.path);
          if (!res.ok) return;
          const text = await res.text();
          state.rawFiles[key] = text;
          if (key === "rules") state.rules = JSON.parse(text);
          if (key === "captions") state.captions = JSON.parse(text);
          if (key === "timeline") state.timeline = JSON.parse(text);
        } catch {
          // Keep inline fallback when opened via file://
        }
      })
    );

    if (state.rules?.timing?.maxHoldSeconds) {
      state.maxHoldRule = Number(state.rules.timing.maxHoldSeconds);
      el.maxHoldSlider.value = String(state.maxHoldRule);
      el.maxHoldValue.textContent = `${state.maxHoldRule.toFixed(1)}s`;
    }

    buildTimelineTrack();
    renderVault();
    updateTimelineFrame(true);
  }

  /* ------------------------------------------------------------------
   * Wire Event Listeners
   * ------------------------------------------------------------------ */
  function bindEvents() {
    el.btnPlay.addEventListener("click", () => {
      state.isPlaying = !state.isPlaying;
      el.btnPlay.textContent = state.isPlaying ? "Pause" : "Play";
    });

    el.btnRestart.addEventListener("click", () => {
      state.currentTime = 0;
      state.lastSceneIndex = -1;
      updateTimelineFrame(true);
    });

    el.btnPrev.addEventListener("click", () => {
      const target = Math.max(0, state.activeSceneIndex - 1);
      state.currentTime = state.timeline.scenes[target].startSec + 0.01;
      updateTimelineFrame(true);
    });

    el.btnNext.addEventListener("click", () => {
      const target = Math.min(state.timeline.scenes.length - 1, state.activeSceneIndex + 1);
      state.currentTime = state.timeline.scenes[target].startSec + 0.01;
      updateTimelineFrame(true);
    });

    el.captionSelect.addEventListener("change", (e) => {
      state.captionMode = e.target.value;
      updateTimelineFrame(false);
    });

    el.speedSelect.addEventListener("change", (e) => {
      state.speed = Number(e.target.value) || 1;
    });

    el.maxHoldSlider.addEventListener("input", (e) => {
      state.maxHoldRule = Number(e.target.value);
      el.maxHoldValue.textContent = `${state.maxHoldRule.toFixed(1)}s`;
      buildTimelineTrack();
      updateInspector(state.timeline.scenes[state.activeSceneIndex], state.activeSceneIndex);
    });

    el.explodeSlider.addEventListener("input", (e) => {
      state.explodePct = Number(e.target.value);
      el.explodeValue.textContent = `${state.explodePct}%`;
    });

    el.tiltSlider.addEventListener("input", (e) => {
      state.tiltPct = Number(e.target.value);
      el.tiltValue.textContent = `${state.tiltPct}%`;
    });

    const wireToggle = (btn, prop) => {
      btn.addEventListener("click", () => {
        state[prop] = !state[prop];
        btn.classList.toggle("active", state[prop]);
      });
    };
    wireToggle(el.toggleCallouts, "showCallouts");
    wireToggle(el.toggleSection, "showSection");
    wireToggle(el.toggleXray, "showXray");
    wireToggle(el.toggleBreathe, "animateBreathe");

    el.copyPresetJson.addEventListener("click", () => {
      copyText(el.presetJsonCode.textContent, `${state.cutawayPresetId} preset JSON`);
    });

    el.heroCopyRules.addEventListener("click", () => {
      copyText(state.rawFiles.rules, "5sec-pacing-rules.json");
    });

    el.vaultTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".vault-tab");
      if (!btn) return;
      state.activeVaultFile = btn.dataset.file;
      renderVault();
    });

    el.vaultCopyBtn.addEventListener("click", () => {
      const info = REPO_FILES[state.activeVaultFile];
      copyText(state.rawFiles[state.activeVaultFile], info.filename);
    });

    el.vaultDownloadBtn.addEventListener("click", () => {
      const info = REPO_FILES[state.activeVaultFile];
      downloadText(info.filename, state.rawFiles[state.activeVaultFile]);
    });
  }

  /* ------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------ */
  buildTimelineTrack();
  buildCutawayTabs();
  updateCutawayMeta();
  renderVault();
  bindEvents();
  updateTimelineFrame(true);
  loadRepositoryFiles();
  window.addEventListener("load", initThreeBackdrop);
  state.rafId = requestAnimationFrame(loop);
})();
