import {
  ChevronLeft,
  ChevronRight,
  ListOrdered,
  Volume2,
  VolumeX,
  BookLock,
} from "lucide-react";

/**
 * NavigationControls
 * Minimal wooden-desk-styled control bar placed outside the notebook pages
 * so the physical paper design remains completely unobstructed.
 */
export default function NavigationControls({
  canGoPrev,
  canGoNext,
  isAtIndex,
  pageLabel,
  isMuted,
  onPrevPage,
  onNextPage,
  onBackToIndex,
  onCloseNotebook,
  onToggleMute,
}) {
  return (
    <div
      role="toolbar"
      aria-label="Notebook Navigation Controls"
      className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-amber-200/20 bg-[#1c100a]/80 px-2.5 py-1.5 text-amber-100 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md sm:gap-2.5 sm:rounded-full sm:px-4 sm:py-2"
    >
      {/* Previous Page */}
      <button
        type="button"
        onClick={onPrevPage}
        disabled={!canGoPrev}
        title="Previous Page (Left Arrow)"
        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-amber-200/15 disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Current Page Indicator */}
      <div className="font-hand-patrick min-w-[120px] rounded-full border border-amber-200/15 bg-black/30 px-3 py-1 text-center text-sm tracking-wide text-amber-200/95">
        {pageLabel}
      </div>

      {/* Next Page */}
      <button
        type="button"
        onClick={onNextPage}
        disabled={!canGoNext}
        title="Next Page (Right Arrow)"
        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-amber-200/15 disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>

      <span
        aria-hidden="true"
        className="hidden h-5 w-[1px] bg-amber-200/20 sm:inline-block"
      />

      {/* Back to Index */}
      <button
        type="button"
        onClick={onBackToIndex}
        disabled={isAtIndex}
        title="Return to Index Page"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-amber-200/15 disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
      >
        <ListOrdered className="h-4 w-4 text-amber-300" />
        <span>Index</span>
      </button>

      {/* Sound On / Off */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-pressed={isMuted}
        title={isMuted ? "Unmute Page Sounds" : "Mute Page Sounds"}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-amber-200/15 sm:text-sm"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-rose-300" />
        ) : (
          <Volume2 className="h-4 w-4 text-emerald-300" />
        )}
        <span className="hidden md:inline">
          {isMuted ? "Sound Off" : "Sound On"}
        </span>
      </button>

      {/* Close Notebook */}
      <button
        type="button"
        onClick={onCloseNotebook}
        title="Close Notebook"
        className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/25 bg-rose-950/45 px-3 py-1.5 text-xs font-medium text-rose-100 transition hover:border-rose-300/45 hover:bg-rose-900/65 sm:text-sm"
      >
        <BookLock className="h-4 w-4" />
        <span>Close</span>
      </button>
    </div>
  );
}
