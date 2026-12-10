// The Houseplant's Long Memory — a make.fun program/v1 entry.
//
// The competition asks for ONE line, 1-200 characters: the note a
// neglected houseplant leaves for the person who forgot to water it.
// The judge (z-ai/glm-5.3-flash, pairwise) weighs, in order: (1) one
// line spoken by a houseplant, passive-aggressive, clearly about being
// neglected; (2) the passive aggression landing through courtesy,
// backhanded concern or polite disappointment, not open complaint;
// (3) one concrete piece of plant life; (4) a single line with no
// setup and no explanation of the joke; (5) the plant's own weary,
// pointed voice.
//
// The entry, chosen by an 8-candidate pairwise duel against that brief:
// "Don't worry about me — the dust on my leaves is almost a second
// skin now."
// It won because it scores on every criterion at once: the classic
// passive-aggressive courtesy opener, one concrete neglect detail
// (dust only gathers on leaves over time), the "second skin" image
// lands the duration of the neglect without explaining it, and the
// voice is the plant's own weary one. Winner-method from the resolved
// predecessor competition (field 3,021): the winner was ultra-short,
// concrete, plant-voice, neglect in plain words — concrete sensory
// voice-first beats abstract metaphor. See BUILD-NOTES.md for the full
// candidate list and duel notes.
//
// This program's whole job is to emit that one line to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-200
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "Don't worry about me — the dust on my leaves is almost a second skin now.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-200 characters of UTF-8 text, not only whitespace, and it
// must be exactly one line with no trailing newline, so the judge reads
// the single line the brief describes. Character count is measured in
// Unicode code points, matching how the gate reads the file. Byte length
// is asserted too: an exact tie on judge win rate breaks toward the
// smaller text (fewer bytes), so keeping the entry short in bytes as
// well as characters is part of the win condition.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry fails the 1-200 char gate: ${chars} chars`);
  }
  const bytes = Buffer.byteLength(entry, "utf8");
  if (bytes > 200) {
    throw new Error(`entry fails the 200-byte ceiling: ${bytes} bytes`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line, found a newline");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must be a single line, found a carriage return");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(
  `wrote ${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes, 1 line, to ${OUT_PATH}`,
);
