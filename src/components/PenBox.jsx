import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { PenTool } from "lucide-react";
import SketchPad from "./SketchPad";

/**
 * PenBox
 * Interactive hotspot over the wooden "Dream Big" Pen Box with 4 pens on the
 * lower-right desk. Clicking opens an interactive SketchPad overlay.
 */
export default function PenBox() {
  const [sketchOpen, setSketchOpen] = useState(false);

  return (
    <>
      <div
        className="desk-object-group absolute z-20 select-none"
        style={{
          left: "81.0%",
          top: "54.5%",
          width: "17.2%",
          height: "28.0%",
        }}
      >
        {/* Hover Tooltip */}
        <div
          role="tooltip"
          className="desk-tooltip pointer-events-none absolute -top-7 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md"
        >
          <PenTool className="h-3.5 w-3.5 text-amber-300" />
          <span>Open Sketchpad</span>
        </div>

        {/* Clickable Pen Box Target with Subtle Warm Sheen on Hover */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSketchOpen(true);
          }}
          aria-label="Open desk sketchpad from pen box"
          className="group relative h-full w-full cursor-pointer bg-transparent focus:outline-none"
          style={{
            clipPath:
              "polygon(18% 0%, 99% 6%, 89% 99%, 1% 83%, 2% 38%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(ellipse at 50% 55%, rgba(255, 224, 160, 0.16) 0%, transparent 72%)",
            }}
          />
        </button>
      </div>

      {/* Interactive Sketchpad Overlay */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {sketchOpen && <SketchPad onClose={() => setSketchOpen(false)} />}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
