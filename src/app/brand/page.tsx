import type { Metadata } from "next";
import { Lockup, Wordmark } from "@/components/Brand";
import { Mark } from "@/components/Mark";

export const metadata: Metadata = { title: "Kinig brand", robots: { index: false } };

/** Logo system sheet. Also the source for the social preview image (#og, 1200×630). */
export default function Brand() {
  return (
    <main className="brand-sheet">
      <h1>Kinig logo system</h1>
      <section className="brand-grid">
        <figure><div className="bs-tile"><Wordmark size={88} /></div><figcaption>Primary wordmark</figcaption></figure>
        <figure><div className="bs-tile"><Mark size={110} /></div><figcaption>Symbol</figcaption></figure>
        <figure><div className="bs-tile"><Lockup size={56} /></div><figcaption>Horizontal lockup</figcaption></figure>
        <figure><div className="bs-tile bs-dark"><Lockup size={56} tone="dark" /></div><figcaption>Dark</figcaption></figure>
        <figure><div className="bs-tile bs-mono"><Wordmark size={88} tone="mono" /></div><figcaption>Monochrome, black</figcaption></figure>
        <figure><div className="bs-tile bs-mono-w"><Wordmark size={88} tone="mono" /></div><figcaption>Monochrome, white</figcaption></figure>
        <figure>
          <div className="bs-tile bs-icons">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" width={96} height={96} alt="App icon" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" width={32} height={32} alt="Favicon size" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" width={16} height={16} alt="Favicon 16 pixels" />
          </div>
          <figcaption>App icon and favicon</figcaption>
        </figure>
      </section>

      <div id="og" className="og">
        <Lockup size={64} tone="dark" />
        <p className="og-line">Care begins with listening.</p>
        <p className="og-sub">Accessible bedside communication for patients who cannot speak. English and Filipino.</p>
      </div>
    </main>
  );
}
