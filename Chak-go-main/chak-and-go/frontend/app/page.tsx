import Link from "next/link";
import IntroVeil from "@/components/IntroVeil";
import HeroRotator from "@/components/HeroRotator";
import { ProductGrid } from "@/components/ProductGrid";
import Testimonials from "@/components/Testimonials";
import { Icon } from "@/components/Icons";
import { PRODUCTS, TESTIMONIALS, PRICE } from "@/lib/data";

const TICKER = ["Made by hand", "No number nine", "Dates do the sweetening", "Less than 1\u00a0ml ghee a bite", "Nothing refined", "Best cold"];

export default function HomePage() {
  return (
    <>
      <IntroVeil />
      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <span className="eyebrow reveal">Homemade in small batches</span>
              <h1 className="h-display reveal d1">Bas Chak and Go <span className="heartword" aria-hidden="true">&#128154;</span></h1>
              <p className="lead reveal d2">Healthy snacks made from dates, nuts and seeds. No refined sugar and nothing artificial. Delivered across India.</p>
              <div className="hero__badges reveal d2">
                <span className="chip">Gluten-free</span>
                <span className="chip">No refined sugar</span>
                <span className="chip">100% natural</span>
              </div>
              <div className="hero__cta reveal d3">
                <Link className="btn btn-primary btn-lg" href="/products">Shop the snacks</Link>
                <Link className="btn btn-ghost btn-lg" href="/about">Our story</Link>
              </div>
              <p className="hero__note reveal d3">Pack of 5 · ₹{PRICE} · Free delivery across India</p>
            </div>
            <HeroRotator />
          </div>
          <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" style={{ color: "var(--surface)", marginTop: "2.5rem" }}>
            <path fill="currentColor" d="M0,32 C240,6 480,6 720,30 C960,54 1200,54 1440,26 L1440,60 L0,60 Z" />
          </svg>
        </section>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>

        {/* THE WHOLE LIST */}
        <section className="section bg-surface">
          <div className="container receipt-section">
            <div className="receipt-copy reveal">
              <span className="eyebrow">The whole list</span>
              <h2 className="h-section" style={{ margin: ".6rem 0 1rem" }}>Eight things.<br />That&rsquo;s it.</h2>
              <p className="lead">Holy Fudge is made from exactly this list. It has not changed across hundreds of batches, and there is <span className="no9">no number nine.</span></p>
              <p style={{ marginTop: "1.2rem", color: "var(--muted)" }}>Every snack we make starts with real food you can recognise.</p>
              <Link className="btn btn-ghost" href="/products" style={{ marginTop: "1.4rem" }}>See all four →</Link>
            </div>
            <div className="reveal d2">
              <div className="receipt">
                <h4>Chak &amp; Go Kitchen</h4>
                <div className="sub">Holy Fudge · batch of 20</div>
                <ol>
                  <li><span className="nm">Dates</span><span>base</span></li>
                  <li><span className="nm">Walnuts</span><span>·</span></li>
                  <li><span className="nm">Almonds</span><span>·</span></li>
                  <li><span className="nm">Pumpkin seeds</span><span>·</span></li>
                  <li><span className="nm">Sunflower seeds</span><span>·</span></li>
                  <li><span className="nm">Poppy seeds</span><span>·</span></li>
                  <li><span className="nm">Desi ghee</span><span>~5&nbsp;ml</span></li>
                  <li><span className="nm">Dark chocolate</span><span>·</span></li>
                </ol>
                <div className="total"><span>Ingredients</span><span>8</span></div>
                <div className="stamp">No No. 9</div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="section">
          <div className="container">
            <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", flexWrap: "wrap", marginBottom: "2.2rem" }}>
              <div>
                <span className="eyebrow">Two flavours, two shapes</span>
                <h2 className="h-section" style={{ marginTop: ".5rem" }}>Pick your usual.</h2>
              </div>
              <Link className="btn btn-ghost hide-mobile" href="/products">All snacks →</Link>
            </div>
            <ProductGrid products={PRODUCTS} />
          </div>
        </section>

        {/* WHY */}
        <section className="section bg-alt">
          <div className="container">
            <div className="split">
              <div className="reveal">
                <span className="eyebrow">Why it&rsquo;s different</span>
                <h2 className="h-section" style={{ margin: ".5rem 0 1.2rem" }}>Not the biggest.<br />The most trusted.</h2>
                <p className="lead">Trust isn&rsquo;t built through ads. It&rsquo;s built one honest ingredient at a time. When a snack tastes good, feels healthy and fits your day, you keep it around.</p>
                <div className="values" style={{ marginTop: "2rem" }}>
                  <div className="value"><span className="ic"><Icon name="hand" /></span><h3>Made by hand</h3><p>Everything is made in our home kitchen, not a factory.</p></div>
                  <div className="value"><span className="ic"><Icon name="leaf" /></span><h3>Short list</h3><p>Real food you recognise, with nothing refined.</p></div>
                  <div className="value"><span className="ic"><Icon name="spark" /></span><h3>Everyday snack</h3><p>Made to be a regular, not a one-time treat.</p></div>
                </div>
              </div>
              <div className="reveal d2 founder-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/life-hand-callouts.jpg" alt="A Coconut Crunch bar held in hand" />
                <div className="tag"><b>4g protein</b>, no trans fat and no added sugar.</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOUNDERS */}
        <section className="section">
          <div className="container split">
            <div className="reveal founder-photo">
              <span className="frame" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/founders.jpg" alt="Anmol Chawla and Jasbeer Kaur Chawla, founders of Chak & Go" />
            </div>
            <div className="reveal d2">
              <span className="eyebrow">A mother &amp; daughter</span>
              <h2 className="h-section" style={{ margin: ".5rem 0 1.1rem" }}>Made by a mother and daughter.</h2>
              <p className="lead">Chak &amp; Go started with Anmol and her mother Jasbeer, making snacks the way they&rsquo;d make them for their own family. Real ingredients and nothing they couldn&rsquo;t pronounce.</p>
              <p style={{ marginTop: "1rem", color: "var(--muted)" }}>We&rsquo;re not here for one-time buys. We want to be the snack you keep in the drawer and share with a friend.</p>
              <Link className="btn btn-primary" href="/about" style={{ marginTop: "1.5rem" }}>Our story</Link>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section bg-surface">
          <div className="container">
            <div className="reveal" style={{ textAlign: "center", marginBottom: "2.2rem" }}>
              <span className="eyebrow eyebrow--plain" style={{ justifyContent: "center" }}>Reviews</span>
              <h2 className="h-section" style={{ marginTop: ".5rem" }}>What people say.</h2>
            </div>
            <Testimonials items={TESTIMONIALS.slice(0, 3)} />
            <div className="reveal" style={{ textAlign: "center", marginTop: "2rem" }}>
              <Link className="btn btn-ghost" href="/testimonials">Read more reviews →</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
