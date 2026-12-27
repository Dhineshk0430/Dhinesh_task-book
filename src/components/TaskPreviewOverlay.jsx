import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  ExternalLink,
  Info,
  Loader2,
  Sparkles,
} from "lucide-react";

/**
 * TaskPreviewOverlay
 * Opens directly over the current notebook page when clicking "Click to View Task".
 * Runs the deployed task live inside a polished studio UI wrapper (supporting HTML/JS/React
 * builds, SQL scripts, PDFs, and image previews) with a prominent "Go Back" button
 * that returns cleanly to the exact same notebook page.
 */
export default function TaskPreviewOverlay({ task, onGoBack }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [sqlContent, setSqlContent] = useState(null);
  const [sqlError, setSqlError] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const isImageAsset = Boolean(
    task?.liveUrl && /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(task.liveUrl)
  );
  const isSqlAsset = Boolean(
    task?.liveUrl && /\.sql(\?.*)?$/i.test(task.liveUrl)
  );
  const isPdfAsset = Boolean(
    task?.liveUrl && /\.pdf(\?.*)?$/i.test(task.liveUrl)
  );

  // Close cleanly on Escape key
  useEffect(() => {
    if (!task) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onGoBack();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [task, onGoBack]);

  // Fetch SQL source text when viewing an .sql task
  useEffect(() => {
    if (!task || !isSqlAsset) return;
    let active = true;
    setSqlContent(null);
    setSqlError(false);

    fetch(task.liveUrl)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch SQL");
        return res.text();
      })
      .then((text) => {
        if (active) setSqlContent(text);
      })
      .catch(() => {
        if (active) setSqlError(true);
      });

    return () => {
      active = false;
    };
  }, [task, isSqlAsset]);

  // Reset loading state whenever task changes
  useEffect(() => {
    setIframeLoaded(false);
    setShowDetails(false);
  }, [task?.id]);

  if (!task) return null;

  const dayLabel =
    task.dayLabel || `Day ${String(task.day).padStart(2, "0")}`;

  const handleCopySql = () => {
    if (!sqlContent) return;
    navigator.clipboard?.writeText(sqlContent).then(() => {
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 1800);
    });
  };

  return (
    <motion.div
      key={`task-overlay-${task.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      onClick={onGoBack}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-md sm:p-5"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${task.title} — Task Runner`}
        initial={{ opacity: 0, scale: 0.95, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[94vh] w-full max-w-[1220px] flex-col overflow-hidden rounded-2xl border border-amber-200/20 bg-[#140e0a] text-amber-50 shadow-[0_32px_80px_rgba(0,0,0,0.9)]"
      >
        {/* ---------------- TOP HEADER WITH PROMINENT GO BACK BUTTON ---------------- */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-amber-200/15 bg-gradient-to-r from-[#22150e] via-[#1a110b] to-[#151218] px-3 py-2.5 sm:px-5 sm:py-3">
          {/* Left: Go Back Button + Task Title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onGoBack}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-950/75 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-100 shadow-md transition hover:border-amber-200 hover:bg-amber-900/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:px-4 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                  {task.sectionLabel}
                </span>
                <span className="rounded bg-sky-400/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                  {task.subjectName} • {dayLabel}
                </span>
                <span className="text-[11px] text-amber-200/60">
                  Page {task.page}
                </span>
              </div>
              <h2 className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                {task.title}
              </h2>
            </div>
          </div>

          {/* Right: Task Info Drawer Toggle & Optional External Links */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              aria-pressed={showDetails}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                showDetails
                  ? "border-amber-300/60 bg-amber-400/20 text-amber-100"
                  : "border-white/15 bg-white/5 text-zinc-200 hover:border-amber-200/35 hover:bg-white/10"
              }`}
            >
              <Info className="h-3.5 w-3.5 text-amber-300" />
              <span>Task Details</span>
            </button>

            {task.sourceUrl && (
              <a
                href={task.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-amber-200/35 hover:bg-white/10 sm:inline-flex"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}

            {task.liveUrl && (
              <a
                href={task.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in full browser tab"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-amber-200/35 hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* ---------------- COMPACT TASK DESCRIPTION STRIP ---------------- */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#18120e] px-4 py-2 text-xs text-zinc-300">
          <p className="line-clamp-1 flex-1 text-zinc-200/90">
            <strong className="text-amber-300">Overview:</strong>{" "}
            {task.description}
          </p>
          <div className="flex shrink-0 items-center gap-3 text-[11px]">
            <span className="text-amber-200/75">
              Type: <strong className="text-white">{task.taskType}</strong>
            </span>
            <span className="text-amber-200/75">
              Level: <strong className="text-white">{task.difficulty}</strong>
            </span>
          </div>
        </div>

        {/* ---------------- MAIN CONTENT AREA (RUNNING TASK + OPTIONAL DETAILS DRAWER) ---------------- */}
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          {/* Live Running Task Stage */}
          <div className="relative flex min-w-0 flex-1 flex-col bg-[#0d0b0a] p-2 sm:p-3">
            {isImageAsset ? (
              <div className="flex h-full w-full items-center justify-center overflow-auto rounded-xl border border-white/10 bg-[#111216] p-4">
                <img
                  src={task.liveUrl}
                  alt={task.title}
                  className="max-h-full max-w-full rounded-lg border border-white/15 object-contain shadow-2xl"
                />
              </div>
            ) : isSqlAsset ? (
              <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0f131a] shadow-inner">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#161b24] px-4 py-2 text-xs">
                  <span className="font-mono text-sky-300">
                    {task.liveUrl.split("/").pop()}
                  </span>
                  {sqlContent && (
                    <button
                      type="button"
                      onClick={handleCopySql}
                      className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 transition hover:bg-white/10"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy SQL</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {sqlContent ? (
                  <pre className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-amber-100/95 sm:text-sm">
                    {sqlContent}
                  </pre>
                ) : sqlError ? (
                  <iframe
                    src={task.liveUrl}
                    title={task.title}
                    className="h-full w-full flex-1 border-0 bg-white"
                  />
                ) : (
                  <div className="flex flex-1 items-center justify-center gap-2 text-sm text-amber-200/75">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Loading SQL script...</span>
                  </div>
                )}
              </div>
            ) : (
              /* Live HTML / CSS / JS / React / PDF Frame */
              <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/15 bg-white shadow-inner">
                {!iframeLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#120e0b] text-amber-100">
                    <Loader2 className="h-6 w-6 animate-spin text-amber-300" />
                    <span className="text-sm font-medium">
                      Running {task.subjectName} — {dayLabel}...
                    </span>
                  </div>
                )}
                <iframe
                  src={task.liveUrl}
                  title={`Live task: ${task.title}`}
                  onLoad={() => setIframeLoaded(true)}
                  className="h-full w-full border-0 bg-white"
                  allow="clipboard-read; clipboard-write"
                />
                {isPdfAsset && (
                  <div className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/70 px-3 py-1 text-[11px] text-amber-100 backdrop-blur-sm">
                    PDF Document View
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Expandable Task Notes & Requirements Panel */}
          <AnimatePresence>
            {showDetails && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="hidden shrink-0 flex-col overflow-y-auto border-l border-amber-200/15 bg-[#18110c] p-4 notebook-scroll md:flex"
              >
                <h3 className="font-hand-caveat text-2xl font-bold text-amber-300">
                  Assignment Notes
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-200">
                  {task.description}
                </p>

                {task.requirements?.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h4 className="text-xs font-semibold tracking-wider text-amber-200/80 uppercase">
                      Requirements
                    </h4>
                    <ul className="space-y-1.5">
                      {task.requirements.map((req, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-zinc-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {task.expectedOutput && (
                  <div className="mt-4 rounded-xl border border-amber-300/20 bg-amber-950/30 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Expected Output</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                      {task.expectedOutput}
                    </p>
                  </div>
                )}
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
