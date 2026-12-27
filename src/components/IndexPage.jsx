import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  FolderGit2,
  Layers,
} from "lucide-react";

/**
 * IntroPage
 * First right-hand page shown immediately upon opening the notebook.
 * Introduces the Full Task Area (Frontend + Backend) and lets the user
 * turn directly to the two-page Frontend & Backend Index.
 */
export function IntroPage({
  totalTasks,
  frontendCount,
  backendCount,
  entries = [],
  onGoToIndex,
  onTurnNext,
}) {
  const feEntries = entries.filter((e) => e.section === "frontend");
  const beEntries = entries.filter((e) => e.section === "backend");

  const feTopics =
    feEntries.map((e) => e.tag || e.name).join(", ") ||
    "HTML, CSS, JS, React, SQL";
  const beTopics =
    beEntries.map((e) => e.name).join(", ") || "JavaScript, React JS";

  const feStart = feEntries[0]?.startPage ?? 1;
  const feEnd = feEntries[feEntries.length - 1]?.endPage ?? frontendCount;
  const beStart = beEntries[0]?.startPage ?? frontendCount + 1;
  const beEnd = beEntries[beEntries.length - 1]?.endPage ?? totalTasks;

  return (
    <div className="notebook-paper relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-3.5 pb-5 sm:px-7 sm:pt-4 sm:pb-6">
      <div
        aria-hidden="true"
        className="spine-shadow-right pointer-events-none absolute inset-y-0 left-0 w-10"
      />
      <div
        aria-hidden="true"
        className="notebook-margin-left pointer-events-none absolute top-0 bottom-0 left-9 sm:left-11"
      />

      {/* Top Header */}
      <div className="notebook-paper-top-rule relative z-10 shrink-0 flex items-end justify-between pb-1.5 pl-6 sm:pl-7">
        <div>
          <span className="font-hand-patrick text-[11px] tracking-wider text-[#9f2525] uppercase">
            Full Task Area
          </span>
          <h2 className="font-hand-caveat hand-underline text-2xl font-bold tracking-wide text-[#9f2525] sm:text-3xl">
            Daily Tasks Journal
          </h2>
        </div>
        <span className="font-hand-shadows -rotate-3 text-xs font-semibold text-[#1a3263] sm:text-sm">
          {totalTasks} Tasks
        </span>
      </div>

      {/* Compact Intro Body (fits cleanly without scrollbar) */}
      <div className="relative z-10 my-auto flex min-h-0 flex-col justify-center space-y-2.5 pl-6 pr-1 sm:pl-7">
        <div className="-rotate-[0.4deg] rounded-lg border border-dashed border-[#1a3263]/35 bg-amber-50/60 px-3 py-2 shadow-sm">
          <p className="font-hand-kalam text-[12.5px] leading-snug text-[#1a3263] sm:text-[13.5px]">
            Every page holds a{" "}
            <span className="ink-highlight-yellow font-bold">
              daily assignment
            </span>{" "}
            from my portfolio — click{" "}
            <strong className="text-[#9f2525]">“Click to View Task”</strong>{" "}
            on any page to run that deployed project directly.
          </p>
        </div>

        {/* Dynamic Frontend / Backend Summary Cards */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-[#9f2525]/35 bg-rose-50/55 p-2">
            <div className="flex items-center gap-1.5 text-[#9f2525]">
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span className="font-hand-caveat text-base font-bold sm:text-lg">
                Frontend
              </span>
            </div>
            <p className="font-hand-patrick text-xs text-[#1e2024]">
              {frontendCount} Tasks • Pages {feStart}–{feEnd}
            </p>
            <p className="font-hand-shadows mt-0.5 line-clamp-2 text-[10.5px] leading-tight text-[#575249]">
              {feTopics}
            </p>
          </div>

          <div className="rounded-md border border-[#1a3263]/35 bg-sky-50/50 p-2">
            <div className="flex items-center gap-1.5 text-[#1a3263]">
              <BookOpenCheck className="h-3.5 w-3.5 shrink-0" />
              <span className="font-hand-caveat text-base font-bold sm:text-lg">
                Backend (MERN)
              </span>
            </div>
            <p className="font-hand-patrick text-xs text-[#1e2024]">
              {backendCount} Tasks • Pages {beStart}–{beEnd}
            </p>
            <p className="font-hand-shadows mt-0.5 line-clamp-2 text-[10.5px] leading-tight text-[#575249]">
              {beTopics}
            </p>
          </div>
        </div>

        {/* Call to action: Flip to Index */}
        <div>
          <button
            type="button"
            onClick={onGoToIndex}
            className="font-hand-caveat hand-underline-blue group inline-flex items-center gap-1.5 text-lg font-bold text-[#1a3263] transition hover:text-[#9f2525] focus:outline-none sm:text-xl"
          >
            <span>Turn to Index (Frontend &amp; Backend)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 shrink-0 flex items-center justify-between border-t border-[#1a3263]/15 pl-6 pr-8 pt-1.5 sm:pl-7">
        <span className="font-hand-shadows text-[11px] text-[#575249] sm:text-xs">
          Next page → Left: Frontend | Right: Backend
        </span>
        <span className="font-hand-caveat text-base font-bold text-[#1a3263] sm:text-lg">
          Intro
        </span>
      </div>

      {onTurnNext && (
        <button
          type="button"
          onClick={onTurnNext}
          aria-label="Turn to Index pages"
          title="Turn to Index"
          className="page-corner-trigger absolute right-0 bottom-0 z-20 h-12 w-12 cursor-pointer focus:outline-none"
        >
          <span className="page-corner-right pointer-events-none absolute right-0 bottom-0 block h-6 w-6 rounded-tl-md" />
        </button>
      )}
    </div>
  );
}

/**
 * IndexPage
 * Renders either the Frontend Index (left page, i) or Backend Index (right page, ii)
 * on ruled cream notebook paper with clickable subjects & page ranges.
 */
export default function IndexPage({
  sectionType = "frontend",
  entries,
  tasksStatusMap,
  subjects,
  onSelectSubject,
  side = "left",
  onTurnNext,
  onTurnPrev,
}) {
  const isFrontend = sectionType === "frontend";
  const sectionEntries = entries.filter((e) => e.section === sectionType);

  const navRef = useRef(null);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [expandedSubjectId, setExpandedSubjectId] = useState(null);

  const checkScroll = useCallback(() => {
    const el = navRef.current;
    if (!el) return;
    const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
    setCanScrollDown(remaining > 6);
  }, []);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const raf = window.requestAnimationFrame(checkScroll);
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(checkScroll);
      ro.observe(el);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      ro?.disconnect();
    };
  }, [checkScroll, sectionEntries.length, expandedSubjectId]);

  const handleScrollDownHint = () => {
    const el = navRef.current;
    if (!el) return;
    el.scrollBy({ top: 140, behavior: "smooth" });
  };

  const formatRange = (start, end) =>
    start === end ? `${start}` : `${start}–${end}`;

  const sectionStart = sectionEntries[0]?.startPage ?? 0;
  const sectionEnd =
    sectionEntries[sectionEntries.length - 1]?.endPage ?? 0;

  return (
    <div className="notebook-paper relative flex h-full w-full flex-col overflow-hidden px-5 pt-4 pb-6 sm:px-8 sm:pt-5 sm:pb-7">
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

      {/* Top ruled double header */}
      <div className="notebook-paper-top-rule relative z-10 flex items-end justify-between pb-1.5 pl-6 sm:pl-8">
        <div>
          <span className="font-hand-patrick text-xs tracking-wider text-[#575249] uppercase">
            {isFrontend ? "Index • Section 01" : "Index • Section 02"}
          </span>
          <h2
            className={`font-hand-caveat hand-underline text-2xl font-bold tracking-wide sm:text-3xl ${
              isFrontend ? "text-[#9f2525]" : "text-[#1a3263]"
            }`}
          >
            {isFrontend ? "Frontend Topics" : "Backend (MERN)"}
          </h2>
        </div>
        <span className="font-hand-shadows -rotate-2 text-xs font-semibold text-[#1a3263] sm:text-sm">
          Pages {formatRange(sectionStart, sectionEnd)}
        </span>
      </div>

      {/* Column headers */}
      <div className="relative z-10 mt-2.5 flex items-center justify-between pl-6 pr-2 text-xs font-semibold tracking-wider text-[#9f2525]/85 uppercase sm:pl-8">
        <span className="font-hand-patrick text-sm">Topic</span>
        <span className="font-hand-patrick text-sm">Page Range</span>
      </div>

      {/* Topic List with Scroll Cue */}
      <div className="relative z-10 mt-1.5 flex min-h-0 flex-1 flex-col">
        <nav
          ref={navRef}
          aria-label={isFrontend ? "Frontend Index" : "Backend Index"}
          className="flex-1 space-y-1 overflow-y-auto pl-6 pr-1 pb-2 notebook-scroll sm:pl-8"
        >
          {sectionEntries.map((entry, idx) => {
            const subject = subjects.find((s) => s.id === entry.id);
            const subjectTasks = subject?.tasks || [];
            const completed = subjectTasks.filter(
              (t) => (tasksStatusMap[t.id] ?? t.status) === "Completed"
            ).length;
            const isExpanded = expandedSubjectId === entry.id;
            const tilt = idx % 2 === 0 ? "-0.3deg" : "0.3deg";

            return (
              <div key={entry.id}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedSubjectId((prev) =>
                      prev === entry.id ? null : entry.id
                    )
                  }
                  style={{ transform: `rotate(${tilt})` }}
                  className={`group flex w-full items-baseline gap-2 rounded px-1.5 py-0.5 text-left transition-all duration-150 focus:outline-none sm:py-1 ${
                    isExpanded
                      ? "bg-amber-200/55"
                      : "hover:bg-amber-200/45 focus:bg-amber-200/45"
                  }`}
                >
                  <span className="font-hand-shadows w-5 shrink-0 text-xs text-[#9f2525]/80">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>

                  <span className="font-hand-kalam shrink-0 text-base font-semibold text-[#1a3263] transition-colors group-hover:text-[#9f2525] sm:text-lg">
                    {entry.name}
                  </span>

                  <span className="font-hand-patrick hidden shrink-0 text-xs text-[#575249]/85 sm:inline">
                    ({completed}/{entry.taskCount})
                  </span>

                  {/* Dotted leader connecting subject name to page range */}
                  <span
                    aria-hidden="true"
                    className="mx-1 flex-1 border-b-2 border-dotted border-[#1a3263]/35"
                  />

                  <span className="font-hand-caveat shrink-0 text-lg font-bold text-[#1e2024] sm:text-xl">
                    {formatRange(entry.startPage, entry.endPage)}
                  </span>

                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-[#9f2525] transition-transform duration-200 ${
                      isExpanded ? "rotate-180 opacity-100" : "opacity-65 group-hover:opacity-100"
                    }`}
                  />
                </button>

                {/* Expanded Day List under Selected Topic */}
                <AnimatePresence initial={false}>
                  {isExpanded && subjectTasks.length > 0 && (
                    <motion.div
                      key={`${entry.id}-days`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 mb-2 ml-4 space-y-0.5 border-l-2 border-dashed border-[#9f2525]/35 pl-2.5 sm:ml-6">
                        {subjectTasks.map((task) => (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => onSelectSubject(task.page)}
                            className="group/day flex w-full items-baseline gap-1.5 rounded px-1.5 py-0.5 text-left transition hover:bg-amber-200/50 focus:bg-amber-200/50 focus:outline-none"
                          >
                            <span className="font-hand-kalam shrink-0 text-xs font-bold text-[#9f2525]">
                              {task.dayLabel}
                            </span>

                            <span className="font-hand-patrick min-w-0 truncate text-xs text-[#1a3263] group-hover/day:text-[#9f2525] sm:text-[13px]">
                              — {task.title}
                            </span>

                            <span
                              aria-hidden="true"
                              className="mx-1 hidden flex-1 border-b border-dotted border-[#1a3263]/25 sm:block"
                            />

                            <span className="font-hand-caveat ml-auto shrink-0 text-sm font-bold text-[#1e2024]">
                              p.{task.page}
                            </span>

                            <ArrowRight className="h-3 w-3 shrink-0 text-[#9f2525] opacity-0 transition-all group-hover/day:translate-x-0.5 group-hover/day:opacity-100" />
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Dynamic Backend modules summary on the right Index page */}
          {!isFrontend && (() => {
            const activeNames = sectionEntries.map((e) =>
              e.name.toLowerCase()
            );
            const upcoming = ["Node.js", "Express.js", "MongoDB"].filter(
              (m) => !activeNames.some((n) => n.includes(m.split(".")[0].toLowerCase()))
            );
            return (
              <div className="mt-4 space-y-2.5 pt-2">
                <div className="-rotate-[0.6deg] rounded-md border border-dashed border-[#1a3263]/35 bg-amber-50/60 p-3">
                  <p className="font-hand-caveat text-xl font-bold text-[#9f2525]">
                    Active &amp; Upcoming Modules
                  </p>
                  <p className="font-hand-patrick mt-1 text-sm leading-relaxed text-[#1a3263]">
                    Active:{" "}
                    <strong>
                      {sectionEntries
                        .map(
                          (e) =>
                            `${e.name} (Pages ${formatRange(e.startPage, e.endPage)})`
                        )
                        .join(" • ")}
                    </strong>
                    .
                    {upcoming.length > 0 && (
                      <>
                        {" "}
                        Upcoming ({upcoming.join(", ")}) will appear here once
                        added.
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {sectionEntries.map((entry) => (
                    <a
                      key={`${entry.id}-repo`}
                      href={entry.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-hand-patrick inline-flex items-center gap-1 rounded border border-[#1a3263]/30 bg-amber-50/70 px-2.5 py-1 text-xs font-semibold text-[#1a3263] transition hover:border-[#9f2525] hover:text-[#9f2525]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>{entry.name} Repo</span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })()}
        </nav>

        {/* Bottom fade + handwritten scroll-down note when more topics lie below */}
        {canScrollDown && (
          <div className="pointer-events-none absolute right-0 bottom-0 left-6 flex flex-col items-center justify-end bg-gradient-to-t from-[#faf1d6] via-[#faf1d6]/90 to-transparent pt-6 pb-1 sm:left-8">
            <button
              type="button"
              onClick={handleScrollDownHint}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#9f2525]/45 bg-amber-100/95 px-3 py-0.5 text-xs font-semibold text-[#9f2525] shadow-sm transition hover:bg-amber-200 focus:outline-none"
            >
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
              <span className="font-hand-patrick text-sm">
                Scroll down for more topics
              </span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </button>
          </div>
        )}
      </div>

      {/* Handwritten footer & Page Number */}
      <div className="relative z-10 mt-1.5 flex items-center justify-between pl-6 pr-7 pt-1.5 sm:pl-8">
        <span className="font-hand-shadows text-xs text-[#575249]">
          Click a topic to view days, then click a day to flip
        </span>
        <span
          className={`font-hand-caveat text-xl font-bold text-[#1a3263] ${
            side === "left" ? "order-first mr-3" : ""
          }`}
        >
          {isFrontend ? "i" : "ii"}
        </span>
      </div>

      {/* Corner curl triggers */}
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
    </div>
  );
}
