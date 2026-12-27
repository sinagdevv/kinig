"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { bodyMessage } from "@/lib/compose";
import { CATEGORIES } from "@/lib/content";
import { MessagePanel } from "./Message";
import { QuickRow } from "./Communicate";
import { Pictogram } from "./Pictogram";
import { KinigProvider } from "./store";

// Light landing pieces that render immediately. Heavy demos live in LandingDemos (loaded lazily).

const PAIN_LEFT_SHOULDER = { text: bodyMessage({ regions: ["left-shoulder"], sensation: "pain" }), id: "body.pain.left-shoulder" };

export function HeroDemo() {
  return (
    <KinigProvider isolated initialPrefs={{ lang: "fil", bilingual: true }} initialMessage={PAIN_LEFT_SHOULDER}>
      <div className="preview">
        <MessagePanel />
        <div className="preview-board"><QuickRow /></div>
      </div>
    </KinigProvider>
  );
}


/** Chapter 2: the patient picks a picture that means something. */
export function PictoChapter() {
  const [pick, setPick] = useState(CATEGORIES[1]);
  const first = pick.phrases[0];
  return (
    <div className="picto-chapter">
      <ul className="picto-row" aria-label="Topics on the board">
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <button className="picto-pick" aria-pressed={pick.id === c.id} onClick={() => setPick(c)}>
              <Pictogram name={c.id} size={64} />
              <span>{c.label.en}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="picto-result" aria-live="polite">
        <span lang="fil">{first.text.fil}</span> <span className="picto-result-en">{first.text.en}</span>
      </p>
    </div>
  );
}

// ---------- Kinig Loop walkthrough (scripted, fictional) ----------

const STEPS = [
  { who: "patient", action: "Patient: show my message" },
  { who: "caregiver", action: "Caregiver says back: “Pain in your right shoulder?”" },
  { who: "patient", action: "Patient: No" },
  { who: "patient", action: "Patient clarifies: “Left, not right.”" },
  { who: "caregiver", action: "Caregiver says back: “Pain in your left shoulder?”" },
  { who: "patient", action: "Patient: Yes" },
] as const;

export function LoopDemo() {
  const [step, setStep] = useState(0);
  const expressed = step >= 1;
  const understood = step >= 5 ? "Pain in your left shoulder?" : step >= 2 ? "Pain in your right shoulder?" : "";
  const added = step >= 4;
  const status =
    step >= 6 ? "Understanding confirmed by the patient"
    : step === 5 ? "Checking again"
    : step === 4 ? "Clarification added"
    : step === 3 ? "Clarification needed: the patient said No"
    : step === 2 ? "Checking understanding"
    : step === 1 ? "Message expressed"
    : "Waiting for the patient";
  const next = STEPS[step];

  return (
    <div className="loop-demo">
      <ol className="loop-demo-cols">
        <li className={expressed ? "is-on" : ""}>
          <span className="loop-demo-who"><Pictogram name="patient" size={40} /> Patient expressed</span>
          {expressed ? (
            <>
              <p className="loop-demo-big" lang="fil">Masakit ang kaliwang balikat ko.</p>
              <p className="loop-demo-sub">I feel pain in my left shoulder.</p>
              {added && <p className="loop-demo-added"><span className="tag">Added</span> Kaliwa, hindi kanan. <span className="loop-demo-sub">Left, not right.</span></p>}
            </>
          ) : <p className="loop-demo-sub">Not yet</p>}
        </li>
        <li className={understood ? "is-on" : ""}>
          <span className="loop-demo-who"><Pictogram name="caregiver" size={40} /> Caregiver understood</span>
          {understood ? <p className={`loop-demo-big${step >= 2 && step < 5 ? " is-wrong" : ""}`}>{understood}</p> : <p className="loop-demo-sub">Not yet</p>}
        </li>
        <li className={step >= 3 ? "is-on" : ""}>
          <span className="loop-demo-who"><Pictogram name="yes" size={40} /> Patient confirmed or corrected</span>
          <p className="loop-demo-status" aria-live="polite">{status}</p>
          {step >= 6 && <p className="loop-demo-sub">Confirmed means the caregiver understood. Not consent, not care given, not a clinical finding.</p>}
        </li>
      </ol>
      <div className="loop-demo-actions">
        {next ? (
          <button className={`btn btn-xl ${next.who === "patient" ? "btn-primary" : ""}`} onClick={() => setStep((s) => s + 1)}>
            {next.action}
          </button>
        ) : (
          <button className="btn btn-xl" onClick={() => setStep(0)}><RotateCcw aria-hidden /> Start again</button>
        )}
        <p className="hint">Fictional example. Kinig does not detect misunderstandings; the patient corrects them. Each step waits for a tap.</p>
      </div>
    </div>
  );
}

/** Original bedside illustration: an awake patient, a caregiver, and a question with no answer yet. */
export function BedsideScene() {
  return (
    <svg className="bedside" viewBox="0 0 520 300" role="img" aria-labelledby="bedside-t">
      <title id="bedside-t">Illustration: an awake patient in a hospital bed looks at a caregiver who is asking a question. The patient cannot answer out loud.</title>
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {/* bed */}
        <path d="M30 250h300M30 200v80M330 225v55" />
        <path d="M30 200h80" />
        <rect x="60" y="190" width="260" height="38" rx="16" fill="currentColor" fillOpacity="0.12" />
        {/* patient: raised head of bed, blanket */}
        <path d="M70 196 L110 150" strokeWidth="6" />
        <circle cx="112" cy="128" r="24" fill="currentColor" fillOpacity="0.12" />
        <path d="M128 160 C160 170 190 182 230 186 L320 190" />
        <path d="M100 126 l6 0 M118 126 l6 0" strokeWidth="4" />
        <path d="M104 140 h18" strokeWidth="4" />
        {/* tube (shown simply, not graphically) */}
        <path d="M113 141 C116 160 128 168 150 168" strokeWidth="3" strokeDasharray="1 7" />
        {/* caregiver */}
        <circle cx="430" cy="92" r="24" fill="currentColor" fillOpacity="0.12" />
        <path d="M395 280 V160 C395 132 465 132 465 160 V280" fill="currentColor" fillOpacity="0.08" />
        <path d="M418 140 l12 14 l12 -14" />
        <path d="M398 175 C380 185 360 190 345 186" />
      </g>
      {/* question from caregiver */}
      <g>
        <path d="M300 30 h110 a14 14 0 0 1 14 14 v36 a14 14 0 0 1 -14 14 h-56 l-16 16 v-16 h-38 a14 14 0 0 1 -14 -14 v-36 a14 14 0 0 1 14 -14z" style={{ fill: "var(--paper)" }} stroke="currentColor" strokeWidth="4" />
        <text x="355" y="72" textAnchor="middle" fontSize="28" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--sans)" }}>Okay ka?</text>
      </g>
      {/* patient's unspoken reply */}
      <g>
        <path d="M140 40 h80 a14 14 0 0 1 14 14 v30 a14 14 0 0 1 -14 14 h-50 l-14 16 v-16 h-16 a14 14 0 0 1 -14 -14 v-30 a14 14 0 0 1 14 -14z" style={{ fill: "var(--ochre-soft)", stroke: "var(--ochre-ink)" }} strokeWidth="4" strokeDasharray="8 8" />
        <circle cx="160" cy="70" r="5" style={{ fill: "var(--ochre-ink)" }} />
        <circle cx="180" cy="70" r="5" style={{ fill: "var(--ochre-ink)" }} />
        <circle cx="200" cy="70" r="5" style={{ fill: "var(--ochre-ink)" }} />
      </g>
    </svg>
  );
}
