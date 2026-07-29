import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { Icon } from "@/components/Icons";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Snacks",
  description: "Coconut Crunch and Holy Fudge, as energy bars and date bites. Pack of 5, ₹275, delivered across India.",
};

export default function ProductsPage() {
  return (
    <main>
      <section className="pagehead">
        <div className="container">
          <Link className="crumb" href="/">← Back home</Link>
          <span className="eyebrow reveal">The snacks</span>
          <h1 className="reveal d1">Four ways to snack better.</h1>
          <p className="lead reveal d2">Two flavours you&rsquo;ll keep re-ordering, each as a full-size energy bar or poppable date bites. Every pack is 5 for ₹275, shipped pan-India.</p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <ProductGrid products={PRODUCTS} />
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span className="eyebrow eyebrow--plain" style={{ justifyContent: "center" }}>Ordering is easy</span>
            <h2 className="h-section" style={{ marginTop: ".5rem" }}>Two taps, done.</h2>
          </div>
          <div className="values reveal">
            <div className="value"><span className="ic"><Icon name="hand" /></span><h3>1 · Pick</h3><p>Choose your flavour and shape. Tap through for the full ingredient list.</p></div>
            <div className="value"><span className="ic"><Icon name="wa" /></span><h3>2 · WhatsApp</h3><p>Hit &ldquo;Order on WhatsApp&rdquo;. Your order arrives pre-filled, so you just add your address.</p></div>
            <div className="value"><span className="ic"><Icon name="leaf" /></span><h3>3 · Delivered</h3><p>We pack it fresh from the kitchen and ship anywhere in India.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
