"use client";

import { Maximize2, Printer, X } from "lucide-react";
import { useState } from "react";
import { PASSPORT_METHODS, type Lang } from "@/lib/content";
import { tr, type UIKey } from "@/lib/ui";
import { Modal } from "./Modal";
import { useKinig, type Passport as P } from "./store";

const HELPS: { k: keyof Pick<P, "extraTime" | "repeatQuestions" | "simpleWords" | "oneAtATime">; label: UIKey }[] = [
  { k: "extraTime", label: "extraTime" },
  { k: "repeatQuestions", label: "repeatQuestions" },
  { k: "simpleWords", label: "simpleWords" },
  { k: "oneAtATime", label: "oneAtATime" },
];

const MODE_KEY = { standard: "mStandard", simple: "mSimple", yesno: "mYesNo" } as const;
const SIZE_KEY = { 1: "standard", 1.25: "large", 1.5: "largest" } as const;

/** The bedside card. Patient preferences first; device settings kept separate at the bottom. */
export function PassportCard({ className = "" }: { className?: string }) {
  const { passport: p, prefs, lang } = useKinig();
  const langs: Lang[] = prefs.bilingual ? [lang, lang === "en" ? "fil" : "en"] : [lang];
  const both = (k: UIKey) => langs.map((l) => tr(k, l)).join(" / ");
  const methods = PASSPORT_METHODS.filter((m) => p.methods.includes(m.id));
  const understand = HELPS.filter((h) => h.k !== "extraTime" && p[h.k]);
  return (
    <div className={`pcard ${className}`} data-testid="passport-card">
      <h3 className="pcard-title">{both("cardTitle")}</h3>
      <dl className="pcard-list">
        <div>
          <dt>{both("pcLanguage")}</dt>
          <dd>{prefs.lang === "fil" ? "Filipino" : "English"}{prefs.bilingual ? " + English/Filipino" : ""}</dd>
        </div>
        <div>
          <dt>{both("pcMethod")}</dt>
          <dd>
            {methods.length ? methods.map((m) => langs.map((l) => m.label[l]).join(" / ")).join(" · ") : "—"}
            <span className="pcard-sub">{both("pBoard")}: {both(MODE_KEY[prefs.mode])}</span>
          </dd>
        </div>
        <div>
          <dt>{both("pcUnderstand")}</dt>
          <dd>{understand.length ? understand.map((h) => both(h.label)).join(" · ") : "—"}</dd>
        </div>
        <div>
          <dt>{both("pcTime")}</dt>
          <dd>{p.extraTime ? both("extraTime") : "—"}</dd>
        </div>
        {p.notes.trim() && (
          <div>
            <dt>{both("pcOther")}</dt>
            <dd className="pcard-notes">{p.notes}</dd>
          </div>
        )}
      </dl>
      <p className="pcard-device">
        {both("pcDevice")}: {both("pText")} {both(SIZE_KEY[prefs.textScale])} · {both("pSpeech")} {both(prefs.autoSpeak ? "speechOn" : "speechOff")}
      </p>
      <p className="pcard-foot">{both("cardFoot")}</p>
    </div>
  );
}

/** Hidden on screen; the only thing printed when "Print card" is used. */
export function PassportPrint() {
  return <PassportCard className="pcard-print" />;
}

export function Passport({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang, passport: p, setPassport } = useKinig();
  const [showing, setShowing] = useState(false);
  const [printAsk, setPrintAsk] = useState(false);
  const toggleMethod = (id: string) =>
    setPassport({ ...p, methods: p.methods.includes(id) ? p.methods.filter((x) => x !== id) : [...p.methods, id] });

  const print = () => {
    const html = document.documentElement;
    html.dataset.print = "passport";
    window.addEventListener("afterprint", () => delete html.dataset.print, { once: true });
    window.print();
  };

  return (
    <Modal open={open} onClose={() => { setShowing(false); onClose(); }} label={t("passportTitle")} className="settings passport">
      {showing ? (
        <div className="pcard-show">
          <PassportCard className="pcard-large" />
          <div className="showlarge-actions">
            <button className="btn btn-primary" onClick={() => setShowing(false)} autoFocus><X aria-hidden /> {t("close")}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="settings-head">
            <h2>{t("passportTitle")}</h2>
            <button className="btn btn-primary" onClick={onClose} autoFocus>{t("done")}</button>
          </div>
          <p className="hint">{t("passportIntro")}</p>

          <section>
            <h3>{t("methods")}</h3>
            <div className="tokens">
              {PASSPORT_METHODS.map((m) => (
                <button key={m.id} className="token" aria-pressed={p.methods.includes(m.id)} data-scan onClick={() => toggleMethod(m.id)}>
                  {m.label[lang]}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3>{t("helps")}</h3>
            {HELPS.map((h) => (
              <label key={h.k} className="toggle">
                <input type="checkbox" checked={p[h.k]} onChange={(e) => setPassport({ ...p, [h.k]: e.target.checked })} />
                <span>{t(h.label)}</span>
              </label>
            ))}
            <label className="hint" htmlFor="pp-notes">{t("notes")}</label>
            <textarea id="pp-notes" className="typed typed-sm" rows={2} maxLength={200} value={p.notes}
              onChange={(e) => setPassport({ ...p, notes: e.target.value })} />
          </section>

          <section>
            <PassportCard />
            <div className="settings-actions">
              <button className="btn" onClick={() => setShowing(true)}><Maximize2 aria-hidden /> {t("showCard")}</button>
              <button className="btn" onClick={() => setPrintAsk(true)}><Printer aria-hidden /> {t("printCard")}</button>
            </div>
            {printAsk && (
              <div className="notice print-ask" role="alert">
                <p>{t("printReminder")}</p>
                <div className="settings-actions">
                  <button className="btn btn-primary" onClick={() => { setPrintAsk(false); print(); }}><Printer aria-hidden /> {t("printNow")}</button>
                  <button className="btn" onClick={() => setPrintAsk(false)}>{t("cancel")}</button>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </Modal>
  );
}
