import { ArrowRight, BookOpen, Printer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Lockup } from "@/components/Brand";
import { Intro, INTRO_GATE } from "@/components/Intro";
import { LandingMotion } from "@/components/LandingMotion";
import { HeroDemo, LoopDemo } from "@/components/StoryDemos";
import { REFS } from "@/lib/research";

const ref = (id: string) => REFS.find((r) => r.id === id)!;
function Cite({ id }: { id: string }) {
  const r = ref(id);
  return <a className="cite" href={`/research#ref-${r.n}`} aria-label={`Reference ${r.n}: ${r.apa}`}>[{r.n}]</a>;
}

const WHY = [
  { feature: "Picture and phrase boards", text: "Reviews of communication aids in intensive care find boards may help patients communicate, but the evidence is low certainty.", refs: ["rose2021", "alodan2025"] },
  { feature: "Checking understanding", text: "Kinig Loop borrows the idea of saying back what you heard from teach-back. It is inspired by it, not a validated implementation.", refs: ["ahrq-tool5", "talevski2020"] },
  { feature: "Body map", text: "Touch-screen pain drawings have been studied in other settings. They do not validate Kinig’s map or any diagnosis.", refs: ["boudreau2016"] },
  { feature: "Two languages", text: "Language barriers affect care. Curated phrases are not a substitute for professional interpreters.", refs: ["karliner2007"] },
];

const FEATURES = [
  { img: "/shots/board.png", w: 1280, h: 800, title: "Two taps to a need", text: "Large illustrated topics with ready phrases. Yes, No, Not sure and Wait are always on screen." },
  { img: "/shots/body.png", w: 1280, h: 1240, title: "Where it hurts", text: "Front and back body map in the patient’s own left and right. It reports what the patient chose, never a diagnosis." },
  { img: "/shots/mode-simple.png", w: 1194, h: 834, title: "Simple when needed", text: "Full board, six big choices, or just Yes/No. Large display and one-switch scanning. The patient chooses." },
  { img: "/shots/offline.png", w: 1280, h: 330, title: "Works anywhere", text: "No account, works offline after the first visit, and a printable board for when there is no device." },
];

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      <Intro />
      <LandingMotion />
      <div className="lp">
        <header className="lp-nav">
          <Link href="/" className="lp-brand"><Lockup size={30} /></Link>
          <nav aria-label="Main">
            <a href="#loop">How it works</a>
            <Link href="/research">Research</Link>
            <Link href="/app" className="btn btn-primary">Open Kinig</Link>
          </nav>
        </header>

        <main>
          {/* 1. Purpose */}
          <section className="lp-hero">
            <div className="lp-hero-copy">
              <h1>Care begins with listening.</h1>
              <p className="lp-lede">
                For hospital patients who are awake but cannot speak. They show what they need, in Filipino and English,
                and the person beside them can check they understood.
              </p>
              <div className="lp-cta">
                <Link href="/app" className="btn btn-primary btn-xl">Open Kinig <ArrowRight aria-hidden /></Link>
                <a href="#loop" className="btn btn-xl">See how it works</a>
              </div>
              <p className="lp-fine">
                Free, no sign-up, works offline once loaded. Kinig does not store or send what a patient says.
                Optional online voices are off by default; if turned on, the spoken text goes to the voice provider.
              </p>
            </div>
            <div className="lp-hero-demo">
              <p className="lp-demo-label">A fictional patient’s message, live. Nothing plays until you tap.</p>
              <HeroDemo />
            </div>
          </section>

          {/* 2. Kinig Loop */}
          <section id="loop" className="lp-section" aria-labelledby="loop-h">
            <div className="lp-head" data-reveal>
              <p className="lp-kicker">Kinig Loop</p>
              <h2 id="loop-h">Pointing is half a conversation.</h2>
              <p className="lp-section-lede">
                A fictional patient says the <strong>left</strong> shoulder hurts. The caregiver heard <strong>right</strong>.
                With an optional check, the patient corrects it without losing what they first said. Tap through it.
              </p>
            </div>
            <LoopDemo />
          </section>

          {/* 3. Features */}
          <section className="lp-section" aria-labelledby="feat-h">
            <div className="lp-head" data-reveal>
              <p className="lp-kicker">Made for tired hands and eyes</p>
              <h2 id="feat-h">Simple to use at the bedside.</h2>
            </div>
            <ul className="lp-features">
              {FEATURES.map((f) => (
                <li key={f.title}>
                  <Image src={f.img} width={f.w} height={f.h} alt="" sizes="(max-width: 48rem) 100vw, 45vw" />
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Research + action */}
          <section className="lp-section" aria-labelledby="why-h">
            <div className="lp-head" data-reveal>
              <p className="lp-kicker">Research</p>
              <h2 id="why-h">Why it is built this way</h2>
            </div>
            <ul className="lp-why">
              {WHY.map((w) => (
                <li key={w.feature}>
                  <h3>{w.feature}</h3>
                  <p>{w.text} {w.refs.map((r) => <Cite key={r} id={r} />)}</p>
                </li>
              ))}
            </ul>
            <p className="lp-section-lede lp-honest">
              None of these studies tested Kinig. It has not been evaluated with patients or clinicians, and it is not a nurse call or a diagnostic tool.
            </p>
            <div className="lp-final">
              <Link href="/app" className="btn btn-primary btn-xl">Open Kinig <ArrowRight aria-hidden /></Link>
              <div className="lp-final-links">
                <Link href="/research"><BookOpen aria-hidden /> Full research review</Link>
                <Link href="/print"><Printer aria-hidden /> Printable board</Link>
              </div>
            </div>
          </section>
        </main>

        <footer className="lp-foot">
          <Lockup size={22} />
          <p>An assistive communication prototype. Keep using your hospital’s nurse call and emergency procedures. All examples are fictional. MIT License.</p>
        </footer>
      </div>
    </>
  );
}
