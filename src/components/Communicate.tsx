"use client";

import {
  ArrowLeft, Bath, BedDouble, BatteryLow, Brain, Church, Droplets, Eraser, Flame, Frown,
  Glasses, GlassWater, Hand, HandHelping, HeartCrack, LightbulbOff, Lock, Meh, MessageCircleQuestion,
  MoveVertical, Smile, Snowflake, Stethoscope, Undo2, UserRound, Users, Waves, Wind, Zap, Angry, CloudRain,
  Check, Delete, Armchair, Moon, Shirt, PersonStanding, CircleHelp, Space as SpaceIcon,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { composeBuilder, itemsFor, undoBuilder, type Builder } from "@/lib/compose";
import {
  BUILDER_SENSATIONS, CATEGORIES, FEEL_EMOTIONS, FEEL_STATES, QUICK, SENSATIONS, SIMPLE_IDS, STARTERS, regionById,
  type Item, type Phrase,
} from "@/lib/content";
import { Pictogram, hasPictogram } from "./Pictogram";
import { useKinig } from "./store";

type Icon = ComponentType<{ "aria-hidden"?: boolean; size?: number }>;

const QUICK_ICON: Record<string, string> = { yes: "yes", no: "no", unsure: "unsure", wait: "wait" };

export function QuickRow() {
  const { say, lang, t } = useKinig();
  return (
    <div className="quick" role="group" aria-label={t("quick")}>
      {QUICK.map((p) => (
        <button key={p.id} className={`quick-btn quick-${p.id}`} data-scan onClick={() => say({ text: p.text, id: p.id })}>
          <Pictogram name={QUICK_ICON[p.id]} size={36} />
          <span>{(p.short ?? p.text)[lang].replace(/\.$/, "")}</span>
        </button>
      ))}
    </div>
  );
}

export function Board() {
  const { say, lang, t } = useKinig();
  const [cat, setCat] = useState<string | null>(null);
  const current = CATEGORIES.find((c) => c.id === cat);
  const pick = (p: Phrase) => say({ text: p.text, urgent: p.urgent, id: p.id });

  if (!current) {
    return (
      <div className="tiles" role="group" aria-label={t("topics")}>
        {CATEGORIES.map((c) => (
          <button key={c.id} className="tile" data-scan onClick={() => setCat(c.id)}>
            <Pictogram name={c.id} size={56} />
            <span>{c.label[lang]}</span>
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="phrases">
      <div className="phrases-head">
        <button className="btn" data-scan onClick={() => setCat(null)}>
          <ArrowLeft aria-hidden /> {t("allTopics")}
        </button>
        <h3 className="phrases-title">
          <Pictogram name={current.id} size={32} /> {current.label[lang]}
        </h3>
      </div>
      <div className="phrase-list">
        {current.phrases.map((p) => (
          <button key={p.id} className={`phrase${p.urgent ? " is-urgent" : ""}`} data-scan onClick={() => pick(p)}>
            {p.text[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Simplified mode: six large choices, nothing else. */
export function SimpleBoard() {
  const { say, lang, t } = useKinig();
  const all = [...QUICK, ...CATEGORIES.flatMap((c) => c.phrases)];
  const picto: Record<string, string> = { "pain.hurt": "pain", "thirst.thirsty": "thirst", "help.need": "help" };
  // 6 choices as a balanced 3×2 / 2×3 grid; Wait is always included.
  return (
    <div className="simple" role="group" aria-label={t("phrases")}>
      {SIMPLE_IDS.map((id) => {
        const p = all.find((x) => x.id === id)!;
        return (
          <button key={id} className={`tile tile-simple quick-${id}`} data-scan onClick={() => say({ text: p.text, id: p.id })}>
            <Pictogram name={picto[id] ?? id} size={72} />
            <span>{(p.short ?? p.text)[lang].replace(/\.$/, "")}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Yes/No mode: four very large answers and nothing else. */
export function YesNoBoard() {
  const { say, lang, t } = useKinig();
  return (
    <div className="yesno" role="group" aria-label={t("mYesNo")}>
      {QUICK.map((p) => (
        <button key={p.id} className={`tile tile-yesno quick-${p.id}`} data-scan onClick={() => say({ text: p.text, id: p.id })}>
          <Pictogram name={p.id} size={88} />
          <span>{(p.short ?? p.text)[lang].replace(/\.$/, "")}</span>
        </button>
      ))}
    </div>
  );
}

// ---------- Sentence builder ----------

const ICONS: Record<string, Icon> = {
  feel: Smile, need: HandHelping, want: Hand, ask: MessageCircleQuestion, answer: Check,
  pain: Zap, discomfort: Meh, itch: Waves, numb: Snowflake, burn: Flame, tight: Lock,
  cold: Snowflake, hot: Flame, nausea: CloudRain, dizzy: Brain, breath: Wind, weak: BatteryLow, tired: Moon,
  scared: Frown, anxious: Meh, sad: HeartCrack, lonely: UserRound, confused: CircleHelp, frustrated: Angry,
  calm: Smile, okay: Smile,
  help: HandHelping, position: MoveVertical, toilet: Bath, mouth: Droplets, blanket: Shirt, glasses: Glasses,
  nurse: Stethoscope, sit: Armchair, lie: BedDouble, sleep: Moon, drink: GlassWater, family: Users,
  doctor: Stethoscope, pray: Church, alone: Lock, dark: LightbulbOff,
};

const BUILDER_PLACES = [
  "head", "neck", "chest", "abdomen", "upper-back", "lower-back",
  "left-shoulder", "right-shoulder", "left-upper-arm", "right-upper-arm", "left-hand", "right-hand",
  "left-knee", "right-knee", "left-foot", "right-foot",
];

/** Picture for a token: our own pictogram when one exists for the id, otherwise a small UI icon. */
const PICTO_ALIAS: Record<string, string> = { breath: "breath", lonely: "sad", anxious: "scared", frustrated: "discomfort", okay: "calm", confused: "unsure", sleep: "rest", lie: "rest", sit: "position", nurse: "caregiver", help: "help", drink: "thirst", weak: "tired", mouth: "care", position: "position" };

function Token({ id, label, icon, pressed, onClick }: { id?: string; label: string; icon?: Icon; pressed?: boolean; onClick: () => void }) {
  const I = icon;
  const picto = id ? (hasPictogram(id) ? id : PICTO_ALIAS[id]) : undefined;
  return (
    <button className="token" aria-pressed={pressed} data-scan onClick={onClick}>
      {picto ? <Pictogram name={picto} size={36} /> : I && <I aria-hidden size={28} />}
      <span>{label}</span>
    </button>
  );
}

export function SentenceBuilder() {
  const { say, lang, t, setTab, message } = useKinig();
  const [b, setB] = useState<Builder>({});
  const built = composeBuilder(b);
  const shownB = built.complete && !!message && typeof message.text !== "string" && message.text.en === built.text.en && message.text.fil === built.text.fil;

  const itemToken = (i: Item) => (
    <Token key={i.id} id={i.id} label={i.label[lang]} icon={ICONS[i.id]} pressed={b.item === i.id}
      onClick={() => setB({ starter: b.starter, item: i.id })} />
  );

  const chips = [
    b.starter && STARTERS.find((s) => s.id === b.starter)!.label[lang],
    b.sensation && SENSATIONS.find((s) => s.id === b.sensation)!.label[lang],
    b.item && b.starter && itemsFor(b.starter).find((i) => i.id === b.item)?.label[lang],
    b.location && regionById(b.location)?.label[lang],
  ].filter(Boolean) as string[];

  return (
    <div className="builder">
      <div className="builder-strip" aria-live="polite">
        <p className={`eyebrow draft-label${shownB ? " is-shown" : ""}`}>{shownB ? t("onScreen") : t("draft")}</p>
        <ol className="chips" aria-label={t("build")}>
          {chips.map((c, i) => <li key={i} className="chip">{c}</li>)}
        </ol>
        <p className={`builder-text${built.text[lang] ? "" : " is-empty"}`} data-testid="built">
          {built.text[lang] || t("buildEmpty")}
        </p>
        <div className="builder-actions">
          <button className="btn" data-scan onClick={() => setB(undoBuilder(b))} disabled={!b.starter}>
            <Undo2 aria-hidden /> {t("undo")}
          </button>
          <button className="btn" data-scan onClick={() => setB({})} disabled={!b.starter}>
            <Eraser aria-hidden /> {t("startOver")}
          </button>
          <button className="btn btn-primary" data-scan disabled={!built.complete}
            onClick={() => say({ text: built.text, urgent: built.urgent })}>
            <Check aria-hidden /> {t("useSentence")}
          </button>
        </div>
      </div>

      <section aria-labelledby="b1">
        <h3 id="b1" className="step">{t("startWith")}</h3>
        <div className="tokens">
          {STARTERS.map((s) => (
            <Token key={s.id} label={s.label[lang]} icon={ICONS[s.id]} pressed={b.starter === s.id}
              onClick={() => setB({ starter: s.id })} />
          ))}
        </div>
      </section>

      {b.starter && (
        <section aria-labelledby="b2">
          <h3 id="b2" className="step">{t("thenChoose")}</h3>
          {b.starter === "feel" ? (
            <>
              <h4 className="group">{t("inBody")}</h4>
              <div className="tokens">
                {BUILDER_SENSATIONS.map((s) => (
                  <Token key={s.id} id={s.id === "pain" ? "pain" : s.id} label={s.label[lang]} icon={ICONS[s.id]} pressed={b.sensation === s.id}
                    onClick={() => setB({ starter: "feel", sensation: s.id })} />
                ))}
              </div>
              <h4 className="group">{t("bodyFeels")}</h4>
              <div className="tokens">{FEEL_STATES.map(itemToken)}</div>
              <h4 className="group">{t("emotions")}</h4>
              <div className="tokens">{FEEL_EMOTIONS.map(itemToken)}</div>
            </>
          ) : (
            <div className="tokens">{itemsFor(b.starter).map(itemToken)}</div>
          )}
        </section>
      )}

      {b.sensation && (
        <section aria-labelledby="b3">
          <h3 id="b3" className="step">{t("whereOptional")}</h3>
          <div className="tokens">
            {BUILDER_PLACES.map((id) => (
              <Token key={id} label={regionById(id)!.label[lang]} pressed={b.location === id}
                onClick={() => setB({ ...b, location: id })} />
            ))}
            <Token label={t("body")} icon={PersonStanding} onClick={() => setTab("body")} />
          </div>
        </section>
      )}
    </div>
  );
}

// ---------- Typing ----------

const LETTERS = "A B C D E F G H I J K L M N Ñ NG O P Q R S T U V W X Y Z".split(" ");

export function TypeBoard() {
  const { say, t } = useKinig();
  const [text, setText] = useState("");
  const add = (s: string) => setText((x) => x + s);
  return (
    <div className="typer">
      <label className="step" htmlFor="typed">{t("typeLabel")}</label>
      <textarea id="typed" className="typed" rows={2} value={text} onChange={(e) => setText(e.target.value)}
        autoComplete="off" autoCorrect="off" spellCheck={false} />
      <div className="keys" role="group" aria-label={t("letters")}>
        {LETTERS.map((l) => (
          <button key={l} className="key" data-scan onClick={() => add(text === "" || text.endsWith(" ") ? l : l.toLowerCase())}>
            {l}
          </button>
        ))}
        <button className="key key-wide" data-scan onClick={() => add(" ")}>
          <SpaceIcon aria-hidden /> {t("space")}
        </button>
        <button className="key key-wide" data-scan onClick={() => setText((x) => x.slice(0, -1))} aria-label={t("deleteLetter")}>
          <Delete aria-hidden /> {t("deleteLetter")}
        </button>
      </div>
      <div className="builder-actions">
        <button className="btn" data-scan onClick={() => setText("")} disabled={!text}>
          <Eraser aria-hidden /> {t("clear")}
        </button>
        <button className="btn btn-primary" data-scan disabled={!text.trim()} onClick={() => say({ text })}>
          <Check aria-hidden /> {t("useText")}
        </button>
      </div>
    </div>
  );
}

// ---------- Tab ----------

export function Communicate() {
  const { prefs, t } = useKinig();
  const [mode, setMode] = useState<"phrases" | "build" | "type">("phrases");
  if (prefs.mode === "yesno") return <YesNoBoard />;
  if (prefs.mode === "simple") return <SimpleBoard />;
  const modes = [
    { id: "phrases", label: t("phrases") },
    { id: "build", label: t("build") },
    { id: "type", label: t("type") },
  ] as const;
  return (
    <div className="communicate">
      <QuickRow />
      <div className="segmented" role="group" aria-label={t("communicate")}>
        {modes.map((m) => (
          <button key={m.id} aria-pressed={mode === m.id} data-scan onClick={() => setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      {mode === "phrases" && <Board />}
      {mode === "build" && <SentenceBuilder />}
      {mode === "type" && <TypeBoard />}
    </div>
  );
}
