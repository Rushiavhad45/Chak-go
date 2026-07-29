"use client";

import { useEffect, useState } from "react";

export default function IntroVeil() {
  const [gone, setGone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setGone(true), reduce ? 150 : 900);
    const t2 = setTimeout(() => setRemoved(true), reduce ? 500 : 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (removed) return null;
  return (
    <div className={"intro-veil" + (gone ? " gone" : "")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo-white.png" alt="Chak & Go" />
    </div>
  );
}
