"use client";

import React, { createContext, useContext, useCallback, useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";
export type SfxName = "pop" | "tick" | "on" | "off" | "ok";

interface ThemeCtx {
  theme: Theme;
  accent: string;
  soundOn: boolean;
  setTheme: (t: Theme) => void;
  setAccent: (a: string) => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  sfx: (name: SfxName) => void;
}

const Ctx = createContext<ThemeCtx | null>(null);

export const ACCENTS: [string, string][] = [
  ["terracotta", "#CF5033"],
  ["leaf", "#2E9E68"],
  ["ocean", "#1E77BE"],
  ["berry", "#9A2A3D"],
  ["gold", "#C68A1B"],
];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [accent, setAccentState] = useState<string>("terracotta");
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const actx = useRef<AudioContext | null>(null);

  // hydrate from the attributes the pre-paint script already applied
  useEffect(() => {
    const d = document.documentElement;
    setThemeState((d.getAttribute("data-theme") as Theme) || "light");
    setAccentState(d.getAttribute("data-accent") || "terracotta");
    try { setSoundOn(localStorage.getItem("cg-sound") !== "off"); } catch { /* ignore */ }
    const unlock = () => { ctx(); window.removeEventListener("pointerdown", unlock); };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function ctx(): AudioContext | null {
    try {
      if (!actx.current) {
        const A = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!A) return null;
        actx.current = new A();
      }
      if (actx.current.state === "suspended") actx.current.resume();
    } catch { return null; }
    return actx.current;
  }

  const blip = useCallback((freq: number, opt: { dur?: number; vol?: number; type?: OscillatorType; slideTo?: number } = {}) => {
    if (!soundOn) return;
    const c = ctx(); if (!c) return;
    const t = c.currentTime, dur = opt.dur ?? 0.12, vol = opt.vol ?? 0.05;
    const o = c.createOscillator(), g = c.createGain();
    o.type = opt.type ?? "sine";
    o.frequency.setValueAtTime(freq, t);
    if (opt.slideTo) o.frequency.exponentialRampToValueAtTime(opt.slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }, [soundOn]);

  const sfx = useCallback((name: SfxName) => {
    if (!soundOn) return;
    if (name === "pop") blip(300, { slideTo: 540, dur: 0.11, type: "triangle", vol: 0.06 });
    else if (name === "tick") blip(680, { dur: 0.05, type: "sine", vol: 0.035 });
    else if (name === "on") blip(420, { slideTo: 660, dur: 0.09, type: "sine", vol: 0.05 });
    else if (name === "off") blip(520, { slideTo: 300, dur: 0.11, type: "sine", vol: 0.05 });
    else if (name === "ok") { blip(523, { dur: 0.09, vol: 0.05, type: "triangle" }); setTimeout(() => blip(784, { dur: 0.14, vol: 0.05, type: "triangle" }), 90); }
  }, [soundOn, blip]);

  const setTheme = useCallback((t: Theme) => {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("cg-theme", t); } catch { /* ignore */ }
    setThemeState(t);
  }, []);

  const setAccent = useCallback((a: string) => {
    document.documentElement.setAttribute("data-accent", a);
    try { localStorage.setItem("cg-accent", a); } catch { /* ignore */ }
    setAccentState(a);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    sfx(next === "dark" ? "on" : "off");
  }, [theme, setTheme, sfx]);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      try { localStorage.setItem("cg-sound", next ? "on" : "off"); } catch { /* ignore */ }
      if (next) setTimeout(() => blip(420, { slideTo: 660, dur: 0.09, vol: 0.05 }), 0);
      return next;
    });
  }, [blip]);

  return (
    <Ctx.Provider value={{ theme, accent, soundOn, setTheme, setAccent, toggleTheme, toggleSound, sfx }}>
      {children}
    </Ctx.Provider>
  );
}

export function useTheme(): ThemeCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useTheme must be used within ThemeProvider");
  return c;
}
