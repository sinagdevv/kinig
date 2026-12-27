"use client";

import { Eraser, IdCard, UserRoundCog, MessageSquare, MessagesSquare, PersonStanding, RotateCcw, Settings as Gear, SlidersHorizontal, WifiOff } from "lucide-react";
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
  const { t, lang, prefs, setPref, tab, setTab, session, clearSession, scenario, resetDemo } = useKinig();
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

      <nav className="tabs" role="tablist" aria-label="Kinig" onKeyDown={onTabKey}>
        {TABS.map(({ id, icon: I }) => (
          <button key={id} id={`tab-${id}`} role="tab" aria-selected={tab === id} aria-controls="panel"
            tabIndex={tab === id ? 0 : -1} data-scan onClick={() => setTab(id)}>
            <I aria-hidden /> {t(id)}
          </button>
        ))}
      </nav>

      <main id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="panel" key={session}>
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
        <div className="care-grid">
          <button className="care-card" onClick={() => { setCare(false); setModes(true); }}>
            <SlidersHorizontal aria-hidden /><span className="mode-title">{t("careMode")}</span><span className="mode-desc">{t("careModeD")}</span>
          </button>
          <button className="care-card" onClick={() => { setCare(false); setPassport(true); }}>
            <IdCard aria-hidden /><span className="mode-title">{t("passportTitle")}</span><span className="mode-desc">{t("carePassportD")}</span>
          </button>
          <button className="care-card" onClick={() => { setCare(false); setSettings(true); }}>
            <Gear aria-hidden /><span className="mode-title">{t("careSettings")}</span><span className="mode-desc">{t("careSettingsD")}</span>
          </button>
          <button className="care-card care-clear" onClick={() => { clearSession(); setCare(false); setCleared(true); }}>
            <Eraser aria-hidden /><span className="mode-title">{t("clearSession")}</span><span className="mode-desc">{t("clearSessionHelp")}</span>
          </button>
        </div>
        <p className="hint">{t("limits")}</p>
      </Modal>
      <Settings open={settings} onClose={() => setSettings(false)} onPassport={() => setPassport(true)} />
      <Modes open={modes} onClose={() => setModes(false)} onPassport={() => { setModes(false); setPassport(true); }} />
      <Passport open={passport} onClose={() => setPassport(false)} />
      <PassportPrint />
    </div>
  );
}
