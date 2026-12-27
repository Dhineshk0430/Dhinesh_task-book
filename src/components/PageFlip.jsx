import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/**
 * PageFlip
 * Renders a double-sided 3D turning paper sheet.
 * Must be keyed by stepId so each flip step mounts cleanly from initial -> animate
 * and fires onFlipComplete reliably (with a safety timer backup).
 */
export default function PageFlip({
  direction,
  durationMs = 380,
  isSinglePage,
  frontContent,
  backContent,
  onFlipComplete,
}) {
  const completedRef = useRef(false);
  const durationSec = Math.max(0.12, durationMs / 1000);

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onFlipComplete?.();
  };

  // Safety guard so a flip can never stall even if animation events are interrupted
  useEffect(() => {
    const timer = window.setTimeout(finishOnce, durationMs + 90);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationMs]);

  const isForward = direction === "forward";

  if (isSinglePage) {
    return (
      <div
        aria-hidden="true"
        className="preserve-3d pointer-events-none absolute inset-0 z-40"
      >
        <motion.div
          initial={{ opacity: isForward ? 0.35 : 0.4 }}
          animate={{ opacity: isForward ? 0 : 0.05 }}
          transition={{ duration: durationSec, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent"
        />

        <motion.div
          initial={{
            rotateY: isForward ? 0 : -112,
            skewY: 0,
            opacity: isForward ? 1 : 0.9,
          }}
          animate={{
            rotateY: isForward ? -112 : 0,
            skewY: isForward ? [0, -2.5, 0] : [0, 2.5, 0],
            opacity: isForward ? [1, 1, 0.15] : [0.35, 1, 1],
          }}
          transition={{
            duration: durationSec,
            ease: [0.38, 0.06, 0.28, 1],
          }}
          onAnimationComplete={finishOnce}
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
          className="preserve-3d absolute inset-0 rounded-r-lg shadow-2xl"
        >
          <div className="backface-hidden absolute inset-0 overflow-hidden rounded-r-lg">
            {frontContent}
            <motion.div
              initial={{ opacity: isForward ? 0 : 0.4 }}
              animate={{ opacity: isForward ? 0.45 : 0 }}
              transition={{ duration: durationSec }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-white/25 to-black/15"
            />
          </div>

          <div
            className="notebook-paper backface-hidden absolute inset-0 overflow-hidden rounded-l-lg"
            style={{ transform: "rotateY(180deg)" }}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/15 via-transparent to-black/25" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="preserve-3d pointer-events-none absolute inset-0 z-40"
    >
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{ opacity: [0.32, 0.55, 0] }}
        transition={{ duration: durationSec, ease: "easeInOut" }}
        className={`pointer-events-none absolute top-0 bottom-0 w-1/2 ${
          isForward
            ? "right-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent"
            : "left-0 bg-gradient-to-l from-black/40 via-black/15 to-transparent"
        }`}
      />

      <motion.div
        initial={{
          rotateY: isForward ? 0 : -180,
          skewY: 0,
        }}
        animate={{
          rotateY: isForward ? -180 : 0,
          skewY: isForward ? [0, -1.8, 0] : [0, 1.8, 0],
        }}
        transition={{
          rotateY: {
            duration: durationSec,
            ease: [0.42, 0.05, 0.24, 1],
          },
          skewY: {
            duration: durationSec,
            times: [0, 0.5, 1],
            ease: "easeInOut",
          },
        }}
        onAnimationComplete={finishOnce}
        style={{
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
        }}
        className="preserve-3d absolute top-0 right-0 bottom-0 left-1/2"
      >
        <div className="backface-hidden absolute inset-0 overflow-hidden rounded-r-lg border-y border-r border-[#d4c192] shadow-[0_12px_30px_rgba(0,0,0,0.3)]">
          {frontContent}
          <motion.div
            initial={{ opacity: isForward ? 0 : 0.38 }}
            animate={{ opacity: isForward ? [0, 0.42, 0.1] : [0.38, 0.2, 0] }}
            transition={{ duration: durationSec }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-amber-50/35 to-black/20"
          />
        </div>

        <div
          className="backface-hidden absolute inset-0 overflow-hidden rounded-l-lg border-y border-l border-[#d4c192] shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
          style={{ transform: "rotateY(180deg)" }}
        >
          {backContent}
          <motion.div
            initial={{ opacity: isForward ? 0.38 : 0 }}
            animate={{ opacity: isForward ? [0.38, 0.2, 0] : [0, 0.42, 0.1] }}
            transition={{ duration: durationSec }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/25 via-amber-50/35 to-black/20"
          />
        </div>
      </motion.div>
    </div>
  );
}
