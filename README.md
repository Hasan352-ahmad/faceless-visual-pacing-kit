# faceless-visual-pacing-kit

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-f59e0b?style=for-the-badge&logo=githubpages&logoColor=white)](https://hasan352-ahmad.github.io/faceless-visual-pacing-kit/)
[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge)](LICENSE)
[![Remotion Ready](https://img.shields.io/badge/Remotion-Cutaway%20Starter-10b981?style=for-the-badge)](templates/cutaway-diagram-base.tsx)

> **Live Demo:** [https://hasan352-ahmad.github.io/faceless-visual-pacing-kit/](https://hasan352-ahmad.github.io/faceless-visual-pacing-kit/)

An open-source starter kit for **faceless documentary and explainer videos** that enforces a visual change at least every **5 seconds**, avoids repetitive looping footage, and gives you ready-to-copy configs for **Remotion**, **Whisper**, and **FFmpeg**.

No backend. No API keys. Ready for **GitHub Pages** out of the box.

![faceless-visual-pacing-kit interactive showcase preview](assets/preview.png)

---

## What's Inside

```text
faceless-visual-pacing-kit/
├── index.html                        # Interactive showcase (5s timeline + cutaway lab + copy vault)
├── assets/
│   ├── styles.css                    # Clean dark editorial styling
│   └── app.js                        # Vanilla JS + Canvas cutaway renderer + optional Three.js backdrop
├── templates/
│   ├── 5sec-pacing-rules.json        # Rules enforcing <= 5s visual changes & anti-loop checks
│   ├── auto-caption-presets.json     # 4 documentary caption styles + Whisper chunking defaults
│   └── cutaway-diagram-base.tsx      # Starter Remotion component for labeled exploded reveals
├── examples/
│   └── sample-script-timeline.json   # 40-second (9-beat) narration-to-visual example timeline
├── .nojekyll                         # Lets GitHub Pages serve all static files directly
└── LICENSE                           # MIT License
```

---

## Live Preview Features (`index.html`)

Open `index.html` in a browser (or publish it with GitHub Pages) to:

1. **Preview the 5-second pacing timeline** — hit **Play**, scrub by clicking any scene block (`S01`–`S09`), switch caption styles live, and drag the **Rule max hold** slider (`2.5s`–`6.0s`) to see rule warnings update in real time.
2. **Inspect cutaway diagram presets** — switch between *Watch Escapement*, *Turbofan Core*, *Piston Assembly*, and *Fiber Optic Stack*; adjust explode reveal, perspective tilt, section line, X-ray mode, and labels.
3. **Copy or download any config in one click** — every tab in the Config Vault pulls directly from this repository's `templates/` and `examples/` files (with a built-in fallback for offline `file://` viewing).

---

## Quick Start: Use With Whisper, Remotion & FFmpeg

### 1. Transcribe Narration With Whisper (Word-Level Timestamps)

Generate accurate word-level timestamps so your visual beats and captions lock tightly to your voice-over:

```bash
# Install OpenAI Whisper (Python 3.9+)
pip install -U openai-whisper

# Export JSON with word-level timestamps + SRT subtitles
whisper voiceover.wav \
  --model small \
  --language en \
  --word_timestamps True \
  --output_format all \
  --output_dir ./captions
```

Use the `whisperChunkingDefaults` inside `templates/auto-caption-presets.json` (`maxWordsPerCue: 5`, `maxCharsPerLine: 32`) when grouping words into caption cards.

---

### 2. Render Cutaway Beats With Remotion

Copy `templates/cutaway-diagram-base.tsx` into your Remotion project's `src/components/` folder, then wire it to a scene from `examples/sample-script-timeline.json`:

```tsx
import { Composition, Sequence } from "remotion";
import {
  CutawayDiagramBase,
  ESCAPEMENT_PRESET,
} from "./components/cutaway-diagram-base";

export const RemotionRoot = () => (
  <Composition
    id="EscapementBeat"
    component={() => (
      <Sequence from={0} durationInFrames={135}>
        <CutawayDiagramBase
          {...ESCAPEMENT_PRESET}
          explodeStartFrame={12}
          explodeEndFrame={54}
          showGrid
          showSectionLine
        />
      </Sequence>
    )}
    durationInFrames={135} // 4.5s @ 30fps
    fps={30}
    width={1920}
    height={1080}
  />
);
```

Render the clip to MP4:

```bash
npx remotion render src/index.ts EscapementBeat out/s02-escapement.mp4
```

---

### 3. Assemble, Check Cuts & Burn Captions With FFmpeg

#### Combine rendered scene clips into one timeline
Create `clips.txt`:
```text
file 'out/s01.mp4'
file 'out/s02-escapement.mp4'
file 'out/s03.mp4'
```

Concatenate and mux with your voice-over:
```bash
ffmpeg -f concat -safe 0 -i clips.txt -i voiceover.wav \
  -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium \
  -c:a aac -b:a 192k -shortest \
  out/final-documentary.mp4
```

#### Burn clean documentary subtitles (SRT from Whisper)
```bash
ffmpeg -i out/final-documentary.mp4 \
  -vf "subtitles=captions/voiceover.srt:force_style='FontName=Inter,FontSize=20,PrimaryColour=&H00F8FAFC&,BackColour=&H7A000000&,BorderStyle=3,Outline=1,MarginV=42'" \
  -c:a copy \
  out/final-with-captions.mp4
```

#### Audit scene-change timestamps (spot > 5s holds)
```bash
ffmpeg -i out/final-documentary.mp4 \
  -vf "select='gt(scene,0.35)',showinfo" -f null - 2>&1 | grep pts_time
```

Look for gaps larger than **5.0 seconds** between printed `pts_time` values — those are spots where you should add a cutaway reveal, framing shift, or fresh angle.

---

## Core 5-Second Pacing Rules (Summary)

From `templates/5sec-pacing-rules.json`:

| Rule | Default | Why It Matters |
| :--- | :--- | :--- |
| `maxHoldSeconds` | `5.0s` | Prevents visual fatigue and mid-video drop-offs. |
| `introHookMaxHoldSeconds` | `2.5s` | Keeps the first 15 seconds crisp and energetic. |
| `forbidConsecutiveSameShotType` | `true` | Stops back-to-back identical compositions. |
| `forbidConsecutiveSameTransition` | `true` | Makes editing rhythm feel deliberate. |
| `forbidPingPongLoops` | `true` | Avoids cheap forward-backward looping clips. |
| `patternInterruptIntervalSeconds` | `15.0s` | Resets viewer attention with contrast beats. |

> **Note:** Swapping subtitle text or lower-thirds alone does **not** reset the 5-second visual timer (`countsAsReset: false`).

---

## Deploy Free on GitHub Pages

1. Push this repository to GitHub (for example, `https://github.com/<you>/faceless-visual-pacing-kit`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait ~60 seconds — your live site will be available at:
   `https://<you>.github.io/faceless-visual-pacing-kit/`

Because `.nojekyll` is included, GitHub Pages serves `index.html`, `assets/`, `templates/`, and `examples/` cleanly with no build step.

---

## Local Preview (Optional)

To test `fetch()` loading from `templates/` and `examples/` locally:

```bash
python -m http.server 8000
# Open http://localhost:8000
```

---

## License

Released under the [MIT License](LICENSE). Use it freely in personal, educational, and commercial video projects.
