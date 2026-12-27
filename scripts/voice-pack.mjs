// Kinig Filipino voice pack: manifest builder and (optional) generator.
//
//   node scripts/voice-pack.mjs            → rebuild public/voice/manifest.json from content.ts,
//                                            marking which audio files actually exist on disk.
//   node scripts/voice-pack.mjs --azure    → synthesize the predefined phrases with Azure Speech
//                                            (fil-PH), then rebuild the manifest. Needs
//                                            AZURE_SPEECH_KEY and AZURE_SPEECH_REGION, and a licence
//                                            review of Azure's output terms BEFORE redistribution.
//
// Only fixed, curated phrases from content.ts are ever sent to a provider. Patient messages are never
// involved: this script runs at development time, not in the app.
// Requires Node 22.6+ (imports content.ts with type stripping).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { CAREGIVER_QUESTIONS, CATEGORIES, FEEL_EMOTIONS, FEEL_STATES, NEEDS, QUICK, REGIONS, SENSATIONS, WANTS } from "../src/lib/content.ts";

const VERSION = "2026-12-27.1";
const DIR = "public/voice";
const MANIFEST = `${DIR}/manifest.json`;

// Priority list from the V2.1 brief, mapped to existing canonical ids (see docs/VOICE_ARCHITECTURE.md).
const PRIORITY = new Set(["yes", "no", "unsure", "wait", "pain.hurt", "thirst.thirsty", "pain.uncomfortable", "help.need",
  "position.change", "feel.scared", "build.feel.tired", "q.explain", "q.ask", "body.pain.left-shoulder", "body.pain.right-shoulder"]);

const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

function phrases() {
  const out = [];
  const add = (id, fil) => { if (!out.some((e) => e.id === id)) out.push({ id, fil }); };
  for (const p of QUICK) add(p.id, p.text.fil);
  for (const c of CATEGORIES) for (const p of c.phrases) add(p.id, p.text.fil);
  for (const i of FEEL_STATES) add(`build.feel.${i.id}`, i.text.fil);
  for (const i of FEEL_EMOTIONS) add(`build.feel.${i.id}`, i.text.fil);
  for (const i of NEEDS) add(`build.need.${i.id}`, i.text.fil);
  for (const i of WANTS) add(`build.want.${i.id}`, i.text.fil);
  for (const q of CAREGIVER_QUESTIONS) add(`caregiver.${q.id}`, q.text.fil);
  // Common body messages: pain and discomfort, one place, no number (exactly what bodyMessage produces).
  for (const s of SENSATIONS.filter((x) => x.id === "pain" || x.id === "discomfort")) {
    add(`body.${s.id}`, s.alone.fil);
    for (const r of REGIONS) add(`body.${s.id}.${r.id}`, s.say.fil.replace("{p}", lower(r.label.fil)));
  }
  return out;
}

function buildManifest() {
  const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : { entries: [], voice: {} };
  const entries = phrases().map(({ id, fil }) => {
    const src = `/voice/fil/${id}.mp3`;
    const onDisk = existsSync(`public${src}`);
    const prev = old.entries.find((e) => e.id === id && e.lang === "fil");
    // A file whose text no longer matches the phrase is stale: it is not played.
    const stale = prev && prev.text !== fil;
    return {
      id, lang: "fil", text: fil, priority: PRIORITY.has(id),
      src: onDisk && !stale ? src : null,
      status: !onDisk || stale ? "missing" : prev?.status === "ready" ? "ready" : "needs-review",
      provenance: onDisk && !stale ? prev?.provenance ?? null : null,
      review: prev?.review && !stale ? prev.review : "pending native-speaker and clinical review",
    };
  });
  const manifest = {
    version: VERSION,
    note: "Exact-text recordings for curated phrases only. status: missing = no audio; needs-review = generated or recorded, awaiting native-speaker review; ready = reviewed.",
    voice: old.voice?.source ? old.voice : { source: null, licence: null },
    entries,
  };
  mkdirSync(`${DIR}/fil`, { recursive: true });
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  const n = entries.filter((e) => e.src).length;
  console.log(`manifest: ${entries.length} Filipino phrases, ${n} with audio, ${entries.filter((e) => e.priority).length} priority`);
}

async function azure() {
  const key = process.env.AZURE_SPEECH_KEY, region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) {
    console.error("AZURE_SPEECH_KEY / AZURE_SPEECH_REGION not set. No audio generated.");
    process.exit(1);
  }
  const voice = process.env.AZURE_VOICE ?? "fil-PH-BlessicaNeural";
  mkdirSync(`${DIR}/fil`, { recursive: true });
  for (const { id, fil } of phrases()) {
    const esc = fil.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const ssml = `<speak version="1.0" xml:lang="fil-PH"><voice name="${voice}"><prosody rate="-10%">${esc}</prosody></voice></speak>`;
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3" },
      body: ssml,
    });
    if (!res.ok) { console.error(id, res.status); continue; }
    writeFileSync(`${DIR}/fil/${id}.mp3`, Buffer.from(await res.arrayBuffer()));
  }
  const m = JSON.parse(readFileSync(MANIFEST, "utf8"));
  m.voice = { source: `Azure AI Speech, ${voice} (synthetic, not a human recording)`, licence: "REVIEW AZURE OUTPUT TERMS BEFORE REDISTRIBUTION" };
  for (const e of m.entries) if (existsSync(`${DIR}/fil/${e.id}.mp3`)) e.provenance = `Azure ${voice}, generated ${new Date().toISOString().slice(0, 10)}`;
  writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + "\n");
}

if (process.argv.includes("--azure")) await azure();
buildManifest();
