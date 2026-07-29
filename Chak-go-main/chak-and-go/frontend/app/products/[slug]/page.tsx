import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBuy from "@/components/ProductBuy";
import { ProductGrid } from "@/components/ProductGrid";
import { PRODUCTS, getProduct, PRICE } from "@/lib/data";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: "Snack not found" };
  return {
    title: p.name,
    description: `${p.tagline} ${p.desc} Pack of 5 · ₹${PRICE} · delivered pan-India.`,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();

  const others = PRODUCTS.filter((x) => x.slug !== p.slug);

  return (
    <main>
      <section className="section" style={{ paddingTop: "clamp(2rem,4vw,3.4rem)" }}>
        <div className="container">
          <div className="pdp" style={{ ["--pc" as string]: p.color }}>
            <div className="pdp__media" style={{ background: `linear-gradient(160deg, ${p.color}, ${p.colorDeep})` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} />
            </div>
            <div className="pdp__info">
              <Link className="pdp__back" href="/products">← All snacks</Link>
              <span className="eyebrow">{p.flavour} · {p.line}</span>
              <h1>{p.name}</h1>
              <p className="lead" style={{ color: "var(--muted)" }}>{p.tagline}</p>
              <div className="pdp__price"><b>₹{PRICE}</b><span>for a pack of 5 · free delivery pan-India</span></div>
              <div className="pdp__facts">
                {p.facts.map((f, i) => (
                  <div className="fact" key={i}><b>{f[0]}</b><small>{f[1]}</small></div>
                ))}
              </div>
              <div className="stack">
                {p.long.map((t, i) => <p key={i} style={{ color: "var(--muted)" }}>{t}</p>)}
              </div>
              <p style={{ marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--muted)" }}>The whole list</p>
              <div className="ing-chips">
                {p.ingredients.map((x) => <span key={x}>{x}</span>)}
              </div>
              <p style={{ fontSize: ".86rem", color: "var(--muted)" }}>{p.note}</p>
              <ProductBuy product={p} />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container">
          <div className="reveal" style={{ marginBottom: "1.8rem" }}>
            <span className="eyebrow">While you&rsquo;re here</span>
            <h2 className="h-section" style={{ marginTop: ".5rem" }}>Add a couple more.</h2>
          </div>
          <ProductGrid products={others} />
        </div>
      </section>
    </main>
  );
}
