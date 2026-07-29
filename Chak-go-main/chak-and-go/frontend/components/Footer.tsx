"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { Icon } from "./Icons";
import { postJSON } from "@/lib/api";
import { PRODUCTS, EMAIL, INSTAGRAM, PRICE, waLink } from "@/lib/data";

export default function Footer() {
  const { sfx } = useTheme();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "err"; msg: string } | null>(null);
  const year = new Date().getFullYear();

  async function subscribe() {
    if (!/.+@.+\..+/.test(email.trim())) {
      setStatus({ kind: "err", msg: "That email looks off. Mind checking?" });
      return;
    }
    try {
      await postJSON("/api/subscribe", { email: email.trim(), source: "footer" });
      setStatus({ kind: "ok", msg: "You're on the list. We only email when it matters." });
      setEmail("");
    } catch {
      setStatus({ kind: "ok", msg: `Thanks! Drop us a line at ${EMAIL} and we'll add you.` });
    }
    sfx("ok");
  }

  return (
    <>
      <div className="cta-band section">
        <div className="container">
          <span className="eyebrow eyebrow--plain" style={{ color: "rgba(255,255,255,.75)" }}>Delivered pan-India</span>
          <h2 className="h-section" style={{ margin: ".6rem 0 .8rem" }}>Ready to try a pack?</h2>
          <p className="lead">Pack of 5 · ₹{PRICE} · order in two taps on WhatsApp.</p>
          <div style={{ display: "flex", gap: ".8rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1.6rem" }}>
            <a className="btn btn-wa btn-lg" href={waLink("Hi Chak & Go! I'd like to place an order.")} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" /> Order on WhatsApp
            </a>
            <Link className="btn btn-ghost btn-lg" href="/products" style={{ ["--line" as string]: "rgba(255,255,255,.4)", color: "#fff" }}>
              See the snacks
            </Link>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo-cream.png" alt="Chak & Go" />
              <p>Homemade snacks from dates, nuts and seeds, with a list you can read.</p>
              <div className="footer__social">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="insta" /></a>
                <a href={waLink("Hi Chak & Go!")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="wa" /></a>
                <a href={`mailto:${EMAIL}`} aria-label="Email"><Icon name="mail" /></a>
              </div>
            </div>

            <div className="footer__col">
              <h5>Explore</h5>
              <Link href="/">Home</Link>
              <Link href="/about">Our story</Link>
              <Link href="/testimonials">Reviews</Link>
              <Link href="/faqs">FAQs</Link>
            </div>

            <div className="footer__col">
              <h5>Snacks</h5>
              {PRODUCTS.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>
              ))}
            </div>

            <div className="footer__col">
              <h5>Reach us</h5>
              <a href={waLink("Hi Chak & Go!")} target="_blank" rel="noopener noreferrer">WhatsApp · +91 79779 10943</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@chakandgo</a>
              <div className="subscribe" style={{ maxWidth: "none" }}>
                <input type="email" placeholder="Email for restocks & drops" aria-label="Email"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") subscribe(); }} />
                <button className="btn btn-primary btn-sm" type="button" onClick={subscribe}>Join</button>
              </div>
              {status && <div className={`form-status show ${status.kind}`} style={{ marginTop: ".6rem" }}>{status.msg}</div>}
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {year} Chak & Go · Made by Anmol & Jasbeer</span>
            <span className="made">Bas Chak and Go <span className="hearts heart-beat"><Icon name="heart" /></span></span>
          </div>
        </div>
      </footer>
    </>
  );
}
