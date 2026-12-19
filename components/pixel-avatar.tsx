const MAP = [
  "OOOOOOOOOOOOOOOO",
  "OOOOOOOOOOOOOOOO",
  "OOOOHHHHHHOOOOOO",
  "OOOHHHHHHHHOOOOO",
  "OOOHHSSSSHHOOOOO",
  "OOOHSSSSSSHOOOOO",
  "OOOHSESSESHOOOOO",
  "OOOOSSSSSSSOOOOO",
  "OOOOSSSMMSSOOOOO",
  "OOOOOSSSSSOOOOOO",
  "OOOOOOSSSOOOOOOO",
  "OOOOBBBBBBBBOOOO",
  "OOOBBBBBBBBBBOOO",
  "OOBBBBBBBBBBBBOO",
  "OOBBBBBBBBBBBBOO",
  "OOBBBBBBBBBBBBOO",
]
const COLORS: Record<string, string> = {
  O: "#e9dcc4",
  H: "#2b1d14",
  S: "#e0a97c",
  E: "#2b1d14",
  M: "#9a3a0c",
  B: "#e8611a",
}

/** Placeholder pixel-art portrait. Swap for a real photo whenever you like. */
export function PixelAvatar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art avatar of Arhan (placeholder)"
    >
      {MAP.flatMap((row, y) =>
        [...row].map((c, x) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[c]} />),
      )}
    </svg>
  )
}
