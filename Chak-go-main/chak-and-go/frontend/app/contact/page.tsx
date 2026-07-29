import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Icon, type IconName } from "@/components/Icons";
import { EMAIL, INSTAGRAM, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Order, gift in bulk, or just say hi. WhatsApp +91 79779 10943 · chakandgo@gmail.com · @chakandgo. Delivered pan-India.",
};

const CARDS: { icon: IconName; label: string; value: string; href: string; ext: boolean }[] = [
  { icon: "wa", label: "WhatsApp", value: "+91 79779 10943", href: waLink("Hi Chak & Go!"), ext: true },
  { icon: "mail", label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, ext: false },
  { icon: "insta", label: "Instagram", value: "@chakandgo", href: INSTAGRAM, ext: true },
  { icon: "pin", label: "Delivery", value: "Pan-India · shipped from our kitchen", href: "/products", ext: false },
];

export default function ContactPage() {
  return (
    <main>
      <section className="pagehead">
        <div className="container">
          <Link className="crumb" href="/">← Back home</Link>
          <span className="eyebrow reveal">Say hello</span>
          <h1 className="reveal d1">Order, gift, or<br />just say hi.</h1>
          <p className="lead reveal d2">Fastest is WhatsApp. For bulk and corporate gifting, send a note below or message us. Custom packaging is available.</p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container contact-grid">
          <div className="contact-cards">
            {CARDS.map((c) => {
              const inner = (
                <>
                  <span className="ic"><Icon name={c.icon} /></span>
                  <span><small>{c.label}</small><b>{c.value}</b></span>
                </>
              );
              return c.href.startsWith("/") ? (
                <Link key={c.label} className="ccard reveal" href={c.href}>{inner}</Link>
              ) : (
                <a key={c.label} className="ccard reveal" href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
              );
            })}
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
