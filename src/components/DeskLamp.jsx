import { Lightbulb } from "lucide-react";

/**
 * DeskLamp
 * Interactive hotspot over the matte-black & brass architect lamp in the
 * upper-left corner. Clicking toggles the desk lighting smoothly ON/OFF
 * without any dark circle overlay or rectangular hover border.
 */
export default function DeskLamp({ isOn, onToggle }) {
  return (
    <div
      className="desk-object-group absolute z-20"
      style={{
        left: "2.5%",
        top: "0%",
        width: "24%",
        height: "44%",
      }}
    >
      {/* Subtle warm halo pulse on hover when ON (no box border) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          left: "44%",
          top: "28%",
          width: "46%",
          height: "36%",
          background:
            "radial-gradient(circle, rgba(255, 214, 130, 0.25) 0%, transparent 72%)",
        }}
      />

      {/* Hover Tooltip */}
      <div
        role="tooltip"
        className="desk-tooltip pointer-events-none absolute top-[54%] left-[64%] z-30 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md"
      >
        <Lightbulb
          className={`h-3.5 w-3.5 ${
            isOn ? "text-amber-300" : "text-zinc-400"
          }`}
        />
        <span>Toggle Lamp</span>
      </div>

      {/* Borderless Clickable Lamp Hitbox */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        aria-pressed={isOn}
        aria-label={`Toggle desk lamp (currently ${isOn ? "on" : "off"})`}
        className="h-full w-full cursor-pointer bg-transparent focus:outline-none"
      />
    </div>
  );
}
