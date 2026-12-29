"use client";

import { Check, Eraser, Eye, Maximize2, MessageCircleQuestion, RefreshCw, Square, Volume2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { textOf, type Message } from "@/lib/compose";
import type { Lang } from "@/lib/content";
import * as L from "@/lib/loop";
import type { UIKey } from "@/lib/ui";
import { Modal } from "./Modal";
import { Pictogram } from "./Pictogram";
import { fullText, useKinig } from "./store";

const other = (l: Lang): Lang => (l === "en" ? "fil" : "en");

/** The patient's current message. Stays until explicitly cleared. */
export function MessagePanel({ loopEnabled = true }: { loopEnabled?: boolean }) {
  const { message, loop, setLoop, t, lang, speech, speakNow, stopSpeech, clearMessage, prefs, speakState } = useKinig();
  const state = speakState(lang);
  const can = state === null ? null : state === "yes";
  // Filipino voice playback is a proposed future enhancement; only English playback is offered.
  const canOther = other(lang) === "en" && speakState("en") === "yes";
  const actions = useRef<HTMLDivElement>(null);
  const hadLoop = useRef(false);
  // When a check closes, return keyboard focus to the main message action.
  useEffect(() => {
    if (hadLoop.current && !loop) actions.current?.querySelector<HTMLElement>("button")?.focus();
    hadLoop.current = !!loop;
  }, [loop]);
  const busy = speech === "loading" || speech === "speaking" || speech === "playing-recording";
  const [big, setBig] = useState(false);
  const id = useId();
  const parts: Message[] = message ? [message, ...(loop?.clarifications ?? [])] : [];
  const text = message ? textOf(message, lang) : "";
  const urgent = parts.some((m) => m.urgent);
  const bridge = prefs.bilingual && parts.length > 0;
  const typed = parts.some((m) => typeof m.text === "string");
  // Only curated text has a verified translation; typed words are never machine-translated.
  const otherText = parts.map((m) => (typeof m.text === "string" ? "" : m.text[other(lang)])).filter(Boolean).join(" ");

  const status =
    speech === "loading" ? t("voiceLoading")
    : speech === "playing-recording" ? t("playingRecording")
    : speech === "speaking" ? t("speakingDevice")
    : speech === "done" ? t("spoken")
    : speech === "no-voice" ? t("noVoice")
    : speech === "online-only" ? t("onlineOnly")
    : speech === "unsupported" ? t("unsupported")
    : speech === "error" ? t("speechError")
    : "";

  return (
    <section className={`message${loop ? " has-loop" : ""}`} data-hand={prefs.hand} aria-labelledby={`${id}-label`}>
      <div className="message-body">
        <h2 id={`${id}-label`} className="eyebrow">{t("msgLabel")}</h2>
        <p className={`message-text${text ? "" : " is-empty"}`} aria-live="polite" data-testid="message">
          {text || t("msgEmpty")}
        </p>
        {loop?.clarifications.map((m, i) => (
          <p key={i} className="message-added" data-testid="clarification">
            <span className="tag">{t("added")}</span> {textOf(m, lang)}
          </p>
        ))}
        {bridge && (
          <div className="bridge" lang={other(lang) === "fil" ? "fil" : "en"}>
            <span className="tag">{t("otherLang")}</span>
            {otherText && <span data-testid="bridge">{otherText}</span>}
            {typed && <span className="bridge-note">{t("noTranslation")}</span>}
            {otherText && !typed && canOther && (
              <button className="btn btn-quiet btn-sm" data-scan onClick={() => speakNow(other(lang))}>
                <Volume2 aria-hidden /> {t("speakOther")}
              </button>
            )}
          </div>
        )}
        {urgent && <p className="urgent-note">{t("urgentNote")}</p>}
        <p className={`speech-status is-${speech}`} role="status">{status}</p>
        {text && can === false && !busy && (
          <p className="speech-status is-no-voice" data-testid="voice-note">
            {state === "online-only" ? t("onlineOnly") : state === "unsupported" ? t("unsupported") : lang === "fil" ? t("noVoiceFil") : t("noVoiceEn")}
          </p>
        )}
      </div>
      <div className={`message-actions${text ? "" : " is-empty"}`} ref={actions} aria-hidden={!text}>
        {text && (<>
          {can !== true && !busy ? (
            <button className="btn btn-primary btn-speak" data-scan onClick={() => setBig(true)}>
              <Maximize2 aria-hidden /> {t("show")}
            </button>
          ) : busy ? (
            <button className="btn btn-primary btn-speak" data-scan onClick={stopSpeech}>
              <Square aria-hidden /> {t("stopSpeaking")}
            </button>
          ) : (
            <button className="btn btn-primary btn-speak" data-scan onClick={() => speakNow()}>
              <Volume2 aria-hidden /> {speech === "done" ? t("speakAgain") : t("speak")}
            </button>
          )}
          <div className="message-secondary">
            {can === true && (
              <button className="btn btn-quiet" data-scan onClick={() => setBig(true)}>
                <Maximize2 aria-hidden /> {t("show")}
              </button>
            )}
            {loopEnabled && !loop && (
              <button className="btn btn-quiet" data-scan onClick={() => setLoop(() => L.startLoop())}>
                <MessageCircleQuestion aria-hidden /> {t("checkUnderstanding")}
              </button>
            )}
            <button className="btn btn-quiet" data-scan onClick={clearMessage}>
              <Eraser aria-hidden /> {t("clear")}
            </button>
          </div>
        </>)}
      </div>
      {loop && message && <LoopPanel loop={loop} />}
      <ShowLarge open={big && !!text} onClose={() => setBig(false)} urgent={urgent} />
    </section>
  );
}

const REPLIES: { id: L.LoopReply; key: UIKey; picto?: string }[] = [
  { id: "yes", key: "lYes", picto: "yes" },
  { id: "no", key: "lNo", picto: "no" },
  { id: "unsure", key: "lUnsure", picto: "unsure" },
  { id: "repeat", key: "lRepeat", picto: "repeat" },
  { id: "clarify", key: "lClarify", picto: "clarify" },
  { id: "wait", key: "lWait", picto: "wait" },
];

/** Kinig Loop: caregiver checks understanding; the patient confirms, rejects or clarifies. */
function LoopPanel({ loop }: { loop: L.Loop }) {
  const { t, setLoop } = useKinig();
  const set = (f: (l: L.Loop) => L.Loop) => setLoop((l) => (l ? f(l) : l));
  const uid = useId();
  const ask = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (loop.status === "checking") ask.current?.focus({ preventScroll: true });
  }, [loop.status]);
  const stateKey: UIKey =
    loop.status === "confirmed" ? "stConfirmed"
    : loop.status === "clarify" ? "stClarify"
    : loop.status === "waiting" ? "stWaiting"
    : "stChecking";

  return (
    <div className={`loop is-${loop.status}`} role="region" aria-label={t("checkUnderstanding")}>
      <ol className="loop-states">
        <li className="is-done"><Check aria-hidden /> {t("stExpressed")}</li>
        {loop.acknowledged && <li className="is-done"><Eye aria-hidden /> {t("stAck")}</li>}
        <li className="is-current" data-testid="loop-state" aria-current="step">{t(stateKey)}</li>
      </ol>

      {loop.status === "checking" && (
        <>
          <div className="loop-understood">
            <label className="eyebrow" htmlFor={`${uid}-understood`}>{t("caregiverUnderstood")}</label>
            <input id={`${uid}-understood`} className="understood-input" value={loop.understood ?? ""} maxLength={140} autoComplete="off"
              placeholder={t("understoodPlaceholder")}
              onChange={(e) => set((l) => ({ ...l, understood: e.target.value }))} />
            <p className="hint">{t("loopCaregiver")}</p>
          </div>
          <p className="loop-ask" ref={ask} tabIndex={-1}>{loop.understood?.trim() ? `“${loop.understood.trim()}” — ${t("loopAskShort")}` : t("loopAsk")}</p>
          {loop.last === "repeat" && <p className="notice">{t("repeatHint")}</p>}
          <div className="loop-replies">
            {REPLIES.map((r) => (
              <button key={r.id} className={`reply reply-${r.id}`} data-scan onClick={() => set((l) => L.reply(l, r.id))}>
                {r.picto && <Pictogram name={r.picto} size={32} />}
                <span>{t(r.key)}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {loop.status === "clarify" && (
        <>
          <p className="loop-guide">{t("clarifyHint")}</p>
          <button className="btn" data-scan onClick={() => set((l) => ({ ...l, status: "checking", last: undefined }))}>
            <RefreshCw aria-hidden /> {t("backToCheck")}
          </button>
        </>
      )}

      {loop.status === "waiting" && (
        <>
          <p className="loop-guide">{t("waitHint")}</p>
          <button className="btn btn-primary btn-xl" data-scan onClick={() => set(L.resume)}>{t("ready")}</button>
        </>
      )}

      {loop.status === "confirmed" && <p className="hint">{t("loopConfirmedNote")}</p>}

      <div className="loop-foot">
        {!loop.acknowledged && loop.status !== "confirmed" && (
          <button className="btn btn-quiet" onClick={() => set(L.acknowledge)}>
            <Eye aria-hidden /> {t("ack")}
          </button>
        )}
        <button className="btn btn-quiet" onClick={() => setLoop(() => null)}>
          <X aria-hidden /> {t("endCheck")}
        </button>
      </div>
    </div>
  );
}

function ShowLarge({ open, urgent, onClose }: { open: boolean; urgent: boolean; onClose: () => void }) {
  const { t, lang, message, loop, prefs } = useKinig();
  const [flip, setFlip] = useState(false);
  if (!message) return null;
  return (
    <Modal open={open} onClose={onClose} label={t("show")} className="showlarge">
      <div className={`showlarge-inner${flip ? " is-flipped" : ""}`}>
        <p className="showlarge-text" data-testid="showlarge-text">{fullText(message, loop, lang)}</p>
        {prefs.bilingual && ![message, ...(loop?.clarifications ?? [])].some((m) => typeof m.text === "string") && (
          <p className="showlarge-other" lang={other(lang)}>{fullText(message, loop, other(lang))}</p>
        )}
        {urgent && <p className="urgent-note">{t("urgentNote")}</p>}
      </div>
      <div className="showlarge-actions">
        <button className="btn" data-scan onClick={() => setFlip((f) => !f)}>
          <RefreshCw aria-hidden /> {t("turn")}
        </button>
        <button className="btn btn-primary" data-scan onClick={onClose} autoFocus>
          <X aria-hidden /> {t("close")}
        </button>
      </div>
    </Modal>
  );
}

/** Assisted selection: the patient confirms before anything is shown. */
export function ConfirmChoice() {
  const { pending, confirmPending, t, lang } = useKinig();
  return (
    <Modal open={!!pending} onClose={() => confirmPending(false)} label={t("confirmQ")} className="confirm">
      <p className="eyebrow">{t("confirmQ")}</p>
      <p className="confirm-text">{pending ? textOf(pending, lang) : ""}</p>
      <div className="confirm-actions">
        <button className="btn btn-primary btn-xl" data-scan onClick={() => confirmPending(true)} autoFocus>
          {t("confirmYes")}
        </button>
        <button className="btn btn-xl" data-scan onClick={() => confirmPending(false)}>
          {t("confirmNo")}
        </button>
      </div>
    </Modal>
  );
}
