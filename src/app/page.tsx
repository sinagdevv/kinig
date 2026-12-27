import { ArrowRight, BookOpen, Printer, Accessibility } from "lucide-react";
import Link from "next/link";
import { Lockup } from "@/components/Brand";
import { Intro, INTRO_GATE } from "@/components/Intro";
import { LazyBodyDemo, LazyModesDemo } from "@/components/LazyDemos";
import { LandingMotion } from "@/components/LandingMotion";
import { BedsideScene, HeroDemo, LoopDemo, PictoChapter } from "@/components/StoryDemos";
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
            <a href="#story">How it works</a>
            <Link href="/research">Research</Link>
            <Link href="/app" className="btn btn-primary">Open Kinig</Link>
          </nav>
        </header>

        <main>
          <section className="lp-hero">
            <div className="lp-hero-copy">
              <h1>Care begins with listening.</h1>
              <p className="lp-lede">An accessible way for patients to communicate when speaking is difficult.</p>
              <div className="lp-cta">
                <Link href="/app" className="btn btn-primary btn-xl">Open Kinig <ArrowRight aria-hidden /></Link>
                <a href="#story" className="btn btn-xl">See how it works</a>
              </div>
              <p className="lp-fine">No sign-up. English and Filipino. Works offline once loaded. Nothing a patient says leaves the device.</p>
            </div>
            <div className="lp-hero-demo">
              <p className="lp-demo-label">A fictional patient’s message, live. Nothing plays until you tap.</p>
              <HeroDemo />
            </div>
          </section>

          <section id="story" className="lp-section lp-problem" aria-labelledby="problem-h">
            <div className="lp-problem-art"><BedsideScene /></div>
            <div>
              <div className="lp-head" data-reveal>
              <p className="lp-kicker"><span className="lp-ch">1</span> A patient has something to say</p>
              <h2 id="problem-h">Awake, aware, and unable to say it.</h2>
              <p className="lp-section-lede">
                A breathing tube or recent surgery can leave a conscious adult unable to speak. Staff fall back on yes/no questions,
                lip-reading and guessing. Reviews find that communication with ventilated patients depends on staff skills, the methods available and the
                ward environment, and recommend combining staff training with communication tools <Cite id="dithole2016" /> <Cite id="alodan2025" />.
              </p>
            </div>
            </div>
          </section>

          <section className="lp-section" aria-labelledby="picto-h">
            <div className="lp-head" data-reveal>
            <p className="lp-kicker"><span className="lp-ch">2</span> They choose a picture</p>
            <h2 id="picto-h">A picture that means something, with words beside it.</h2>
            <p className="lp-section-lede">People, objects and actions, not abstract icons. Every picture has a label, and works in black and white. Tap one.</p>
            </div>
            <PictoChapter />
          </section>

          <section className="lp-section" aria-labelledby="body-h">
            <div className="lp-head" data-reveal>
            <p className="lp-kicker"><span className="lp-ch">3</span> They show where</p>
            <h2 id="body-h">Show where it hurts, in the patient’s own left and right.</h2>
            <p className="lp-section-lede">
              Tap a place on the fictional figure, choose what it feels like if you want, and see the message in English and Filipino.
              It shows what the patient reports. It is not a diagnosis.
            </p>
            </div>
            <LazyBodyDemo />
          </section>

          <section id="loop" className="lp-section" aria-labelledby="loop-h">
            <div className="lp-head" data-reveal>
            <p className="lp-kicker"><span className="lp-ch">4</span> The caregiver checks <span className="lp-ch">5</span> The patient confirms or corrects</p>
            <h2 id="loop-h">Express. Understand. Confirm. Clarify.</h2>
            <p className="lp-section-lede">
              Pointing is half of a conversation. Kinig lets the caregiver check what they understood, and lets the patient correct it,
              without retyping or losing what they first said. Try it.
            </p>
            </div>
            <LoopDemo />
          </section>

          <section className="lp-section" aria-labelledby="modes-h">
            <div className="lp-head" data-reveal>
            <p className="lp-kicker"><span className="lp-ch">6</span> Kinig adapts</p>
            <h2 id="modes-h">Communication that adapts to the person.</h2>
            <p className="lp-section-lede">The patient or caregiver chooses the board. Kinig never assigns one from a diagnosis. These are the real components.</p>
            </div>
            <LazyModesDemo />
          </section>

          <section className="lp-section" aria-labelledby="why-h">
            <div className="lp-head" data-reveal>
            <p className="lp-kicker"><span className="lp-ch">7</span> The research behind it</p>
            <h2 id="why-h">Why each part exists</h2>
            <ul className="lp-why">
              {WHY.map((w) => (
                <li key={w.feature}>
                  <h3>{w.feature}</h3>
                  <p>{w.text} {w.refs.map((r) => <Cite key={r} id={r} />)}</p>
                </li>
              ))}
            </ul>
            <p className="lp-section-lede lp-honest">
              None of these studies tested Kinig. Kinig has not yet been evaluated with patients or clinicians. It is not a nurse call, does not diagnose,
              and stores nothing about the patient.
            </p>
            </div>
            <Link href="/research" className="btn"><BookOpen aria-hidden /> Read the full research review</Link>
          </section>

          <section className="lp-final" data-reveal>
            <h2>Care begins with listening.</h2>
            <Link href="/app" className="btn btn-primary btn-xl">Open Kinig <ArrowRight aria-hidden /></Link>
            <div className="lp-final-links">
              <Link href="/print"><Printer aria-hidden /> Printable board</Link>
              <Link href="/research#accessibility"><Accessibility aria-hidden /> Accessibility</Link>
              <Link href="/research"><BookOpen aria-hidden /> Research</Link>
            </div>
          </section>
        </main>

        <footer className="lp-foot">
          <Lockup size={22} />
          <p>An assistive communication tool. Keep using your hospital’s nurse call and emergency procedures. All examples are fictional.</p>
        </footer>
      </div>
    </>
  );
}
