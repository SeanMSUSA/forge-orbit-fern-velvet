import { create } from "zustand";
import { MYSTERY_LINES, questionById } from "./content";
import { buildDeck, judge, mysteryPick } from "./logic";
import { LETTERS, type Deck, type Draft, type Filter, type Handoff, type Mode, type Phase, type Player, type Result } from "./types";

const STORAGE_KEY = "lovefck-session-v1";
const ROUND_MS = 30_000;

export type GameData = {
  phase: Phase;
  mode: Mode | null;
  setupIndex: 0 | 1;
  filter: Filter;
  draft: [Draft, Draft];
  players: [Player, Player] | null;
  seed: number;
  deck: Deck | null;
  round: number;
  turn: 0 | 1;
  refreshed: boolean;
  questionId: string | null;
  deadline: number | null;
  nonce: number;
  currentAnswers: [string | null, string | null];
  results: Result[];
  passes: [number, number];
  pursuitBy: 0 | 1 | null;
  revisit: number | null;
  handoff: Handoff | null;
  notes: [string, string];
  endedEarly: boolean;
  rulesFrom: Phase | null;
  error: string | null;
};

type Patch = {
  verdict: Result["verdict"];
  earned: boolean;
  pursuitBy: 0 | 1 | null;
  pursuitOutcome: Result["pursuitOutcome"];
};

type Actions = {
  showRules: () => void;
  hideRules: () => void;
  start: (mode: Mode) => void;
  setName: (name: string) => void;
  setFigure: (id: string) => void;
  setFilter: (filter: Filter) => void;
  backSetup: () => void;
  continueSetup: () => void;
  confirmHandoff: () => void;
  beginRound: () => void;
  expire: () => void;
  lockAnswer: (optionId: string | null) => void;
  release: () => void;
  offerPursuit: (by: 0 | 1) => void;
  pursueFromFinale: (index: number, by: 0 | 1) => void;
  acceptPursuit: () => void;
  declinePursuit: () => void;
  sealPursuit: (kept: boolean) => void;
  refundPursuit: () => void;
  endNight: () => void;
  openConnect: () => void;
  setNote: (text: string) => void;
  shareNote: () => void;
  declineConnect: () => void;
  quit: () => void;
  resume: (data: GameData) => void;
};

export type Store = GameData & Actions;

function emptyDraft(): Draft {
  return { name: "", figureId: null };
}

export function initialData(): GameData {
  return {
    phase: "splash",
    mode: null,
    setupIndex: 0,
    filter: "all",
    draft: [emptyDraft(), emptyDraft()],
    players: null,
    seed: 0,
    deck: null,
    round: 0,
    turn: 0,
    refreshed: false,
    questionId: null,
    deadline: null,
    nonce: 0,
    currentAnswers: [null, null],
    results: [],
    passes: [1, 1],
    pursuitBy: null,
    revisit: null,
    handoff: null,
    notes: ["", ""],
    endedEarly: false,
    rulesFrom: null,
    error: null,
  };
}

function commit(
  set: (partial: Partial<Store>) => void,
  get: () => Store,
  patch: Patch,
) {
  const s = get();
  if (!s.questionId) return;
  const existing = s.revisit !== null ? s.results[s.revisit] : undefined;
  const result: Result = {
    letter: existing?.letter ?? LETTERS[s.round] ?? "L",
    questionId: existing?.questionId ?? s.questionId,
    answers: [s.currentAnswers[0], s.currentAnswers[1]],
    verdict: patch.verdict,
    earned: patch.earned,
    pursuitBy: patch.pursuitBy,
    pursuitOutcome: patch.pursuitOutcome,
  };
  if (s.revisit !== null) {
    const results = s.results.slice();
    results[s.revisit] = result;
    set({
      results,
      phase: "finale",
      revisit: null,
      pursuitBy: null,
      deadline: null,
      error: null,
    });
    return;
  }
  const results = [...s.results, result];
  if (s.round >= LETTERS.length - 1) {
    set({ results, phase: "finale", pursuitBy: null, deadline: null, error: null });
    return;
  }
  const round = s.round + 1;
  const next = LETTERS[round];
  if (!s.deck || !next) return;
  set({
    results,
    round,
    turn: 0,
    refreshed: false,
    questionId: s.deck[next].primary,
    currentAnswers: [null, null],
    phase: "intro",
    deadline: null,
    pursuitBy: null,
    error: null,
  });
}

