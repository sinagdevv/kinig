import { describe, expect, it } from "vitest";
import { regionsInView, sideOnViewerLeft } from "@/components/BodyView";
import { regionById } from "./content";
import { onlyOnline, pickVoice } from "./speech";

describe("pickVoice", () => {
  const voices = [
    { lang: "en-US", name: "Cloud EN", localService: false },
    { lang: "en-GB", name: "Local EN", localService: true },
    { lang: "es-ES", name: "ES", localService: true },
  ];

  it("prefers an on-device voice", () => {
    expect(pickVoice(voices, "en")?.name).toBe("Local EN");
  });

  it("never uses an online voice unless allowed", () => {
    const online = [{ lang: "fil-PH", name: "Cloud FIL", localService: false }];
    expect(pickVoice(online, "fil")).toBeUndefined();
    expect(onlyOnline(online, "fil")).toBe(true);
    expect(pickVoice(online, "fil", true)?.name).toBe("Cloud FIL");
  });

  it("returns nothing rather than reading Filipino with another voice", () => {
    expect(pickVoice(voices, "fil")).toBeUndefined();
  });

  it("accepts fil and tl tags", () => {
    expect(pickVoice([{ lang: "fil-PH", name: "A", localService: true }], "fil")?.name).toBe("A");
    expect(pickVoice([{ lang: "tl_PH", name: "B", localService: true }], "fil")?.name).toBe("B");
    expect(pickVoice([{ lang: "fi-FI", name: "Finnish" }], "fil")).toBeUndefined();
  });
});

describe("body figure sides", () => {
  it("front view puts the patient's right on the viewer's left; back view the opposite", () => {
    expect(sideOnViewerLeft("front")).toBe("right");
    expect(sideOnViewerLeft("back")).toBe("left");
  });

  it("every drawn region exists, is in that view, and sits on the correct side", () => {
    for (const view of ["front", "back"] as const) {
      const { midline, viewerLeft, viewerRight } = regionsInView(view);
      for (const p of [...midline, ...viewerLeft, ...viewerRight]) {
        const r = regionById(p.id);
        expect(r, p.id).toBeDefined();
        expect(r!.views, p.id).toContain(view);
      }
      for (const p of midline) expect(regionById(p.id)!.side).toBeNull();
      for (const p of viewerLeft) expect(regionById(p.id)!.side).toBe(sideOnViewerLeft(view));
      for (const p of viewerRight) expect(regionById(p.id)!.side).not.toBe(sideOnViewerLeft(view));
    }
  });
});
