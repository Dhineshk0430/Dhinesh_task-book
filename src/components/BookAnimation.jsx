import { AnimatePresence, motion } from "framer-motion";
import ClosedNotebook from "./ClosedNotebook";

/**
 * BookAnimation
 * Orchestrates the spatial sequence from Desk -> Zoomed Cover -> 3D Cover Swing -> Open Notebook.
 */
export default function BookAnimation({
  stage,
  onSelectNotebook,
  onOpenBook,
  onReturnToDesk,
  totalTasks,
  completedTasks,
  children,
}) {
  const isZoomed = stage === "zoomed";
  const isOpening = stage === "opening";
  const isOpen = stage === "open" || stage === "opening";

  if (stage === "closed") return null;

  return (
    <div className="book-stage fixed inset-0 z-40 flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-3 py-3 sm:px-6 sm:py-4">
      {/* Background dim & blur */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (isZoomed) onReturnToDesk();
        }}
        className={`fixed inset-0 transition-all duration-500 ${
          isZoomed
            ? "cursor-pointer bg-black/55 backdrop-blur-[5px]"
            : "pointer-events-none bg-black/55 backdrop-blur-[5px]"
        }`}
      />

      {/* Zoomed Closed Notebook Cover Stage */}
      <AnimatePresence mode="wait">
        {isZoomed && (
          <motion.div
            key="zoomed-cover"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22 } }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex items-center justify-center"
          >
            <ClosedNotebook
              stage={stage}
              onSelectNotebook={onSelectNotebook}
              onOpenBook={onOpenBook}
              totalTasks={totalTasks}
              completedTasks={completedTasks}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open Notebook Stage + 3D Cover Opening Swing */}
      {isOpen && (
        <motion.div
          key="open-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="preserve-3d relative z-20 flex w-full max-w-[1060px] flex-col items-center justify-center"
        >
          <div className="preserve-3d relative w-full">
            {children}

            {/* Animated 3D Front Cover swinging open from right-covering position to left (-180deg) */}
            <AnimatePresence>
              {isOpening && (
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: -178, opacity: 0 }}
                  transition={{
                    rotateY: { duration: 0.78, ease: [0.36, 0.08, 0.24, 1] },
                    opacity: { duration: 0.25, delay: 0.56 },
                  }}
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute top-0 right-0 bottom-0 left-1/2 z-50 hidden md:block"
                >
                  {/* Outside of swinging front cover */}
                  <div
                    className="notebook-cover-surface backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-r-xl border border-amber-200/10 p-8 shadow-2xl"
                    style={{ transform: "rotateY(0deg)" }}
                  >
                    <div className="cover-stitching absolute inset-3 rounded-r-lg" />
                    <div className="font-embossed embossed-gold-title text-center text-2xl font-bold tracking-wider">
                      Daily Task Notebook
                    </div>
                    <p className="font-hand-caveat embossed-gold-subtitle mt-2 text-lg">
                      My Learning Journal
                    </p>
                  </div>

                  {/* Inside front cover endpaper (visible once cover passes -90deg) */}
                  <div
                    className="endpaper-surface backface-hidden absolute inset-0 rounded-l-xl border-r border-amber-900/20 shadow-inner"
                    style={{ transform: "rotateY(180deg)" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
}
