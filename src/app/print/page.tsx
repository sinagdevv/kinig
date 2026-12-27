import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/Mark";
import { Pictogram } from "@/components/Pictogram";
import { PrintButton } from "@/components/PrintButton";
import { CATEGORIES, QUICK } from "@/lib/content";

export const metadata: Metadata = { title: "Kinig printable board" };

const LETTERS = "A B C D E F G H I J K L M N Ñ NG O P Q R S T U V W X Y Z".split(" ");

export default function PrintBoard() {
  return (
    <main className="pb">
      <div className="pb-tools">
        <Link href="/app" className="btn">Back to Kinig</Link>
        <PrintButton />
      </div>
      <header className="pb-head">
        <span className="pb-brand"><Mark size={28} /> Kinig</span>
        <p><strong>Point to what you want to say.</strong> Ituro ang gusto mong sabihin.</p>
        <p className="pb-note">
          Caregiver: read the choice aloud and ask “Is that right?” / “Tama ba?” This board does not replace the nurse call.
        </p>
      </header>
      <ol className="pb-quick">
        {QUICK.map((p) => (
          <li key={p.id} className={`quick-${p.id}`}>
            <Pictogram name={p.id} size={34} />
            <span><strong>{p.text.en}</strong><br />{p.text.fil}</span>
          </li>
        ))}
      </ol>
      <div className="pb-grid">
        {CATEGORIES.map((c) => (
          <section key={c.id}>
            <h2><Pictogram name={c.id} size={26} /> {c.label.en} <span>/ {c.label.fil}</span></h2>
            <ul>
              {c.phrases.map((p) => (
                <li key={p.id}><strong>{p.text.en}</strong> {p.text.fil}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="pb-letters" aria-label="Alphabet">
        {LETTERS.map((l) => <span key={l}>{l}</span>)}
      </div>
      <div className="pb-scale" aria-label="0 to 10">
        <span className="pb-scale-label">Pain / Sakit</span>
        {Array.from({ length: 11 }, (_, n) => <span key={n}>{n}</span>)}
      </div>
      <p className="pb-foot">
        Kinig: an assistive communication aid, not a medical device. Filipino wording pending native-speaker and clinical review.
      </p>
    </main>
  );
}
