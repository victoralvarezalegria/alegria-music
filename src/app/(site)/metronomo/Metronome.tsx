"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

// One sound only (2026-12-11, his call): every step is either on or off.
// The bar is one long line of steps, up to 64 beats, so he can build bars of 16, 20
// or more and subdivide them. The first step of every beat is marked clearly.

const TEXT = {
  es: {
    lead: "Una herramienta gratuita de Víctor Alegría",
    sub: "Elige cuántos tiempos tiene el compás y cómo se dividen. Toca cada casilla para que suene o no suene.",
    beats: "Tiempos",
    unit: "Figura",
    subdiv: "Subdivisión",
    subNames: ["Negras", "Corcheas", "Tresillos", "Semicorcheas"],
    start: "Empezar",
    stop: "Parar",
    tap: "Tap",
    volume: "Volumen",
    step: "Tiempo",
    on: "suena",
    off: "en silencio",
  },
  en: {
    lead: "A free tool by Víctor Alegría",
    sub: "Choose how many beats the bar has and how each one is divided. Tap any box to make it sound or stay silent.",
    beats: "Beats",
    unit: "Note value",
    subdiv: "Subdivision",
    subNames: ["Quarters", "Eighths", "Triplets", "Sixteenths"],
    start: "Start",
    stop: "Stop",
    tap: "Tap",
    volume: "Volume",
    step: "Beat",
    on: "on",
    off: "silent",
  },
};

const STORE = "metronomo-alegria-v2";
const MIN_BPM = 20;
const MAX_BPM = 320;
const MAX_BEATS = 64;
const UNITS = [2, 4, 8, 16];
const QUICK_BEATS = [3, 4, 8, 12, 16, 20, 24, 32];

const beatsOnly = (beats: number, sub: number) => Array.from({ length: beats * sub }, (_, i) => i % sub === 0);
const clampBpm = (v: number) => Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(v)));
const clampBeats = (v: number) => Math.max(1, Math.min(MAX_BEATS, Math.round(v)));

