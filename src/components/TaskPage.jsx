import {
  CheckCircle2,
  Clock,
  CircleDot,
  ExternalLink,
  Code2,
} from "lucide-react";

const STATUS_STYLES = {
  Completed: {
    ring: "border-emerald-700/70 text-emerald-900 bg-emerald-100/60",
    Icon: CheckCircle2,
  },
  "In Progress": {
    ring: "border-amber-700/70 text-amber-900 bg-amber-100/70",
    Icon: Clock,
  },
  Pending: {
    ring: "border-[#9f2525]/70 text-[#9f2525] bg-rose-50/60",
    Icon: CircleDot,
  },
};

/**
 * PrefacePage
 * Left-hand page (iii) facing Page 1 once you flip past the Frontend & Backend Index.
 */
export function PrefacePage({
  totalTasks,
  completedTasks,
  frontendRange = "1–57",
  backendRange = "58–74",
  onTurnPrev,
}) {
  const pct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="notebook-paper relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-4 pb-6 sm:px-8 sm:pt-6 sm:pb-7">
      <div
        aria-hidden="true"
        className="spine-shadow-left pointer-events-none absolute inset-y-0 right-0 w-10"
      />
      <div
        aria-hidden="true"
        className="notebook-margin-left pointer-events-none absolute top-0 bottom-0 left-9 sm:left-12"
      />

      <div className="notebook-paper-top-rule relative z-10 shrink-0 pb-2 pl-6 sm:pl-8">
        <h3 className="font-hand-caveat text-2xl font-bold text-[#9f2525] sm:text-3xl">
          Study Journal Notes
        </h3>
      </div>

      <div className="relative z-10 my-2 flex min-h-0 flex-1 flex-col justify-center space-y-3 overflow-y-auto pl-6 pr-2 notebook-scroll sm:pl-8">
        <div className="-rotate-1 rounded border border-dashed border-[#1a3263]/35 bg-amber-50/45 p-4">
          <p className="font-hand-kalam text-base leading-relaxed text-[#1a3263] sm:text-lg">
            “Consistency beats intensity. Every Frontend &amp; MERN Backend
            task here links straight to its deployed project and GitHub code.”
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-hand-patrick text-base text-[#1e2024]">
              Logged Portfolio Tasks
            </span>
            <span className="font-hand-caveat text-xl font-bold text-[#9f2525]">
              {completedTasks} / {totalTasks} ({pct}%)
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full border border-[#1a3263]/30 bg-amber-100/70 p-0.5">
            <div
              className="h-full rounded-full bg-[#1a3263]/75 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 pt-1">
          <h4 className="font-hand-caveat text-xl font-bold text-[#9f2525]">
            How This Notebook Works
          </h4>
          <ul className="font-hand-patrick space-y-1 text-sm text-[#1a3263] sm:text-base">
            <li>• Pages {frontendRange}: Frontend tasks</li>
            <li>• Pages {backendRange}: Backend MERN tasks</li>
            <li>• Click “Click to View Task →” to run the live task file</li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pl-6 pr-2 sm:pl-8">
        <span className="font-hand-caveat text-xl font-bold text-[#1a3263]">
          iii
        </span>
        <span className="font-hand-shadows text-xs text-[#575249]">
          Begin Page 1 on the right →
        </span>
      </div>

      {onTurnPrev && (
        <button
          type="button"
          onClick={onTurnPrev}
          aria-label="Turn to previous page"
          title="Previous Page"
          className="page-corner-trigger absolute bottom-0 left-0 z-20 h-12 w-12 cursor-pointer focus:outline-none"
        >
          <span className="page-corner-left pointer-events-none absolute bottom-0 left-0 block h-6 w-6 rounded-tr-md" />
        </button>
      )}
    </div>
  );
}

/**
 * TaskPage
 * Renders a physical ruled notebook page for a single portfolio task.
 * Clicking "Click to View Task" opens/runs the user's deployed task file directly.
 */
export default function TaskPage({
  pageData,
  taskStatus,
  side = "right",
  onViewTask,
  onTurnNext,
  onTurnPrev,
}) {
  if (!pageData) return null;

  if (pageData.kind === "blank" || pageData.kind === "endnotes") {
    return (
      <div className="notebook-paper relative flex h-full w-full flex-col justify-between overflow-hidden px-6 pt-6 pb-8">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 ${
            side === "right"
              ? "spine-shadow-right left-0 w-10"
              : "spine-shadow-left right-0 w-10"
          }`}
        />
        <div
          aria-hidden="true"
          className="notebook-margin-left pointer-events-none absolute top-0 bottom-0 left-10 sm:left-12"
        />
        <div className="relative z-10 my-auto pl-8 text-center">
          <p className="font-hand-caveat text-2xl text-[#575249]/80">
            Upcoming Backend Modules &amp; Notes
          </p>
          <p className="font-hand-shadows mt-2 text-sm text-[#575249]/65">
            (Node.js, Express.js &amp; MongoDB pages will appear here as added)
          </p>
        </div>
        <div className="relative z-10 flex justify-end pr-2">
          <span className="font-hand-caveat text-xl font-bold text-[#1a3263]">
            {pageData.pageNumber}
          </span>
        </div>
      </div>
    );
  }

  const { task } = pageData;
  const currentStatus = taskStatus || task.status;
  const statusStyle = STATUS_STYLES[currentStatus] || STATUS_STYLES.Pending;
  const StatusIcon = statusStyle.Icon;

  const dayFormatted =
    task.dayLabel || `Day ${String(task.day).padStart(2, "0")}`;

  return (
    <article className="notebook-paper relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-4 pb-6 sm:px-8 sm:pt-5 sm:pb-7">
      {/* Spine gutter shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 ${
          side === "right"
            ? "spine-shadow-right left-0 w-10"
            : "spine-shadow-left right-0 w-10"
        }`}
      />

      {/* Red vertical margin line */}
      <div
        aria-hidden="true"
        className="notebook-margin-left pointer-events-none absolute top-0 bottom-0 left-9 sm:left-12"
      />

      {/* Top Margin Heading: Day XX – Subject */}
      <header className="notebook-paper-top-rule relative z-10 flex flex-wrap items-baseline justify-between gap-2 pb-2 pl-6 sm:pl-8">
        <h2
          className="font-hand-caveat hand-underline text-xl font-bold tracking-wide text-[#9f2525] sm:text-2xl"
          style={{ transform: "rotate(-0.4deg)" }}
        >
          {dayFormatted} – {task.subjectName}
        </h2>

        <span className="font-hand-shadows rotate-1 text-xs tracking-wide text-[#575249]">
          {task.sectionLabel} • Page {task.page}
        </span>
      </header>

      {/* Main Handwritten Content */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-y-auto pl-6 pr-1 notebook-scroll sm:pl-8">
        <div className="space-y-2.5 pt-1">
          {/* Topic */}
          <div style={{ transform: "rotate(0.25deg)" }}>
            <span className="font-hand-patrick text-xs tracking-wider text-[#9f2525] uppercase sm:text-sm">
              Topic:
            </span>
            <h3 className="font-hand-kalam mt-0.5 text-lg leading-snug font-bold text-[#1a3263] sm:text-xl">
              <span className="ink-highlight-yellow">{task.title}</span>
            </h3>
          </div>

          {/* Task Description */}
          <div style={{ transform: "rotate(-0.2deg)" }}>
            <span className="font-hand-patrick text-xs tracking-wider text-[#9f2525] uppercase sm:text-sm">
              Task Description:
            </span>
            <p className="font-hand-handlee mt-1 text-[14px] leading-[1.8] text-[#1a3263] sm:text-[16px]">
              {task.description}
            </p>
          </div>

          {/* Margin Note */}
          {task.marginNote && (
            <div className="flex items-center gap-1.5 rotate-1 pl-1 pt-0.5">
              <svg
                width="20"
                height="13"
                viewBox="0 0 24 14"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#9f2525]"
              >
                <path
                  d="M2 10 Q 10 2, 21 7 M16 3 L21 7 L16 11"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-hand-shadows text-sm text-[#9f2525]">
                Note: {task.marginNote}
              </span>
            </div>
          )}
        </div>

        {/* Metadata Block */}
        <div className="mt-auto space-y-2 border-t border-dashed border-[#1a3263]/20 pt-2">
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs sm:text-sm">
            <div className="font-hand-patrick text-[#1e2024]">
              <span className="text-[#9f2525]">Task Type:</span>{" "}
              <span className="font-semibold">{task.taskType}</span>
            </div>
            <div className="font-hand-patrick text-[#1e2024]">
              <span className="text-[#9f2525]">Difficulty:</span>{" "}
              <span className="font-semibold">{task.difficulty}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-hand-patrick flex items-center gap-1.5 text-xs sm:text-sm">
              <span className="text-[#9f2525]">Status:</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${statusStyle.ring}`}
                style={{ transform: "rotate(-1deg)" }}
              >
                <StatusIcon className="h-3 w-3" />
                {currentStatus}
              </span>
            </div>

            {task.sourceUrl && (
              <a
                href={task.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-hand-patrick inline-flex items-center gap-1 rounded border border-[#1e2024]/25 bg-amber-50/65 px-2.5 py-0.5 text-xs font-semibold text-[#1e2024] transition hover:border-[#9f2525] hover:text-[#9f2525]"
              >
                <Code2 className="h-3 w-3" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Action: Click to View Task opens the live running task overlay on the same page */}
      <footer className="relative z-10 mt-1.5 flex items-center justify-between border-t border-[#1a3263]/15 pl-6 pr-7 pt-2 sm:pl-8">
        <button
          type="button"
          onClick={() => onViewTask?.(task)}
          className="font-hand-caveat hand-underline-blue group inline-flex cursor-pointer items-center gap-1.5 text-xl font-bold text-[#1a3263] transition hover:text-[#9f2525] focus:outline-none sm:text-2xl"
        >
          <span>Click to View Task</span>
          <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <span
          className={`font-hand-caveat text-xl font-bold text-[#1a3263] ${
            side === "left" ? "order-first mr-3" : ""
          }`}
        >
          {task.page}
        </span>
      </footer>

      {/* Page corner curl triggers */}
      {side === "right" && onTurnNext && (
        <button
          type="button"
          onClick={onTurnNext}
          aria-label="Turn to next page"
          title="Next Page"
          className="page-corner-trigger absolute right-0 bottom-0 z-20 h-12 w-12 cursor-pointer focus:outline-none"
        >
          <span className="page-corner-right pointer-events-none absolute right-0 bottom-0 block h-6 w-6 rounded-tl-md" />
        </button>
      )}

      {side === "left" && onTurnPrev && (
        <button
          type="button"
          onClick={onTurnPrev}
          aria-label="Turn to previous page"
          title="Previous Page"
          className="page-corner-trigger absolute bottom-0 left-0 z-20 h-12 w-12 cursor-pointer focus:outline-none"
        >
          <span className="page-corner-left pointer-events-none absolute bottom-0 left-0 block h-6 w-6 rounded-tr-md" />
        </button>
      )}
    </article>
  );
}
