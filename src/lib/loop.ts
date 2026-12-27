// Kinig Loop: express → understand → confirm → clarify.
// The patient's original message is never rewritten; clarifications are added beside it.
// Nothing advances on a timer: silence or inactivity never counts as an answer.

import type { Message } from "./compose";

export type LoopStatus = "checking" | "clarify" | "waiting" | "confirmed";
export type LoopReply = "yes" | "no" | "unsure" | "repeat" | "clarify" | "wait";

export type Loop = {
  status: LoopStatus;
  /** Optional: the caregiver has seen the message. Not the same as understanding it. */
  acknowledged: boolean;
  /** Patient additions, in order. The original message stays untouched. */
  clarifications: Message[];
  /** Optional: what the caregiver says they understood, in their own words. Never replaces the patient's message. */
  understood?: string;
  /** Last reply, shown so the caregiver knows why the loop is where it is. */
  last?: LoopReply;
};

export const startLoop = (acknowledged = false): Loop => ({ status: "checking", acknowledged, clarifications: [] });

export function reply(loop: Loop, r: LoopReply): Loop {
  switch (r) {
    case "yes":
      return { ...loop, status: "confirmed", last: r };
    case "no":
    case "unsure":
    case "clarify":
      return { ...loop, status: "clarify", last: r };
    case "repeat":
      return { ...loop, status: "checking", last: r };
    case "wait":
      return { ...loop, status: "waiting", last: r };
  }
}

/** Patient is ready again after asking to wait. */
export const resume = (loop: Loop): Loop => ({ ...loop, status: "checking", last: undefined });

/** Add a clarification; the caregiver then checks understanding again. */
export const clarify = (loop: Loop, m: Message): Loop => ({
  ...loop,
  status: "checking",
  clarifications: [...loop.clarifications, m],
  last: undefined,
});

export const acknowledge = (loop: Loop): Loop => ({ ...loop, acknowledged: true });
