"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { bodyMessage } from "@/lib/compose";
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
