import type { ContributionCalendar } from "@/lib/github/types"

const CELL = 11
const GAP = 3
const STEP = CELL + GAP

/** Brand-alpha fill per contribution level. */
const LEVEL_OPACITY = [0, 0.25, 0.45, 0.7, 1] as const

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/** Static SVG contribution heatmap — zero client JS. */
export function ContributionGraph({
  calendar,
}: {
  calendar: ContributionCalendar
}) {
  const width = calendar.weeks.length * STEP
  const height = 7 * STEP + 20

  // Month label at the first week whose first day enters a new month.
  const labels: Array<{ x: number; text: string }> = []
  let lastMonth = -1
  calendar.weeks.forEach((week, index) => {
    const first = week.days[0]
    if (!first) return
    const month = new Date(first.date).getMonth()
    if (month !== lastMonth) {
      labels.push({ x: index * STEP, text: MONTHS[month] ?? "" })
      lastMonth = month
    }
  })

  return (
    <div
      className="overflow-x-auto"
      tabIndex={0}
      role="figure"
      aria-label={`${calendar.total.toLocaleString("en-US")} contributions in the last year`}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="block"
      >
        {labels.map((label) => (
          <text
            key={`${label.text}-${label.x}`}
            x={label.x}
            y={12}
            className="fill-muted-foreground font-mono text-[9px]"
          >
            {label.text}
          </text>
        ))}
        {calendar.weeks.map((week, weekIndex) =>
          week.days.map((day, dayIndex) => (
            <rect
              key={day.date}
              x={weekIndex * STEP}
              y={dayIndex * STEP + 20}
              width={CELL}
              height={CELL}
              rx={2}
              fill={day.level === 0 ? "var(--secondary)" : "var(--brand)"}
              fillOpacity={day.level === 0 ? 1 : LEVEL_OPACITY[day.level]}
            >
              <title>{`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}</title>
            </rect>
          ))
        )}
      </svg>
    </div>
  )
}
