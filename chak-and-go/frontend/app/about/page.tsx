import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Founded by Anmol Chawla and her mother Jasbeer Kaur Chawla. Homemade in a home kitchen with real ingredients and a short list you can read. Delivered across India.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="pagehead">
        <div className="container">
          <Link className="crumb" href="/">← Back home</Link>
          <span className="eyebrow reveal">Our story</span>
          <h1 className="reveal d1">Made by a mother<br />and daughter.</h1>
          <p className="lead reveal d2">Chak &amp; Go is a home kitchen first. Two people, real ingredients, and nothing you would have to look up.</p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <p className="pull reveal">We&rsquo;re not trying to be the <em>biggest</em> snack brand in India.<br />We want to be the <em>most trusted</em> one.</p>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container split">
          <div className="reveal founder-photo">
            <span className="frame" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/founders-square.jpg" alt="Anmol Chawla and Jasbeer Kaur Chawla" />
            <div className="tag"><b>Anmol &amp; Jasbeer</b> the daughter-and-mother behind every batch.</div>
          </div>
          <div className="reveal d2">
            <span className="eyebrow">The people</span>
            <h2 className="h-section" style={{ margin: ".5rem 0 1.1rem" }}>Anmol &amp; Jasbeer Kaur Chawla.</h2>
            <p className="lead">A mother and daughter, making snacks the way they would make them for their family. Everything is mixed, pressed and rolled by hand in small batches.</p>
            <p style={{ marginTop: "1rem", color: "var(--muted)" }}>Trust isn&rsquo;t built through ads. It&rsquo;s built one honest ingredient at a time. When something tastes like home, feels healthy, and fits your day, you don&rsquo;t go looking to switch.</p>
            <p style={{ marginTop: "1rem", color: "var(--muted)" }}>We&rsquo;re not chasing one-time buys. We want to be your everyday snack.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats reveal">
            <div className="stat"><b>2</b><small>Founders</small></div>
            <div className="stat"><b>1</b><small>Home kitchen</small></div>
            <div className="stat"><b>8</b><small>Max ingredients</small></div>
            <div className="stat"><b>0</b><small>Preservatives</small></div>
          </div>
        </div>
      </section>

      <section className="section bg-alt">
        <div className="container receipt-section">
          <div className="reveal">
            <span className="eyebrow">The philosophy</span>
            <h2 className="h-section" style={{ margin: ".6rem 0 1rem" }}>A list short enough to read.</h2>
            <p className="lead">Take Holy Fudge. It has eight ingredients: dates, walnuts, almonds, pumpkin seeds, sunflower seeds, poppy seeds, a little desi ghee, and dark chocolate.</p>
            <p style={{ marginTop: "1rem", color: "var(--muted)" }}>That&rsquo;s the whole list, and there is no number nine. It has not changed across hundreds of batches.</p>
            <div className="values" style={{ marginTop: "2rem", gridTemplateColumns: "1fr" }}>
              <div className="value" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}><span className="ic"><Icon name="leaf" /></span><div><h3>Real food, nothing refined</h3><p>Dates do the sweetening. Ghee does the binding. That&rsquo;s as complicated as it gets.</p></div></div>
              <div className="value" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}><span className="ic"><Icon name="hand" /></span><div><h3>Small batches, real hands</h3><p>No factory floor. If a batch isn&rsquo;t right, it doesn&rsquo;t leave the kitchen.</p></div></div>
            </div>
          </div>
          <div className="reveal d2 founder-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/life-desk-both.jpg" alt="Holy Fudge and Coconut Crunch bars on a desk" />
          </div>
        </div>
      </section>
    </main>
  );
}