export function Metronome() {
  const { lang, setLang } = useLanguage();
  const tx = lang === "es" ? TEXT.es : TEXT.en;

  const [bpm, setBpm] = useState(80);
  const [beats, setBeats] = useState(3);
  const [unit, setUnit] = useState(4);
  const [sub, setSub] = useState(4);
  const [pattern, setPattern] = useState<boolean[]>(() => beatsOnly(3, 4));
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
      if (s && Array.isArray(s.pattern) && s.beats * s.sub === s.pattern.length) {
        setBpm(clampBpm(s.bpm));
        setBeats(clampBeats(s.beats));
        setUnit(UNITS.includes(s.unit) ? s.unit : 4);
        setSub(s.sub);
        setPattern(s.pattern.map(Boolean));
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

  // The one sound: a short, clean click.
  const click = useCallback((ctx: AudioContext, time: number) => {
    const peak = 0.9 * live.current.volume;
    if (peak <= 0) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 1200;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(peak, time + 0.001);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);
    osc.connect(gain).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.045);
  }, []);

  const schedule = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    while (nextTime.current < ctx.currentTime + 0.12) {
      const { bpm: b, sub: s, pattern: p } = live.current;
      const step = stepRef.current % p.length;
      if (p[step]) click(ctx, nextTime.current);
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

  // More or fewer beats keeps what is already drawn; new beats come in "beat only".
  const changeBeats = (n: number) => {
    const nb = clampBeats(n);
    setBeats(nb);
    setPattern((p) => Array.from({ length: nb * sub }, (_, i) => (i < p.length ? p[i] : i % sub === 0)));
  };

  // A new subdivision starts again from "beats only".
  const changeSub = (ns: number) => {
    setSub(ns);
    setPattern(beatsOnly(beats, ns));
    stepRef.current = 0;
  };

  const flip = (i: number) => setPattern((p) => p.map((v, k) => (k === i ? !v : v)));

  const tap = () => {
    const now = performance.now();
    const t = taps.current.filter((x) => now - x < 2500);
    t.push(now);
    taps.current = t.slice(-6);
    if (taps.current.length >= 2) {
      const gaps = taps.current.slice(1).map((x, k) => x - taps.current[k]);
      setBpm(clampBpm(60000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length)));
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
        <div className="m-lang" role="group" aria-label="Language / Idioma">
          <button className={lang !== "es" ? "on" : ""} onClick={() => setLang("en")} aria-pressed={lang !== "es"}>
            EN
          </button>
          <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")} aria-pressed={lang === "es"}>
            ES
          </button>
        </div>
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
              aria-label="BPM"
            />
            <span>BPM</span>
          </div>
          <button className="m-round" onClick={() => setBpm((b) => clampBpm(b + 1))} aria-label="+1 BPM">
            +
          </button>
        </div>
        <input className="m-slider" type="range" min={MIN_BPM} max={MAX_BPM} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} aria-label="BPM" />

        <div className="m-controls">
          <div className="m-field">
            <span>{tx.beats}</span>
            <div className="m-beats">
              <button className="m-sq" onClick={() => changeBeats(beats - 1)} aria-label="-1">
                −
              </button>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_BEATS}
                value={beats}
                onChange={(e) => changeBeats(Number(e.target.value) || 1)}
                aria-label={tx.beats}
              />
              <button className="m-sq" onClick={() => changeBeats(beats + 1)} aria-label="+1">
                +
              </button>
              <b>/</b>
              <select value={unit} onChange={(e) => setUnit(Number(e.target.value))} aria-label={tx.unit}>
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <div className="m-quick">
              {QUICK_BEATS.map((n) => (
                <button key={n} className={beats === n ? "on" : ""} onClick={() => changeBeats(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="m-field">
            <span>{tx.subdiv}</span>
            <div className="m-seg" role="group" aria-label={tx.subdiv}>
              {[1, 2, 3, 4].map((n) => (
                <button key={n} className={sub === n ? "on" : ""} onClick={() => changeSub(n)} title={tx.subNames[n - 1]}>
                  {["♩", "♫", "3", "♬"][n - 1]}
                  <small>{tx.subNames[n - 1]}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="m-line">
          {groups.map((g, b) => (
            <div className={`m-beat${b === 0 ? " first" : ""}`} key={b}>
              <div className="m-num">{b + 1}</div>
              <div className="m-steps">
                {g.map((on, k) => {
                  const i = b * sub + k;
                  return (
                    <button
                      key={i}
                      className={`m-step${on ? " on" : ""}${k === 0 ? " head" : ""}${current === i ? " now" : ""}`}
                      onClick={() => flip(i)}
                      aria-label={`${tx.step} ${b + 1}${sub > 1 ? "." + (k + 1) : ""}: ${on ? tx.on : tx.off}`}
                      aria-pressed={on}
                    />
                  );
                })}
              </div>
            </div>
          ))}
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
.m-card { max-width: 1040px; margin: 44px auto 0; background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 34px 30px 26px; box-shadow: 0 30px 80px rgba(0,0,0,.35); }
.m-card { position: relative; }
.m-lang { position: absolute; top: 16px; right: 16px; display: flex; border: 1px solid var(--line); border-radius: 999px; overflow: hidden; }
.m-lang button { background: none; border: 0; color: var(--muted); padding: 6px 12px; font-size: 12px; font-weight: 600; letter-spacing: .12em; font-family: inherit; cursor: pointer; }
.m-lang button:hover { color: #fff; }
.m-lang button.on { background: var(--accent); color: #fff; }
.m-tempo { display: flex; align-items: center; justify-content: center; gap: 26px; }
.m-round { width: 52px; height: 52px; border-radius: 50%; border: 1px solid var(--line); background: var(--raised); color: var(--ink); font-size: 26px; line-height: 1; cursor: pointer; }
.m-round:hover, .m-sq:hover { border-color: var(--accent); }
.m-bpm { display: flex; flex-direction: column; align-items: center; }
.m-bpm input { width: 3.4ch; background: none; border: 0; color: #fff; text-align: center; font-family: var(--font-heading), "Cormorant Garamond", Georgia, serif; font-weight: 300; font-size: 96px; line-height: 1; -moz-appearance: textfield; }
.metro input[type=number]::-webkit-outer-spin-button, .metro input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.m-bpm input:focus { outline: none; color: var(--accent); }
.m-bpm span { font-size: 12px; letter-spacing: .22em; color: var(--muted); }
.m-slider { width: 100%; max-width: 720px; display: block; margin: 22px auto 0; accent-color: var(--accent); }
.m-controls { display: flex; flex-wrap: wrap; gap: 22px; justify-content: space-between; margin-top: 30px; }
.m-field { display: flex; flex-direction: column; gap: 8px; }
.m-field > span { font-size: 11px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); }
.m-beats { display: flex; align-items: center; gap: 6px; }
.m-sq { width: 40px; height: 44px; border-radius: 6px; border: 1px solid var(--line); background: var(--raised); color: var(--ink); font-size: 20px; cursor: pointer; }
.m-beats input { width: 3.2ch; height: 44px; background: var(--bg); border: 1px solid var(--line); border-radius: 6px; color: #fff; text-align: center; font-size: 22px; font-family: inherit; -moz-appearance: textfield; }
.m-beats input:focus { outline: none; border-color: var(--accent); }
.m-beats b { font-family: var(--font-heading), Georgia, serif; font-size: 28px; font-weight: 300; color: var(--muted); margin: 0 4px; }
.m-beats select { appearance: none; height: 44px; background: var(--raised); color: #fff; border: 1px solid var(--line); border-radius: 6px; padding: 0 14px; font-size: 20px; font-family: inherit; cursor: pointer; }
.m-quick { display: flex; flex-wrap: wrap; gap: 6px; }
.m-quick button { background: none; border: 1px solid var(--line); color: var(--muted); border-radius: 999px; padding: 4px 11px; font-size: 13px; font-family: inherit; cursor: pointer; }
.m-quick button:hover { color: #fff; border-color: var(--accent); }
.m-quick button.on { background: var(--accent); border-color: var(--accent); color: #fff; }
.m-seg { display: flex; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
.m-seg button { background: var(--raised); color: var(--ink); border: 0; border-left: 1px solid var(--line); padding: 8px 14px; font-size: 18px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 76px; }
.m-seg button:first-child { border-left: 0; }
.m-seg button small { font-size: 10px; letter-spacing: .06em; color: var(--muted); }
.m-seg button.on { background: var(--accent); color: #fff; }
.m-seg button.on small { color: #fff; }

/* The line: one group per beat, wrapping as long as it needs. */
.m-line { display: flex; flex-wrap: wrap; gap: 18px 14px; margin-top: 32px; padding: 22px 18px; background: var(--bg); border: 1px solid var(--line); border-radius: 8px; }
.m-beat { display: flex; flex-direction: column; gap: 8px; }
.m-num { font-size: 13px; font-weight: 600; color: var(--muted); line-height: 1; padding-left: 2px; }
.m-beat.first .m-num { color: var(--accent); }
.m-steps { display: flex; gap: 4px; }
.m-step { position: relative; width: 34px; height: 46px; border-radius: 5px; border: 1px solid #3c4252; background: transparent; cursor: pointer; padding: 0; transition: background .06s, box-shadow .06s; }
.m-step.on { background: #e8e8e8; border-color: #e8e8e8; }
/* First step of every beat: taller box, thick bar underneath. */
.m-step.head { border-color: #6b7080; }
.m-step.head.on { border-color: #fff; }
.m-step.head::after { content: ""; position: absolute; left: -1px; right: -1px; bottom: -9px; height: 4px; border-radius: 2px; background: #6b7080; }
.m-beat.first .m-step.head::after { background: var(--accent); }
.m-step.now { box-shadow: 0 0 0 3px var(--accent), 0 0 18px rgba(255,107,53,.6); }
.m-step:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

.m-play { display: grid; grid-template-columns: 1fr 1.4fr 1fr; gap: 14px; align-items: center; max-width: 760px; margin: 28px auto 0; }
.m-tap { background: var(--raised); border: 1px solid var(--line); color: var(--ink); border-radius: 6px; padding: 16px; font-size: 14px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; font-family: inherit; cursor: pointer; }
.m-tap:active { border-color: var(--accent); }
.m-go { background: var(--accent); color: #fff; border: 0; border-radius: 6px; padding: 18px; font-size: 15px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; font-family: inherit; cursor: pointer; box-shadow: 0 10px 30px rgba(255,107,53,.35); }
.m-go.on { background: #fff; color: #1a1d24; box-shadow: none; }
.m-vol { display: flex; flex-direction: column; gap: 6px; font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); }
.m-vol input { accent-color: var(--accent); width: 100%; }
@media (max-width: 640px) {
  .metro { padding-top: 110px; }
  .m-card { padding: 26px 14px 20px; }
  .m-bpm input { font-size: 76px; }
  .m-controls { flex-direction: column; align-items: center; }
  .m-field { align-items: center; }
  .m-quick { justify-content: center; }
  .m-seg button { min-width: 0; padding: 8px 10px; }
  .m-line { padding: 16px 10px; gap: 16px 10px; justify-content: center; }
  .m-step { width: 28px; height: 40px; }
  .m-play { grid-template-columns: 1fr 1.6fr; }
  .m-vol { grid-column: 1 / -1; }
  }
`;
