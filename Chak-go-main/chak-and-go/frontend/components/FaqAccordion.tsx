"use client";

import { useRef, useState } from "react";
import type { Faq } from "@/lib/data";
import { useTheme } from "./ThemeProvider";

function Item({ faq }: { faq: Faq }) {
  const [open, setOpen] = useState(false);
  const inner = useRef<HTMLDivElement | null>(null);
  const { sfx } = useTheme();

  return (
    <div className={"faq__item" + (open ? " open" : "")}>
      <button className="faq__q" type="button" aria-expanded={open}
        onClick={() => { setOpen((v) => !v); sfx("tick"); }}>
        <span>{faq.q}</span>
        <span className="sign">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div className="faq__a" style={{ maxHeight: open && inner.current ? inner.current.scrollHeight + 40 : 0 }}>
        <div className="faq__a-inner" ref={inner} dangerouslySetInnerHTML={{ __html: faq.a }} />
      </div>
    </div>
  );
}

export default function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f, i) => <Item key={i} faq={f} />)}
    </div>
  );
}
