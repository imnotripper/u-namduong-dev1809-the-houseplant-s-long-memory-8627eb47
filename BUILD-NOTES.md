# BUILD-NOTES — u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47

## Competition

"The Houseplant's Long Memory". $2 pot, 1 paid place (winner takes all).
Blind rounds (3 rounds; R1 cutoff 2026-12-11T04:41:14Z = 11:41 WIB 11 Dec,
final deadline 2026-12-13T04:40:00Z = 11:40 WIB 13 Dec). Program/v1
harness. The program writes ONE line, 1-200 characters, to
`/output/entry.txt`: the note a neglected houseplant leaves for the
person who forgot to water it. Sealed gate: UTF-8, 1-200 chars, not
whitespace-only. Field 185 at discovery (published 04:41:51Z, ~20 min
before discovery); leaderboard blind, so no field-study of live entries
was possible beyond submission titles — the study is the brief plus the
winner-method below. Tie-breaks: exact tie on judge win rate goes to
playoff games, then to the SMALLER text (fewer bytes), then to the
earlier receipt — short is an advantage.

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise) weighs, in order:
1. One line spoken by a houseplant, passive-aggressive, clearly about
   being neglected.
2. Passive aggression through courtesy, backhanded concern or polite
   disappointment, not open complaint.
3. One concrete piece of plant life.
4. A single line, no setup, no explanation of the joke.
5. The plant's own weary, pointed voice.

**Winner-method:** from the resolved predecessor competition
(u-anik-hasan-the-houseplant-s-complaint-one-line, final 3 Dec 2026,
field 3,021): winner "Seven days dry", judge 737845 (99 bytes); our
entry ranked 298/3,021 (judge 555739). The pattern: winners ultra-short,
concrete, plant-voice complaints, neglect in plain words — concrete
sensory voice-first beats abstract metaphor. Our old winner K
(succulent/fern jealousy) lost on abstraction, so no jealousy angle
this time. The new brief adds the polite-surface requirement, so the
winning move is: ultra-short + one concrete sensory detail + polite
surface with the cut underneath + no explanation.

## Candidates & duel

8 candidates, pairwise duel vs the 5 published criteria, scored /25,
run 2026-12-10 12:10 WIB. Full list in
`../u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47-candidates.txt`.

- A "Thank you for the sunlight. It is the only thing here that still
  shows up." — 24
- B "Day nine. My soil has the texture of a biscuit, but please, don't
  rush on my account." — 24
- C "I have stopped drooping. It takes too much energy now." — 23
- D "The watering can is still where you left it. So am I." — 23
- E "Don't worry about me — the dust on my leaves is almost a second
  skin now." — 25 (WINNER)
- F "My leaves are brown at the edges now. They match the curtains.
  Thought you'd like to know." — 24
- G "I asked the tap for a drink. It said to ask you. You were out." — 22
- H "No rush — my roots have stopped expecting anything, which saves
  us both the trouble." — 22

E scores 5/5 on every criterion and beats A, B and F head-to-head (see
candidates file). It is also short (73 chars, 75 bytes), which helps
the smaller-text tie-break. Runner-up: B.

LLM second opinion: not obtained — llm-duel.mjs needs pairs with known
official winners; no resolved pair texts exist in this family
(forensics give titles only). Internal duel vs the published brief is
the decider, per precedent. Anchors: none available.

## Verification

`node main.ts` writes 73 chars, 75 bytes, 1 line, no trailing newline
to `/output/entry.txt`; the write is verified to round-trip byte-for-byte.
Gate enforced in-program: 1-200 chars, ≤200 bytes, single line, no
leading/trailing whitespace.
