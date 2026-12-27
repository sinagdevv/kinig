"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { textOf, type Message } from "@/lib/compose";
import type { Lang } from "@/lib/content";
import * as L from "@/lib/loop";
import { DEFAULT_PREFS, loadPrefs, savePrefs, type Prefs } from "@/lib/prefs";
import { availability, play, stopVoice, type VoiceStatus } from "@/lib/voice";
import { tr, type UIKey } from "@/lib/ui";

export type Tab = "communicate" | "body" | "conversation";
export type Scenario = "A" | "B" | "C";

/**
 * Communication passport: patient-specific, so it lives in memory for this session only.
 * Clear session removes it. It never holds a name, ID, diagnosis or history.
 */
export type Passport = {
  methods: string[];
  extraTime: boolean;
  repeatQuestions: boolean;
  simpleWords: boolean;
  oneAtATime: boolean;
  notes: string;
};
export const EMPTY_PASSPORT: Passport = {
  methods: [], extraTime: false, repeatQuestions: false, simpleWords: false, oneAtATime: false, notes: "",
};

type Store = {
  prefs: Prefs;
  lang: Lang;
  t: (k: UIKey) => string;
  setPref: <K extends keyof Prefs>(k: K, v: Prefs[K]) => void;
  message: Message | null;
  pending: Message | null;
  /** Put a message on screen (via the confirm step when assisted selection is on). */
  say: (m: Message) => void;
  confirmPending: (ok: boolean) => void;
  clearMessage: () => void;
  loop: L.Loop | null;
  setLoop: (f: (l: L.Loop | null) => L.Loop | null) => void;
  speech: VoiceStatus;
  /** "yes" = something can speak this language; otherwise why not; null = still detecting. */
  speakState: (l: Lang) => "yes" | "no-voice" | "online-only" | "unsupported" | null;
  speakNow: (lang?: Lang) => void;
  stopSpeech: () => void;
  tab: Tab;
  setTab: (t: Tab) => void;
  passport: Passport;
  setPassport: (p: Passport) => void;
  /** Changes on every clear; tab content is keyed on it so all local state resets. */
  session: number;
  clearSession: () => void;
  scenario: Scenario | null;
  startScenario: (s: Scenario) => void;
  resetDemo: () => void;
};

const Ctx = createContext<Store | null>(null);

export function useKinig() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useKinig outside KinigProvider");
  return s;
}

/** Full text of a message plus any clarifications, in one language. */
export function fullText(m: Message, loop: L.Loop | null, lang: Lang) {
  return [m, ...(loop?.clarifications ?? [])].map((x) => textOf(x, lang)).join(" ");
}

/**
 * `isolated` providers (landing-page demonstrations) never read or write stored preferences and never
 * touch the <html> element, so nothing a visitor does in a demo reaches the real app.
 */
