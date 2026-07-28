import type { Metadata } from "next";
import Link from "next/link";
import Testimonials from "@/components/Testimonials";
import { TESTIMONIALS, INSTAGRAM } from "@/lib/data";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What people say after the first pack, and why they keep re-ordering Coconut Crunch and Holy Fudge.",
};

export default function TestimonialsPage() {
  return (
    <main>
      <section className="pagehead">
        <div className="container">
          <Link className="crumb" href="/">← Back home</Link>
          <span className="eyebrow reveal">Reviews</span>
          <h1 className="reveal d1">What people say.</h1>
          <p className="lead reveal d2">We don&rsquo;t run many ads. Most people find us because a friend shared a bar. Here&rsquo;s what they think.</p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <Testimonials items={TESTIMONIALS} />
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="reveal">
            <span className="eyebrow eyebrow--plain" style={{ justifyContent: "center" }}>Tried it yourself?</span>
            <h2 className="h-section" style={{ margin: ".6rem 0 1rem" }}>Tell us. We read every one.</h2>
            <p className="lead" style={{ marginInline: "auto" }}>Tag us or send a note. The good ones end up right here.</p>
            <div style={{ display: "flex", gap: ".8rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1.6rem" }}>
              <a className="btn btn-primary" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Tag @chakandgo</a>
              <Link className="btn btn-ghost" href="/contact">Send a note</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
