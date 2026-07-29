"use client";

import { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/lib/data";

export default function HeroRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    timer.current = setInterval(() => setI((p) => (p + 1) % PRODUCTS.length), 3200);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [paused]);

  const p = PRODUCTS[i];

  return (
    <div className="rotator reveal d2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="rotator__ring" aria-hidden="true" />
      <div className="rotator__stage">
        {PRODUCTS.map((prod, idx) => (
          <div key={prod.slug} className={"rotator__slide" + (idx === i ? " is-active" : "")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={prod.image} alt={prod.name} />
          </div>
        ))}
      </div>
      <div className="rotator__label">
        <div className="name">{p.name}</div>
        <div className="tag">{p.tagline}</div>
      </div>
      <div className="rotator__dots">
        {PRODUCTS.map((prod, idx) => (
          <button key={prod.slug} type="button" className={idx === i ? "on" : ""}
            aria-label={prod.name} onClick={() => setI(idx)} />
        ))}
      </div>
    </div>
  );
}
