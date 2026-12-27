import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Laptop as LaptopIcon,
  Lock,
  Eye,
  EyeOff,
  Terminal,
  X,
  Clock,
  CheckCircle2,
} from "lucide-react";

const BOX = { left: 46.0, top: 43.0, width: 33.8, height: 18.8 };

export const LAPTOP_PASSWORD =
  import.meta.env.VITE_LAPTOP_PASSWORD || "1234";

/**
 * Laptop
 * Interactive hotspot aligned over the closed space-gray laptop.
 * Clicking prompts a minimal "Enter Password" gate; unlocking smoothly animates
 * the 3D laptop workspace open.
 */
export default function Laptop({
  isOpen,
  onOpen,
  onClose,
  totalTasks,
  completedTasks,
  laptopPassword = LAPTOP_PASSWORD,
}) {
  const [promptOpen, setPromptOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [showText, setShowText] = useState(false);
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (promptOpen) {
      setPassword("");
      setShowText(false);
      setError(false);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [promptOpen]);

  useEffect(() => {
    if (!promptOpen && !isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (promptOpen) setPromptOpen(false);
        if (isOpen) onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [promptOpen, isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === laptopPassword) {
      setError(false);
      setPassword("");
      setPromptOpen(false);
      onOpen();
    } else {
      setError(true);
    }
  };

  const overlayContent = (
    <>
      {/* Minimal Enter Password Gate when clicking closed Laptop */}
      <AnimatePresence>
        {promptOpen && !isOpen && (
          <motion.div
            key="laptop-password-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setPromptOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-[5px]"
          >
            <motion.form
              key="laptop-password-gate"
              onSubmit={handleSubmit}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={
                error
                  ? { opacity: 1, scale: 1, y: 0, x: [-8, 8, -6, 6, 0] }
                  : { opacity: 1, scale: 1, y: 0, x: 0 }
              }
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
              transition={{ duration: error ? 0.32 : 0.22 }}
              className="relative z-10 w-full max-w-[330px] rounded-2xl border border-amber-200/20 bg-[#17110d]/92 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-2 rounded-xl border border-amber-200/20 bg-black/40 px-3 py-2 focus-within:border-amber-300/60">
                <Lock className="h-4 w-4 shrink-0 text-amber-300/85" />
                <input
                  ref={inputRef}
                  type={showText ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder="Enter Password"
                  aria-label="Enter Password"
                  className="min-w-0 flex-1 bg-transparent text-sm text-amber-50 placeholder:text-amber-100/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowText((s) => !s)}
                  aria-label={showText ? "Hide password" : "Show password"}
                  className="cursor-pointer rounded p-1 text-amber-100/60 transition hover:text-amber-100"
                >
                  {showText ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="submit"
                  aria-label="Unlock laptop"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-amber-400 text-[#1b1008] shadow transition hover:bg-amber-300"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {error && (
                <p className="mt-2 text-center text-xs font-medium text-rose-400">
                  Incorrect password
                </p>
              )}
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Opened 3D Hinged Laptop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="laptop-open-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/68 px-3 py-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.86, y: 36 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.88, y: 28, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="desk-camera-stage preserve-3d relative w-full max-w-[600px]"
            >
              <motion.div
                initial={{ rotateX: -78 }}
                animate={{ rotateX: 0 }}
                exit={{ rotateX: -78 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "bottom center" }}
                className="relative rounded-t-2xl border-2 border-[#4d515b] bg-[#0e1015] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:p-4"
              >
                <div className="mx-auto mb-2 flex items-center justify-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/75" />
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
                </div>

                <div className="relative overflow-hidden rounded-lg border border-amber-200/15 bg-gradient-to-br from-[#161210] via-[#12141a] to-[#0a0c10] p-4 text-amber-50 sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-amber-400" />
                      <span className="text-xs font-semibold tracking-wider text-amber-200/90 uppercase">
                        DevBook OS • Study Workspace
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-100 transition hover:border-amber-300/45 hover:bg-white/10"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Close Laptop</span>
                    </button>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-amber-200/15 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-2 text-amber-300">
                        <CheckCircle2 className="h-4 w-4" />
                        <h3 className="text-sm font-semibold">
                          Notebook Sync Status
                        </h3>
                      </div>
                      <p className="mt-2 text-2xl font-bold text-amber-50">
                        {completedTasks} / {totalTasks}{" "}
                        <span className="text-xs font-normal text-amber-200/65">
                          tasks logged
                        </span>
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        Your handwritten Daily Task Notebook stays synced right
                        on the study desk.
                      </p>
                    </div>

                    <div className="rounded-xl border border-amber-200/15 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-2 text-sky-300">
                        <Clock className="h-4 w-4" />
                        <h3 className="text-sm font-semibold">
                          Future Modules Ready
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                        This laptop display is prepared for Phase 3+ interactive
                        tools (live code runner, Pomodoro timer, and portfolio
                        preview).
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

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
    </>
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
        {!isOpen && !promptOpen && (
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
            if (!isOpen) setPromptOpen(true);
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

      {typeof document !== "undefined"
        ? createPortal(overlayContent, document.body)
        : overlayContent}
    </>
  );
}
