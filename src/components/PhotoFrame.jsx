import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Image as ImageIcon, User, X } from "lucide-react";

const BOX = { left: 51.0, top: 2.2, width: 17.2, height: 36.6 };

/**
 * PhotoFrame
 * Interactive hotspot over the standing Ajith Kumar photo frame.
 * Reacts cleanly in-place on hover (subtle warm sheen, no double-edge shift)
 * and supports replacing the portrait anytime via `public/assets/ajith-kumar.jpg`.
 */
export default function PhotoFrame() {
  const [customImgLoaded, setCustomImgLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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
        {/* Optional replaceable portrait overlay (active when user adds public/assets/ajith-kumar.jpg) */}
        <img
          src="/assets/ajith-kumar.jpg"
          alt="Ajith Kumar portrait"
          onLoad={() => setCustomImgLoaded(true)}
          onError={() => setCustomImgLoaded(false)}
          className={`pointer-events-none absolute object-cover object-top transition-opacity duration-300 ${
            customImgLoaded ? "opacity-100" : "hidden"
          }`}
          style={{
            left: "12%",
            top: "6%",
            width: "78%",
            height: "88%",
            transform: "rotate(1.6deg)",
          }}
        />

        {/* Hover Tooltip */}
        <div
          role="tooltip"
          className="desk-tooltip pointer-events-none absolute top-[24%] left-[90%] z-30 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md"
        >
          <ImageIcon className="h-3.5 w-3.5 text-amber-300" />
          <span>Ajith Kumar Photo</span>
        </div>

        {/* Interactive Frame Click Target */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(true);
          }}
          aria-label="Inspect Ajith Kumar photo frame"
          className="group relative h-full w-full cursor-pointer bg-transparent focus:outline-none"
          style={{
            clipPath:
              "polygon(10.4% 0.5%, 98.9% 3.7%, 90.7% 99.5%, 1.1% 95.3%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(128deg, rgba(255, 240, 200, 0.14) 0%, transparent 65%)",
            }}
          />
        </button>
      </div>

      {/* Frame Closeup View */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[340px] rounded-lg border-4 border-[#3c2212] bg-[#1b110b] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo preview"
                className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#191410] text-amber-100 shadow-lg hover:bg-[#2a2019]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded border border-black/60 bg-[#120d0a]">
                {customImgLoaded ? (
                  <img
                    src="/assets/ajith-kumar.jpg"
                    alt="Ajith Kumar"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                ) : (
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/assets/images/study-desk-scene.jpg"
                      alt="Ajith Kumar framed portrait"
                      className="h-full w-full object-cover"
                      style={{
                        objectPosition: "59.5% 18%",
                        transform: "scale(3.15)",
                        transformOrigin: "60% 18%",
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-amber-100/80">
                <span className="font-embossed flex items-center gap-1.5 tracking-wider uppercase">
                  <User className="h-3.5 w-3.5 text-amber-300" />
                  Ajith Kumar
                </span>
                <span className="text-[10px] text-amber-200/55">
                  Replaceable via /assets/ajith-kumar.jpg
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
