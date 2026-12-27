import { useRef, useState } from "react";
import { BookOpen } from "lucide-react";
import DeskLamp from "./DeskLamp";
import Laptop from "./Laptop";
import PhotoFrame from "./PhotoFrame";
import MobileMusicPlayer from "./MobileMusicPlayer";
import PenBox from "./PenBox";
import GamingConsole from "./GamingConsole";

const NOTEBOOK_BOX = { left: 18.8, top: 42.4, width: 33.4, height: 48.2 };

/**
 * StudyDesk
 * Full-screen photorealistic interactive 3D study desk scene matching the
 * "R. DHINESH KUMAR — Daily Task Notebook" and "Dream Big" Pen Box layout.
 */
export default function StudyDesk({
  notebookStage,
  onSelectNotebook,
  totalTasks,
  completedTasks,
}) {
  const [lampOn, setLampOn] = useState(true);
  const [laptopOpen, setLaptopOpen] = useState(false);
  const stageRef = useRef(null);

  const isNotebookClosed = notebookStage === "closed";
  const isNotebookZooming = notebookStage === "zoomed";

  return (
    <div className="study-room-bg relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#0c0805]">
      {/* Full-Screen Study Desk Stage: zero scroll & zero side gaps */}
      <div
        ref={stageRef}
        className="desk-stage-frame relative shrink-0 transition-all duration-500 ease-out"
        style={{
          filter: lampOn
            ? "brightness(1.02) saturate(1.04)"
            : "brightness(0.46) contrast(1.06) saturate(0.76)",
          transform: isNotebookZooming ? "scale(1.08)" : "scale(1)",
          transformOrigin: "34% 64%",
        }}
      >
        {/* Clean Photorealistic Study Desk Base Scene */}
        <img
          src="/assets/images/study-desk-scene.jpg"
          alt="Interactive wooden study desk with lamp, R. Dhinesh Kumar Daily Task Notebook, laptop, Ajith Kumar photo frame, interactive smartphone, and Dream Big pen box"
          draggable={false}
          className="h-full w-full select-none object-fill"
        />

        {/* Smooth Evening Cool Shadow Overlay when Desk Lamp is OFF */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-700"
          style={{
            opacity: lampOn ? 0 : 1,
            background:
              "radial-gradient(ellipse 75% 75% at 50% 45%, rgba(12,16,28,0.18) 0%, rgba(5,6,14,0.48) 100%)",
          }}
        />

        {/* Subtle Warm Tungsten Glow when Desk Lamp is ON */}
        <div
          aria-hidden="true"
          className="lamp-warm-cone pointer-events-none absolute inset-0 z-10 transition-opacity duration-700"
          style={{ opacity: lampOn ? 0.45 : 0 }}
        />

        {/* ---------------- INTERACTIVE DESK OBJECTS ---------------- */}

        {/* A. Interactive Desk Lamp (Upper-Left) */}
        <DeskLamp
          isOn={lampOn}
          onToggle={() => setLampOn((prev) => !prev)}
        />

        {/* B. Daily Task Notebook (Left-Center, exact book polygon) */}
        {isNotebookClosed && (
          <div
            className="desk-object-group absolute z-20"
            style={{
              left: `${NOTEBOOK_BOX.left}%`,
              top: `${NOTEBOOK_BOX.top}%`,
              width: `${NOTEBOOK_BOX.width}%`,
              height: `${NOTEBOOK_BOX.height}%`,
            }}
          >
            {/* Hover Tooltip */}
            <div
              role="tooltip"
              className="desk-tooltip pointer-events-none absolute -top-8 left-[45%] z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>Open Notebook</span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectNotebook();
              }}
              aria-label={`Open Daily Task Notebook (${completedTasks} of ${totalTasks} tasks logged)`}
              className="group relative h-full w-full cursor-pointer bg-transparent focus:outline-none"
              style={{
                clipPath:
                  "polygon(0.6% 9.1%, 65.9% 0.4%, 98.8% 79.0%, 17.1% 98.8%)",
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse at 45% 45%, rgba(255, 226, 158, 0.15) 0%, rgba(255, 210, 120, 0.04) 55%, transparent 80%)",
                }}
              />
            </button>
          </div>
        )}

        {/* C. Ajith Kumar Photo Frame (Back-Center-Right) */}
        <PhotoFrame />

        {/* D. Closed Laptop (Center-Right) */}
        <Laptop
          isOpen={laptopOpen}
          onOpen={() => setLaptopOpen(true)}
          onClose={() => setLaptopOpen(false)}
          totalTasks={totalTasks}
          completedTasks={completedTasks}
        />

        {/* E. Live Interactive Smartphone Screen + Upper-Right Now Playing Card */}
        <MobileMusicPlayer stageRef={stageRef} />

        {/* F. Wooden "Dream Big" Pen Box (Lower-Right) */}
        <PenBox />

        {/* G. Upright Retro Handheld Gaming Console (Upper-Right Desk) */}
        <GamingConsole />
      </div>

      {/* Mobile Portrait Helper Hint */}
      <div className="px-4 py-2 text-center md:hidden">
        <p className="font-hand-patrick text-xs text-amber-100/80">
          Tap the Lamp, Notebook, Photo, Laptop, Phone, Pen Box, or Game Pad
        </p>
      </div>
    </div>
  );
}