function clearSave() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export const useGame = create<Store>((set, get) => ({
  ...initialData(),
  showRules: () => set({ phase: "rules", rulesFrom: get().phase, error: null }),
  hideRules: () => set({ phase: get().rulesFrom ?? "splash", rulesFrom: null }),
  start: (mode) =>
    set({
      ...initialData(),
      phase: "setup",
      mode,
      draft: [emptyDraft(), { name: mode === "mystery" ? "Mystery" : "", figureId: null }],
      passes: mode === "mystery" ? [1, 0] : [1, 1],
    }),
  setName: (name) => {
    const s = get();
    const draft: [Draft, Draft] = [{ ...s.draft[0] }, { ...s.draft[1] }];
    draft[s.setupIndex] = { ...draft[s.setupIndex], name: name.slice(0, 16) };
    set({ draft, error: null });
  },
  setFigure: (id) => {
    const s = get();
    const draft: [Draft, Draft] = [{ ...s.draft[0] }, { ...s.draft[1] }];
    draft[s.setupIndex] = { ...draft[s.setupIndex], figureId: id };
    set({ draft, error: null });
  },
  setFilter: (filter) => set({ filter }),
  backSetup: () => {
    const s = get();
    if (s.setupIndex === 1) set({ setupIndex: 0, phase: "setup", error: null });
    else set({ ...initialData() });
  },
  continueSetup: () => {
    const s = get();
    const current = s.draft[s.setupIndex];
    const name = current.name.trim();
    if (s.mode !== "mystery" || s.setupIndex === 0) {
      if (!name) {
        set({ error: "Need a name." });
        return;
      }
    }
    if (!current.figureId) {
      set({ error: "Pick a shape." });
      return;
    }
    const draft: [Draft, Draft] = [{ ...s.draft[0] }, { ...s.draft[1] }];
    draft[s.setupIndex] = { ...current, name: name || current.name };
    if (s.setupIndex === 0 && s.mode === "together") {
      set({ draft, phase: "handoff", handoff: "setup", error: null });
      return;
    }
    if (s.setupIndex === 0 && s.mode === "mystery") {
      set({ draft, setupIndex: 1, filter: "all", error: null });
      return;
    }
    const p0 = draft[0];
    const p1 = draft[1];
    if (!p0.figureId || !p1.figureId) {
      set({ error: "Pick a shape." });
      return;
    }
    const seed = Date.now() % 1_000_000_000;
    const deck = buildDeck(seed || 1);
    const players: [Player, Player] = [
      { name: p0.name.trim() || "You", figureId: p0.figureId },
      {
        name: s.mode === "mystery" ? "Mystery" : p1.name.trim() || "Them",
        figureId: p1.figureId,
      },
    ];
    set({
      draft,
      players,
      seed: seed || 1,
      deck,
      round: 0,
      turn: 0,
      refreshed: false,
      questionId: deck.L.primary,
      currentAnswers: [null, null],
      results: [],
      pursuitBy: null,
      revisit: null,
      notes: ["", ""],
      endedEarly: false,
      phase: "intro",
      error: null,
      passes: s.mode === "mystery" ? [1, 0] : [1, 1],
    });
  },
  confirmHandoff: () => {
    const s = get();
    if (s.handoff === "setup") {
      set({ phase: "setup", setupIndex: 1, filter: "all", error: null });
      return;
    }
    if (s.handoff === "answer") {
      set({ phase: "question", deadline: Date.now() + ROUND_MS, nonce: s.nonce + 1, error: null });
      return;
    }
    if (s.handoff === "decide") {
      set({ phase: "decide", error: null });
      return;
    }
    if (s.handoff === "connect") {
      set({ phase: "connect", error: null });
    }
  },
  beginRound: () => {
    const s = get();
    if (s.mode === "mystery") {
      set({
        phase: "question",
        turn: 0,
        refreshed: false,
        currentAnswers: [null, null],
        deadline: Date.now() + ROUND_MS,
        nonce: s.nonce + 1,
        error: null,
      });
      return;
    }
    set({
      phase: "handoff",
      handoff: "answer",
      turn: 0,
      refreshed: false,
      currentAnswers: [null, null],
      deadline: null,
      error: null,
    });
  },
  expire: () => {
    const s = get();
    if (s.phase !== "question" || s.deadline == null) return;
    if (Date.now() + 400 < s.deadline) return;
    if (s.turn === 0 && !s.refreshed && s.deck) {
      const letter = LETTERS[s.round];
      if (letter) {
        const alt = s.deck[letter].alt;
        if (alt && alt !== s.questionId) {
          set({
            questionId: alt,
            refreshed: true,
            deadline: Date.now() + ROUND_MS,
            nonce: s.nonce + 1,
          });
          return;
        }
      }
    }
    get().lockAnswer(null);
  },
  lockAnswer: (optionId) => {
    const s = get();
    if (s.phase !== "question" || !s.questionId) return;
    const answers: [string | null, string | null] = [s.currentAnswers[0], s.currentAnswers[1]];
    if (optionId === null && s.turn === 0) {
      set({ currentAnswers: [null, null], phase: "reveal", deadline: null });
      return;
    }
    answers[s.turn] = optionId;
    if (s.mode === "mystery") {
      const q = questionById(s.questionId);
      const figureId = s.players?.[1].figureId;
      if (q && figureId && optionId) answers[1] = mysteryPick(q, figureId);
      set({ currentAnswers: answers, phase: "reveal", deadline: null });
      return;
    }
    if (s.turn === 0) {
      set({
        currentAnswers: answers,
        turn: 1,
        refreshed: true,
        phase: "handoff",
        handoff: "answer",
        deadline: null,
      });
      return;
    }
    set({ currentAnswers: answers, phase: "reveal", deadline: null });
  },
  release: () => {
    const s = get();
    const q = s.questionId ? questionById(s.questionId) : undefined;
    if (!q || s.phase !== "reveal") return;
    const judged = judge(q, s.currentAnswers[0], s.currentAnswers[1]);
    commit(set, get, {
      verdict: judged.verdict,
      earned: judged.earned,
      pursuitBy: null,
      pursuitOutcome: "none",
    });
  },
  offerPursuit: (by) => {
    const s = get();
    if (s.phase !== "reveal" || s.passes[by] < 1) return;
    const passes: [number, number] = [s.passes[0], s.passes[1]];
    passes[by] -= 1;
    if (s.mode === "mystery") set({ passes, pursuitBy: by, phase: "decide", error: null });
    else set({ passes, pursuitBy: by, phase: "handoff", handoff: "decide", error: null });
  },
  pursueFromFinale: (index, by) => {
    const s = get();
    const row = s.results[index];
    if (!row || row.earned || row.verdict === "skip" || s.passes[by] < 1) return;
    const passes: [number, number] = [s.passes[0], s.passes[1]];
    passes[by] -= 1;
    const base = {
      passes,
      pursuitBy: by,
      revisit: index,
      round: index,
      questionId: row.questionId,
      currentAnswers: row.answers,
      error: null,
    };
    if (s.mode === "mystery") set({ ...base, phase: "decide" });
    else set({ ...base, phase: "handoff", handoff: "decide" });
  },
  acceptPursuit: () => set({ phase: "pursuit", error: null }),
  declinePursuit: () =>
    commit(set, get, {
      verdict: "tension",
      earned: false,
      pursuitBy: get().pursuitBy,
      pursuitOutcome: "declined",
    }),
  sealPursuit: (kept) =>
    commit(set, get, kept
      ? {
          verdict: "pursuit",
          earned: true,
          pursuitBy: get().pursuitBy,
          pursuitOutcome: "accepted",
        }
      : {
          verdict: "tension",
          earned: false,
          pursuitBy: get().pursuitBy,
          pursuitOutcome: "declined",
        }),
  refundPursuit: () => {
    const s = get();
    if (s.pursuitBy === null) return;
    const passes: [number, number] = [s.passes[0], s.passes[1]];
    passes[s.pursuitBy] += 1;
    const backToFinale = s.revisit !== null;
    set({
      passes,
      pursuitBy: null,
      phase: backToFinale ? "finale" : "reveal",
      revisit: null,
      error: null,
    });
  },
  endNight: () => set({ phase: "finale", endedEarly: true, deadline: null, error: null }),
  openConnect: () => {
    const s = get();
    if (s.results.filter((r) => r.earned).length !== 7 || s.results.length !== 7) return;
    if (s.mode === "mystery") {
      set({ phase: "connect", turn: 0, notes: ["", ""], error: null });
      return;
    }
    set({ phase: "handoff", handoff: "connect", turn: 0, notes: ["", ""], error: null });
  },
  setNote: (text) => {
    const s = get();
    const notes: [string, string] = [s.notes[0], s.notes[1]];
    notes[s.turn] = text.slice(0, 140);
    set({ notes, error: null });
  },
  shareNote: () => {
    const s = get();
    if (!s.notes[s.turn].trim()) {
      set({ error: "Write one line, or skip the exchange." });
      return;
    }
    if (s.mode === "mystery") {
      const figureId = s.players?.[1].figureId ?? "broad";
      const notes: [string, string] = [s.notes[0], MYSTERY_LINES[figureId] ?? MYSTERY_LINES.broad ?? ""];
      set({ notes, phase: "exchange", error: null });
      return;
    }
    if (s.turn === 0) {
      set({ turn: 1, phase: "handoff", handoff: "connect", error: null });
      return;
    }
    set({ phase: "exchange", error: null });
  },
  declineConnect: () => set({ phase: "finale", error: null }),
  quit: () => {
    clearSave();
    set(initialData());
  },
  resume: (data) => set({ ...data, error: null, rulesFrom: null }),
}));

function snapshot(s: Store): GameData {
  return {
    phase: s.phase,
    mode: s.mode,
    setupIndex: s.setupIndex,
    filter: s.filter,
    draft: s.draft,
    players: s.players,
    seed: s.seed,
    deck: s.deck,
    round: s.round,
    turn: s.turn,
    refreshed: s.refreshed,
    questionId: s.questionId,
    deadline: s.deadline,
    nonce: s.nonce,
    currentAnswers: s.currentAnswers,
    results: s.results,
    passes: s.passes,
    pursuitBy: s.pursuitBy,
    revisit: s.revisit,
    handoff: s.handoff,
    notes: s.notes,
    endedEarly: s.endedEarly,
    rulesFrom: null,
    error: null,
  };
}

if (typeof window !== "undefined") {
  useGame.subscribe((state) => {
    if (state.phase === "splash") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, data: snapshot(state) }));
    } catch {
      /* ignore */
    }
  });
}

export function readSave(): GameData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { v?: number; data?: GameData };
    if (parsed.v !== 1 || !parsed.data) return null;
    const data = parsed.data;
    if (!data.phase || data.phase === "splash") return null;
    return data;
  } catch {
    return null;
  }
}
