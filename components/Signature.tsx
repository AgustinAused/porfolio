const LINE_COUNT = 34;

function traceCurve(t: number) {
  const bend = Math.sin(Math.PI * t);
  const startX = 9 + 99 * t;
  const firstX = 144 + 81 * t;
  const valleyX = 253 + 76 * t;
  const secondX = 355 + 66 * t;
  const endX = 452 + 101 * t;

  const startY = 267 + 52 * t - 26 * bend;
  const firstY = 40 + 108 * t - 51 * bend;
  const valleyY = 230 + 21 * bend - 51 * t;
  const secondY = 122 - 82 * t - 33 * bend;
  const endY = startY - 68 + 65 * t;

  // Los puntos de control mantienen una tangente horizontal en cada extremo local.
  return [
    "M", startX, startY,
    "C", startX + 58, startY - 14, firstX - 46, firstY, firstX, firstY,
    "C", firstX + 50, firstY, valleyX - 56, valleyY, valleyX, valleyY,
    "C", valleyX + 44, valleyY, secondX - 55, secondY, secondX, secondY,
    "C", secondX + 52, secondY, endX - 60, endY, endX, endY,
  ]
    .map((value) => typeof value === "number" ? Math.round(value * 10) / 10 : value)
    .join(" ");
}

const curves = Array.from({ length: LINE_COUNT }, (_, i) =>
  traceCurve(i / (LINE_COUNT - 1))
);

export function Signature({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 360"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
    >
      {curves.map((curve, index) => (
        <path key={index} d={curve} />
      ))}
    </svg>
  );
}
