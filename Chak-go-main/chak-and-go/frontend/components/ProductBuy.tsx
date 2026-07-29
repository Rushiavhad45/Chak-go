"use client";

import { useState } from "react";
import type { Product } from "@/lib/data";
import { waLink, orderText } from "@/lib/data";
import { useTheme } from "./ThemeProvider";
import { Icon, Veg } from "./Icons";

export default function ProductBuy({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { sfx } = useTheme();

  return (
    <>
      <div className="pdp__buy">
        <div className="qty">
          <button type="button" aria-label="Fewer" onClick={() => { if (qty > 1) { setQty(qty - 1); sfx("tick"); } }}>–</button>
          <span>{qty}</span>
          <button type="button" aria-label="More" onClick={() => { if (qty < 20) { setQty(qty + 1); sfx("pop"); } }}>+</button>
        </div>
        <a className="btn btn-wa btn-lg" href={waLink(orderText(product, qty))} target="_blank" rel="noopener noreferrer" onClick={() => sfx("ok")}>
          <Icon name="wa" /> Order on WhatsApp
        </a>
      </div>
      <p style={{ marginTop: ".9rem", fontSize: ".84rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: ".4rem" }}>
        <Veg size={16} /> Pure veg · best before 3 months · store cool in summer
      </p>
    </>
  );
}
