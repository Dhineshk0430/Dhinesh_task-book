import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

/**
 * ClosedNotebook
 * Renders a photorealistic 3D hardcover notebook resting on the wooden table.
 * Supports both 'closed' (flat/foreshortened on desk with cursor tilt) and
 * 'zoomed' (straightened, centered toward camera with "Click Cover to Open").
 */
export default function ClosedNotebook({
  stage,
  onSelectNotebook,
  onOpenBook,
  totalTasks,
  completedTasks,
  embeddedOnDesk = false,
}) {
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const isZoomed = stage === "zoomed";

  const handleMouseMove = (e) => {
    if (isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({
      x: -ny * 5,
      y: nx * 6,
    });
  };

  const handleMouseLeave = () => {
    setPointerTilt({ x: 0, y: 0 });
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (stage === "closed") {
      setPointerTilt({ x: 0, y: 0 });
      onSelectNotebook();
    } else if (stage === "zoomed") {
      onOpenBook();
    }
  };

  const targetTransform = isZoomed
    ? {
        rotateX: 2,
        rotateY: -2,
        rotateZ: 0,
        scale: 1.06,
        y: -8,
      }
    : embeddedOnDesk
      ? {
          rotateX: 32 + pointerTilt.x,
          rotateY: -4 + pointerTilt.y,
          rotateZ: -5,
          scale: 0.96,
          y: 0,
        }
      : {
          rotateX: 24 + pointerTilt.x,
          rotateY: -11 + pointerTilt.y,
          rotateZ: -11,
          scale: 0.9,
          y: 6,
        };

  return (
    <div
      className={`desk-object-group relative flex flex-col items-center justify-center ${
        embeddedOnDesk ? "px-1" : "px-4"
      }`}
    >
      {/* Clean hover tooltip matching reference pill style */}
      {embeddedOnDesk && stage === "closed" && (
        <div
          role="tooltip"
          className="desk-tooltip pointer-events-none absolute -top-2 z-30 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#191614]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-xl backdrop-blur-md"
        >
          <BookOpen className="h-3.5 w-3.5 text-amber-300" />
          <span>Open Notebook</span>
        </div>
      )}

      <motion.div
        role="button"
        tabIndex={0}
        aria-label={
          isZoomed
            ? "Click to open the notebook cover"
            : "Click to inspect and open Daily Task Notebook"
        }
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick(e);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={false}
        animate={targetTransform}
        whileHover={
          isZoomed
            ? { scale: 1.08, rotateY: -6 }
            : { y: -2, scale: 0.93 }
        }
        transition={{
          type: "spring",
          stiffness: isZoomed ? 120 : 155,
          damping: isZoomed ? 20 : 18,
          mass: 1.15,
        }}
        className="preserve-3d relative cursor-pointer focus:outline-none"
        style={{
          width: embeddedOnDesk && !isZoomed ? "min(255px, 66vw)" : "min(300px, 74vw)",
          height: embeddedOnDesk && !isZoomed ? "min(350px, 50dvh)" : "min(410px, 62dvh)",
          minHeight: embeddedOnDesk && !isZoomed ? "240px" : "260px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Dynamic cast shadow onto the wooden desk */}
        <motion.div
          aria-hidden="true"
          animate={
            isZoomed
              ? {
                  opacity: 0.65,
                  scale: 1.05,
                  x: 18,
                  y: 34,
                  filter: "blur(26px)",
                }
              : {
                  opacity: 0.78,
                  scale: 0.98,
                  x: 24,
                  y: 28,
                  filter: "blur(18px)",
                }
          }
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-r-xl bg-black/80"
          style={{ transform: "translateZ(-32px)" }}
        />

        {/* Back hardcover board (behind the stacked paper block) */}
        <div
          aria-hidden="true"
          className="notebook-cover-surface absolute inset-0 rounded-r-xl rounded-l-[4px]"
          style={{ transform: "translateZ(-24px)" }}
        />

        {/* Crimson silk bookmark ribbon peeking from bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-24px] right-[52px] h-10 w-5 rounded-b-sm shadow-md"
          style={{
            transform: "translateZ(-12px) rotateZ(2deg)",
            background:
              "linear-gradient(90deg, #6f1219 0%, #9b1c26 50%, #5c0e14 100%)",
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
          }}
        />

        {/* Stacked paper thickness — Right edge */}
        <div
          aria-hidden="true"
          className="paper-block-right absolute top-[6px] bottom-[6px] right-[2px] w-[22px]"
          style={{
            transform: "rotateY(90deg) translateZ(10px)",
            transformOrigin: "right center",
          }}
        />

        {/* Stacked paper thickness — Bottom edge */}
        <div
          aria-hidden="true"
          className="paper-block-bottom absolute left-[10px] right-[4px] bottom-[3px] h-[22px]"
          style={{
            transform: "rotateX(-90deg) translateZ(10px)",
            transformOrigin: "bottom center",
          }}
        />

        {/* Left rounded spine edge */}
        <div
          aria-hidden="true"
          className="notebook-spine absolute top-0 bottom-0 left-0 w-[24px] rounded-l-[5px]"
          style={{
            transform: "rotateY(-90deg) translateZ(12px)",
            transformOrigin: "left center",
          }}
        />

        {/* Front Hardcover Surface */}
        <div
          className="notebook-cover-surface backface-hidden absolute inset-0 flex flex-col justify-between rounded-r-xl rounded-l-[4px] p-5 sm:p-7"
          style={{ transform: "translateZ(0px)" }}
        >
          {/* Spine hinge groove & raised leather ribs */}
          <div
            aria-hidden="true"
            className="notebook-spine absolute top-0 bottom-0 left-0 w-7 rounded-l-[4px]"
          >
            {/* Raised binding bands */}
            {[16, 36, 64, 84].map((topPct) => (
              <div
                key={topPct}
                className="absolute right-0 left-0 h-2.5 border-y border-black/45 bg-gradient-to-b from-amber-100/15 via-transparent to-black/45"
                style={{ top: `${topPct}%` }}
              />
            ))}
          </div>

          {/* Spine crease indentation */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-7 w-[3px] bg-gradient-to-r from-black/60 via-amber-200/10 to-transparent"
          />

          {/* Decorative stitched leather border */}
          <div className="cover-stitching pointer-events-none absolute inset-3 left-9 rounded-r-lg rounded-l-sm" />

          {/* Corner brass-like subtle blind tooling */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-5 h-5 w-5 border-t-2 border-r-2 border-[#c7a35e]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 bottom-5 h-5 w-5 border-r-2 border-b-2 border-[#c7a35e]/45"
          />

          {/* Top embossed owner badge */}
          <div className="relative z-10 pl-6 pt-3 text-center">
            <span className="font-embossed inline-block border-y border-[#c7a35e]/40 px-3 py-0.5 text-[10px] tracking-[0.22em] text-[#dfc17a]/90 uppercase">
              R. Dhinesh Kumar
            </span>
          </div>

          {/* Center Embossed Gold Foil Plaque */}
          <div className="relative z-10 my-auto pl-6 text-center">
            <div className="mx-auto max-w-[230px] rounded-md border border-[#c7a35e]/35 bg-black/15 px-4 py-6 shadow-[inset_0_1px_6px_rgba(0,0,0,0.65)]">
              <div className="mx-auto mb-3 h-[1px] w-12 bg-gradient-to-r from-transparent via-[#dfc17a]/70 to-transparent" />
              <h1 className="font-embossed embossed-gold-title text-xl leading-snug font-bold tracking-wider uppercase sm:text-2xl">
                Daily Task Notebook
              </h1>
              <div className="mx-auto my-3 flex items-center justify-center gap-2">
                <span className="h-[1px] w-6 bg-[#dfc17a]/50" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#dfc17a]/70" />
                <span className="h-[1px] w-6 bg-[#dfc17a]/50" />
              </div>
              <p className="font-hand-caveat embossed-gold-subtitle text-lg tracking-wide sm:text-xl">
                My Learning Journal
              </p>
            </div>
          </div>

          {/* Bottom cover detail + motto */}
          <div className="relative z-10 flex flex-col items-center gap-0.5 pl-6 pr-2 pb-1 text-center text-[#cbb072]/80">
            <span className="font-embossed text-[10px] tracking-[0.22em] uppercase">
              Think • Plan • Achieve
            </span>
            <span className="font-hand-patrick text-[11px] tracking-wider text-[#cbb072]/65">
              {completedTasks}/{totalTasks} Tasks • {totalTasks} Pages
            </span>
          </div>

          {/* Vertical elastic band near right edge (visible when closed) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 right-5 w-3.5 bg-gradient-to-r from-[#170e09] via-[#2b1a12] to-[#120a06] opacity-85 shadow-[2px_0_6px_rgba(0,0,0,0.65)]"
          />
        </div>
      </motion.div>

      {/* Interactive prompt beneath the notebook (shown in zoomed or standalone view) */}
      {(!embeddedOnDesk || stage === "zoomed") && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 text-center"
        >
          {stage === "closed" ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectNotebook();
              }}
              className="font-hand-caveat inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-black/35 px-5 py-1.5 text-lg tracking-wide text-amber-100/95 shadow-lg backdrop-blur-sm transition hover:border-amber-200/50 hover:bg-black/50"
            >
              <BookOpen className="h-4 w-4 text-amber-300" />
              Click to Open Notebook
            </button>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBook();
                }}
                className="font-hand-caveat animate-pulse inline-flex items-center gap-2 rounded-full border border-amber-300/55 bg-amber-950/75 px-6 py-2 text-xl font-semibold tracking-wide text-amber-100 shadow-xl backdrop-blur-sm transition hover:bg-amber-900/85"
              >
                <BookOpen className="h-4 w-4 text-amber-300" />
                Click Cover to Open
              </button>
              <span className="font-hand-patrick text-xs tracking-wider text-amber-200/70">
                Press Esc or click table to put back
              </span>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
