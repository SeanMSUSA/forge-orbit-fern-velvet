import { FIGURES, QUESTIONS, questionById } from "./content";
import { LETTERS, type Deck, type Letter, type Question, type Result, type Verdict } from "./types";

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildDeck(seed: number): Deck {
  const rand = mulberry32(seed);
  const deck = {} as Deck;
  for (const letter of LETTERS) {
    const pool = QUESTIONS.filter((q) => q.letter === letter).map((q) => q.id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const swap = pool[i];
      pool[i] = pool[j] ?? pool[i];
      pool[j] = swap ?? pool[j];
    }
    deck[letter] = { primary: pool[0] ?? "", alt: pool[1] ?? pool[0] ?? "" };
  }
  return deck;
}

export function compare(q: Question, a: string, b: string): Exclude<Verdict, "pursuit" | "skip"> {
  if (a === b) return "resonance";
  const left = q.options.find((o) => o.id === a);
  const right = q.options.find((o) => o.id === b);
  if (!left || !right) return "tension";
  if (left.spark.includes(b) || right.spark.includes(a)) return "spark";
  return "tension";
}

export function judge(
  q: Question,
  a: string | null,
  b: string | null,
): { verdict: Verdict; earned: boolean } {
  if (!a || !b) return { verdict: "skip", earned: false };
  const verdict = compare(q, a, b);
  return { verdict, earned: verdict !== "tension" };
}

export function mysteryPick(q: Question, figureId: string): string {
  const hit = q.options.find((o) => o.draws.includes(figureId));
  return hit?.id ?? q.options[0]?.id ?? "";
}

export function mysteryAccepts(earned: number): boolean {
  return earned >= 2;
}

export function optionLabel(questionId: string, optionId: string | null): string {
  if (!optionId) return "No answer";
  const q = questionById(questionId);
  return q?.options.find((o) => o.id === optionId)?.label ?? "No answer";
}

export function tally(results: Result[]) {
  return {
    same: results.filter((r) => r.verdict === "resonance").length,
    close: results.filter((r) => r.verdict === "spark").length,
    pursued: results.filter((r) => r.verdict === "pursuit" && r.earned).length,
    dark: results.filter((r) => !r.earned).length,
  };
}

export function closingLine(results: Result[], endedEarly: boolean): string {
  const earned = results.filter((r) => r.earned).length;
  const pursued = results.filter((r) => r.verdict === "pursuit" && r.earned).length;
  const complete = results.length === 7 && earned === 7;
  if (endedEarly && !complete) {
    return "You stopped before the word was done. What you earned still counts.";
  }
  if (complete && pursued === 0) {
    return "Seven free letters. You were similar where the game looked.";
  }
  if (complete) {
    return "The word is complete. Some letters came from curiosity, not sameness.";
  }
  if (earned >= 5) return "Most of the word. A dark letter is a conversation, not a verdict.";
  if (earned >= 3) return "A partial word. You know what to ask next.";
  if (earned >= 1) return "A few letters. Different maps — that's data, not a no.";
  return "No letters. That can happen. It isn't a verdict on either of you.";
}

export function verdictCopy(verdict: Verdict): { title: string; line: string } {
  switch (verdict) {
    case "resonance":
      return { title: "Same answer", line: "That's a free letter." };
    case "spark":
      return { title: "Close enough", line: "Not identical. The letter still lands." };
    case "tension":
      return {
        title: "Not the same",
        line: "A difference isn't a no. A Pursuit Pass asks if they want to talk about it.",
      };
    case "pursuit":
      return { title: "Pursued", line: "Curiosity earned this one. Not sameness." };
    case "skip":
      return { title: "Missed", line: "Someone didn't answer. Silence doesn't earn a letter." };
  }
}

export function audit(): string[] {
  const errors: string[] = [];
  const counts = new Map<Letter, number>();
  for (const q of QUESTIONS) {
    counts.set(q.letter, (counts.get(q.letter) ?? 0) + 1);
    const ids = new Set(q.options.map((o) => o.id));
    const seen = new Map<string, string>();
    for (const o of q.options) {
      for (const s of o.spark) {
        if (!ids.has(s)) errors.push(`${o.id} spark missing ${s}`);
        if (s === o.id) errors.push(`${o.id} sparks itself`);
      }
      for (const d of o.draws) {
        if (seen.has(d)) errors.push(`${d} twice in ${q.id}`);
        seen.set(d, o.id);
      }
    }
    for (const f of FIGURES) {
      if (!seen.has(f.id)) errors.push(`${f.id} missing on ${q.id}`);
    }
  }
  for (const letter of LETTERS) {
    if ((counts.get(letter) ?? 0) < 2) errors.push(`need 2 questions for ${letter}`);
  }
  return errors;
}
