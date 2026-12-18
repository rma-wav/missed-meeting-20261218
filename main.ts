// The Funniest Excuse for Missing a Meeting
// One short line an employee could actually say to their boss.
// Judge weighs humor first, then originality, then natural spoken delivery.
//
// Selection record (reinforcement-learning one-liner rules):
// Drafted 23 candidates across 5 families, scored on 5 axes
// (humor / originality / naturalness / concreteness / brevity, each /5):
//
// Family A - rehearsal and imagined attendance:
//  A1 shower rehearsal, assumed already delivered   4/5/5/5/3 = 22
//  A2 joined in my head, gave a great update        4/4/5/4/4 = 21
//  A3 practiced "quick update", forgot to show up   4/4/5/4/4 = 21
//  A4 brain marked it done after imagining it well  4/4/4/3/4 = 19
//  A5 notes and coffee ready, I was optional        4/3/5/5/4 = 21
// Family B - calendar and reminder betrayal:
//  B1 clicked dismiss, brain filed that as attending 5/5/5/5/3 = 23
//  B2 muted reminder interrupting my preparation    4/5/3/5/3 = 20
//  B3 saw meeting, nodded, closed it like a task    4/4/5/5/4 = 22
//  B4 reminder set for when the meeting ended       4/4/5/5/4 = 22
//  B5 kept invite unread so it would stay fresh     3/4/4/4/4 = 19
//  B6 codename so secret even I could not decode it 4/4/4/4/4 = 20
// Family C - notes, alarms, and concrete props:
//  C1 sticky note stuck somewhere I never look      4/4/5/5/4 = 22
//  C2 three alarms politely watched me ignore them  4/3/5/5/5 = 22
//  C3 remembered it perfectly at 3 a.m.             4/4/4/5/4 = 21
//  C4 "five more minutes" obeyed for two hours      4/3/5/4/4 = 20
// Family D - honest confession with a twist:
//  D1 remembered everything except attending it     4/3/5/3/5 = 20
//  D2 on my way mentally, body got no invite        4/4/4/3/5 = 20
//  D3 reading the agenda treated as participation   4/4/4/5/4 = 21
//  D4 arrived early yesterday, job considered done  4/4/4/4/4 = 20
// Family E - wordplay and near-miss confusion:
//  E1 "meeting moved" confused with "removed"       4/4/5/4/5 = 22
//  E2 waiting for the version of me who reads them  3/4/4/3/4 = 18
//  E3 sorry, past me sent a suggestion, not invite  3/4/3/3/4 = 17
//
// Pairwise tournament, top 5 (B1, A1, B3, C1, E1):
//  B1 beats A1: dismissing a reminder is a smaller, more universal
//     act than shower rehearsal, and "attended" lands as the last word.
//  B1 beats B3: both are calendar acts, but filing as attended is a
//     stranger and funnier mental step than closing a tab.
//  B1 beats C1: sticky notes are charming but familiar; the confident
//     dismiss is specific to how meetings are actually missed now.
//  B1 beats E1: moved/removed is neat wordplay, yet it explains a
//     mix-up, while B1 owns the forgetting with absurd confidence.
//  A1 beats C1 for runner-up on vividness; E1 eliminated on originality.
//
// Three compressions of the winner, punchline kept in the last clause:
//  1. "My calendar reminder popped up, I clicked dismiss with total
//     confidence, and my brain filed that as attending." (110 chars)
//  2. "I clicked dismiss on the reminder so confidently that my brain
//     filed it under 'attended'." (89 chars)
//  3. "I dismissed the reminder so confidently my brain filed the
//     meeting under 'attended'." (84 chars, 13 words) <- shipped
// Compression 3 keeps the concrete anchor (the reminder), the manner
// (so confidently), and the twist as the final word, with nothing a
// real employee would stumble over saying out loud to a boss.

const line =
  "I dismissed the reminder so confidently my brain filed the meeting under 'attended'.";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

// Gate checks: the bounty wants one sentence, at most 20 words,
// delivered as 1-150 characters of UTF-8 in /output/entry.txt.
const words = line.trim().split(/\s+/);
const sentenceEnders = line.match(/[.!?]/g) ?? [];

assert(line.length >= 1 && line.length <= 150, "line must be 1-150 chars");
assert(line.length >= 75 && line.length <= 110, "line should stay 75-110 chars");
assert(words.length <= 20, "line must be at most 20 words");
assert(sentenceEnders.length === 1, "line must be a single sentence");
assert(line.endsWith("."), "line must end with a full stop");
assert(!line.includes("\n"), "line must not contain a newline");

// Anchor checks: the concrete act and the twist must both survive.
assert(line.includes("dismissed the reminder"), "anchor act is missing");
assert(line.includes("so confidently"), "manner of the act is missing");
assert(line.includes("filed the meeting"), "mental filing step is missing");
assert(line.endsWith("under 'attended'."), "twist must stay in the last clause");

// Sayable-to-a-boss checks: plain words only, no profanity, no jargon.
const banned = ["damn", "hell", "synergy", "bandwidth", "circle back"];
for (const word of banned) {
  assert(!line.toLowerCase().includes(word), `line must not contain: ${word}`);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} chars, ${words.length} words`);
