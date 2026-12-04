import type { Category, Figure, Letter, Question } from "./types";

export const CATEGORIES: Record<Letter, Category> = {
  L: {
    name: "Lifestyle",
    line: "How a date actually goes, and how you live.",
  },
  O: {
    name: "Outlook",
    line: "What you're dating for.",
  },
  V: {
    name: "Values",
    line: "What you trust, and what you won't fake.",
  },
  E: {
    name: "Emotional",
    line: "How you let someone get close.",
  },
  F: {
    name: "Flirtation",
    line: "How you play.",
  },
  C: {
    name: "Chemistry",
    line: "Pace and want.",
    care: "Nothing here is a promise. Nothing happens without a yes from both of you.",
  },
  K: {
    name: "Kinetics",
    line: "How you move when the plan changes.",
  },
};

export const FIGURES: Figure[] = [
  { id: "broad", name: "Broad", detail: "Long coat", set: "masculine" },
  { id: "lean", name: "Lean", detail: "Easy stance", set: "masculine" },
  { id: "solid", name: "Solid", detail: "Work jacket", set: "masculine" },
  { id: "column", name: "Column", detail: "Long line", set: "feminine" },
  { id: "tailored", name: "Tailored", detail: "Blazer", set: "feminine" },
  { id: "athletic", name: "Athletic", detail: "In motion", set: "feminine" },
];

export const MYSTERY_LINES: Record<string, string> = {
  broad: "I liked the directness. Let me plan Thursday. You just show up.",
  lean: "That was fun. Drinks, no production. We'll know fast if it's anything.",
  solid: "I don't do this loudly. Dinner, and we keep talking. I'll get the check.",
  column: "I want a slow night and a real conversation. I'll wear the good coat.",
  tailored: "Tell me when. I'll be there. Don't be vague about it.",
  athletic:
    "I'm in. We go somewhere — and we only take the night further if we both still want that.",
};

