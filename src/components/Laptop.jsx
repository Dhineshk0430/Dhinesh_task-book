import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bold,
  Download,
  FileText,
  Italic,
  Laptop as LaptopIcon,
  Loader2,
  Minus,
  Plus,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";

const BOX = { left: 46.0, top: 43.0, width: 33.8, height: 18.8 };
const NOTEPAD_STORAGE_KEY = "daily-task-notebook-laptop-notepad-v1";
const NOTEPAD_PREFS_KEY = "daily-task-notebook-laptop-notepad-prefs-v1";
const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28];

function loadSavedNote() {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(NOTEPAD_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function loadSavedPrefs() {
  const defaults = { bold: false, italic: false, fontSize: 15 };
  if (typeof window === "undefined") return defaults;
  try {
    const raw = window.localStorage.getItem(NOTEPAD_PREFS_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

/**
 * Laptop
 * Interactive hotspot aligned over the closed Dell laptop on the study desk.
 * Clicking smoothly animates the 3D laptop open (no password), shows
 * "Loading..." -> "Signing in...", and launches a working auto-saved Notepad.
 */
export default function Laptop({
  isOpen,
  onOpen,
  onClose,
  totalTasks,
  completedTasks,
}) {
  // 'loading' | 'signing-in' | 'notepad'
  const [bootStage, setBootStage] = useState("loading");
  const [noteText, setNoteText] = useState(loadSavedNote);
  const [prefs, setPrefs] = useState(loadSavedPrefs);
  const textareaRef = useRef(null);

  const updatePrefs = (patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(NOTEPAD_PREFS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const stepFontSize = (delta) => {
    const idx = FONT_SIZES.indexOf(prefs.fontSize);
    const currentIdx =
      idx >= 0 ? idx : FONT_SIZES.findIndex((s) => s >= prefs.fontSize);
    const safeIdx = currentIdx >= 0 ? currentIdx : 1;
    const nextIdx = Math.max(0, Math.min(FONT_SIZES.length - 1, safeIdx + delta));
    updatePrefs({ fontSize: FONT_SIZES[nextIdx] });
    textareaRef.current?.focus();
  };

  // Boot sequence: Loading -> Signing in -> Working Notepad
  useEffect(() => {
    if (!isOpen) return;

    setBootStage("loading");
    const signTimer = window.setTimeout(() => {
      setBootStage("signing-in");
    }, 950);

    const readyTimer = window.setTimeout(() => {
      setBootStage("notepad");
    }, 1900);

    return () => {
      window.clearTimeout(signTimer);
      window.clearTimeout(readyTimer);
    };
  }, [isOpen]);

  // Auto-focus Notepad once boot completes
  useEffect(() => {
    if (isOpen && bootStage === "notepad") {
      const focusTimer = window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(focusTimer);
    }
  }, [isOpen, bootStage]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNoteText(val);
    try {
      window.localStorage.setItem(NOTEPAD_STORAGE_KEY, val);
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleClearNote = () => {
    setNoteText("");
    try {
      window.localStorage.removeItem(NOTEPAD_STORAGE_KEY);
    } catch {
      // Ignore
    }
    textareaRef.current?.focus();
  };

  const handleDownloadNote = () => {
    const blob = new Blob([noteText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "study-notes.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  const lineCount = noteText ? noteText.split("\n").length : 1;
  const wordCount = noteText.trim() ? noteText.trim().split(/\s+/).length : 0;

  const overlayContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="laptop-open-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-3 py-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.86, y: 34 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.88, y: 26, opacity: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="desk-camera-stage preserve-3d relative w-full max-w-[880px]"
          >
            {/* 3D Hinged Laptop Lid & Display */}
            <motion.div
              initial={{ rotateX: -78 }}
              animate={{ rotateX: 0 }}
              exit={{ rotateX: -78 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "bottom center" }}
              className="relative rounded-t-2xl border-2 border-[#4d515b] bg-[#0e1015] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:p-3.5"
            >
              {/* Webcam & LED indicator */}
              <div className="mx-auto mb-1.5 flex items-center justify-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              </div>

              {/* Larger Laptop Display Viewport */}
              <div className="relative flex h-[min(490px,68dvh)] flex-col overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#090d16] text-slate-100">
                {/* Boot Stage 1: Loading */}
                {bootStage === "loading" && (
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 shadow-[0_0_24px_rgba(56,189,248,0.2)]">
                      <LaptopIcon className="h-7 w-7 text-sky-300" />
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold tracking-wider text-slate-100">
                      <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                      <span>Loading...</span>
                    </div>
                    <div className="h-1.5 w-44 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: "8%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.9, ease: "easeInOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400"
                      />
                    </div>
                  </div>
                )}

                {/* Boot Stage 2: Signing In */}
                {bootStage === "signing-in" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#0f172a]/90 to-[#090d16] p-6 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-400/50 bg-gradient-to-tr from-sky-500/25 to-emerald-500/25 text-lg font-bold tracking-wider text-white shadow-lg">
                      RD
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        R. Dhinesh Kumar
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Signing in...</span>
                        <Loader2 className="h-3 w-3 animate-spin" />
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Boot Stage 3: Desktop + Open Interactive Notepad */}
                {bootStage === "notepad" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex h-full flex-col p-2.5 sm:p-3"
                  >
                    {/* Desktop Top Status Bar */}
                    <div className="mb-2 flex items-center justify-between px-1 text-[11px] text-slate-300">
                      <span className="font-medium text-slate-200">
                        DevBook OS • {completedTasks}/{totalTasks} Tasks
                      </span>
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 transition hover:bg-rose-500/25 hover:text-rose-100"
                      >
                        <X className="h-3 w-3" />
                        <span>Close Laptop</span>
                      </button>
                    </div>

                    {/* Working Notepad Application Window */}
                    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-slate-600/60 bg-[#fdfcf7] text-slate-900 shadow-2xl">
                      {/* Notepad Title & Formatting Toolbar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-3 py-1.5">
                        <div className="flex items-center gap-2">
                          <span className="flex gap-1">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                          </span>
                          <FileText className="ml-1 h-3.5 w-3.5 text-sky-600" />
                          <span className="text-xs font-semibold text-slate-700">
                            Untitled - Notepad
                          </span>
                        </div>

                        {/* Font Formatting: Bold, Italic, Font Size */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <div className="flex items-center gap-0.5 rounded-md border border-slate-300/80 bg-white p-0.5 shadow-2xs">
                            <button
                              type="button"
                              onClick={() => {
                                updatePrefs({ bold: !prefs.bold });
                                textareaRef.current?.focus();
                              }}
                              aria-pressed={prefs.bold}
                              title="Bold (Ctrl+B)"
                              className={`cursor-pointer rounded p-1 transition ${
                                prefs.bold
                                  ? "bg-sky-600 text-white"
                                  : "text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              <Bold className="h-3.5 w-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                updatePrefs({ italic: !prefs.italic });
                                textareaRef.current?.focus();
                              }}
                              aria-pressed={prefs.italic}
                              title="Italic (Ctrl+I)"
                              className={`cursor-pointer rounded p-1 transition ${
                                prefs.italic
                                  ? "bg-sky-600 text-white"
                                  : "text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              <Italic className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {/* Font Size Selector */}
                          <div className="flex items-center gap-0.5 rounded-md border border-slate-300/80 bg-white px-1 py-0.5 shadow-2xs">
                            <button
                              type="button"
                              onClick={() => stepFontSize(-1)}
                              disabled={prefs.fontSize <= FONT_SIZES[0]}
                              title="Decrease Font Size"
                              aria-label="Decrease font size"
                              className="cursor-pointer rounded p-0.5 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <select
                              value={prefs.fontSize}
                              onChange={(e) => {
                                updatePrefs({ fontSize: Number(e.target.value) });
                                textareaRef.current?.focus();
                              }}
                              aria-label="Font size"
                              className="cursor-pointer bg-transparent px-1 text-[11px] font-semibold text-slate-700 focus:outline-none"
                            >
                              {FONT_SIZES.map((sz) => (
                                <option key={sz} value={sz}>
                                  {sz}px
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => stepFontSize(1)}
                              disabled={
                                prefs.fontSize >=
                                FONT_SIZES[FONT_SIZES.length - 1]
                              }
                              title="Increase Font Size"
                              aria-label="Increase font size"
                              className="cursor-pointer rounded p-0.5 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={handleDownloadNote}
                            title="Save as .txt"
                            className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-200"
                          >
                            <Download className="h-3 w-3" />
                            <span className="hidden sm:inline">Save</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleClearNote}
                            title="Clear Notepad"
                            className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-rose-600 transition hover:bg-rose-100"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span className="hidden sm:inline">Clear</span>
                          </button>
                        </div>
                      </div>

                      {/* Editable Text Area */}
                      <textarea
                        ref={textareaRef}
                        value={noteText}
                        onChange={handleNoteChange}
                        onKeyDown={(e) => {
                          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
                            e.preventDefault();
                            updatePrefs({ bold: !prefs.bold });
                          } else if (
                            (e.ctrlKey || e.metaKey) &&
                            e.key.toLowerCase() === "i"
                          ) {
                            e.preventDefault();
                            updatePrefs({ italic: !prefs.italic });
                          }
                        }}
                        placeholder="Start typing your notes here..."
                        aria-label="Laptop Notepad Editor"
                        spellCheck={false}
                        style={{ fontSize: `${prefs.fontSize}px` }}
                        className={`min-h-0 w-full flex-1 resize-none bg-[#fdfcf7] p-3.5 font-mono leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none sm:p-4 ${
                          prefs.bold ? "font-bold" : "font-normal"
                        } ${prefs.italic ? "italic" : "not-italic"}`}
                      />

                      {/* Notepad Footer Status */}
                      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-3 py-1 text-[10px] text-slate-500">
                        <span>
                          Ln {lineCount} • {wordCount} words • {noteText.length}{" "}
                          chars
                        </span>
                        <span className="text-emerald-700">Auto-saved</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Laptop Keyboard Base */}
            <div className="laptop-keyboard-deck relative mx-auto h-11 w-[98%] rounded-b-2xl border-x border-b border-white/15 px-8 pt-1.5 pb-2 shadow-2xl sm:h-12">
              <div className="mx-auto grid h-4 w-4/5 grid-cols-12 gap-1 opacity-70">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="rounded-[2px] border border-white/10 bg-[#17191e]"
                  />
                ))}
              </div>
              <div className="mx-auto mt-1.5 h-3.5 w-20 rounded-md border border-white/10 bg-[#252830] shadow-inner" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div
        className="desk-object-group absolute z-20"
        style={{
          left: `${BOX.left}%`,
          top: `${BOX.top}%`,
          width: `${BOX.width}%`,
          height: `${BOX.height}%`,
        }}
      >
        {!isOpen && (
          <div
            role="tooltip"
            className="desk-tooltip pointer-events-none absolute -top-9 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md"
          >
            <LaptopIcon className="h-3.5 w-3.5 text-amber-300" />
            <span>Open Laptop</span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isOpen) onOpen();
          }}
          aria-label="Open study laptop"
          className="group relative h-full w-full cursor-pointer bg-transparent focus:outline-none"
          style={{
            clipPath: "polygon(10.4% 1.1%, 98.2% 11.7%, 99.1% 98.4%, 0.6% 80.9%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, transparent 65%)",
            }}
          />
        </button>
      </div>

      {typeof document !== "undefined" &&
        createPortal(overlayContent, document.body)}
    </>
  );
}
