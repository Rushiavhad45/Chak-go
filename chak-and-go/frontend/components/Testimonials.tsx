import type { Testimonial } from "@/lib/data";

function initials(name: string): string {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("");
}

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="tgrid">
      {items.map((t, i) => (
        <figure className="tcard reveal" key={i}>
          <div className="stars">★★★★★</div>
          <p>&ldquo;{t.q}&rdquo;</p>
          <figcaption className="by">
            <span className="av">{initials(t.by)}</span>
            <span><b>{t.by}</b><small>{t.meta}</small></span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
