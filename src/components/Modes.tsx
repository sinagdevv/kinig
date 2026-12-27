"use client";

import { IdCard } from "lucide-react";
import type { Mode, Prefs } from "@/lib/prefs";
import type { UIKey } from "@/lib/ui";
import { Modal } from "./Modal";
import { useKinig } from "./store";

const BOARDS: { id: Mode; title: UIKey; desc: UIKey }[] = [
  { id: "standard", title: "mStandard", desc: "mStandardD" },
  { id: "simple", title: "mSimple", desc: "mSimpleD" },
  { id: "yesno", title: "mYesNo", desc: "mYesNoD" },
];

const ADAPT: { k: keyof Pick<Prefs, "large" | "scan" | "assisted" | "autoSpeak">; title: UIKey; desc: UIKey }[] = [
  { k: "large", title: "mLarge", desc: "mLargeD" },
  { k: "scan", title: "mScan", desc: "mScanD" },
  { k: "assisted", title: "assistedShort", desc: "mAssistD" },
  { k: "autoSpeak", title: "autoSpeakShort", desc: "mSpeakD" },
];

/** Small schematic of each board, drawn from the same shapes the board uses. */
function Preview({ id }: { id: Mode }) {
  const cells = id === "standard" ? 8 : id === "simple" ? 6 : 4;
  return (
    <span className={`mode-preview mp-${id}`} aria-hidden="true">
      {Array.from({ length: cells }, (_, i) => <span key={i} />)}
    </span>
  );
}

/**
 * Communication mode chooser. Meant to be shown to the patient so they can choose or decline;
 * nothing here is set automatically from a diagnosis.
 */
export function Modes({ open, onClose, onPassport }: { open: boolean; onClose: () => void; onPassport: () => void }) {
  const { t, prefs, setPref, scenario } = useKinig();
  return (
    <Modal open={open} onClose={onClose} label={t("modeTitle")} className="settings modes">
      <div className="settings-head">
        <h2>{t("modeTitle")}</h2>
        <button className="btn btn-primary" data-scan onClick={onClose} autoFocus>{t("done")}</button>
      </div>
      <p className="hint">{t("modeHint")}</p>
      {scenario === "C" && <p className="notice">{t("demoBanner")}: C</p>}

      <section>
        <h3>{t("boardLabel")}</h3>
        <div className="mode-cards">
          {BOARDS.map((b) => (
            <button key={b.id} className="mode-card" aria-pressed={prefs.mode === b.id} data-scan onClick={() => setPref("mode", b.id)}>
              <Preview id={b.id} />
              <span className="mode-title">{t(b.title)}</span>
              <span className="mode-desc">{t(b.desc)}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>{t("adaptations")}</h3>
        <div className="mode-cards">
          {ADAPT.map((a) => (
            <button key={a.k} className="mode-card mode-toggle" aria-pressed={prefs[a.k]} data-scan onClick={() => setPref(a.k, !prefs[a.k])}>
              <span className="mode-check" aria-hidden="true" />
              <span className="mode-title">{t(a.title)}</span>
              <span className="mode-desc">{t(a.desc)}</span>
            </button>
          ))}
        </div>
        {prefs.scan && <p className="hint">{t("scanHelp")}</p>}
      </section>

      <section>
        <button className="btn" onClick={onPassport}><IdCard aria-hidden /> {t("passportTitle")}</button>
      </section>
    </Modal>
  );
}