export function KinigProvider({ children, isolated = false, initialPrefs, initialMessage = null }: {
  children: ReactNode;
  isolated?: boolean;
  initialPrefs?: Partial<Prefs>;
  initialMessage?: Message | null;
}) {
  const [saved, setSaved] = useState<Prefs>({ ...DEFAULT_PREFS, ...initialPrefs });
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [message, setMessage] = useState<Message | null>(initialMessage);
  const [pending, setPending] = useState<Message | null>(null);
  const [loop, setLoop] = useState<L.Loop | null>(null);
  const [speech, setSpeech] = useState<VoiceStatus>("idle");
  const [tab, setTab] = useState<Tab>("communicate");
  const [passport, setPassport] = useState<Passport>(EMPTY_PASSPORT);
  const [session, setSession] = useState(0);
  const [avail, setAvail] = useState<Partial<Record<Lang, Awaited<ReturnType<typeof availability>>>>>({});

  // Read stored preferences after hydration so server and client markup match.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!isolated) setSaved(loadPrefs());
  }, [isolated]);

  // Scenario C uses the yes/no board with assisted selection for the demo only; saved prefs are untouched.
  const prefs = useMemo<Prefs>(
    () => (scenario === "C" ? { ...saved, mode: "yesno", assisted: true } : saved),
    [saved, scenario],
  );
  const lang = prefs.lang;

  useEffect(() => {
    if (isolated) return;
    const el = document.documentElement;
    el.lang = lang === "fil" ? "fil" : "en";
    el.style.fontSize = `${prefs.textScale * 100}%`;
    el.dataset.contrast = prefs.contrast ? "high" : "";
    el.dataset.motion = prefs.reduceMotion ? "reduce" : "";
    el.dataset.large = prefs.large ? "on" : "";
  }, [isolated, lang, prefs.textScale, prefs.contrast, prefs.reduceMotion, prefs.large]);

  // Detect speech availability up front so Speak is only offered when something can actually speak.
  useEffect(() => {
    let live = true;
    const check = () => {
      for (const l of ["en", "fil"] as Lang[]) availability(l, saved.onlineVoice).then((a) => live && setAvail((v) => ({ ...v, [l]: a })));
    };
    check();
    const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
    try { synth?.addEventListener("voiceschanged", check); } catch {}
    return () => {
      live = false;
      try { synth?.removeEventListener("voiceschanged", check); } catch {}
    };
  }, [saved.onlineVoice]);

  const setPref = useCallback(<K extends keyof Prefs>(k: K, v: Prefs[K]) => {
    setSaved((p) => {
      const next = { ...p, [k]: v };
      if (!isolated) savePrefs(next);
      return next;
    });
  }, [isolated]);

  const speakParts = useCallback(
    (parts: Message[], l: Lang) => {
      void play(parts.map((m) => ({ id: m.id, text: textOf(m, l) })), l,
        { rate: prefs.rate, allowOnline: prefs.onlineVoice, useRecordings: prefs.recordings }, setSpeech);
    },
    [prefs.rate, prefs.onlineVoice, prefs.recordings],
  );

  const show = useCallback(
    (m: Message) => {
      stopVoice();
      setSpeech("idle");
      // While the patient is clarifying, a new choice is added to the original instead of replacing it.
      if (message && loop?.status === "clarify") {
        setLoop(L.clarify(loop, m));
      } else {
        setMessage(m);
        setLoop(null);
      }
      if (prefs.autoSpeak) speakParts([m], lang);
      // On small screens the message panel is not sticky: bring it into view.
      if (!isolated) requestAnimationFrame(() =>
        document.querySelector(".app .message")?.scrollIntoView({
          block: "nearest",
          behavior: prefs.reduceMotion || matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        }),
      );
    },
    [message, loop, prefs.autoSpeak, prefs.reduceMotion, speakParts, lang, isolated],
  );

  const say = useCallback((m: Message) => (prefs.assisted ? setPending(m) : show(m)), [prefs.assisted, show]);

  const confirmPending = useCallback(
    (ok: boolean) => {
      if (ok && pending) show(pending);
      setPending(null);
    },
    [pending, show],
  );

  const clearMessage = useCallback(() => {
    stopVoice();
    setSpeech("idle");
    setMessage(null);
    setLoop(null);
  }, []);

  const clearSession = useCallback(() => {
    clearMessage();
    setPending(null);
    setPassport(EMPTY_PASSPORT);
    setSession((n) => n + 1);
  }, [clearMessage]);

  const value: Store = {
    prefs,
    lang,
    t: (k) => tr(k, lang),
    setPref,
    message,
    pending,
    say,
    confirmPending,
    clearMessage,
    loop,
    setLoop,
    speech,
    speakState: (l) => {
      const a = avail[l];
      if (!a) return null;
      if ((prefs.recordings && a.recordings.ready > 0) || a.device === "local" || a.device === "online") return "yes";
      return a.device === "online-only" ? "online-only" : a.device === "unsupported" ? "unsupported" : "no-voice";
    },
    speakNow: (l = lang) => message && speakParts([message, ...(loop?.clarifications ?? [])], l),
    stopSpeech: () => { stopVoice(); setSpeech("idle"); },
    tab,
    setTab,
    passport,
    setPassport,
    session,
    clearSession,
    scenario,
    startScenario: (s) => {
      clearSession();
      setScenario(s);
      setTab("communicate");
    },
    resetDemo: () => {
      clearSession();
      setScenario(null);
      setTab("communicate");
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
