import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQS, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Ingredients, added sugar, ghee, shelf life, kids and bulk gifting. Honest answers about Chak & Go.",
};

export default function FaqsPage() {
  return (
    <main>
      <section className="pagehead">
        <div className="container">
          <Link className="crumb" href="/">← Back home</Link>
          <span className="eyebrow reveal">Good questions</span>
          <h1 className="reveal d1">Ask us anything.<br />We&rsquo;ll tell you straight.</h1>
          <p className="lead reveal d2">No spin, no &ldquo;proprietary blend.&rdquo; If it&rsquo;s in the bite, it&rsquo;s on this page.</p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className="reveal">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="reveal">
            <span className="eyebrow eyebrow--plain" style={{ justifyContent: "center" }}>Still wondering?</span>
            <h2 className="h-section" style={{ margin: ".6rem 0 1rem" }}>We&rsquo;re one message away.</h2>
            <div style={{ display: "flex", gap: ".8rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1.4rem" }}>
              <a className="btn btn-wa" href={waLink("Hi Chak & Go! I have a question.")} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              <Link className="btn btn-ghost" href="/contact">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
