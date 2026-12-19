// The One Reply That Ends Any Group-Chat Argument — round 3 rebuild.
//
// Three candidates were drafted from three different angles:
//
//   A. Mock-official ruling:
//      "OFFICIAL RULING: whoever types next pays for everyone's dinner.
//       Court is adjourned, appetites are final."
//      Strong stop-power, but "whoever types next pays" is a familiar
//      group-chat threat, so it loses on originality.
//
//   B. Social consequence everyone can picture (CHOSEN):
//      The next person to type must perform the whole thread out loud
//      at dinner, in everyone's voice. Nobody wants that job, so the
//      typing simply stops — and everyone left in the chat is already
//      laughing at the imaginary performance. It needs no explanation,
//      it is relatable to anyone who has survived a thread like this,
//      and the voices detail is the fresh twist.
//
//   C. Deadpan meta escalation:
//      "We're one message away from someone making a spreadsheet, and
//       nobody here survives being a column."
//      Original, but it comments on the argument instead of ending it;
//      the chosen line actually silences the next typist.
//
// The winner is B: it reads as one real message that ends the chat
// cold, it earns a laugh from the mental image alone, and it lands
// in well under the 25-word cap with zero filler.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 280;
const MAX_WORDS = 25;
const OUTPUT_DIRECTORY = "/output";
const OUTPUT_FILE = "entry.txt";

// The single message this entry submits. Keep it exactly one reply:
// no preamble, no sign-off, nothing that needs a follow-up to explain.
// Sharpened after drafting: "doing everyone's voice" is a funnier,
// more active image than "in everyone's voice", and the flat
// "No exceptions." closes the loophole-arguing before it starts.
const MESSAGE =
  "Whoever types next reads this whole thread aloud at dinner, doing everyone's voice. No exceptions.";

function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  return trimmed.split(/\s+/u).length;
}

function validateMessage(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry message must not be empty or only whitespace.");
  }
  if (text.length > MAX_CHARACTERS) {
    throw new Error(
      `Entry message is ${text.length} characters; the limit is ${MAX_CHARACTERS}.`,
    );
  }
  const words = countWords(text);
  if (words > MAX_WORDS) {
    throw new Error(
      `Entry message is ${words} words; the limit is ${MAX_WORDS}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single message on one line.");
  }
}

function main(): void {
  validateMessage(MESSAGE);
  // Create /output if needed. Never chmod or remove the directory
  // itself: in the grader it is a mount owned by another user.
  mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
  writeFileSync(join(OUTPUT_DIRECTORY, OUTPUT_FILE), MESSAGE, "utf8");
}

main();
