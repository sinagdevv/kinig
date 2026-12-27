"use client";

import { Eraser, IdCard, Info, Printer, RotateCcw, Volume2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { QUICK } from "@/lib/content";
import { availability, play, stopVoice, type VoiceStatus } from "@/lib/voice";
import type { Prefs } from "@/lib/prefs";
import { SCENARIOS } from "@/lib/ui";
import { Modal } from "./Modal";
import { useKinig, type Scenario } from "./store";

function Choice<K extends keyof Prefs>({ k, label, options }: { k: K; label: string; options: [Prefs[K], string][] }) {
  const { prefs, setPref } = useKinig();
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div className="segmented">
        {options.map(([v, l]) => (
          <button type="button" key={String(v)} aria-pressed={prefs[k] === v} onClick={() => setPref(k, v)}>{l}</button>
        ))}
      </div>
    </fieldset>
  );
}

function Toggle({ k, label, children }: { k: "contrast" | "reduceMotion" | "large" | "bilingual" | "assisted" | "autoSpeak" | "scan" | "onlineVoice"; label: string; children?: ReactNode }) {
  const { prefs, setPref } = useKinig();
  return (
    <div className="toggle-row">
      <label className="toggle">
        <input type="checkbox" checked={prefs[k]} onChange={(e) => setPref(k, e.target.checked)} />
        <span>{label}</span>
      </label>
      {children}
    </div>
  );
}

/** Voice: language, playback source, online voices, speed, live availability and a harmless sample. */
function VoiceSection() {
  const { t, lang, prefs } = useKinig();
  const [avail, setAvail] = useState<Awaited<ReturnType<typeof availability>> | null>(null);
  const [sample, setSample] = useState<VoiceStatus>("idle");
  useEffect(() => {
    let live = true;
    availability(lang, prefs.onlineVoice).then((a) => live && setAvail(a));
    return () => { live = false; };
  }, [lang, prefs.onlineVoice]);
  useEffect(() => () => stopVoice(), []);

  const device =
    !avail ? "…"
    : avail.device === "local" ? `${t("vLocal")}: ${avail.voiceName}`
    : avail.device === "online" ? `${t("vOnline")}: ${avail.voiceName}`
    : avail.device === "online-only" ? t("vOnlineOnly")
    : avail.device === "unsupported" ? t("unsupported")
    : t("vNone");
  const sampleText = QUICK.find((q) => q.id === "yes")!;
  const sampleNote =
    sample === "playing-recording" ? t("playingRecording")
    : sample === "speaking" ? t("speakingDevice")
    : sample === "done" ? t("spoken")
    : sample === "no-voice" ? t("noVoice")
    : sample === "online-only" ? t("onlineOnly")
    : sample === "error" ? t("speechError")
    : "";

  return (
    <section aria-labelledby="voice-h">
      <h3 id="voice-h">{t("voice")}</h3>
      <Choice k="lang" label={t("language")} options={[["en", "English"], ["fil", "Filipino"]]} />
      <Choice k="recordings" label={t("vPlayback")} options={[[true, t("vRecordings")], [false, t("vDeviceOnly")]]} />
      <Toggle k="onlineVoice" label={t("onlineVoice")}>
        <p className="hint">{t("onlineVoiceHelp")}</p>
      </Toggle>
      <Choice k="rate" label={t("rate")} options={[[0.7, t("slow")], [0.9, t("normal")]]} />
      <dl className="voice-avail" data-testid="voice-availability">
        <div><dt>{t("vRecordingsAvail")}</dt><dd>{avail ? `${avail.recordings.ready} / ${avail.recordings.total}${avail.recordings.ready > avail.recordings.reviewed ? ` · ${t("vNeedsReview")}` : ""}` : "…"}</dd></div>
        <div><dt>{t("vDevice")}</dt><dd>{device}</dd></div>
      </dl>
      <div className="settings-actions">
        <button className="btn" onClick={() => play([{ id: "yes", text: sampleText.text[lang] }], lang,
          { rate: prefs.rate, allowOnline: prefs.onlineVoice, useRecordings: prefs.recordings }, setSample)}>
          <Volume2 aria-hidden /> {t("vSample")} “{sampleText.text[lang]}”
        </button>
      </div>
      {sampleNote && <p className="hint" role="status">{sampleNote}</p>}
    </section>
  );
}

export function Settings({ open, onClose, onPassport }: { open: boolean; onClose: () => void; onPassport: () => void }) {
  const { t, lang, clearSession, startScenario, resetDemo, scenario } = useKinig();
  return (
    <Modal open={open} onClose={onClose} label={t("settings")} className="settings">
      <div className="settings-head">
        <h2>{t("settings")}</h2>
        <button className="btn btn-primary" onClick={onClose} autoFocus>{t("done")}</button>
      </div>

      <section>
        <h3>{t("display")}</h3>
        <Choice k="lang" label={t("language")} options={[["en", "English"], ["fil", "Filipino"]]} />
        <Choice k="textScale" label={t("textSize")} options={[[1, t("standard")], [1.25, t("large")], [1.5, t("largest")]]} />
        <Choice k="hand" label={t("hand")} options={[["left", t("left")], ["right", t("right")]]} />
        <Toggle k="contrast" label={t("contrast")} />
        <Toggle k="reduceMotion" label={t("motion")} />
        <Toggle k="large" label={`${t("mLarge")}: ${t("mLargeD")}`} />
        <Toggle k="bilingual" label={t("bilingual")} />
      </section>

      <section>
        <h3>{t("interaction")}</h3>
        <Choice k="mode" label={t("boardLabel")} options={[["standard", t("mStandard")], ["simple", t("mSimple")], ["yesno", t("mYesNo")]]} />
        <Toggle k="assisted" label={t("assisted")} />
        <Toggle k="autoSpeak" label={t("autoSpeak")} />
        <Toggle k="scan" label={t("scan")}>
          <p className="hint">{t("scanHelp")}</p>
        </Toggle>
        <Choice k="scanMs" label={t("scanSpeed")}
          options={[1000, 1500, 2500, 4000].map((ms) => [ms, `${ms / 1000} ${t("seconds")}`] as [number, string])} />
      </section>

      <VoiceSection />

      <section>
        <h3>{t("caregivers")}</h3>
        <p>{t("limits")}</p>
        <p>{t("privacy")}</p>
        <div className="settings-actions">
          <button className="btn" onClick={() => { clearSession(); onClose(); }}><Eraser aria-hidden /> {t("clearSession")}</button>
          <button className="btn" onClick={() => { onClose(); onPassport(); }}><IdCard aria-hidden /> {t("passportTitle")}</button>
          <a className="btn" href="/print" target="_blank" rel="noopener"><Printer aria-hidden /> {t("printBoard")}</a>
          <Link className="btn" href="/"><Info aria-hidden /> {t("about")}</Link>
        </div>
      </section>

      <section>
        <h3>{t("demo")}</h3>
        <div className="scenarios">
          {SCENARIOS.map((s) => (
            <button key={s.id} className="token" aria-pressed={scenario === s.id}
              onClick={() => { startScenario(s.id as Scenario); onClose(); }}>
              {s.title[lang]}
            </button>
          ))}
        </div>
        <button className="btn" onClick={() => { resetDemo(); onClose(); }} disabled={!scenario}>
          <RotateCcw aria-hidden /> {t("resetDemo")}
        </button>
      </section>
    </Modal>
  );
}
