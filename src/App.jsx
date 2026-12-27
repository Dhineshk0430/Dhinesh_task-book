import { useCallback, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import StudyDesk from "./components/StudyDesk";
import BookAnimation from "./components/BookAnimation";
import Notebook from "./components/Notebook";
import { useBookSound } from "./hooks/useBookSound";
import {
  subjects,
  buildPhysicalSheets,
  getAllTasks,
  getIndexEntries,
  getTotalTaskPages,
} from "./data/taskData";

const STORAGE_STATUS_KEY = "daily-task-notebook-statuses-v1";

function safeReadStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * TaskNotebookApp (exported as App)
 * Standalone Interactive 3D Task Notebook linked to all 74 Frontend & Backend
 * tasks from the portfolio's Daily Tasks section.
 */
export function TaskNotebookApp({ initialSubjects = subjects }) {
  // Book stage: 'closed' | 'zoomed' | 'opening' | 'open'
  const [stage, setStage] = useState("closed");

  // Track exact opened page anchor (0 = Intro, -1/-2 = Index, 1..74 = Task pages)
  const [currentPageAnchor, setCurrentPageAnchor] = useState(0);

  // Persisted task status overrides
  const [tasksStatusMap] = useState(() =>
    safeReadStorage(STORAGE_STATUS_KEY, {})
  );

  const { isMuted, toggleMute, playSound, markUserInteraction } =
    useBookSound();

  const indexEntries = useMemo(
    () => getIndexEntries(initialSubjects),
    [initialSubjects]
  );
  const sheets = useMemo(
    () => buildPhysicalSheets(initialSubjects),
    [initialSubjects]
  );
  const allTasks = useMemo(
    () => getAllTasks(initialSubjects),
    [initialSubjects]
  );
  const totalTaskPages = useMemo(
    () => getTotalTaskPages(initialSubjects),
    [initialSubjects]
  );

  const completedTasks = useMemo(
    () =>
      allTasks.filter((t) => (tasksStatusMap[t.id] ?? t.status) === "Completed")
        .length,
    [allTasks, tasksStatusMap]
  );

  const handleSelectNotebook = useCallback(() => {
    markUserInteraction();
    setStage("zoomed");
  }, [markUserInteraction]);

  const handleReturnToDesk = useCallback(() => {
    setStage("closed");
  }, []);

  const handleOpenBook = useCallback(() => {
    markUserInteraction();
    playSound("open");
    setCurrentPageAnchor(0);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setStage("open");
      return;
    }

    setStage("opening");
    window.setTimeout(() => {
      setStage("open");
    }, 760);
  }, [markUserInteraction, playSound]);

  const handleCloseNotebook = useCallback(() => {
    markUserInteraction();
    playSound("close");
    setStage("closed");
  }, [markUserInteraction, playSound]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && stage === "zoomed") {
        setStage("closed");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="study-room-bg relative h-dvh w-full overflow-hidden">
        {/* Realistic Interactive 3D Wooden Study Desk Homepage */}
        <StudyDesk
          notebookStage={stage}
          onSelectNotebook={handleSelectNotebook}
          onOpenBook={handleOpenBook}
          totalTasks={allTasks.length}
          completedTasks={completedTasks}
        />

        {/* Book Animation & Open Notebook Overlay preserving all existing pages & physics */}
        <BookAnimation
          stage={stage}
          onSelectNotebook={handleSelectNotebook}
          onOpenBook={handleOpenBook}
          onReturnToDesk={handleReturnToDesk}
          totalTasks={allTasks.length}
          completedTasks={completedTasks}
        >
          <Notebook
            subjects={initialSubjects}
            indexEntries={indexEntries}
            sheets={sheets}
            totalTaskPages={totalTaskPages}
            tasksStatusMap={tasksStatusMap}
            totalTasks={allTasks.length}
            completedTasks={completedTasks}
            currentPageAnchor={currentPageAnchor}
            onAnchorChange={setCurrentPageAnchor}
            onCloseNotebook={handleCloseNotebook}
            playSound={playSound}
            isMuted={isMuted}
            onToggleMute={toggleMute}
          />
        </BookAnimation>
      </main>
    </MotionConfig>
  );
}

export default TaskNotebookApp;
