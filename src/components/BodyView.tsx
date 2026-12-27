"use client";

import { Check, Image as ImageIcon, List, Undo2, X } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";
import { bodyMessage, bodySummary } from "@/lib/compose";
import { REGIONS, SENSATIONS, regionById, type Lang } from "@/lib/content";
import { Pictogram } from "./Pictogram";
import { useKinig } from "./store";

type View = "front" | "back";
type Zoom = "whole" | "upper" | "lower";

// ---------- Illustration ----------
// One continuous neutral adult silhouette (anatomical position), drawn as overlapping shapes
// with a single fill. The viewer-left half is drawn and mirrored. Coordinates: 200 × 430.

const W = 200;
const MIRROR = `matrix(-1 0 0 1 ${W} 0)`;

const HEAD = { cx: 100, cy: 34, rx: 17, ry: 21 };
const NECK = "M90 48 L110 48 L113 70 L87 70 Z";
const TORSO =
  "M100 64 C86 64 70 66 60 72 C52 77 49 88 50 100 L54 128 C57 146 60 160 62 176 C60 192 58 206 60 222 " +
  "L140 222 C142 206 140 192 138 176 C140 160 143 146 146 128 L150 100 C151 88 148 77 140 72 C130 66 114 64 100 64 Z";
// Viewer-left limb shapes (mirrored for the other side).
const ARM = "M58 74 C44 76 38 92 38 108 L34 160 C33 168 32 176 30 186 L24 232 L38 234 L44 188 C46 176 48 168 50 160 L58 114 Z";
const HAND = "M24 228 C18 236 16 250 20 262 C24 271 34 271 38 262 C42 252 40 238 38 230 Z";
const LEG =
  "M60 214 C58 240 62 270 66 296 C68 312 68 324 70 340 C72 362 74 380 76 396 L93 396 C94 380 94 362 94 340 " +
  "C95 324 96 312 97 296 C99 270 100 246 100 222 Z";
const FOOT = "M76 392 C73 404 71 414 77 419 L96 419 C99 411 97 400 93 392 Z";

function Silhouette() {
  const half = (
    <>
      <path d={ARM} />
      <path d={HAND} />
      <path d={LEG} />
      <path d={FOOT} />
    </>
  );
  return (
    <>
      <ellipse {...HEAD} />
      <path d={NECK} />
      <path d={TORSO} />
      {half}
      <g transform={MIRROR}>{half}</g>
    </>
  );
}

// ---------- Interaction regions ----------
// Plain rectangles/polygons, clipped to the silhouette so highlights follow the body
// and nothing is selectable outside it.

type Area = { kind: "rect"; x: number; y: number; w: number; h: number } | { kind: "poly"; points: string };
const r = (x: number, y: number, w: number, h: number): Area => ({ kind: "rect", x, y, w, h });

// [area, front region, back region]
const MIDLINE: [Area, string, string][] = [
  [r(60, 0, 80, 56), "head", "back-head"],
  [r(80, 56, 40, 14), "neck", "back-neck"],
  [{ kind: "poly", points: "86,70 114,70 124,74 136,92 144,108 142,140 58,140 56,108 64,92 76,74" }, "chest", "upper-back"],
  [r(58, 140, 84, 42), "abdomen", "lower-back"],
  [r(58, 182, 84, 42), "pelvis", "buttocks"],
];

// Drawn on the viewer's left and mirrored: [area, front base id, back base id]
const PAIRED: [Area, string, string][] = [
  [{ kind: "poly", points: "20,60 86,70 76,74 64,92 56,108 20,108" }, "shoulder", "shoulder"],
  [{ kind: "poly", points: "10,108 56,108 57,104 57,158 10,158" }, "upper-arm", "upper-arm"],
  [r(10, 158, 47, 22), "elbow", "elbow"],
  [r(10, 180, 47, 48), "forearm", "forearm"],
  [r(5, 228, 50, 48), "hand", "hand"],
  [r(58, 224, 42, 76), "thigh", "back-thigh"],
  [r(58, 300, 42, 30), "knee", "knee"],
  [r(58, 330, 42, 62), "shin", "calf"],
  [r(58, 392, 42, 32), "foot", "heel"],
];

/**
 * Which patient side is drawn on the viewer's left.
 * Front view: the patient faces you, so their RIGHT is on your left.
 * Back view: you see their back, so their LEFT is on your left.
 */
export const sideOnViewerLeft = (view: View) => (view === "front" ? "right" : "left");

export function regionsInView(view: View) {
  const vl = sideOnViewerLeft(view);
  const vr = vl === "right" ? "left" : "right";
  const i = view === "front" ? 1 : 2;
  return {
    midline: MIDLINE.map((m) => ({ area: m[0], id: m[i] as string })),
    viewerLeft: PAIRED.map((p) => ({ area: p[0], id: `${vl}-${p[i]}` })),
    viewerRight: PAIRED.map((p) => ({ area: p[0], id: `${vr}-${p[i]}` })),
  };
}

const VIEWBOX: Record<Zoom, string> = { whole: "0 0 200 430", upper: "0 0 200 280", lower: "30 200 140 230" };

