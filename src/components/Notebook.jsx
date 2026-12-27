import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import IndexPage, { IntroPage } from "./IndexPage";
import TaskPage, { PrefacePage } from "./TaskPage";
import PageFlip from "./PageFlip";
import NavigationControls from "./NavigationControls";
import TaskPreviewOverlay from "./TaskPreviewOverlay";
import { getSpreadForPage } from "../data/taskData";

/**
 * InsideFrontCover
 * Left-hand endpaper revealed when the notebook opens to the Intro Page.
 */
function InsideFrontCover({ completedTasks, totalTasks }) {
  return (
    <div className="endpaper-surface relative flex h-full w-full flex-col justify-between overflow-hidden px-6 py-7">
      <div
        aria-hidden="true"
        className="spine-shadow-left pointer-events-none absolute inset-y-0 right-0 w-10"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-amber-950/20 pb-2">
        <span className="font-embossed text-[10px] tracking-[0.25em] text-amber-950/65 uppercase">
          Ex Libris
        </span>
        <span className="font-hand-shadows text-xs text-amber-950/70">
          Personal Edition
        </span>
      </div>

      {/* Bookplate label pasted onto inside cover */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[260px] -rotate-1 rounded-md border-2 border-double border-amber-900/45 bg-[#faf1d6]/90 p-5 text-center shadow-md">
        <p className="font-embossed text-[10px] tracking-[0.25em] text-amber-900/75 uppercase">
          Learning Journal
        </p>
        <h3 className="font-hand-caveat mt-1 text-2xl font-bold text-[#1a3263]">
          Daily Task Notebook
        </h3>
        <div className="mx-auto my-2.5 h-[1px] w-20 bg-amber-900/30" />
        <p className="font-hand-patrick text-sm text-[#575249]">
          Frontend &amp; MERN Backend Tasks
        </p>
        <p className="font-hand-shadows mt-2 text-xs text-[#9f2525]">
          {completedTasks} of {totalTasks} tasks logged
        </p>
      </div>

      <div className="relative z-10 text-center">
        <span className="font-hand-patrick text-xs text-amber-950/65">
          Turn the Intro page to see Frontend &amp; Backend Index →
        </span>
      </div>
    </div>
  );
}

/**
 * InsideBackCover
 * Right-hand endpaper when flipped all the way to the end of the book.
 */
function InsideBackCover() {
  return (
    <div className="endpaper-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 py-8 text-center">
      <div
        aria-hidden="true"
        className="spine-shadow-right pointer-events-none absolute inset-y-0 left-0 w-10"
      />
      <div className="relative z-10 max-w-[270px] -rotate-1 rounded-md border-2 border-dashed border-amber-900/35 bg-[#faf1d6]/80 p-5 shadow-sm">
        <p className="font-hand-caveat text-3xl font-bold text-[#9f2525]">
          More Tasks Coming Soon...
        </p>
        <div className="mx-auto my-2.5 h-[1px] w-20 bg-amber-900/25" />
        <p className="font-hand-patrick text-sm leading-relaxed text-[#1a3263]">
          Upcoming Node.js, Express.js, MongoDB &amp; Full-Stack tasks will be
          added here!
        </p>
        <p className="font-hand-shadows mt-3 text-xs text-amber-950/65">
          End of Volume I — To be continued
        </p>
      </div>
    </div>
  );
}

/**
 * Notebook
 * Physical open book container supporting:
 * - Spread 0: Inside Cover (L) + Full Task Area Intro (R)
 * - Spread 1: Frontend Index (L) + Backend Index (R)
 * - Spreads 2..39: All 74 task pages (1..74)
 * - Mobile single-page view: 0=Intro, 1=Frontend Index, 2=Backend Index, 3..76=Pages 1..74
 */
export default function Notebook({
  subjects,
  indexEntries,
  sheets,
  totalTaskPages,
  tasksStatusMap,
  totalTasks,
  completedTasks,
  currentPageAnchor,
  onAnchorChange,
  onCloseNotebook,
  playSound,
  isMuted,
  onToggleMute,
}) {
  const [isSinglePage, setIsSinglePage] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false
  );

  // Mobile has Intro(0), FE Index(1), BE Index(2), plus pages 1..74 -> maxIndex = totalTaskPages + 2
  // Desktop needs an extra final spread (sheets.length) when the last task page is even (on the left)
  const maxIndex = isSinglePage
    ? totalTaskPages + 2
    : totalTaskPages % 2 === 0
      ? sheets.length
      : sheets.length - 1;

  const [currentViewIndex, setCurrentViewIndex] = useState(() =>
    Math.min(maxIndex, getSpreadForPage(currentPageAnchor, isSinglePage))
  );

  // Sync responsive layout mode cleanly inside event listener
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = (e) => {
      const nextSingle = e.matches;
      const nextMax = nextSingle
        ? totalTaskPages + 2
        : totalTaskPages % 2 === 0
          ? sheets.length
          : sheets.length - 1;
      setIsSinglePage(nextSingle);
      setFlipState(null);
      setCurrentViewIndex(
        Math.min(nextMax, getSpreadForPage(currentPageAnchor, nextSingle))
      );
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [currentPageAnchor, sheets.length, totalTaskPages]);

  const [flipState, setFlipState] = useState(null);
  const [activeOverlayTask, setActiveOverlayTask] = useState(null);
  const flipStateRef = useRef(null);
  flipStateRef.current = flipState;

  const stepCounterRef = useRef(0);
  const touchStartRef = useRef(null);

  const frontendCount = useMemo(
    () =>
      subjects
        .filter((s) => s.section === "frontend")
        .reduce((sum, s) => sum + s.tasks.length, 0),
    [subjects]
  );
  const backendCount = totalTasks - frontendCount;

  // Build page data lookup for single-page mode:
  // 0 = Intro, 1 = Frontend Index, 2 = Backend Index, 3..76 = Pages 1..74
  const singlePageMap = useMemo(() => {
    const map = new Map();
    map.set(0, sheets[0]?.front); // Intro
    map.set(1, sheets[0]?.back); // Frontend Index
    map.set(2, sheets[1]?.front); // Backend Index
    for (let s = 2; s < sheets.length; s++) {
      const sheet = sheets[s];
      if (sheet.front?.pageNumber) {
        map.set(sheet.front.pageNumber + 2, sheet.front);
      }
      if (sheet.back?.pageNumber && sheet.back.kind === "task") {
        map.set(sheet.back.pageNumber + 2, sheet.back);
      }
    }
    return map;
  }, [sheets]);

  const getSpreadPages = useCallback(
    (spreadIdx) => {
      const left =
        spreadIdx === 0
          ? { kind: "inside-front-cover" }
          : sheets[spreadIdx - 1]?.back || { kind: "blank", pageNumber: "" };
      const right =
        sheets[spreadIdx]?.front || { kind: "inside-back-cover" };
      return { left, right };
    },
    [sheets]
  );

  // Update parent's page anchor when settled
  const commitAnchorForIndex = useCallback(
    (idx, singleMode) => {
      if (singleMode) {
        if (idx === 0) onAnchorChange(0);
        else if (idx === 1) onAnchorChange(-1);
        else if (idx === 2) onAnchorChange(-2);
        else onAnchorChange(idx - 2);
        return;
      }
      if (idx === 0) {
        onAnchorChange(0);
        return;
      }
      if (idx === 1) {
        onAnchorChange(-1);
        return;
      }
      const { left, right } = getSpreadPages(idx);
      const anchor =
        right?.pageNumber || left?.pageNumber || Math.max(1, (idx - 1) * 2 - 1);
      onAnchorChange(anchor);
    },
    [getSpreadPages, onAnchorChange]
  );

  const startFlip = useCallback(
    (targetIndex) => {
      const clamped = Math.max(0, Math.min(maxIndex, targetIndex));
      const activeFlip = flipStateRef.current;
      const baseIndex = activeFlip ? activeFlip.toIndex : currentViewIndex;

      if (clamped === baseIndex && !activeFlip) return;
      if (clamped === currentViewIndex && activeFlip) {
        setFlipState(null);
        return;
      }

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const direction = clamped > baseIndex ? "forward" : "backward";

      if (prefersReducedMotion) {
        setFlipState(null);
        setCurrentViewIndex(clamped);
        commitAnchorForIndex(clamped, isSinglePage);
        playSound(direction);
        return;
      }

      // If user clicks again mid-flip, start cleanly from the current visible destination
      if (activeFlip) {
        setCurrentViewIndex(baseIndex);
      }

      const distance = Math.abs(clamped - baseIndex);

      if (distance <= 1) {
        stepCounterRef.current += 1;
        playSound(direction, 1);
        setFlipState({
          stepId: stepCounterRef.current,
          fromIndex: baseIndex,
          toIndex: clamped,
          direction,
          durationMs: 360,
          queue: [],
        });
        return;
      }

      // Smooth 3-step rapid physical riffle cascade for Index jumps (never stalls!)
      const stepCount = Math.min(3, distance);
      const steps = [];
      for (let i = 1; i <= stepCount; i++) {
        const ratio = i / stepCount;
        const stepIdx =
          direction === "forward"
            ? Math.round(baseIndex + distance * ratio)
            : Math.round(baseIndex - distance * ratio);
        if (
          stepIdx !== baseIndex &&
          (steps.length === 0 || steps[steps.length - 1] !== stepIdx)
        ) {
          steps.push(stepIdx);
        }
      }
      if (steps[steps.length - 1] !== clamped) {
        steps[steps.length - 1] = clamped;
      }

      const [firstTarget, ...restQueue] = steps;
      stepCounterRef.current += 1;
      playSound(direction, 0.85);
      setFlipState({
        stepId: stepCounterRef.current,
        fromIndex: baseIndex,
        toIndex: firstTarget,
        direction,
        durationMs: restQueue.length > 0 ? 150 : 320,
        queue: restQueue,
      });
    },
    [
      commitAnchorForIndex,
      currentViewIndex,
      isSinglePage,
      maxIndex,
      playSound,
    ]
  );

  // Clean step-completion handler outside any React setState updater!
  const handleFlipComplete = useCallback(() => {
    const prev = flipStateRef.current;
    if (!prev) return;

    const settledIndex = prev.toIndex;
    setCurrentViewIndex(settledIndex);

    if (prev.queue.length > 0) {
      const [nextTarget, ...rest] = prev.queue;
      const dir = nextTarget > settledIndex ? "forward" : "backward";
      stepCounterRef.current += 1;
      playSound(dir, rest.length > 0 ? 0.72 : 1);
      setFlipState({
        stepId: stepCounterRef.current,
        fromIndex: settledIndex,
        toIndex: nextTarget,
        direction: dir,
        durationMs: rest.length > 0 ? 150 : 280,
        queue: rest,
      });
      return;
    }

    setFlipState(null);
    commitAnchorForIndex(settledIndex, isSinglePage);
  }, [commitAnchorForIndex, isSinglePage, playSound]);

  const handlePrev = useCallback(() => {
    const base = flipStateRef.current
      ? flipStateRef.current.toIndex
      : currentViewIndex;
    if (base > 0) startFlip(base - 1);
  }, [currentViewIndex, startFlip]);

  const handleNext = useCallback(() => {
    const base = flipStateRef.current
      ? flipStateRef.current.toIndex
      : currentViewIndex;
    if (base < maxIndex) startFlip(base + 1);
  }, [currentViewIndex, maxIndex, startFlip]);

  const handleSelectSubject = useCallback(
    (startPage) => {
      const targetIndex = getSpreadForPage(startPage, isSinglePage);
      startFlip(targetIndex);
    },
    [isSinglePage, startFlip]
  );

  const handleGoToIndex = useCallback(() => {
    // Spread 1 shows Frontend (L) & Backend (R) on desktop; View 1 is Frontend Index on mobile
    startFlip(1);
  }, [startFlip]);

  // Keyboard navigation (Left / Right arrow keys when overlay is closed)
  useEffect(() => {
    if (activeOverlayTask) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeOverlayTask, handleNext, handlePrev]);

  // Mobile touch swipe detection
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const renderPageSlot = (pageData, side, interactive = true) => {
    if (!pageData || pageData.kind === "inside-front-cover") {
      return (
        <InsideFrontCover
          completedTasks={completedTasks}
          totalTasks={totalTasks}
        />
      );
    }
    if (pageData.kind === "inside-back-cover") {
      return <InsideBackCover />;
    }
    if (pageData.kind === "intro") {
      return (
        <IntroPage
          totalTasks={totalTasks}
          frontendCount={frontendCount}
          backendCount={backendCount}
          entries={indexEntries}
          onGoToIndex={interactive ? handleGoToIndex : () => {}}
          onTurnNext={
            interactive && currentViewIndex < maxIndex ? handleNext : undefined
          }
        />
      );
    }
    if (pageData.kind === "index-frontend" || pageData.kind === "index-backend") {
      const sectionType =
        pageData.kind === "index-frontend" ? "frontend" : "backend";
      return (
        <IndexPage
          sectionType={sectionType}
          entries={indexEntries}
          subjects={subjects}
          tasksStatusMap={tasksStatusMap}
          onSelectSubject={interactive ? handleSelectSubject : () => {}}
          side={side}
          onTurnNext={
            interactive &&
            (isSinglePage || side === "right") &&
            currentViewIndex < maxIndex
              ? handleNext
              : undefined
          }
          onTurnPrev={
            interactive &&
            (isSinglePage || side === "left") &&
            currentViewIndex > 0
              ? handlePrev
              : undefined
          }
        />
      );
    }
    if (pageData.kind === "preface") {
      const fe = indexEntries.filter((e) => e.section === "frontend");
      const be = indexEntries.filter((e) => e.section === "backend");
      const frontendRange = fe.length
        ? `${fe[0].startPage}–${fe[fe.length - 1].endPage}`
        : "—";
      const backendRange = be.length
        ? `${be[0].startPage}–${be[be.length - 1].endPage}`
        : "—";
      return (
        <PrefacePage
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          frontendRange={frontendRange}
          backendRange={backendRange}
          onTurnPrev={
            interactive && currentViewIndex > 0 ? handlePrev : undefined
          }
        />
      );
    }
    return (
      <TaskPage
        pageData={pageData}
        taskStatus={
          pageData.task ? tasksStatusMap[pageData.task.id] : undefined
        }
        side={side}
        onViewTask={interactive ? setActiveOverlayTask : undefined}
        onTurnNext={
          interactive &&
          (isSinglePage || side === "right") &&
          currentViewIndex < maxIndex
            ? handleNext
            : undefined
        }
        onTurnPrev={
          interactive &&
          (isSinglePage || side === "left") &&
          currentViewIndex > 0
            ? handlePrev
            : undefined
        }
      />
    );
  };

  let stationaryLeft = null;
  let stationaryRight = null;
  let stationarySingle = null;
  let flipFront = null;
  let flipBack = null;

  if (isSinglePage) {
    if (!flipState) {
      stationarySingle = singlePageMap.get(currentViewIndex);
    } else if (flipState.direction === "forward") {
      stationarySingle = singlePageMap.get(flipState.toIndex);
      flipFront = singlePageMap.get(flipState.fromIndex);
    } else {
      stationarySingle = singlePageMap.get(flipState.fromIndex);
      flipFront = singlePageMap.get(flipState.toIndex);
    }
  } else {
    if (!flipState) {
      const spread = getSpreadPages(currentViewIndex);
      stationaryLeft = spread.left;
      stationaryRight = spread.right;
    } else if (flipState.direction === "forward") {
      const fromSpread = getSpreadPages(flipState.fromIndex);
      const toSpread = getSpreadPages(flipState.toIndex);
      stationaryLeft = fromSpread.left;
      stationaryRight = toSpread.right;
      flipFront = fromSpread.right;
      flipBack = toSpread.left;
    } else {
      const fromSpread = getSpreadPages(flipState.fromIndex);
      const toSpread = getSpreadPages(flipState.toIndex);
      stationaryLeft = toSpread.left;
      stationaryRight = fromSpread.right;
      flipBack = fromSpread.left;
      flipFront = toSpread.right;
    }
  }

  const pageLabel = useMemo(() => {
    if (isSinglePage) {
      if (currentViewIndex === 0) return `Intro • ${totalTaskPages}p`;
      if (currentViewIndex === 1) return "Index: Frontend";
      if (currentViewIndex === 2) return "Index: Backend";
      return `Page ${currentViewIndex - 2} / ${totalTaskPages}`;
    }
    if (currentViewIndex === 0) return `Intro • ${totalTaskPages}p`;
    if (currentViewIndex === 1) return "Index: FE | BE";
    const { left, right } = getSpreadPages(currentViewIndex);
    const leftNum = left?.pageNumber || left?.pageLabel || "iii";
    const rightNum = right?.pageNumber || "";
    if (rightNum) return `Pages ${leftNum}–${rightNum} / ${totalTaskPages}`;
    return `Page ${leftNum} / ${totalTaskPages}`;
  }, [currentViewIndex, getSpreadPages, isSinglePage, totalTaskPages]);

  return (
    <div className="flex w-full flex-col items-center">
      {/* Physical Open Hardcover Book */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="preserve-3d relative w-full"
        style={{
          maxWidth: isSinglePage ? "min(400px, 94vw)" : "min(900px, 94vw)",
          height: isSinglePage
            ? "min(540px, calc(100dvh - 108px))"
            : "min(560px, calc(100dvh - 96px))",
          minHeight: "300px",
        }}
      >
        <div className="notebook-cover-surface relative flex h-full w-full rounded-xl p-2 shadow-[0_30px_70px_rgba(0,0,0,0.78)] sm:p-3">
          {/* Crimson silk ribbon peeking from bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-20px] left-[28%] z-0 h-8 w-5 shadow-md"
            style={{
              background:
                "linear-gradient(90deg, #6f1219 0%, #9b1c26 50%, #5c0e14 100%)",
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)",
            }}
          />

          {isSinglePage ? (
            <div className="preserve-3d relative h-full w-full overflow-hidden rounded-lg border border-[#d4c192] open-stack-right">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 z-30 w-3 bg-gradient-to-r from-[#2c180e]/45 via-[#2c180e]/15 to-transparent"
              />

              <div className="relative h-full w-full">
                {renderPageSlot(stationarySingle, "right", !flipState)}
              </div>

              {flipState && (
                <PageFlip
                  key={`flip-${flipState.stepId}`}
                  direction={flipState.direction}
                  durationMs={flipState.durationMs}
                  isSinglePage
                  frontContent={renderPageSlot(flipFront, "right", false)}
                  backContent={null}
                  onFlipComplete={handleFlipComplete}
                />
              )}
            </div>
          ) : (
            <div className="preserve-3d relative flex h-full w-full">
              <div className="open-stack-left relative h-full w-1/2 overflow-hidden rounded-l-lg border-y border-l border-[#d4c192]">
                {renderPageSlot(stationaryLeft, "left", !flipState)}
              </div>

              <div className="open-stack-right relative h-full w-1/2 overflow-hidden rounded-r-lg border-y border-r border-[#d4c192]">
                {renderPageSlot(stationaryRight, "right", !flipState)}
              </div>

              {/* Center Binding Spine Crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-30 w-6 -translate-x-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(36,20,10,0.22) 35%, rgba(20,10,4,0.45) 50%, rgba(36,20,10,0.22) 65%, transparent 100%)",
                }}
              />

              {flipState && (
                <PageFlip
                  key={`flip-${flipState.stepId}`}
                  direction={flipState.direction}
                  durationMs={flipState.durationMs}
                  isSinglePage={false}
                  frontContent={renderPageSlot(flipFront, "right", false)}
                  backContent={renderPageSlot(flipBack, "left", false)}
                  onFlipComplete={handleFlipComplete}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls outside the notebook */}
      <NavigationControls
        canGoPrev={currentViewIndex > 0}
        canGoNext={currentViewIndex < maxIndex}
        isAtIndex={currentViewIndex === 1}
        pageLabel={pageLabel}
        isMuted={isMuted}
        onPrevPage={handlePrev}
        onNextPage={handleNext}
        onBackToIndex={handleGoToIndex}
        onCloseNotebook={onCloseNotebook}
        onToggleMute={onToggleMute}
      />

      {/* Same-Page Live Task Runner Overlay */}
      <AnimatePresence>
        {activeOverlayTask && (
          <TaskPreviewOverlay
            task={activeOverlayTask}
            onGoBack={() => setActiveOverlayTask(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
