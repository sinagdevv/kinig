"use client";

import { ChevronRight, Eraser, IdCard, UserRoundCog, X, MessageSquare, MessagesSquare, PersonStanding, RotateCcw, Settings as Gear, SlidersHorizontal, WifiOff } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SCENARIOS } from "@/lib/ui";
import { BodyView } from "./BodyView";
import { Communicate } from "./Communicate";
import { Conversation } from "./Conversation";
import { Lockup } from "./Brand";
import { ConfirmChoice, MessagePanel } from "./Message";
import { Modal } from "./Modal";
import { Modes } from "./Modes";
import { Passport, PassportPrint } from "./Passport";
import { Scanner } from "./Scanner";
import { Settings } from "./Settings";
import { KinigProvider, useKinig, type Tab } from "./store";

export function KinigApp() {
  return (
    <KinigProvider>
      <Shell />
    </KinigProvider>
  );
}

const TABS: { id: Tab; icon: typeof MessageSquare }[] = [
  { id: "communicate", icon: MessageSquare },
  { id: "body", icon: PersonStanding },
  { id: "conversation", icon: MessagesSquare },
];

function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return online;
}

function Shell() {
  const { t, lang, prefs, setPref, tab, setTab, session, clearSession, scenario, resetDemo, loop, setLoop } = useKinig();
  // While the caregiver is checking understanding, the board is put aside so only one answer set exists
  // and nothing can replace the patient's original message. Clarifying brings the board back.
  const locked = !!loop && (loop.status === "checking" || loop.status === "waiting");
  const clarifying = loop?.status === "clarify";
  const minimal = prefs.mode === "yesno";
  const [settings, setSettings] = useState(false);
  const [modes, setModes] = useState(false);
  const [passport, setPassport] = useState(false);
  const [care, setCare] = useState(false);
  const [cleared, setCleared] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const online = useOnline();
  const demo = SCENARIOS.find((s) => s.id === scenario);

  useEffect(() => {
    if (!cleared) return;
    const id = setTimeout(() => setCleared(false), 2500);
    return () => clearTimeout(id);
  }, [cleared]);

  // Yes/No mode is the whole interface: no tabs.
  useEffect(() => {
    if (minimal && tab !== "communicate") setTab("communicate");
  }, [minimal, tab, setTab]);

  const onTabKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.id === tab);
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    const id = TABS[(next + TABS.length) % TABS.length].id;
    setTab(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return (
    <div className="app" ref={root} data-hand={prefs.hand}>
      <a className="skip" href="#panel">{t("msgLabel")}</a>
      <header className="app-head">
        <span className="app-brand"><Lockup size={26} /></span>
        {!online && <span className="offline"><WifiOff aria-hidden size={18} /> {t("offline")}</span>}
        <div className="app-tools">
          <div className="segmented lang" role="group" aria-label={t("language")}>
            <button aria-pressed={lang === "en"} onClick={() => setPref("lang", "en")} lang="en">EN</button>
            <button aria-pressed={lang === "fil"} onClick={() => setPref("lang", "fil")} lang="fil">FIL</button>
          </div>
          <button className="btn btn-quiet caregiver-btn" onClick={() => setCare(true)} aria-haspopup="dialog">
            <UserRoundCog aria-hidden /> <span>{t("caregiver")}</span>
          </button>
        </div>
      </header>
      <p className="sr-only" role="status">{cleared ? t("sessionCleared") : ""}</p>
      {cleared && <p className="toast" aria-hidden="true">{t("sessionCleared")}</p>}

      {demo && (
        <div className="demo-banner">
          <p><strong>{t("demoBanner")} · {demo.title[lang]}</strong> {demo.steps[lang]}</p>
          <button className="btn btn-quiet" onClick={resetDemo}><RotateCcw aria-hidden /> {t("resetDemo")}</button>
        </div>
      )}

      <MessagePanel />

      {locked && (
        <section className="loop-lock" aria-label={t("lockTitle")}>
          <p><strong>{t("lockTitle")}</strong> {t("lockBody")}</p>
          <button className="btn" onClick={() => setLoop(() => null)}><X aria-hidden /> {t("cancelCheck")}</button>
        </section>
      )}
      {clarifying && <p className="clarify-banner" role="status">{t("clarifyBanner")}</p>}

      <nav className="tabs" role="tablist" aria-label="Kinig" onKeyDown={onTabKey} hidden={locked || minimal}>
        {TABS.map(({ id, icon: I }) => (
          <button key={id} id={`tab-${id}`} role="tab" aria-selected={tab === id} aria-controls="panel"
            tabIndex={tab === id ? 0 : -1} data-scan onClick={() => setTab(id)}>
            <I aria-hidden /> {t(id)}
          </button>
        ))}
      </nav>

      <main id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="panel" key={session} hidden={locked}>
        {/* All three stay mounted so selections survive tab switches; Clear session remounts them. */}
        <div hidden={tab !== "communicate"}><Communicate /></div>
        <div hidden={tab !== "body"}><BodyView /></div>
        <div hidden={tab !== "conversation"}><Conversation /></div>
      </main>

      <Scanner root={root} />
      <ConfirmChoice />
      <Modal open={care} onClose={() => setCare(false)} label={t("caregiverTitle")} className="settings care">
        <div className="settings-head">
          <h2>{t("caregiverTitle")}</h2>
          <button className="btn btn-primary" onClick={() => setCare(false)} autoFocus>{t("done")}</button>
        </div>
        <p className="care-for">{t("careFor")}</p>
        <section className="care-quick" aria-labelledby="care-quick-h">
          <h3 id="care-quick-h">{t("quickSettings")}</h3>
          <div className="care-quick-row">
            <span>{t("textSize")}</span>
            <div className="segmented">
              {([[1, "A"], [1.25, "A+"], [1.5, "A++"]] as const).map(([v, l]) => (
                <button key={v} aria-pressed={prefs.textScale === v} onClick={() => setPref("textScale", v)}
                  aria-label={`${t("textSize")}: ${v === 1 ? t("standard") : v === 1.25 ? t("large") : t("largest")}`}>{l}</button>
              ))}
            </div>
          </div>
          <label className="care-quick-row">
            <span>{t("contrast")}</span>
            <input type="checkbox" className="switch" checked={prefs.contrast} onChange={(e) => setPref("contrast", e.target.checked)} />
          </label>
          <label className="care-quick-row">
            <span>{t("scan")}</span>
            <input type="checkbox" className="switch" checked={prefs.scan} onChange={(e) => setPref("scan", e.target.checked)} />
          </label>
        </section>
        <ul className="care-rows">
          <li><button className="care-row" onClick={() => { setCare(false); setModes(true); }}>
            <SlidersHorizontal aria-hidden /><span className="care-row-text"><span className="care-row-title">{t("careMode")}</span><span className="care-row-desc">{t("careModeD")}</span></span><ChevronRight aria-hidden className="care-row-go" />
          </button></li>
          <li><button className="care-row" onClick={() => { setCare(false); setPassport(true); }}>
            <IdCard aria-hidden /><span className="care-row-text"><span className="care-row-title">{t("passportTitle")}</span><span className="care-row-desc">{t("carePassportD")}</span></span><ChevronRight aria-hidden className="care-row-go" />
          </button></li>
          <li><button className="care-row" onClick={() => { setCare(false); setSettings(true); }}>
            <Gear aria-hidden /><span className="care-row-text"><span className="care-row-title">{t("careSettings")}</span><span className="care-row-desc">{t("careSettingsD")}</span></span><ChevronRight aria-hidden className="care-row-go" />
          </button></li>
          <li><button className="care-row care-clear" onClick={() => { clearSession(); setCare(false); setCleared(true); }}>
            <Eraser aria-hidden /><span className="care-row-text"><span className="care-row-title">{t("clearSession")}</span><span className="care-row-desc">{t("clearSessionHelp")}</span></span>
          </button></li>
        </ul>
        <p className="hint">{t("limits")}</p>
      </Modal>
      <Settings open={settings} onClose={() => setSettings(false)} onPassport={() => setPassport(true)} />
      <Modes open={modes} onClose={() => setModes(false)} onPassport={() => { setModes(false); setPassport(true); }} />
      <Passport open={passport} onClose={() => setPassport(false)} />
      <PassportPrint />
    </div>
  );
}
