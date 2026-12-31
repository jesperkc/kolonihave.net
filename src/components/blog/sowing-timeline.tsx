import { createMemo, For, Show } from "solid-js";

/** Months as written in frontmatter: "4", "3-5", "8-4" (over new year) or "3-4,8-9". */
export type SowingCalendar = { indoor?: string; sow?: string; plant?: string; harvest?: string };

const ROWS = [
  { key: "indoor", label: "Så inde", color: "#d9971e" },
  { key: "sow", label: "Så ude", color: "#5a8f3c" },
  { key: "plant", label: "Plant", color: "#3d7f93" },
  { key: "harvest", label: "Høst", color: "#cf5128" },
] as const;

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MONTH_NAMES = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];

const WIDTH = 420;
const LEFT = 80;
const COL = (WIDTH - LEFT - 4) / 12;
const TOP = 30;
const ROW = 30;

/** Splits "8-4" into [8, 12] and [1, 4]. */
const parseRanges = (value: string) =>
  value.split(",").flatMap((part) => {
    const [from, to = from] = part.split("-").map(Number);
    return from <= to ? [[from, to]] : [[from, 12], [1, to]];
  });

/** A slightly shaky line. Seeded, so server and client draw the same one. */
const scribble = (x1: number, y1: number, x2: number, y2: number, seed: number, shake = 1.4) => {
  const jitter = (n: number) => {
    const r = Math.sin(seed * 91.7 + n * 47.3) * 43758.5453;
    return (r - Math.floor(r) - 0.5) * 2 * shake;
  };
  const steps = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 24));
  let d = `M ${x1 + jitter(0)} ${y1 + jitter(1)}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const mid = t - 0.5 / steps;
    d += ` Q ${x1 + (x2 - x1) * mid + jitter(i * 3)} ${y1 + (y2 - y1) * mid + jitter(i * 3 + 1)}`;
    d += ` ${x1 + (x2 - x1) * t + jitter(i * 5) / 2} ${y1 + (y2 - y1) * t + jitter(i * 5 + 1) / 2}`;
  }
  return d;
};

const SowingTimeline = (props: { calendar?: SowingCalendar }) => {
  const rows = createMemo(() =>
    ROWS.flatMap((row) => {
      const value = props.calendar?.[row.key];
      return value ? [{ ...row, ranges: parseRanges(String(value)) }] : [];
    }),
  );
  const height = () => TOP + rows().length * ROW + 6;
  const description = () =>
    rows()
      .map((row) => `${row.label}: ${row.ranges.map(([a, b]) => (a === b ? MONTH_NAMES[a - 1] : `${MONTH_NAMES[a - 1]} til ${MONTH_NAMES[b - 1]}`)).join(" og ")}`)
      .join(". ");

  return (
    <Show when={rows().length}>
      <svg class="sowing-timeline" viewBox={`0 0 ${WIDTH} ${height()}`} role="img" aria-label={description()}>
        <For each={MONTHS}>
          {(month, i) => (
            <text x={LEFT + COL * (i() + 0.5)} y={16} text-anchor="middle">
              {month}
            </text>
          )}
        </For>
        <path class="ink" d={scribble(2, TOP - 6, WIDTH - 2, TOP - 6, 1)} />
        <For each={Array.from({ length: 13 }, (_, i) => i)}>
          {(i) => <path class="grid" d={scribble(LEFT + COL * i, TOP - 2, LEFT + COL * i, height() - 4, i + 2, 1)} />}
        </For>
        <For each={rows()}>
          {(row, r) => (
            <>
              <text x={2} y={TOP + ROW * r() + 20}>
                {row.label}
              </text>
              <For each={row.ranges}>
                {([from, to], n) => {
                  const x1 = LEFT + COL * (from - 1) + 6;
                  const x2 = LEFT + COL * to - 6;
                  const y = TOP + ROW * r() + 15;
                  const seed = r() * 17 + n() * 7 + from;
                  return (
                    <g stroke={row.color} fill="none" stroke-linecap="round">
                      {/* two uneven strokes, like a crayon gone over twice */}
                      <path d={scribble(x1, y - 2, x2, y - 3, seed)} stroke-width="9" />
                      <path d={scribble(x1 + 2, y + 4, x2 - 1, y + 2, seed + 3)} stroke-width="6" opacity="0.7" />
                    </g>
                  );
                }}
              </For>
            </>
          )}
        </For>
      </svg>
    </Show>
  );
};

export default SowingTimeline;
