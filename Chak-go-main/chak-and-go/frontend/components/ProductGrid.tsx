import Link from "next/link";
import type { Product } from "@/lib/data";
import { PRICE } from "@/lib/data";
import { Icon, Veg } from "./Icons";

export function ProductCard({ product, delay = "" }: { product: Product; delay?: string }) {
  return (
    <Link className={`pcard reveal ${delay}`} href={`/products/${product.slug}`} aria-label={product.name}>
      <div className="pcard__media" style={{ background: product.body }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.thumb} alt={product.name} loading="lazy" />
        <span className="pcard__badge">{product.line}</span>
        <span className="pcard__veg"><Veg size={20} /></span>
      </div>
      <div className="pcard__body">
        <span className="pcard__kicker">{product.flavour}</span>
        <span className="pcard__title">{product.name}</span>
        <span className="pcard__desc">{product.desc}</span>
        <div className="pcard__foot">
          <span className="price-stamp"><b>₹{PRICE}</b><small>Pack of 5</small></span>
          <span className="pcard__cta">View <Icon name="arrow" /></span>
        </div>
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  const delays = ["", "d1", "d2", "d3"];
  return (
    <div className="prod-grid">
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} delay={delays[i % delays.length]} />
      ))}
    </div>
  );
}