export const QUESTIONS: Question[] = [
  {
    id: "L1",
    letter: "L",
    prompt: "First date. Who makes it happen?",
    bridge: "One of you leads. One of you would rather not. That can fit if you say it.",
    pursuit:
      "Whoever usually hangs back: describe the date you'd run if it were yours. One minute. The other person doesn't improve it.",
    options: [
      {
        id: "L1a",
        label: "I do. I ask, I plan, I pay.",
        spark: ["L1c"],
        draws: ["broad", "tailored"],
      },
      {
        id: "L1b",
        label: "They do. I like when they lead.",
        spark: ["L1c"],
        draws: ["column"],
      },
      {
        id: "L1c",
        label: "We trade the plan and the check.",
        spark: ["L1a", "L1b", "L1d"],
        draws: ["solid"],
      },
      {
        id: "L1d",
        label: "Whoever's feeling it. No script.",
        spark: ["L1c"],
        draws: ["lean", "athletic"],
      },
    ],
  },
  {
    id: "L2",
    letter: "L",
    prompt: "What does their money need to look like for you to relax?",
    bridge: "You don't measure money the same way. Better to know that before it becomes a fight.",
    pursuit:
      "Say what “money is fine” actually means — a bill, a habit, a fear. One minute each. No advice.",
    options: [
      {
        id: "L2a",
        label: "Stable. Bills handled. Calm beats flashy.",
        spark: ["L2d"],
        draws: ["broad", "solid"],
      },
      {
        id: "L2b",
        label: "Ambition. I want someone building something.",
        spark: ["L2d"],
        draws: ["tailored"],
      },
      {
        id: "L2c",
        label: "Enough to live. I'm not pricing a person.",
        spark: ["L2a"],
        draws: ["column", "lean"],
      },
      {
        id: "L2d",
        label: "Show me how you handle money, not a salary.",
        spark: ["L2a", "L2b"],
        draws: ["athletic"],
      },
    ],
  },
  {
    id: "L3",
    letter: "L",
    prompt: "Thursday, no obligations. Where do you actually end up?",
    bridge: "Different nights. Neither one is the wrong life.",
    pursuit:
      "Name the night you'd both enjoy, out loud, and one reason the other person's night could still be good.",
    options: [
      {
        id: "L3a",
        label: "Courtside. A game. Somewhere to yell.",
        spark: ["L3d"],
        draws: ["broad", "athletic"],
      },
      {
        id: "L3b",
        label: "A show. A table. Somewhere you dress for.",
        spark: ["L3d"],
        draws: ["column", "tailored"],
      },
      {
        id: "L3c",
        label: "Home. A kitchen, a record, nowhere to be.",
        spark: [],
        draws: ["solid"],
      },
      {
        id: "L3d",
        label: "Surprise me. I'll dress for either.",
        spark: ["L3a", "L3b"],
        draws: ["lean"],
      },
    ],
  },
  {
    id: "O1",
    letter: "O",
    prompt: "What are you dating for, honestly?",
    bridge: "You might be here for different reasons. That's the kind of thing to say early.",
    pursuit: "Finish this out loud: “I'm dating for ___, and I'm not ready for ___.” No fixing.",
    options: [
      {
        id: "O1a",
        label: "Fun and chemistry. Nothing heavy yet.",
        spark: ["O1d"],
        draws: ["lean"],
      },
      {
        id: "O1b",
        label: "Someone I could actually grow with.",
        spark: ["O1c"],
        draws: ["column", "broad"],
      },
      {
        id: "O1c",
        label: "I'm looking for my person.",
        spark: ["O1b"],
        draws: ["solid", "tailored"],
      },
      {
        id: "O1d",
        label: "I'm open. I'll know when it's real.",
        spark: ["O1a", "O1b"],
        draws: ["athletic"],
      },
    ],
  },
  {
    id: "O2",
    letter: "O",
    prompt: "Monogamy. Where are you, really?",
    bridge: "Exclusivity isn't a vibe. You don't share one yet.",
    pursuit:
      "Say your real terms for exclusivity. Then repeat theirs back in one sentence, with nothing added.",
    options: [
      {
        id: "O2a",
        label: "Yes. One person, fully.",
        spark: ["O2b", "O2d"],
        draws: ["solid", "broad"],
      },
      {
        id: "O2b",
        label: "Eventually. I don't need the label on night one.",
        spark: ["O2a", "O2d"],
        draws: ["column", "tailored"],
      },
      {
        id: "O2c",
        label: "I'm non-monogamous, and I'll say so.",
        spark: ["O2d"],
        draws: ["athletic"],
      },
      {
        id: "O2d",
        label: "I want the conversation, not an assumption.",
        spark: ["O2a", "O2b", "O2c"],
        draws: ["lean"],
      },
    ],
  },
  {
    id: "O3",
    letter: "O",
    prompt: "A few years out, with someone beside you. What's the picture?",
    bridge: "The pictures of the future don't match. Curiosity can still hold that.",
    pursuit:
      "Describe a Tuesday three years from now. Keep it concrete. The other person gets one question.",
    options: [
      {
        id: "O3a",
        label: "A home. Maybe a family. Something we made.",
        spark: ["O3c"],
        draws: ["solid", "column"],
      },
      {
        id: "O3b",
        label: "Still moving. Cities, work, a loose grip.",
        spark: ["O3d", "O3c"],
        draws: ["tailored", "athletic"],
      },
      {
        id: "O3c",
        label: "A partner who makes the work lighter.",
        spark: ["O3a", "O3b"],
        draws: ["broad"],
      },
      {
        id: "O3d",
        label: "I don't plan that far. I'm in the present.",
        spark: ["O3b"],
        draws: ["lean"],
      },
    ],
  },
  {
    id: "V1",
    letter: "V",
    prompt: "What makes you trust someone?",
    bridge: "You trust people for different proofs. Ask for the proof. Don't assume it.",
    pursuit:
      "Tell one small thing someone did that earned your trust, and one thing that broke it.",
    options: [
      {
        id: "V1a",
        label: "They tell the truth when it's awkward.",
        spark: ["V1d"],
        draws: ["broad", "tailored"],
      },
      {
        id: "V1b",
        label: "They show up. Loyalty is a pattern, not a speech.",
        spark: ["V1c"],
        draws: ["solid"],
      },
      {
        id: "V1c",
        label: "They respect my people and my lines.",
        spark: ["V1b"],
        draws: ["column"],
      },
      {
        id: "V1d",
        label: "They keep their word on small things.",
        spark: ["V1a"],
        draws: ["lean", "athletic"],
      },
    ],
  },
  {
    id: "V2",
    letter: "V",
    prompt: "When you're in, how do you actually commit?",
    bridge: "Commitment means different speeds here. Name the speed.",
    pursuit: "Say how you really behave in month two. Not how you want to sound.",
    options: [
      {
        id: "V2a",
        label: "All in. I don't half-date.",
        spark: ["V2b"],
        draws: ["tailored", "broad"],
      },
      {
        id: "V2b",
        label: "Slow. Then it's solid.",
        spark: ["V2a", "V2d"],
        draws: ["column", "solid"],
      },
      {
        id: "V2c",
        label: "I stay if it stays good. No performance of forever.",
        spark: ["V2d"],
        draws: ["athletic"],
      },
      {
        id: "V2d",
        label: "Honesty first. The label second.",
        spark: ["V2b", "V2c"],
        draws: ["lean"],
      },
    ],
  },
  {
    id: "V3",
    letter: "V",
    prompt: "A hard week hits. What should they do?",
    bridge: "You'd care for each other in different languages. Guessing will miss.",
    pursuit:
      "Ask for what you need on a bad day, in one sentence. The other person repeats it back. No suggestions.",
    options: [
      {
        id: "V3a",
        label: "Give me room, then check in.",
        spark: ["V3d"],
        draws: ["solid", "column"],
      },
      {
        id: "V3b",
        label: "Come closer. I want the company.",
        spark: ["V3d"],
        draws: ["broad"],
      },
      {
        id: "V3c",
        label: "Handle something real. Food, a ride, the boring part.",
        spark: ["V3d"],
        draws: ["tailored", "athletic"],
      },
      {
        id: "V3d",
        label: "Ask what I need. Don't guess.",
        spark: ["V3a", "V3b", "V3c"],
        draws: ["lean"],
      },
    ],
  },
  {
    id: "E1",
    letter: "E",
    prompt: "When it gets real, how do you want it said?",
    bridge: "The way you want hard things said is not the same.",
    pursuit: "Each of you: “When it's hard, say it like ___.” Then stop talking.",
    options: [
      {
        id: "E1a",
        label: "Direct. Say the thing.",
        spark: ["E1d"],
        draws: ["broad", "tailored"],
      },
      {
        id: "E1b",
        label: "Soft first. I open when I feel safe.",
        spark: ["E1d", "E1c"],
        draws: ["column"],
      },
      {
        id: "E1c",
        label: "Write it. I do better with the long text.",
        spark: ["E1b"],
        draws: ["solid"],
      },
      {
        id: "E1d",
        label: "In person. Tone does half the work.",
        spark: ["E1a", "E1b"],
        draws: ["lean", "athletic"],
      },
    ],
  },
  {
    id: "E2",
    letter: "E",
    prompt: "Affection, on an ordinary Tuesday.",
    bridge: "Affection lands in different languages for each of you.",
    pursuit:
      "Offer one gesture you'd actually want this week. The other person says whether they could receive it.",
    options: [
      {
        id: "E2a",
        label: "Small touches. Often.",
        spark: ["E2d"],
        draws: ["athletic", "broad"],
      },
      {
        id: "E2b",
        label: "Words. Tell me. Don't make me translate.",
        spark: ["E2d"],
        draws: ["column"],
      },
      {
        id: "E2c",
        label: "Do the thing I didn't have to ask for.",
        spark: [],
        draws: ["solid", "tailored"],
      },
      {
        id: "E2d",
        label: "A mix — and don't smother me.",
        spark: ["E2a", "E2b"],
        draws: ["lean"],
      },
    ],
  },
  {
    id: "E3",
    letter: "E",
    prompt: "How do you let someone see you?",
    bridge: "One of you opens faster. Don't take the pace personally yet.",
    pursuit:
      "Share one true thing you usually joke past. You can decline and pick something smaller.",
    options: [
      {
        id: "E3a",
        label: "Fast, with the right person. I skip the cool act.",
        spark: ["E3d"],
        draws: ["tailored", "athletic"],
      },
      {
        id: "E3b",
        label: "I warm up. Don't rush the lock.",
        spark: ["E3c"],
        draws: ["column", "solid"],
      },
      {
        id: "E3c",
        label: "I joke first. The real thing shows up later.",
        spark: ["E3b"],
        draws: ["lean"],
      },
      {
        id: "E3d",
        label: "I'd rather be clear than interesting.",
        spark: ["E3a"],
        draws: ["broad"],
      },
    ],
  },
  {
    id: "F1",
    letter: "F",
    prompt: "How do you flirt?",
    bridge: "You flirt in different dialects. It can still be mutual.",
    pursuit:
      "Flirt, badly and on purpose, for a few seconds. Then say what your real style is.",
    options: [
      {
        id: "F1a",
        label: "Eye contact. I let it build.",
        spark: ["F1d"],
        draws: ["broad", "column"],
      },
      {
        id: "F1b",
        label: "Teasing. If we're laughing, it's on.",
        spark: ["F1c"],
        draws: ["lean", "athletic"],
      },
      {
        id: "F1c",
        label: "I'll tell you I want you.",
        spark: ["F1b"],
        draws: ["tailored"],
      },
      {
        id: "F1d",
        label: "Subtle. You have to catch it.",
        spark: ["F1a"],
        draws: ["solid"],
      },
    ],
  },
  {
    id: "F2",
    letter: "F",
    prompt: "A good first date feels like…",
    bridge: "You want the first hour to feel like different things.",
    pursuit: "Describe the last date that actually worked. One detail. Not a résumé.",
    options: [
      {
        id: "F2a",
        label: "Dinner that forgets what time it is.",
        spark: ["F2b", "F2d"],
        draws: ["broad", "column"],
      },
      {
        id: "F2b",
        label: "Something we do, then a drink.",
        spark: ["F2a", "F2c"],
        draws: ["athletic", "solid"],
      },
      {
        id: "F2c",
        label: "Just drinks. Easy exit. Real talk.",
        spark: ["F2b"],
        draws: ["lean"],
      },
      {
        id: "F2d",
        label: "A little dangerous. Tension on purpose.",
        spark: ["F2a"],
        draws: ["tailored"],
      },
    ],
  },
  {
    id: "F3",
    letter: "F",
    prompt: "Romance, for you, is…",
    bridge: "Romance is not the same gesture for both of you.",
    pursuit:
      "Name the most romantic thing someone could do for you that costs almost nothing.",
    options: [
      {
        id: "F3a",
        label: "Planned. You can see the effort.",
        spark: ["F3d"],
        draws: ["broad"],
      },
      {
        id: "F3b",
        label: "Improvised. A Tuesday that turns into a story.",
        spark: ["F3d"],
        draws: ["lean", "athletic"],
      },
      {
        id: "F3c",
        label: "Physical. Being close is the romance.",
        spark: [],
        draws: ["tailored"],
      },
      {
        id: "F3d",
        label: "Specific. You remembered a small thing I said.",
        spark: ["F3a", "F3b"],
        draws: ["column", "solid"],
      },
    ],
  },
  {
    id: "C1",
    letter: "C",
    prompt: "A great first night is ending. What are you hoping for?",
    bridge: "You don't want the same ending. That's allowed. Only a yes moves anything.",
    pursuit:
      "Say what you hope the night includes, and where it stops. The other person repeats the stop. Either of you can end this here.",
    options: [
      {
        id: "C1a",
        label: "A real hug, and a plan to do this again.",
        spark: ["C1b", "C1e"],
        draws: ["column", "solid"],
      },
      {
        id: "C1b",
        label: "A kiss. That's the answer I want.",
        spark: ["C1a", "C1c"],
        draws: ["broad"],
      },
      {
        id: "C1c",
        label: "Making out — and a clear stop.",
        spark: ["C1b", "C1d"],
        draws: ["lean"],
      },
      {
        id: "C1d",
        label: "More than kissing, only if we're both saying yes.",
        spark: ["C1c"],
        draws: ["tailored", "athletic"],
      },
      {
        id: "C1e",
        label: "Nothing physical. Let the talk be the night.",
        spark: ["C1a"],
        draws: [],
      },
    ],
  },
  {
    id: "C2",
    letter: "C",
    prompt: "What's your pace with intimacy?",
    bridge: "Your paces don't match. Nobody has to catch up.",
    pursuit:
      "Say your pace in plain language. Then say what you'd need to hear to feel safe going there.",
    options: [
      {
        id: "C2a",
        label: "Slow. Trust, then bodies.",
        spark: ["C2b"],
        draws: ["column", "solid"],
      },
      {
        id: "C2b",
        label: "I follow chemistry, not a calendar.",
        spark: ["C2a", "C2d"],
        draws: ["lean", "broad"],
      },
      {
        id: "C2c",
        label: "Heat early is fine when it's mutual.",
        spark: ["C2d"],
        draws: ["tailored", "athletic"],
      },
      {
        id: "C2d",
        label: "We say what we want. Then we decide together.",
        spark: ["C2b", "C2c"],
        draws: [],
      },
    ],
  },
  {
    id: "C3",
    letter: "C",
    prompt: "What actually gets you, besides a body?",
    bridge: "What draws you isn't the same. Good to know out loud.",
    pursuit: "Name what gets you, besides a body. Be specific. No performing.",
    options: [
      {
        id: "C3a",
        label: "Confidence that isn't a performance.",
        spark: ["C3d"],
        draws: ["tailored", "broad"],
      },
      {
        id: "C3b",
        label: "Kindness that doesn't kill the tension.",
        spark: ["C3c"],
        draws: ["column", "solid"],
      },
      {
        id: "C3c",
        label: "Humor. Make me laugh and I'm in trouble.",
        spark: ["C3b"],
        draws: ["lean"],
      },
      {
        id: "C3d",
        label: "Watching someone be good at their thing.",
        spark: ["C3a"],
        draws: ["athletic"],
      },
    ],
  },
  {
    id: "K1",
    letter: "K",
    prompt: "Leave in twenty minutes?",
    bridge: "One of you would leave now. The other wouldn't. Believe the no.",
    pursuit:
      "One of you proposes something that leaves in twenty minutes. The other says yes, a change, or not tonight.",
    options: [
      {
        id: "K1a",
        label: "Already tying my shoes.",
        spark: ["K1c"],
        draws: ["athletic", "lean"],
      },
      {
        id: "K1b",
        label: "Only if the plan is actually good.",
        spark: ["K1c", "K1d"],
        draws: ["broad", "tailored"],
      },
      {
        id: "K1c",
        label: "A loose plan, then yes.",
        spark: ["K1a", "K1b"],
        draws: ["column"],
      },
      {
        id: "K1d",
        label: "Text me tomorrow. I'm in tonight.",
        spark: ["K1b"],
        draws: ["solid"],
      },
    ],
  },
  {
    id: "K2",
    letter: "K",
    prompt: "Your body, on a real weekend.",
    bridge: "Your bodies want different weekends.",
    pursuit: "Describe your real Saturday. Not the aspirational one.",
    options: [
      {
        id: "K2a",
        label: "Moving. Sport, dance, a long walk.",
        spark: ["K2b", "K2d"],
        draws: ["athletic", "broad"],
      },
      {
        id: "K2b",
        label: "Out. Music, people, late.",
        spark: ["K2a"],
        draws: ["lean"],
      },
      {
        id: "K2c",
        label: "Horizontal. Rest is a skill.",
        spark: [],
        draws: ["solid", "column"],
      },
      {
        id: "K2d",
        label: "A project. Hands busy, somewhere to go.",
        spark: ["K2a"],
        draws: ["tailored"],
      },
    ],
  },
  {
    id: "K3",
    letter: "K",
    prompt: "Adventure means…",
    bridge: "Adventure is not the same size for both of you.",
    pursuit:
      "Each of you names one adventure you actually want, and one you only think you should want.",
    options: [
      {
        id: "K3a",
        label: "A new city and a bad map.",
        spark: ["K3b", "K3c"],
        draws: ["athletic", "tailored"],
      },
      {
        id: "K3b",
        label: "A local yes. The last train. Saying the thing.",
        spark: ["K3a", "K3d"],
        draws: ["lean", "broad"],
      },
      {
        id: "K3c",
        label: "The thing that scares me a little.",
        spark: ["K3a"],
        draws: ["column"],
      },
      {
        id: "K3d",
        label: "Depth, not distance. Even if it's the couch.",
        spark: ["K3b"],
        draws: ["solid"],
      },
    ],
  },
];

export function questionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function figureById(id: string): Figure | undefined {
  return FIGURES.find((f) => f.id === id);
}
