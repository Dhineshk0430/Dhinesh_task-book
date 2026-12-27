import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckSquare,
  Square,
  BookOpenCheck,
  Sparkles,
  ExternalLink,
  Code2,
  Eye,
  EyeOff,
} from "lucide-react";

const STATUS_CYCLE = ["Pending", "In Progress", "Completed"];

/**
 * TaskDetails
 * Dedicated ruled-paper Task Page view opened when clicking "Click to View Task".
 * Connects directly to the user's deployed portfolio task page (liveUrl) and
 * GitHub repository (sourceUrl), with an embedded live preview and a
 * "Back to Notebook" button that restores the exact opened page.
 */
export default function TaskDetails({
  task,
  status,
  checkedRequirements = {},
  onToggleStatus,
  onToggleRequirement,
  onBackToNotebook,
}) {
  const [showPreview, setShowPreview] = useState(true);

  if (!task) return null;

  const dayLabel =
    task.dayLabel || `Day ${String(task.day).padStart(2, "0")}`;
  const currentStatus = status || task.status;

  const nextStatus =
    STATUS_CYCLE[(STATUS_CYCLE.indexOf(currentStatus) + 1) % STATUS_CYCLE.length];

  const isImageAsset =
    task.liveUrl && /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(task.liveUrl);
  const isSqlAsset =
    task.liveUrl && /\.sql(\?.*)?$/i.test(task.liveUrl);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-label={`Task details for ${task.title}`}
      className="relative z-30 mx-auto my-4 w-full max-w-[840px] px-3 sm:px-6"
    >
      {/* Underlying leather book board edge */}
      <div className="notebook-cover-surface rounded-2xl p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] sm:p-3.5">
        {/* Stacked cream paper sheet */}
        <div className="notebook-paper open-stack-right relative overflow-hidden rounded-xl border border-[#cbb788] px-6 pt-6 pb-8 sm:px-12 sm:pt-8 sm:pb-10">
          {/* Red vertical margin line */}
          <div
            aria-hidden="true"
            className="notebook-margin-left pointer-events-none absolute top-0 bottom-0 left-10 sm:left-16"
          />

          {/* Top Navigation Bar inside the sheet */}
          <div className="notebook-paper-top-rule relative z-10 flex flex-wrap items-center justify-between gap-3 pb-3 pl-7 sm:pl-9">
            <button
              type="button"
              onClick={onBackToNotebook}
              className="font-hand-caveat inline-flex items-center gap-2 rounded-full border border-[#1a3263]/35 bg-amber-50/75 px-4 py-1 text-xl font-bold text-[#1a3263] shadow-sm transition hover:border-[#9f2525]/60 hover:bg-amber-100/90 hover:text-[#9f2525] focus:outline-none"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Notebook
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-hand-patrick rounded-md border border-[#1a3263]/30 bg-amber-50/75 px-2.5 py-0.5 text-xs font-semibold text-[#1a3263] sm:text-sm">
                {task.sectionLabel}
              </span>
              <span className="font-hand-patrick rounded-md border border-[#9f2525]/35 bg-rose-50/70 px-3 py-0.5 text-xs font-semibold text-[#9f2525] sm:text-sm">
                {task.subjectName} • {dayLabel}
              </span>
              <span className="font-hand-caveat text-xl font-bold text-[#1a3263]">
                Page {task.page}
              </span>
            </div>
          </div>

          {/* Task Header & Status */}
          <div className="relative z-10 mt-5 space-y-2 pl-7 sm:pl-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-hand-kalam text-2xl font-bold text-[#1a3263] sm:text-3xl">
                <span className="ink-highlight-yellow">{task.title}</span>
              </h1>

              <button
                type="button"
                onClick={() => onToggleStatus(task.id, nextStatus)}
                title="Click to update task status"
                className={`font-hand-patrick inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1 text-sm font-bold shadow-sm transition hover:scale-105 focus:outline-none ${
                  currentStatus === "Completed"
                    ? "border-emerald-700/75 bg-emerald-100/80 text-emerald-900"
                    : currentStatus === "In Progress"
                      ? "border-amber-700/75 bg-amber-100/85 text-amber-900"
                      : "border-[#9f2525]/75 bg-rose-50/85 text-[#9f2525]"
                }`}
              >
                <BookOpenCheck className="h-4 w-4" />
                Status: {currentStatus}
              </button>
            </div>

            <div className="font-hand-patrick flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#1e2024] sm:text-base">
              <span>
                <strong className="text-[#9f2525]">Section:</strong>{" "}
                {task.sectionLabel}
              </span>
              <span>
                <strong className="text-[#9f2525]">Subject:</strong>{" "}
                {task.subjectName}
              </span>
              <span>
                <strong className="text-[#9f2525]">Day:</strong> {dayLabel}
              </span>
              <span>
                <strong className="text-[#9f2525]">Difficulty:</strong>{" "}
                {task.difficulty}
              </span>
              <span>
                <strong className="text-[#9f2525]">Page:</strong> #{task.page}
              </span>
            </div>

            {/* Direct Action Buttons to Deployed Portfolio Task & Source */}
            {(task.liveUrl || task.sourceUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {task.liveUrl && (
                  <a
                    href={task.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-hand-patrick inline-flex items-center gap-2 rounded-full border-2 border-[#1a3263] bg-[#1a3263] px-4 py-1.5 text-sm font-semibold text-amber-50 shadow-md transition hover:bg-[#9f2525] hover:border-[#9f2525]"
                  >
                    <span>Open Deployed Task Page</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {task.sourceUrl && (
                  <a
                    href={task.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-hand-patrick inline-flex items-center gap-2 rounded-full border-2 border-[#1a3263]/45 bg-amber-50/80 px-4 py-1.5 text-sm font-semibold text-[#1a3263] shadow-sm transition hover:border-[#9f2525] hover:text-[#9f2525]"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>View GitHub Source</span>
                  </a>
                )}

                {task.liveUrl && !isSqlAsset && (
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className="font-hand-patrick inline-flex items-center gap-1.5 rounded-full border border-[#575249]/35 bg-amber-100/60 px-3 py-1.5 text-sm text-[#1e2024] transition hover:bg-amber-200/70"
                  >
                    {showPreview ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hide Live Embed</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Show Live Embed</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Embedded Live Task Page Preview */}
          {task.liveUrl && showPreview && (
            <div className="relative z-10 mt-5 pl-7 sm:pl-9">
              <div className="overflow-hidden rounded-lg border-2 border-[#1a3263]/30 bg-white/95 shadow-inner">
                <div className="flex items-center justify-between border-b border-[#1a3263]/15 bg-[#f2e7c9] px-3 py-1.5 text-xs">
                  <span className="font-hand-patrick truncate text-[#1a3263]">
                    Live Task Preview: {task.liveUrl}
                  </span>
                  <a
                    href={task.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-hand-patrick ml-2 inline-flex shrink-0 items-center gap-1 font-bold text-[#9f2525] hover:underline"
                  >
                    Full Tab <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {isImageAsset ? (
                  <div className="flex max-h-[380px] items-center justify-center bg-neutral-900 p-2">
                    <img
                      src={task.liveUrl}
                      alt={task.title}
                      className="max-h-[360px] w-auto rounded object-contain"
                    />
                  </div>
                ) : isSqlAsset ? (
                  <div className="bg-[#fbf4df] p-4 text-center">
                    <p className="font-hand-patrick text-base text-[#1a3263]">
                      SQL script file ready to inspect in your browser or GitHub:
                    </p>
                    <a
                      href={task.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-hand-caveat hand-underline-blue mt-2 inline-flex items-center gap-1.5 text-xl font-bold text-[#9f2525]"
                    >
                      Open SQL File ({task.liveUrl.split("/").pop()})
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                ) : (
                  <iframe
                    src={task.liveUrl}
                    title={`Live preview of ${task.title}`}
                    className="h-[360px] w-full border-0 bg-white"
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="relative z-10 mt-6 space-y-2 pl-7 sm:pl-9">
            <h2 className="font-hand-caveat hand-underline inline-block text-2xl font-bold text-[#9f2525]">
              Task Description
            </h2>
            <p className="font-hand-handlee text-base leading-[1.9] text-[#1a3263] sm:text-lg">
              {task.description}
            </p>
          </div>

          {/* Interactive Requirements Checklist */}
          <div className="relative z-10 mt-5 space-y-2 pl-7 sm:pl-9">
            <h2 className="font-hand-caveat hand-underline inline-block text-2xl font-bold text-[#9f2525]">
              Task Requirements
            </h2>
            <ul className="space-y-1.5">
              {task.requirements.map((req, idx) => {
                const key = `${task.id}-${idx}`;
                const isChecked = Boolean(checkedRequirements[key]);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => onToggleRequirement(key)}
                      className="flex w-full items-start gap-2.5 rounded px-2 py-1 text-left transition hover:bg-amber-200/35 focus:outline-none"
                    >
                      {isChecked ? (
                        <CheckSquare className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                      ) : (
                        <Square className="mt-1 h-4 w-4 shrink-0 text-[#1a3263]" />
                      )}
                      <span
                        className={`font-hand-kalam text-base leading-relaxed sm:text-lg ${
                          isChecked
                            ? "text-[#575249] line-through"
                            : "text-[#1a3263]"
                        }`}
                      >
                        {req}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Expected Output */}
          <div className="relative z-10 mt-5 pl-7 sm:pl-9">
            <div className="-rotate-[0.35deg] rounded-lg border-2 border-dashed border-[#1a3263]/35 bg-amber-50/60 p-4 shadow-inner">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#9f2525]" />
                <h2 className="font-hand-caveat text-xl font-bold text-[#9f2525]">
                  Expected Output
                </h2>
              </div>
              <p className="font-hand-handlee mt-1 text-base leading-relaxed text-[#1e2024] sm:text-lg">
                {task.expectedOutput}
              </p>
            </div>
          </div>

          {/* Bottom Return Link */}
          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#1a3263]/20 pl-7 pt-4 sm:pl-9">
            <button
              type="button"
              onClick={onBackToNotebook}
              className="font-hand-caveat hand-underline-blue inline-flex items-center gap-1.5 text-xl font-bold text-[#1a3263] transition hover:text-[#9f2525] focus:outline-none"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Notebook (Page {task.page})
            </button>

            <span className="font-hand-shadows text-sm text-[#575249]">
              Linked to portfolio daily tasks
            </span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
