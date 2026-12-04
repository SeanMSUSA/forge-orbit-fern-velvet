export const LETTERS = ["L", "O", "V", "E", "F", "C", "K"] as const;
export type Letter = (typeof LETTERS)[number];

export type Verdict = "resonance" | "spark" | "tension" | "pursuit" | "skip";

export type Option = {
  id: string;
  label: string;
  spark: string[];
  draws: string[];
};

export type Question = {
  id: string;
  letter: Letter;
  prompt: string;
  options: Option[];
  bridge: string;
  pursuit: string;
};

export type FigureSet = "masculine" | "feminine";

export type Figure = {
  id: string;
  name: string;
  detail: string;
  set: FigureSet;
};

export type Category = {
  name: string;
  line: string;
  care?: string;
};

export type Phase =
  | "splash"
  | "rules"
  | "setup"
  | "handoff"
  | "intro"
  | "question"
  | "reveal"
  | "decide"
  | "pursuit"
  | "finale"
  | "connect"
  | "exchange";

export type Handoff = "setup" | "answer" | "decide" | "connect";

export type Mode = "together" | "mystery";

export type Filter = "all" | FigureSet;

export type Draft = {
  name: string;
  figureId: string | null;
};

export type Player = {
  name: string;
  figureId: string;
};

export type Result = {
  letter: Letter;
  questionId: string;
  answers: [string | null, string | null];
  verdict: Verdict;
  earned: boolean;
  pursuitBy: 0 | 1 | null;
  pursuitOutcome: "none" | "accepted" | "declined";
};

export type Deck = Record<Letter, { primary: string; alt: string }>;
