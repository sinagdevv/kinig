import type { Metadata } from "next";
import Link from "next/link";
import { Lockup } from "@/components/Brand";
import { LIT_REVIEW, MATRIX, REFS } from "@/lib/research";

export const metadata: Metadata = {
  title: "Kinig research review",
  description: "Clinical problem, related literature, feature-to-evidence matrix, existing systems, limitations and proposed evaluation for Kinig.",
};

function Refs({ ns }: { ns: number[] }) {
  return (
    <>
      {ns.map((n) => (
        <a key={n} className="cite" href={`#ref-${n}`} aria-label={`Reference ${n}`}>[{n}]</a>
      ))}
    </>
  );
}

const SECTIONS = [
  ["problem", "Clinical problem"],
  ["method", "Methodology and scope"],
  ["review", "Review of related literature"],
  ["matrix", "Feature-to-evidence matrix"],
  ["systems", "Existing systems"],
  ["philippines", "Philippine context"],
  ["accessibility", "Accessibility"],
  ["limits", "Limitations"],
  ["evaluation", "Proposed evaluation"],
  ["references", "References"],
];

export default function Research() {
  return (
    <div className="rs">
      <header className="lp-nav">
        <Link href="/" className="lp-brand"><Lockup size={28} /></Link>
        <nav aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/app" className="btn btn-primary">Open Kinig</Link>
        </nav>
      </header>

      <main className="rs-main">
        <p className="lp-kicker">Research review</p>
        <h1>Why Kinig is built the way it is, and what is still unproven.</h1>
        <p className="rs-lede">
          This page summarises the literature and guidance behind each Kinig feature. It separates what the sources support from what Kinig
          assumes. <strong>No source here evaluates Kinig itself.</strong> Kinig has not been tested with patients or clinicians.
        </p>

        <nav className="rs-toc" aria-label="On this page">
          <ol>{SECTIONS.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
        </nav>

        <section id="problem">
          <h2>Clinical problem</h2>
          <p>
            Conscious adults who cannot speak because of an artificial airway, recent surgery or some neurological conditions often cannot
            report pain, thirst, fear or simple preferences. Communication with ventilated patients depends on the patient’s condition, the
            methods available, staff skills and the ward environment <Refs ns={[6]} />. Low-technology aids such as boards can help, but are
            used less than unaided strategies such as gestures, because of patient condition, availability and staff factors <Refs ns={[2]} />.
          </p>
        </section>

        <section id="method">
          <h2>Methodology and scope</h2>
          <p>
            A targeted, non-systematic review run during a hackathon in December 2026. We started from sources the project brief named,
            searched PubMed, PMC, Cochrane and official institutional pages, and verified each source directly. PubMed records were checked
            through NCBI E-utilities. Each reference states its verification level: full text, abstract-level, official page, or not verified.
            Sources that could not be loaded are labelled as such and are not used to support claims.
          </p>
        </section>

        <section id="review">
          <h2>Review of related literature</h2>
          {LIT_REVIEW.map((t) => (
            <article key={t.theme} className="rs-theme">
              <h3>{t.theme}</h3>
              <p>{t.body}</p>
              <p className="rs-refs">Sources: <Refs ns={t.refs} /></p>
            </article>
          ))}
          <aside className="rs-safeguards" aria-labelledby="safe-h">
            <h3 id="safe-h">How not to read this evidence</h3>
            <ul>
              <li>Research supporting communication aids does not show that Kinig works clinically.</li>
              <li>The Cochrane review rates the evidence for important outcomes as very low to low certainty <Refs ns={[1]} />.</li>
              <li>SPEACS combined nurse training, devices and speech-language pathology, not a standalone app <Refs ns={[5]} />.</li>
              <li>Kinig Loop is inspired by checking understanding and repair (teach-back) but is not a validated teach-back implementation <Refs ns={[14, 15]} />.</li>
              <li>Evidence on professional interpreters does not make curated phrases equivalent to interpretation <Refs ns={[16]} />.</li>
              <li>Digital pain-drawing studies do not validate Kinig’s body map or any diagnostic accuracy in ICU patients <Refs ns={[11, 12]} />.</li>
              <li>Communication-passport evidence comes from other populations and is indirect <Refs ns={[17]} />.</li>
              <li>Automated accessibility scans cannot establish WCAG conformance <Refs ns={[21]} />.</li>
            </ul>
          </aside>
        </section>

        <section id="matrix">
          <h2>Feature-to-evidence matrix</h2>
          <p>Each feature: the user problem, what the evidence actually supports, how Kinig applies it, and what is still assumed.</p>
          <div className="rs-matrix">
            {MATRIX.map((m) => (
              <article key={m.feature} className="rs-row">
                <h3>{m.feature}</h3>
                <p className="rs-classes">{m.classes.join(" · ")}</p>
                <dl>
                  <div><dt>Problem</dt><dd>{m.problem}</dd></div>
                  <div><dt>What the sources support</dt><dd>{m.supports} {m.refs.length > 0 && <Refs ns={m.refs} />}</dd></div>
                  <div><dt>How Kinig applies it</dt><dd>{m.application}</dd></div>
                  <div><dt>Assumptions and limits</dt><dd>{m.limits}</dd></div>
                  <div><dt>How to validate</dt><dd>{m.validation}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section id="systems">
          <h2>Existing systems</h2>
          <p>
            Mature tools already exist: VidaTalk (paid; 45 languages including Tagalog; a registered randomized trial) <Refs ns={[27, 28]} />,
            Communicare ICU (free iPad app) <Refs ns={[30]} />, SCCM’s Patient Communicator (free, iOS and Android) <Refs ns={[31]} />,
            Cboard (free, open source, web, offline and scanning) <Refs ns={[29]} />, and printed boards. Several are more mature and better studied
            than Kinig. Kinig claims no exclusive capability. Its question is whether one combined workflow (expressing, checking understanding,
            adapting the board, showing both languages, and minimal deployment) fits a defined Philippine ward setting better. That is untested.
          </p>
        </section>

        <section id="philippines">
          <h2>Philippine context</h2>
          <p>
            Bedside conversation often happens in Filipino or Taglish while documentation is in English. Local evidence is thin: the only
            Philippine source we found, a Central Philippine University thesis on communication with post-ventilated patients, could not be
            loaded and is not used to support claims <Refs ns={[9]} />. Secondary sources describe health information as sensitive personal information under the Data
            Privacy Act (RA 10173). We could not load the statute text itself, and Kinig makes no compliance claim <Refs ns={[25]} />.
          </p>
        </section>

        <section id="accessibility">
          <h2>Accessibility</h2>
          <p>
            Kinig targets WCAG 2.2 AA <Refs ns={[21]} /> and AAC practice guidance on symbols, alternative access and communication partners <Refs ns={[10]} />.
            Main bedside controls aim for 64 CSS pixels, a product target that is larger than WCAG’s minimum. Automated axe scans pass on every
            screen we test. Manual screen-reader passes, physical switches and testing with disabled users have not been done.
          </p>
        </section>

        <section id="limits">
          <h2>Limitations</h2>
          <ul>
            <li>Non-systematic, time-limited review. Several sources were verified at abstract level only.</li>
            <li>No source evaluates Kinig. All benefits are hypotheses.</li>
            <li>Filipino wording has not been reviewed by native speakers or clinicians.</li>
            <li>Pictograms are original and untested for comprehension.</li>
          </ul>
        </section>

        <section id="evaluation">
          <h2>Proposed clinical and usability evaluation</h2>
          <ol>
            <li><strong>Content review:</strong> Filipino-speaking nurses, a speech-language pathologist and native speakers review phrases and pictograms.</li>
            <li><strong>Pictogram comprehension:</strong> adults name what each symbol means (open response), scored as percent correct, following the ISO 9186-1 method, with a threshold set in advance <Refs ns={[23]} />.</li>
            <li><strong>Simulation:</strong> nurses and volunteers do nine bedside tasks with Kinig, a printed board and one competitor, recording time, taps, errors and recovery.</li>
            <li><strong>Supervised pilot:</strong> only with ethics approval, informed consent adapted for non-speaking participants, DPO review and the nurse call in place.</li>
          </ol>
        </section>

        <section id="references">
          <h2>References</h2>
          <ol className="rs-reflist">
            {REFS.map((r) => (
              <li key={r.n} id={`ref-${r.n}`} value={r.n}>
                <p>{r.apa} {r.doi && <>https://doi.org/{r.doi}</>}</p>
                <p className="rs-refmeta">
                  <a href={r.url} rel="noopener noreferrer" target="_blank">Source link<span className="sr-only"> for reference {r.n}</span></a>
                  {" · "}{r.kind}{" · "}<span className={`rs-verify v-${r.verification.replace(/\s/g, "-")}`}>{r.verification}</span>
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
