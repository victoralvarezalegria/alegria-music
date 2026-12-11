"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

// Step levels: 3 = accent, 2 = normal, 1 = soft, 0 = silent. Tap a step to cycle.
type Level = 0 | 1 | 2 | 3;

const TEXT = {
  es: {
    lead: "Una herramienta gratuita de Víctor Alegría",
    sub: "Elige el compás y la subdivisión. Toca cada pulso para decidir cómo suena: acento, normal, suave o en silencio.",
    tempo: "Tempo",
    meter: "Compás",
    subdiv: "Subdivisión",
    subNames: ["Negras", "Corcheas", "Tresillos", "Semicorcheas"],
    start: "Empezar",
    stop: "Parar",
    tap: "Tap",
    volume: "Volumen",
    patterns: "Patrones",
    pDefault: "Normal",
    pBeats: "Solo tiempos",
    pOff: "Contratiempo",
    pOne: "Solo el 1",
    pClear: "Silencio",
    legend: ["Acento", "Normal", "Suave", "Silencio"],
    hint: "Barra espaciadora: empezar o parar · Flechas: tempo ±1 (con Mayús ±10)",
    beat: "Tiempo",
  },
  en: {
    lead: "A free tool by Víctor Alegría",
    sub: "Pick the time signature and subdivision. Tap any step to choose how it sounds: accent, normal, soft or silent.",
    tempo: "Tempo",
    meter: "Time signature",
    subdiv: "Subdivision",
    subNames: ["Quarters", "Eighths", "Triplets", "Sixteenths"],
    start: "Start",
    stop: "Stop",
    tap: "Tap",
    volume: "Volume",
    patterns: "Patterns",
    pDefault: "Default",
    pBeats: "Beats only",
    pOff: "Off-beats",
    pOne: "Only beat 1",
    pClear: "Silence",
    legend: ["Accent", "Normal", "Soft", "Silent"],
    hint: "Space: start or stop · Arrows: tempo ±1 (Shift ±10)",
    beat: "Beat",
  },
};

const STORE = "metronomo-alegria-v1";
const MIN_BPM = 20;
const MAX_BPM = 320;
const UNITS = [2, 4, 8];

function defaultPattern(beats: number, sub: number): Level[] {
  return Array.from({ length: beats * sub }, (_, i) => (i === 0 ? 3 : i % sub === 0 ? 2 : 1) as Level);
}

function clampBpm(v: number) {
  return Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(v)));
}

