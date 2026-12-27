import { describe, expect, it } from "vitest";
import { bodyMessage, bodySummary, composeBuilder, itemsFor, joinList, textOf, undoBuilder } from "./compose";
import { UI } from "./ui";
import { CAREGIVER_QUESTIONS, CATEGORIES, PASSPORT_METHODS, QUICK, REGIONS, REPLIES, SENSATIONS, STARTERS, regionById } from "./content";

describe("joinList", () => {
  it("joins with the right conjunction", () => {
    expect(joinList(["a"], "en")).toBe("a");
    expect(joinList(["a", "b", "c"], "en")).toBe("a, b and c");
    expect(joinList(["a", "b"], "fil")).toBe("a at b");
  });
});

describe("sentence builder", () => {
  it("composes the signature example exactly", () => {
    const b = composeBuilder({ starter: "feel", sensation: "pain", location: "left-upper-arm" });
    expect(b.text.en).toBe("I feel pain in my left upper arm.");
    expect(b.text.fil).toBe("Masakit ang kaliwang braso ko.");
    expect(b.complete).toBe(true);
  });

  it("is incomplete until an item is chosen", () => {
    const b = composeBuilder({ starter: "need" });
    expect(b.complete).toBe(false);
    expect(b.text.en).toBe("I need …");
  });

  it("returns curated text for complete items", () => {
    expect(composeBuilder({ starter: "need", item: "help" }).text.en).toBe("I need help.");
    expect(composeBuilder({ starter: "answer", item: "unsure" }).text.fil).toBe("Hindi ako sigurado.");
    expect(composeBuilder({ starter: "feel", item: "breath" }).urgent).toBe(true);
  });

  it("ignores an item that does not belong to the starter", () => {
    expect(composeBuilder({ starter: "need", item: "pray" }).complete).toBe(false);
  });

  it("undoes one step at a time", () => {
    let b = { starter: "feel" as const, sensation: "pain", location: "chest" };
    b = undoBuilder(b) as typeof b;
    expect(b).toEqual({ starter: "feel", sensation: "pain", location: undefined });
    expect(undoBuilder(b)).toEqual({ starter: "feel" });
    expect(undoBuilder({ starter: "feel" })).toEqual({});
  });
});

describe("body messages", () => {
  it("matches the brief's summary wording", () => {
    const s = bodySummary({ regions: ["left-shoulder"], sensation: "discomfort" });
    expect(s.en).toBe("The patient indicated discomfort in the left shoulder.");
  });

  it("lists every selected region in selection order", () => {
    const sel = { regions: ["lower-back", "right-knee"], sensation: "pain", intensity: 7 };
    expect(bodyMessage(sel).en).toBe("I feel pain in my lower back and in my right knee. Intensity: 7 out of 10.");
    expect(bodySummary(sel).en).toBe("The patient indicated pain in the lower back and the right knee. Patient-reported intensity: 7 out of 10.");
    expect(bodyMessage(sel).fil).toBe("Masakit ang ibabang likod at kanang tuhod ko. Tindi: 7 sa 10.");
  });

  it("does not invent a sensation when only a location is chosen", () => {
    const sel = { regions: ["chest"] };
    expect(bodyMessage(sel).en).toBe("This area: chest.");
    expect(bodySummary(sel).en).toBe("The patient selected: chest. No sensation selected.");
  });

  it("is empty when nothing is selected", () => {
    expect(bodyMessage({ regions: [] })).toEqual({ en: "", fil: "" });
    expect(bodySummary({ regions: [], intensity: 3 })).toEqual({ en: "", fil: "" });
  });

  it("never uses diagnostic or severity words", () => {
    const banned = /severe|mild|moderate|urgent|emergency|diagnos|possible|likely|critical/i;
    for (const r of REGIONS) for (const s of SENSATIONS) {
      const sel = { regions: [r.id], sensation: s.id, intensity: 10 };
      expect(bodySummary(sel).en).not.toMatch(banned);
      expect(bodyMessage(sel).en).not.toMatch(banned);
    }
  });
});

describe("language consistency", () => {
  it("matches the bilingual example exactly", () => {
    const m = bodyMessage({ regions: ["left-shoulder"], sensation: "pain" });
    expect(m).toEqual({ en: "I feel pain in my left shoulder.", fil: "Masakit ang kaliwang balikat ko." });
  });

  it("every builder item and body combination exists in both languages", () => {
    for (const st of STARTERS) for (const i of itemsFor(st.id)) {
      const b = composeBuilder({ starter: st.id, item: i.id });
      expect(b.complete).toBe(true);
      expect(b.text.en.trim()).not.toBe("");
      expect(b.text.fil.trim()).not.toBe("");
    }
    for (const r of REGIONS) for (const s of SENSATIONS) {
      const m = bodyMessage({ regions: [r.id], sensation: s.id });
      // Same place named in both languages: left stays kaliwa, right stays kanan.
      if (r.side === "left") { expect(m.en).toContain("left"); expect(m.fil).toContain("kaliwa"); expect(m.fil).not.toContain("kanan"); }
      if (r.side === "right") { expect(m.en).toContain("right"); expect(m.fil).toContain("kanan"); expect(m.fil).not.toContain("kaliwa"); }
    }
  });

  it("caregiver questions and replies exist in both languages", () => {
    for (const q of [...CAREGIVER_QUESTIONS.map((x) => x.text), ...REPLIES.map((x) => x.label), ...PASSPORT_METHODS.map((x) => x.label)]) {
      expect(q.en.trim()).not.toBe("");
      expect(q.fil.trim()).not.toBe("");
    }
  });

  it("every interface string has both languages", () => {
    for (const [k, v] of Object.entries(UI)) {
      expect(v.en.trim(), k).not.toBe("");
      expect(v.fil.trim(), k).not.toBe("");
    }
  });
});

describe("regions", () => {
  it("names the patient's own side consistently", () => {
    for (const r of REGIONS) {
      if (r.side === "left") {
        expect(r.label.en.toLowerCase()).toContain("left");
        expect(r.label.fil.toLowerCase()).toContain("kaliwa");
        expect(r.in.en).toContain("left");
      }
      if (r.side === "right") {
        expect(r.label.en.toLowerCase()).toContain("right");
        expect(r.label.fil.toLowerCase()).toContain("kanan");
      }
      if (r.side === null) expect(r.label.en.toLowerCase()).not.toMatch(/left|right/);
    }
  });

  it("has unique ids and a mirrored pair for every sided region", () => {
    const ids = REGIONS.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of REGIONS.filter((r) => r.side === "left")) {
      expect(regionById(r.id.replace(/^left-/, "right-"))).toBeDefined();
    }
  });
});

describe("content", () => {
  it("has both languages for every phrase", () => {
    for (const p of [...QUICK, ...CATEGORIES.flatMap((c) => c.phrases)]) {
      expect(p.text.en.trim()).not.toBe("");
      expect(p.text.fil.trim()).not.toBe("");
    }
  });

  it("thirst phrases express a need, never authorize fluids", () => {
    const thirst = CATEGORIES.find((c) => c.id === "thirst")!;
    for (const p of thirst.phrases) expect(p.text.en).not.toMatch(/give (me )?water|drink this/i);
  });

  it("keeps typed text exactly as entered", () => {
    expect(textOf({ text: "Gusto ko ng kape  " }, "en")).toBe("Gusto ko ng kape  ");
  });
});
