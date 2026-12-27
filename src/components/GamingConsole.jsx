import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import GamingPadModal from "./GamingPadModal";

/**
 * GamingConsole
 * Interactive hotspot aligned over the upright retro handheld gaming console
 * sitting on the wooden study desk. Clicking opens the playable PocketBoy Studio
 * console (Snake, Pac-Man, and Tetris with tactile button controls).
 */
export default function GamingConsole() {
  const [padOpen, setPadOpen] = useState(false);

  return (
    <>
      <div
        className="desk-object-group absolute z-20 select-none"
        style={{
          left: "73.5%",
          top: "25.0%",
          width: "18.3%",
          height: "21.2%",
        }}
      >
        {/* Hover Tooltip */}
        <div
          role="tooltip"
          className="desk-tooltip pointer-events-none absolute -top-8 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md"
        >
          <Gamepad2 className="h-3.5 w-3.5 text-emerald-300" />
          <span>Play Games</span>
        </div>

        {/* Clickable Console + Dock Target */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPadOpen(true);
          }}
          aria-label="Open retro handheld gaming console"
          className="group relative h-full w-full cursor-pointer bg-transparent focus:outline-none"
          style={{
            clipPath:
              "polygon(0% 0%, 100% 6%, 100% 80%, 78% 82%, 75% 100%, 17% 95%, 17% 75%, 0% 72%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(ellipse at 48% 45%, rgba(52, 211, 153, 0.16) 0%, transparent 70%)",
            }}
          />
        </button>
      </div>

      {/* Playable Retro Handheld Console Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {padOpen && <GamingPadModal onClose={() => setPadOpen(false)} />}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