export function Metronome() {
  const { lang } = useLanguage();
  const tx = lang === "es" ? TEXT.es : TEXT.en;

  const [bpm, setBpm] = useState(80);
  const [beats, setBeats] = useState(3);
  const [unit, setUnit] = useState(4);
  const [sub, setSub] = useState(4);
  const [pattern, setPattern] = useState<Level[]>(() => defaultPattern(3, 4));
  const [volume, setVolume] = useState(0.8);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [loaded, setLoaded] = useState(false);

  // Live values for the audio scheduler (it runs outside React renders).
  const live = useRef({ bpm, sub, pattern, volume });
  useEffect(() => {
    live.current = { bpm, sub, pattern, volume };
  }, [bpm, sub, pattern, volume]);

  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const nextTime = useRef(0);
  const stepRef = useRef(0);
  const queue = useRef<{ step: number; time: number }[]>([]);
  const taps = useRef<number[]>([]);
  const wakeLock = useRef<{ release: () => Promise<void> } | null>(null);

  // Restore the last settings (after hydration, so server and client HTML match).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE) || "null");
      if (s && s.beats * s.sub === s.pattern?.length) {
        setBpm(clampBpm(s.bpm));
        setBeats(s.beats);
        setUnit(UNITS.includes(s.unit) ? s.unit : 4);
        setSub(s.sub);
        setPattern(s.pattern);
        setVolume(typeof s.volume === "number" ? s.volume : 0.8);
      }
    } catch {}
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE, JSON.stringify({ bpm, beats, unit, sub, pattern, volume }));
    } catch {}
  }, [loaded, bpm, beats, unit, sub, pattern, volume]);

  const click = useCallback((ctx: AudioContext, time: number, level: Level) => {
    if (level === 0) return;
    const freq = level === 3 ? 1760 : level === 2 ? 1100 : 880;
    const peak = (level === 3 ? 1 : level === 2 ? 0.7 : 0.32) * live.current.volume;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    osc.connect(gain).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.06);
  }, []);

  const schedule = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    while (nextTime.current < ctx.currentTime + 0.12) {
      const { bpm: b, sub: s, pattern: p } = live.current;
      const step = stepRef.current % p.length;
      click(ctx, nextTime.current, p[step]);
      queue.current.push({ step, time: nextTime.current });
      nextTime.current += 60 / b / s;
      stepRef.current = step + 1;
    }
  }, [click]);

  const draw = useCallback(() => {
    const frame = () => {
      const ctx = ctxRef.current;
      if (ctx) {
        let shown = -1;
        while (queue.current.length && queue.current[0].time <= ctx.currentTime) {
          shown = queue.current.shift()!.step;
        }
        if (shown >= 0) setCurrent(shown);
      }
      rafRef.current = requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const start = useCallback(async () => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new AC();
    }
    const ctx = ctxRef.current;
    await ctx.resume();
    stepRef.current = 0;
    queue.current = [];
    nextTime.current = ctx.currentTime + 0.06;
    schedule();
    timerRef.current = window.setInterval(schedule, 25);
    draw();
    setPlaying(true);
    try {
      const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } };
      if (nav.wakeLock) wakeLock.current = await nav.wakeLock.request("screen");
    } catch {}
  }, [schedule, draw]);

  const stop = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    timerRef.current = null;
    rafRef.current = null;
    queue.current = [];
    setPlaying(false);
    setCurrent(-1);
    wakeLock.current?.release().catch(() => {});
    wakeLock.current = null;
  }, []);

  useEffect(() => () => stop(), [stop]);

  const toggle = useCallback(() => (playing ? stop() : start()), [playing, start, stop]);

  // A new meter or subdivision restarts the bar from step 1.
  const reshape = (nb: number, ns: number) => {
    setBeats(nb);
    setSub(ns);
    setPattern(defaultPattern(nb, ns));
    stepRef.current = 0;
  };

  const applyPreset = (kind: "default" | "beats" | "off" | "one" | "clear") => {
    let s = sub;
    if (kind === "off" && s === 1) {
      s = 2;
      setSub(2);
    }
    const p = Array.from({ length: beats * s }, (_, i): Level => {
      const pos = i % s;
      if (kind === "default") return i === 0 ? 3 : pos === 0 ? 2 : 1;
      if (kind === "beats") return i === 0 ? 3 : pos === 0 ? 2 : 0;
      if (kind === "one") return i === 0 ? 3 : 0;
      if (kind === "clear") return 0;
      const off = s === 3 ? 2 : Math.floor(s / 2); // the "and" (or the last triplet note)
      return pos === off ? 2 : 0;
    });
    setPattern(p);
    stepRef.current = 0;
  };

  const cycle = (i: number) =>
    setPattern((p) => p.map((v, k) => (k === i ? ((v === 0 ? 3 : v - 1) as Level) : v)));

  const tap = () => {
    const now = performance.now();
    const t = taps.current.filter((x) => now - x < 2500);
    t.push(now);
    taps.current = t.slice(-6);
    if (taps.current.length >= 2) {
      const gaps = taps.current.slice(1).map((x, k) => x - taps.current[k]);
      const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
      setBpm(clampBpm(60000 / avg));
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA")) return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      } else if (e.key === "ArrowUp" || e.key === "ArrowRight") {
        e.preventDefault();
        setBpm((b) => clampBpm(b + (e.shiftKey ? 10 : 1)));
      } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
        e.preventDefault();
        setBpm((b) => clampBpm(b - (e.shiftKey ? 10 : 1)));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const groups = Array.from({ length: beats }, (_, b) => pattern.slice(b * sub, b * sub + sub));

  return (
    <div className="metro">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="m-head">
        <div className="m-lead">{tx.lead}</div>
        <h1>
          Metrónomo <em>Alegría</em>
        </h1>
        <p className="m-sub">{tx.sub}</p>
      </section>

      <section className="m-card" aria-label="Metrónomo Alegría">
        <div className="m-tempo">
          <button className="m-round" onClick={() => setBpm((b) => clampBpm(b - 1))} aria-label="-1 BPM">
            −
          </button>
          <div className="m-bpm">
            <input
              type="number"
              inputMode="numeric"
              min={MIN_BPM}
              max={MAX_BPM}
              value={bpm}
              onChange={(e) => setBpm(clampBpm(Number(e.target.value) || MIN_BPM))}
              aria-label={tx.tempo}
            />
            <span>BPM</span>
          </div>
          <button className="m-round" onClick={() => setBpm((b) => clampBpm(b + 1))} aria-label="+1 BPM">
            +
          </button>
        </div>
        <input
          className="m-slider"
          type="range"
          min={MIN_BPM}
          max={MAX_BPM}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          aria-label={tx.tempo}
        />

        <div className="m-controls">
          <label className="m-field">
            <span>{tx.meter}</span>
            <div className="m-meter">
              <select value={beats} onChange={(e) => reshape(Number(e.target.value), sub)} aria-label={tx.meter}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <b>/</b>
              <select value={unit} onChange={(e) => setUnit(Number(e.target.value))} aria-label={tx.meter}>
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </label>
          <div className="m-field">
            <span>{tx.subdiv}</span>
            <div className="m-seg" role="group" aria-label={tx.subdiv}>
              {[1, 2, 3, 4].map((n) => (
                <button key={n} className={sub === n ? "on" : ""} onClick={() => reshape(beats, n)} title={tx.subNames[n - 1]}>
                  {["♩", "♫", "3", "♬"][n - 1]}
                  <small>{tx.subNames[n - 1]}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="m-grid" style={{ ["--cols" as string]: String(Math.min(beats, sub >= 3 ? 4 : 6)), ["--mcols" as string]: String(Math.min(beats, 3)) }}>
          {groups.map((g, b) => (
            <div className="m-beat" key={b}>
              <div className="m-num">{b + 1}</div>
              <div className="m-steps">
                {g.map((lv, k) => {
                  const i = b * sub + k;
                  return (
                    <button
                      key={i}
                      className={`m-step l${lv}${current === i ? " now" : ""}`}
                      onClick={() => cycle(i)}
                      aria-label={`${tx.beat} ${b + 1}.${k + 1}: ${tx.legend[3 - lv]}`}
                    >
                      <i />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="m-legend" aria-hidden="true">
          {[3, 2, 1, 0].map((lv) => (
            <span key={lv}>
              <i className={`l${lv}`} />
              {tx.legend[3 - lv]}
            </span>
          ))}
        </div>

        <div className="m-presets">
          <span>{tx.patterns}</span>
          <button onClick={() => applyPreset("default")}>{tx.pDefault}</button>
          <button onClick={() => applyPreset("beats")}>{tx.pBeats}</button>
          <button onClick={() => applyPreset("off")}>{tx.pOff}</button>
          <button onClick={() => applyPreset("one")}>{tx.pOne}</button>
          <button onClick={() => applyPreset("clear")}>{tx.pClear}</button>
        </div>

        <div className="m-play">
          <button className="m-tap" onClick={tap}>
            {tx.tap}
          </button>
          <button className={`m-go${playing ? " on" : ""}`} onClick={toggle}>
            {playing ? tx.stop : tx.start}
          </button>
          <label className="m-vol">
            <span>{tx.volume}</span>
            <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          </label>
        </div>
        <p className="m-hint">{tx.hint}</p>
      </section>
    </div>
  );
}

const css = `
.metro { --bg:#1a1d24; --card:#22262f; --raised:#2a2e38; --line:#2e3340; --ink:#e8e8e8; --muted:#8a8f9a; --accent:#FF6B35;
  background: var(--bg); color: var(--ink); font-family: var(--font-body), "Space Grotesk", Helvetica, Arial, sans-serif;
  padding: 140px 20px 100px; min-height: 100vh; }
.m-head { text-align: center; max-width: 720px; margin: 0 auto; }
.m-lead { font-size: 12px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--accent); }
.m-head h1 { font-family: var(--font-heading), "Cormorant Garamond", Georgia, serif; font-weight: 300; font-size: clamp(44px, 7vw, 76px); line-height: 1.05; margin-top: 14px; }
.m-head h1 em { font-style: italic; color: var(--accent); }
.m-sub { color: var(--muted); font-size: 16px; line-height: 1.6; margin: 16px auto 0; max-width: 560px; }
.m-card { max-width: 760px; margin: 44px auto 0; background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 34px 30px 26px; box-shadow: 0 30px 80px rgba(0,0,0,.35); }
.m-tempo { display: flex; align-items: center; justify-content: center; gap: 26px; }
.m-round { width: 52px; height: 52px; border-radius: 50%; border: 1px solid var(--line); background: var(--raised); color: var(--ink); font-size: 26px; line-height: 1; cursor: pointer; transition: border-color .2s; }
.m-round:hover { border-color: var(--accent); }
.m-bpm { display: flex; flex-direction: column; align-items: center; }
.m-bpm input { width: 3.4ch; background: none; border: 0; color: #fff; text-align: center; font-family: var(--font-heading), "Cormorant Garamond", Georgia, serif; font-weight: 300; font-size: 96px; line-height: 1; -moz-appearance: textfield; }
.m-bpm input::-webkit-outer-spin-button, .m-bpm input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.m-bpm input:focus { outline: none; color: var(--accent); }
.m-bpm span { font-size: 12px; letter-spacing: .22em; color: var(--muted); }
.m-slider { width: 100%; margin-top: 22px; accent-color: var(--accent); }
.m-controls { display: flex; flex-wrap: wrap; gap: 22px; justify-content: space-between; margin-top: 28px; }
.m-field { display: flex; flex-direction: column; gap: 8px; }
.m-field > span { font-size: 11px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); }
.m-meter { display: flex; align-items: center; gap: 8px; }
.m-meter b { font-family: var(--font-heading), Georgia, serif; font-size: 28px; font-weight: 300; color: var(--muted); }
.m-meter select { appearance: none; background: var(--raised); color: #fff; border: 1px solid var(--line); border-radius: 6px; padding: 8px 14px; font-size: 20px; font-family: inherit; cursor: pointer; text-align: center; }
.m-seg { display: flex; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
.m-seg button { background: var(--raised); color: var(--ink); border: 0; border-left: 1px solid var(--line); padding: 8px 14px; font-size: 18px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 72px; }
.m-seg button:first-child { border-left: 0; }
.m-seg button small { font-size: 10px; letter-spacing: .06em; color: var(--muted); }
.m-seg button.on { background: var(--accent); color: #fff; }
.m-seg button.on small { color: #fff; }
.m-grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: 14px; margin-top: 30px; }
.m-beat { background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 10px 10px 12px; }
.m-num { font-family: var(--font-heading), Georgia, serif; font-size: 22px; color: var(--muted); text-align: center; line-height: 1; margin-bottom: 8px; }
.m-steps { display: flex; gap: 6px; height: 84px; }
.m-step { flex: 1; display: flex; align-items: flex-end; background: none; border: 0; padding: 0; cursor: pointer; border-radius: 4px; }
.m-step i { display: block; width: 100%; border-radius: 4px; transition: background .08s, transform .08s, box-shadow .08s; }
.m-step.l3 i { height: 100%; background: var(--accent); }
.m-step.l2 i { height: 70%; background: #d9dbe0; }
.m-step.l1 i { height: 40%; background: #6b7080; }
.m-step.l0 i { height: 12%; background: transparent; border: 1px dashed #4a5060; }
.m-step.now i { box-shadow: 0 0 0 2px #fff, 0 0 18px rgba(255,107,53,.75); transform: scaleY(1.04); }
.m-step:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.m-legend { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin-top: 16px; font-size: 12px; color: var(--muted); }
.m-legend span { display: inline-flex; align-items: center; gap: 6px; }
.m-legend i { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
.m-legend i.l3 { background: var(--accent); } .m-legend i.l2 { background: #d9dbe0; } .m-legend i.l1 { background: #6b7080; } .m-legend i.l0 { border: 1px dashed #4a5060; }
.m-presets { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: center; margin-top: 22px; }
.m-presets span { font-size: 11px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); margin-right: 4px; }
.m-presets button { background: none; border: 1px solid var(--line); color: var(--ink); border-radius: 999px; padding: 7px 14px; font-size: 13px; font-family: inherit; cursor: pointer; }
.m-presets button:hover { border-color: var(--accent); color: #fff; }
.m-play { display: grid; grid-template-columns: 1fr 1.4fr 1fr; gap: 14px; align-items: center; margin-top: 28px; }
.m-tap { background: var(--raised); border: 1px solid var(--line); color: var(--ink); border-radius: 6px; padding: 16px; font-size: 14px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; font-family: inherit; cursor: pointer; }
.m-tap:active { border-color: var(--accent); }
.m-go { background: var(--accent); color: #fff; border: 0; border-radius: 6px; padding: 18px; font-size: 15px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; font-family: inherit; cursor: pointer; box-shadow: 0 10px 30px rgba(255,107,53,.35); }
.m-go.on { background: #fff; color: #1a1d24; box-shadow: none; }
.m-vol { display: flex; flex-direction: column; gap: 6px; font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); }
.m-vol input { accent-color: var(--accent); width: 100%; }
.m-hint { text-align: center; color: var(--muted); font-size: 12px; margin-top: 18px; }
@media (max-width: 640px) {
  .metro { padding-top: 110px; }
  .m-card { padding: 26px 16px 20px; }
  .m-bpm input { font-size: 76px; }
  .m-controls { flex-direction: column; align-items: center; }
  .m-field { align-items: center; }
  .m-seg button { min-width: 0; padding: 8px 10px; }
  .m-grid { grid-template-columns: repeat(var(--mcols), minmax(0, 1fr)); gap: 8px; }
  .m-steps { height: 64px; gap: 4px; }
  .m-play { grid-template-columns: 1fr 1.6fr; }
  .m-vol { grid-column: 1 / -1; }
  .m-hint { display: none; }
}
`;
