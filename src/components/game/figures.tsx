export function FigureArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 80 180" className="h-full w-full" aria-hidden="true">
      {id === "broad" && <Broad />}
      {id === "lean" && <Lean />}
      {id === "solid" && <Solid />}
      {id === "column" && <Column />}
      {id === "tailored" && <Tailored />}
      {id === "athletic" && <Athletic />}
    </svg>
  );
}

function Broad() {
  return (
    <g fill="currentColor">
      <ellipse cx="40" cy="26" rx="12" ry="13" />
      <path d="M32 36c-12 6-24 20-26 36-1 6 4 8 6 7L10 174h60l-2-95c2 1 7-1 6-7-2-16-14-30-26-36z" />
    </g>
  );
}

function Lean() {
  return (
    <g fill="currentColor">
      <path d="M30 22c-8 10-6 48 6 62 2-28 4-46 10-52-2 2-8 0-16-10z" />
      <ellipse cx="42" cy="28" rx="9" ry="11" />
      <path d="M36 40 30 98l-4 76h12l2-64 4 64h12l-4-76-6-58z" />
    </g>
  );
}

function Solid() {
  return (
    <g fill="currentColor">
      <ellipse cx="40" cy="50" rx="14" ry="15" />
      <ellipse cx="40" cy="64" rx="11" ry="8" />
      <path d="M22 60 14 80l-2 40 10 6-2 48h14l2-46h6l4 46h16l-2-46 10-6 2-40-8-20z" />
    </g>
  );
}

function Column() {
  return (
    <g fill="currentColor">
      <path d="M34 14c-12 16-14 58-6 96 6-40 8-70 16-84-4 2-6-2-10-12z" />
      <ellipse cx="44" cy="20" rx="8" ry="10" />
      <path d="M36 28c-8 16-12 70-14 146h40C60 98 56 44 48 28z" />
    </g>
  );
}

function Tailored() {
  return (
    <g fill="currentColor">
      <ellipse cx="40" cy="34" rx="18" ry="17" />
      <path d="M24 50 16 68l6 8-8 36-4 62h16l4-34h8l4 34h16l-4-62-8-36 6-8-8-18-10 8z" />
    </g>
  );
}

function Athletic() {
  return (
    <g fill="currentColor">
      <ellipse cx="38" cy="26" rx="9" ry="11" />
      <path d="M44 18c14 6 22 24 16 52-8-24-14-40-16-52z" />
      <path d="M28 38 16 58l6 8-6 34-8 74h16l6-58 6 10 6-10 4 58h16l-8-74-6-34 6-8-12-20z" />
    </g>
  );
}