// ---------- Component ----------

export function BodyView() {
  const { lang, t, say, message } = useKinig();
  const [view, setView] = useState<View>("front");
  const [zoom, setZoom] = useState<Zoom>("whole");
  const [mode, setMode] = useState<"picture" | "list">("picture");
  const [regions, setRegions] = useState<string[]>([]);
  const [sensation, setSensation] = useState<string>();
  const [intensity, setIntensity] = useState<number>();
  const [showNumber, setShowNumber] = useState(false);
  const uid = useId();

  const toggle = (id: string) => setRegions((rs) => (rs.includes(id) ? rs.filter((x) => x !== id) : [...rs, id]));
  const sel = { regions, sensation, intensity };
  const composed = bodyMessage(sel);
  const preview = composed[lang];
  // "Shown above" once this exact message is the one on screen; "Draft" while it differs.
  const shown = !!preview && !!message && typeof message.text !== "string" && message.text.en === composed.en && message.text.fil === composed.fil;
  const summary = bodySummary(sel)[lang];
  const parts = regionsInView(view);
  const reset = () => { setRegions([]); setSensation(undefined); setIntensity(undefined); setShowNumber(false); };

  const region = (area: Area, id: string, mirror: boolean) => {
    const reg = regionById(id)!;
    const on = regions.includes(id);
    const common = {
      className: `region${on ? " is-on" : ""}`,
      role: "checkbox",
      "aria-checked": on,
      "aria-label": reg.label[lang],
      tabIndex: 0,
      "data-scan": "",
      "data-region": id,
      clipPath: `url(#${uid}-sil-${view})`,
      transform: mirror ? MIRROR : undefined,
      onClick: () => toggle(id),
      onKeyDown: (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle(id);
        }
      },
    };
    return area.kind === "rect" ? (
      <rect key={id} {...common} x={area.x} y={area.y} width={area.w} height={area.h} />
    ) : (
      <polygon key={id} {...common} points={area.points} />
    );
  };

  const leftLabel = sideOnViewerLeft(view) === "right" ? t("patientRight") : t("patientLeft");
  const rightLabel = sideOnViewerLeft(view) === "right" ? t("patientLeft") : t("patientRight");

  return (
    <div className="bodyview">
      <div className="bodyview-figure">
        <h3 className="step"><span className="step-n">1</span> {t("bodyWhere")}</h3>
        <div className="bodyview-switches">
          <div className="segmented" role="group" aria-label={t("body")}>
            <button aria-pressed={mode === "picture"} data-scan onClick={() => setMode("picture")}>
              <ImageIcon aria-hidden /> {t("asPicture")}
            </button>
            <button aria-pressed={mode === "list"} data-scan onClick={() => setMode("list")}>
              <List aria-hidden /> {t("asList")}
            </button>
          </div>
          {mode === "picture" && (
            <>
              <div className="segmented" role="group" aria-label={`${t("front")} / ${t("back")}`}>
                <button aria-pressed={view === "front"} data-scan onClick={() => setView("front")}>{t("front")}</button>
                <button aria-pressed={view === "back"} data-scan onClick={() => setView("back")}>{t("back")}</button>
              </div>
            </>
          )}
        </div>

        {mode === "picture" ? (
          <figure className="figure" data-view={view} data-zoom={zoom}>
            <div className="figure-head">
              <span className="figure-side" aria-hidden="true">← {leftLabel}</span>
              <div className="segmented segmented-sm" role="group" aria-label={`${t("zoom")}: ${view === "front" ? t("frontView") : t("backView")}`}>
                <button aria-pressed={zoom === "whole"} data-scan onClick={() => setZoom("whole")}>{t("zoomWhole")}</button>
                <button aria-pressed={zoom === "upper"} data-scan onClick={() => setZoom("upper")}>{t("zoomUpper")}</button>
                <button aria-pressed={zoom === "lower"} data-scan onClick={() => setZoom("lower")}>{t("zoomLower")}</button>
              </div>
              <span className="figure-side" aria-hidden="true">{rightLabel} →</span>
            </div>
            <svg viewBox={VIEWBOX[zoom]} role="group" aria-label={`${t("body")}: ${view === "front" ? t("frontView") : t("backView")}`} data-testid="figure">
              <defs>
                <clipPath id={`${uid}-sil-${view}`}><Silhouette /></clipPath>
              </defs>
              <g className="silhouette" aria-hidden="true"><Silhouette /></g>
              <Contours view={view} />
              {parts.midline.map((p) => region(p.area, p.id, false))}
              {parts.viewerLeft.map((p) => region(p.area, p.id, false))}
              {parts.viewerRight.map((p) => region(p.area, p.id, true))}
            </svg>
          </figure>
        ) : (
          <RegionList regions={regions} toggle={toggle} lang={lang} />
        )}

        {regions.length > 0 && (
          <div className="selected-regions" aria-live="polite">
            <span className="eyebrow">{t("selected")}</span>
            <ul>
              {regions.map((id) => (
                <li key={id}>
                  <button className="chip-btn" data-scan onClick={() => toggle(id)} aria-label={`${t("remove")}: ${regionById(id)!.label[lang]}`}>
                    {regionById(id)!.label[lang]} <X aria-hidden size={18} />
                  </button>
                </li>
              ))}
            </ul>
            <button className="btn btn-quiet btn-sm" data-scan onClick={() => setRegions((rs) => rs.slice(0, -1))}>
              <Undo2 aria-hidden /> {t("undo")}
            </button>
          </div>
        )}
      </div>

      <div className="bodyview-controls">
        <section aria-labelledby={`${uid}-feel`} className={regions.length ? "" : "is-waiting"}>
          <h3 id={`${uid}-feel`} className="step"><span className="step-n">2</span> {t("whatFeel")} <span className="optional">{t("optional")}</span></h3>
          <div className="tokens tokens-sensations">
            {SENSATIONS.map((s) => (
              <button key={s.id} className="token" aria-pressed={sensation === s.id} data-scan
                onClick={() => setSensation(sensation === s.id ? undefined : s.id)}>
                <Pictogram name={s.id} size={36} /> {s.label[lang]}
              </button>
            ))}
          </div>
          {!showNumber ? (
            <button className="btn btn-quiet btn-sm" data-scan onClick={() => setShowNumber(true)}>{t("addNumber")}</button>
          ) : (
            <div className="number-row">
              <p className="hint">{t("scaleHint")}</p>
              <div className="scale">
                {Array.from({ length: 11 }, (_, n) => (
                  <button key={n} className="scale-n" aria-pressed={intensity === n} data-scan onClick={() => setIntensity(n)}>
                    {n}
                  </button>
                ))}
                <button className="token" data-scan onClick={() => { setIntensity(undefined); setShowNumber(false); }}>
                  {t("noNumber")}
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="summary" aria-labelledby={`${uid}-sum`}>
          <h3 id={`${uid}-sum`} className="step"><span className="step-n">3</span> {t("showMyMessage")}</h3>
          <p className={`eyebrow draft-label${shown ? " is-shown" : ""}`} data-testid="body-state">{shown ? t("onScreen") : t("draft")}</p>
          <p className={`summary-preview${preview ? "" : " is-empty"}`} aria-live="polite" data-testid="body-preview">
            {preview || t("bodyEmpty")}
          </p>
          <div className="builder-actions">
            <button className="btn btn-primary btn-xl" data-scan disabled={!preview} onClick={() => say({ text: bodyMessage(sel) })}>
              <Check aria-hidden /> {t("useBody")}
            </button>
            <button className="btn" data-scan disabled={!preview && intensity === undefined} onClick={reset}>
              {t("clearSelection")}
            </button>
          </div>
          <div className="caregiver-summary">
            <p className="eyebrow">{t("summary")}</p>
            <p className="summary-text" data-testid="body-summary">{summary || "—"}</p>
            <p className="hint">{t("bodyNote")}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function RegionList({ regions, toggle, lang }: { regions: string[]; toggle: (id: string) => void; lang: Lang }) {
  const { t } = useKinig();
  const groups: [string, (id: string) => boolean][] = [
    [t("gHead"), (id) => /head|neck/.test(id)],
    [t("gTrunk"), (id) => /chest|abdomen|pelvis|upper-back|lower-back|buttocks/.test(id)],
    [t("gArms"), (id) => /shoulder|arm|elbow|forearm|hand/.test(id)],
    [t("gLegs"), (id) => /thigh|knee|shin|calf|foot|heel/.test(id)],
  ];
  return (
    <div className="region-list" role="group" aria-label={t("bodyWhere")}>
      {groups.map(([name, match]) => (
        <section key={name}>
          <h4 className="group">{name}</h4>
          <div className="tokens">
            {REGIONS.filter((x) => match(x.id)).map((x) => (
              <button key={x.id} className="token" aria-pressed={regions.includes(x.id)} data-scan onClick={() => toggle(x.id)}>
                {x.label[lang]}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Subtle surface landmarks so front and back are distinguishable. Not interactive. */
function Contours({ view }: { view: View }) {
  const half =
    view === "front" ? (
      <>
        <path d="M76 75 Q88 80 97 76" />
        <path d="M66 108 Q80 120 96 114" />
        <path d="M42 168 Q47 172 52 168" />
        <path d="M74 314 Q82 320 90 314" />
      </>
    ) : (
      <>
        <path d="M70 88 Q78 108 92 100" />
        <path d="M42 168 Q47 164 52 168" />
        <path d="M64 222 Q82 232 98 224" />
        <path d="M74 318 Q82 312 90 318" />
      </>
    );
  return (
    <g className="contours" aria-hidden="true">
      {half}
      <g transform={MIRROR}>{half}</g>
      {view === "front" ? (
        <circle cx="100" cy="166" r="1.6" className="contour-dot" />
      ) : (
        <>
          <path d="M83 30 Q84 13 100 12 Q116 13 117 30 Q110 22 100 22 Q90 22 83 30 Z" className="contour-fill" />
          <path d="M100 74 L100 212" strokeDasharray="2 5" />
        </>
      )}
    </g>
  );
}
