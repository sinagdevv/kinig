import { describe, expect, it } from "vitest";
import { acknowledge, clarify, reply, resume, startLoop } from "./loop";
import { parsePrefs } from "./prefs";

describe("Kinig Loop", () => {
  it("only a Yes confirms", () => {
    const l = startLoop();
    expect(reply(l, "yes").status).toBe("confirmed");
    for (const r of ["no", "unsure", "clarify"] as const) expect(reply(l, r).status).toBe("clarify");
    expect(reply(l, "repeat").status).toBe("checking");
    expect(reply(l, "wait").status).toBe("waiting");
  });

  it("keeps the original and adds clarifications in order", () => {
    let l = reply(startLoop(), "no");
    l = clarify(l, { text: { en: "Left side.", fil: "Kaliwa." } });
    expect(l.status).toBe("checking");
    l = clarify(reply(l, "clarify"), { text: "since morning" });
    expect(l.clarifications.map((m) => (typeof m.text === "string" ? m.text : m.text.en))).toEqual(["Left side.", "since morning"]);
  });

  it("acknowledgment is separate from understanding", () => {
    const l = acknowledge(startLoop());
    expect(l.acknowledged).toBe(true);
    expect(l.status).toBe("checking");
  });

  it("waiting never resolves on its own", () => {
    const w = reply(startLoop(), "wait");
    expect(w.status).toBe("waiting");
    expect(resume(w).status).toBe("checking");
  });
});

describe("prefs", () => {
  it("migrates v1.0 simple flag and rejects bad values", () => {
    expect(parsePrefs(JSON.stringify({ simple: true })).mode).toBe("simple");
    expect(parsePrefs(JSON.stringify({ mode: "diagnosis-based" })).mode).toBe("standard");
    expect(parsePrefs(JSON.stringify({ lang: "fr", textScale: 3 })).lang).toBe("en");
    expect(parsePrefs("{not json").mode).toBe("standard");
  });
});
