"use client";

import { Plus, RotateCcw, Volume2 } from "lucide-react";
import { useState } from "react";
import { textOf, type Message } from "@/lib/compose";
import { play } from "@/lib/voice";
import { UI } from "@/lib/ui";
import { CAREGIVER_QUESTIONS, REPLIES, type ReplyId } from "@/lib/content";
import { Pictogram } from "./Pictogram";
import { useKinig } from "./store";

type Entry = { question: Message; reply: ReplyId; at: string };

/**
 * Caregiver shows a question, patient answers, then the patient confirms their own answer.
 * Nothing here is a clinical finding; "confirmed" only means the patient agreed it is what they meant.
 */
export function Conversation() {
  const { lang, t, say, setTab, prefs } = useKinig();
  const otherLang = lang === "en" ? "fil" : "en";
  const [custom, setCustom] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [question, setQuestion] = useState<Message | null>(null);
  const [reply, setReply] = useState<ReplyId | null>(null);
  const [notice, setNotice] = useState<"repeat" | "wait" | null>(null);
  const [log, setLog] = useState<Entry[]>([]);
  const [speechNote, setSpeechNote] = useState("");

  const readAloud = (text: string) => {
    setSpeechNote("");
    void play([{ text }], lang, { rate: prefs.rate, allowOnline: prefs.onlineVoice, useRecordings: prefs.recordings }, (st) => {
      if (st === "no-voice") setSpeechNote(t("noVoice"));
      else if (st === "online-only") setSpeechNote(t("onlineOnly"));
      else if (st === "unsupported") setSpeechNote(t("unsupported"));
      else if (st === "error") setSpeechNote(t("speechError"));
    });
  };

  const ask = (q: Message) => {
    setQuestion(q);
    setReply(null);
    setNotice(null);
  };

  const answer = (r: ReplyId) => {
    if (r === "repeat" || r === "wait") return setNotice(r);
    if (r === "other") {
      say({ text: UI.somethingElse });
      return setTab("communicate");
    }
    setNotice(null);
    setReply(r);
  };

  const confirm = () => {
    if (!question || !reply) return;
    const at = new Date().toLocaleTimeString(lang === "fil" ? "fil-PH" : "en-PH", { hour: "numeric", minute: "2-digit" });
    setLog((l) => [{ question, reply, at }, ...l].slice(0, 8));
    setQuestion(null);
    setReply(null);
  };

  const label = (r: ReplyId) => REPLIES.find((x) => x.id === r)!.label[lang];
  const picto: Partial<Record<ReplyId, string>> = { yes: "yes", no: "no", unsure: "unsure", wait: "wait", repeat: "repeat", other: "clarify" };

  return (
    <div className="convo">
      <section className="convo-stage" aria-labelledby="q-h">
        <ol className="convo-steps" aria-label={t("conversation")}>
          <li className={!question ? "is-current" : "is-done"}>{t("cStepAsk")}</li>
          <li className={question && !reply ? "is-current" : reply ? "is-done" : ""}>{t("cStepAnswer")}</li>
          <li className={reply ? "is-current" : ""}>{t("cStepConfirm")}</li>
        </ol>

        <div className="convo-party convo-caregiver" aria-live="polite">
          <Pictogram name="caregiver" size={56} />
          <div className="convo-party-body">
            <h3 id="q-h" className="eyebrow">{t("caregiverAsks")}</h3>
            <p className={`convo-q${question ? "" : " is-empty"}`} data-testid="question">
              {question ? textOf(question, lang) : t("noQuestion")}
            </p>
            {question && prefs.bilingual && (
              <p className="bridge" lang={otherLang}>
                <span className="tag">{t("otherLang")}</span>
                {typeof question.text === "string" ? <span className="bridge-note">{t("noTranslation")}</span> : <span>{question.text[otherLang]}</span>}
              </p>
            )}
            {question && (
              <div className="convo-q-actions">
                <button className="btn btn-quiet btn-sm" data-scan onClick={() => readAloud(textOf(question, lang))}>
                  <Volume2 aria-hidden /> {t("readAloud")}
                </button>
                <button className="btn btn-quiet btn-sm" data-scan onClick={() => { setQuestion(null); setReply(null); setNotice(null); }}>
                  {t("newQuestion")}
                </button>
              </div>
            )}
            {speechNote && <p className="speech-status is-no-voice">{speechNote}</p>}
          </div>
        </div>

        {question && (
          <div className="convo-party convo-patient" aria-live="polite">
            <Pictogram name="patient" size={56} />
            <div className="convo-party-body">
              <h3 className="eyebrow">{reply ? t("patientAnswered") : t("patientAnswers")}</h3>
              {notice === "repeat" && <p className="notice">{t("repeatAsked")}</p>}
              {notice === "wait" && <p className="notice">{t("stWaiting")}. {t("waitHint")}</p>}
              {!reply ? (
                <div className="replies">
                  {REPLIES.map((r) => (
                    <button key={r.id} className={`reply reply-${r.id}`} data-scan onClick={() => answer(r.id)}>
                      {picto[r.id] && <Pictogram name={picto[r.id]!} size={40} />}
                      <span>{r.label[lang]}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="convo-confirm">
                  <p className="convo-answer" data-testid="answer">{label(reply)}</p>
                  <p className="convo-chose">{t("youChose")}: <strong>{label(reply)}</strong>. {t("isThatRight")}</p>
                  <div className="confirm-actions">
                    <button className="btn btn-primary btn-xl" data-scan onClick={confirm}>{t("thatsRight")}</button>
                    <button className="btn btn-xl" data-scan onClick={() => setReply(null)}>{t("chooseAgain")}</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="convo-ask" aria-labelledby="ask-h">
        <h3 id="ask-h" className="step">{t("chooseQuestion")}</h3>
        <div className="tokens">
          {CAREGIVER_QUESTIONS.map((q) => (
            <button key={q.id} className="token" data-scan onClick={() => ask({ text: q.text })}>{q.text[lang]}</button>
          ))}
          {custom.map((q, i) => (
            <button key={`c${i}`} className="token" data-scan onClick={() => ask({ text: q })}>{q}</button>
          ))}
        </div>
        <form className="own" onSubmit={(e) => {
          e.preventDefault();
          const q = draft.trim();
          if (!q) return;
          setCustom((c) => (c.includes(q) ? c : [...c, q]));
          setDraft("");
          ask({ text: q });
        }}>
          <label htmlFor="own-q" className="hint">{t("ownQuestion")}</label>
          <div className="own-row">
            <input id="own-q" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={120} autoComplete="off" />
            <button className="btn" type="submit" disabled={!draft.trim()}><Plus aria-hidden /> {t("ask")}</button>
          </div>
        </form>
      </section>

      {log.length > 0 && (
        <section className="convo-log" aria-labelledby="log-h">
          <h3 id="log-h" className="eyebrow">{t("thisSession")}</h3>
          <ol>
            {log.map((e, i) => (
              <li key={i}>
                <span className="log-q">{textOf(e.question, lang)}</span>
                <span className="log-a">{label(e.reply)}</span>
                <span className="log-meta">{t("confirmed")} · {e.at}</span>
              </li>
            ))}
          </ol>
          <p className="hint">{t("confirmedNote")}</p>
          <button className="btn" data-scan onClick={() => setLog([])}><RotateCcw aria-hidden /> {t("clear")}</button>
        </section>
      )}
    </div>
  );
}
