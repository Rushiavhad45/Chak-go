"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme, ACCENTS } from "./ThemeProvider";
import { Icon } from "./Icons";

const NAV: [string, string][] = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Testimonials", "/testimonials"],
  ["FAQs", "/faqs"],
  ["Contact", "/contact"],
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname() || "/";
  const { theme, accent, soundOn, setTheme, setAccent, toggleTheme, toggleSound, sfx } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [palOpen, setPalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = () => setPalOpen(false);
    if (palOpen) document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [palOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav className={"nav" + (scrolled ? " scrolled" : "")}>
        <div className="container nav__inner">
          <Link className="brand" href="/" aria-label="Chak & Go — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-ink" src="/images/logo-ink.png" alt="Chak & Go" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-cream" src="/images/logo-cream.png" alt="" />
          </Link>

          <div className="nav__links">
            {NAV.map(([label, href]) => (
              <Link key={href} href={href} className={isActive(pathname, href) ? "active" : ""}>
                {label}
              </Link>
            ))}
          </div>

          <div className="nav__tools">
            <button className={"icon-btn" + (soundOn ? "" : " is-off")} type="button"
              onClick={toggleSound} aria-label={soundOn ? "Mute sounds" : "Unmute sounds"}>
              <Icon name={soundOn ? "sound" : "mute"} />
            </button>

            <div className="pal-wrap">
              <button className="icon-btn" type="button" aria-label="Change colour theme"
                onClick={(e) => { e.stopPropagation(); setPalOpen((v) => !v); sfx("tick"); }}>
                <Icon name="drop" />
              </button>
              <div className={"pal-pop" + (palOpen ? " open" : "")} role="menu" onClick={(e) => e.stopPropagation()}>
                <h5>Accent</h5>
                <div className="swatches">
                  {ACCENTS.map(([name, hex]) => (
                    <button key={name} className="swatch" style={{ background: hex }}
                      aria-label={`${name} accent`} aria-pressed={accent === name}
                      onClick={() => { setAccent(name); sfx("pop"); }} />
                  ))}
                </div>
                <h5>Mode</h5>
                <div className="modes">
                  <button className="mode-btn" type="button" aria-pressed={theme === "light"}
                    onClick={() => { setTheme("light"); sfx("off"); }}>Day</button>
                  <button className="mode-btn" type="button" aria-pressed={theme === "dark"}
                    onClick={() => { setTheme("dark"); sfx("on"); }}>Night</button>
                </div>
              </div>
            </div>

            <button className="icon-btn" type="button" onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}>
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>

            <Link className="btn btn-primary btn-sm hide-mobile" href="/products">Order now</Link>

            <button className="icon-btn burger" type="button" aria-label="Open menu"
              onClick={() => { setMenuOpen(true); sfx("pop"); }}>
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </nav>

      <div className={"mobile-menu" + (menuOpen ? " open" : "")}>
        <button className="icon-btn mm-close" type="button" aria-label="Close menu"
          onClick={() => setMenuOpen(false)}>
          <Icon name="close" />
        </button>
        {NAV.map(([label, href], i) => (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}<span className="idx">0{i + 1}</span>
          </Link>
        ))}
        <Link className="btn btn-primary btn-lg" href="/products" onClick={() => setMenuOpen(false)}
          style={{ marginTop: "1.5rem" }}>
          Order now <Icon name="arrow" />
        </Link>
      </div>
    </>
  );
}
