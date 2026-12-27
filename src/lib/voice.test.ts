import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { bodyMessage } from "./compose";
import { CATEGORIES, QUICK, REGIONS } from "./content";
import { findRecordings, recordingCoverage, type Manifest } from "./voice";

const manifest = JSON.parse(readFileSync(path.resolve(import.meta.dirname, "../../public/voice/manifest.json"), "utf8")) as Manifest;

const m = (entries: Partial<Manifest["entries"][number]>[]): Manifest => ({
  version: "t", voice: { source: null, licence: null },
  entries: entries.map((e) => ({ id: "x", lang: "fil", text: "", src: "/voice/fil/x.mp3", status: "needs-review", provenance: null, review: "", ...e })),
});

describe("recording selection", () => {
  it("plays only an exact text match", () => {
    const man = m([{ id: "yes", text: "Oo.", src: "/a.mp3" }]);
    expect(findRecordings(man, [{ id: "yes", text: "Oo." }], "fil")?.map((e) => e.src)).toEqual(["/a.mp3"]);
    expect(findRecordings(man, [{ id: "yes", text: "Oo po." }], "fil")).toBeNull();
    expect(findRecordings(man, [{ text: "Oo." }], "en")).toBeNull();
  });

  it("never plays missing audio", () => {
    expect(findRecordings(m([{ text: "Oo.", status: "missing", src: null }]), [{ text: "Oo." }], "fil")).toBeNull();
  });

  it("needs every part covered; never mixes clips with device speech", () => {
    const man = m([{ id: "a", text: "Masakit ang kaliwang balikat ko.", src: "/a.mp3" }]);
    expect(findRecordings(man, [{ text: "Masakit ang kaliwang balikat ko." }, { text: "Nahihilo ako." }], "fil")).toBeNull();
  });

  it("prefers the canonical id when two entries share the text", () => {
    const man = m([{ id: "feel.scared", text: "Natatakot ako.", src: "/1.mp3" }, { id: "build.feel.scared", text: "Natatakot ako.", src: "/2.mp3" }]);
    expect(findRecordings(man, [{ id: "build.feel.scared", text: "Natatakot ako." }], "fil")?.[0].src).toBe("/2.mp3");
  });

  it("counts coverage honestly", () => {
    const man = m([{ status: "ready" }, { status: "needs-review" }, { status: "missing", src: null }]);
    expect(recordingCoverage(man, "fil")).toEqual({ ready: 2, reviewed: 1, total: 3 });
  });
});

describe("bundled manifest", () => {
  it("covers the priority phrases with the exact text the app shows", () => {
    const byId = new Map(manifest.entries.map((e) => [e.id, e.text]));
    for (const q of QUICK) expect(byId.get(q.id)).toBe(q.text.fil);
    for (const c of CATEGORIES) for (const p of c.phrases) expect(byId.get(p.id)).toBe(p.text.fil);
    for (const r of REGIONS) {
      expect(byId.get(`body.pain.${r.id}`)).toBe(bodyMessage({ regions: [r.id], sensation: "pain" }).fil);
    }
    expect(byId.get("body.pain.left-shoulder")).toBe("Masakit ang kaliwang balikat ko.");
    expect(byId.get("body.pain.right-shoulder")).toBe("Masakit ang kanang balikat ko.");
  });

  it("has unique ids, no patient text and no audio claimed that does not exist", () => {
    const ids = manifest.entries.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of manifest.entries) {
      expect(e.src === null || e.src === `/voice/fil/${e.id}.mp3`).toBe(true);
      if (e.status === "missing") expect(e.src).toBeNull();
    }
  });
});
