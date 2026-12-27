import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ListMusic,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const SCREEN_W = 186;
const SCREEN_H = 344;

// Exact 4 inner bezel corners normalized to the 1344x756 study-desk-scene.jpg
// Aligns flush against the inner edge of the metallic smartphone frame on all 4 sides
const SCREEN_CORNERS = [
  [827 / 1344, 505 / 756], // Top-Left
  [984 / 1344, 515 / 756], // Top-Right
  [958 / 1344, 703 / 756], // Bottom-Right
  [770 / 1344, 687 / 756], // Bottom-Left
];

/**
 * Solves an 8x8 linear system via Gaussian elimination to compute the exact
 * CSS matrix3d() planar homography mapping a flat (srcW x srcH) UI plane onto
 * 4 perspective-warped destination points.
 */
function computeHomographyMatrix3d(srcW, srcH, dst) {
  const src = [
    [0, 0],
    [srcW, 0],
    [srcW, srcH],
    [0, srcH],
  ];

  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }

  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];

    const pivot = A[i][i];
    if (Math.abs(pivot) < 1e-10) return "";
    for (let k = i + 1; k < n; k++) {
      const factor = A[k][i] / pivot;
      for (let j = i; j < n; j++) A[k][j] -= factor * A[i][j];
      b[k] -= factor * b[i];
    }
  }

  const h = Array.from({ length: n }, () => 0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < n; j++) sum -= A[i][j] * h[j];
    h[i] = sum / A[i][i];
  }

  const [h0, h1, h2, h3, h4, h5, h6, h7] = h;
  return `matrix3d(${h0}, ${h3}, 0, ${h6}, ${h1}, ${h4}, 0, ${h7}, 0, 0, 1, 0, ${h2}, ${h5}, 0, 1)`;
}

/**
 * Strips file extension and any parenthetical/bracketed tags so only clean song titles show.
 */
function cleanSongTitle(filePath) {
  const filename = filePath.split("/").pop() || filePath;
  return filename
    .replace(/\.[^/.]+$/, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s*\[[^\]]*\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const audioModules = import.meta.glob(
  "../assets/audio/*.{mp3,wav,ogg,m4a,MP3}",
  {
    eager: true,
    import: "default",
  }
);

export const PLAYLIST_TRACKS = Object.entries(audioModules)
  .map(([path, src], index) => ({
    id: `song-${index + 1}`,
    title: cleanSongTitle(path),
    src,
  }))
  .sort((a, b) => a.title.localeCompare(b.title));

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * MobileMusicPlayer
 * Renders a live perspective-warped interactive OLED smartphone screen directly
 * inside the phone bezel on the wooden desk, synced with the upper-right
 * frosted-glass "Now Playing" playlist card and HTML5 Audio playback.
 */
export default function MobileMusicPlayer({ stageRef }) {
  const [playerOpen, setPlayerOpen] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [screenMatrix, setScreenMatrix] = useState("");
  const [isPhoneHovered, setIsPhoneHovered] = useState(false);

  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  isPlayingRef.current = isPlaying;

  const hasTracks = PLAYLIST_TRACKS.length > 0;
  const currentTrack = hasTracks
    ? PLAYLIST_TRACKS[trackIndex]
    : { id: "none", title: "No Audio Files", src: "" };

  // Keep the virtual OLED phone screen pixel-aligned to the desk stage on resize
  const updateMatrix = useCallback(() => {
    const el = stageRef?.current;
    if (!el) return;
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    const dst = SCREEN_CORNERS.map(([nx, ny]) => [nx * w, ny * h]);
    const mat = computeHomographyMatrix3d(SCREEN_W, SCREEN_H, dst);
    if (mat) setScreenMatrix(mat);
  }, [stageRef]);

  useEffect(() => {
    const el = stageRef?.current;
    if (!el) return;
    updateMatrix();
    const rafId = requestAnimationFrame(updateMatrix);
    window.addEventListener("resize", updateMatrix);
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateMatrix);
      ro.observe(el);
    }
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateMatrix);
      ro?.disconnect();
    };
  }, [stageRef, updateMatrix]);

  // Persistent HTMLAudioElement for reliable playback
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDurationSec(audio.duration);
      }
    };
    const handleTimeUpdate = () => {
      setCurrentSec(audio.currentTime || 0);
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDurationSec(audio.duration);
      }
    };
    const handleEnded = () => {
      if (!hasTracks) return;
      setCurrentSec(0);
      setTrackIndex((prev) => (prev + 1) % PLAYLIST_TRACKS.length);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [hasTracks]);

  // Sync audio source on track change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack.src) return;
    if (audio.src !== new URL(currentTrack.src, window.location.href).href) {
      audio.src = currentTrack.src;
      audio.load();
    }
    if (isPlayingRef.current) {
      audio.play().catch(() => {});
    }
  }, [currentTrack.src]);

  // Sync volume & mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handleTogglePlay = (e) => {
    e?.stopPropagation();
    if (!hasTracks) return;
    const audio = audioRef.current;
    if (isPlaying) {
      audio?.pause();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (audio && currentTrack.src) {
        if (!audio.src) audio.src = currentTrack.src;
        audio.play().catch(() => {});
      }
    }
  };

  const handleSelectTrack = (idx) => {
    const nextTrack = PLAYLIST_TRACKS[idx];
    if (!nextTrack) return;
    setCurrentSec(0);
    setDurationSec(0);
    setTrackIndex(idx);
    setIsPlaying(true);
    const audio = audioRef.current;
    if (audio) {
      audio.src = nextTrack.src;
      audio.load();
      audio.play().catch(() => {});
    }
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (!hasTracks) return;
    handleSelectTrack((trackIndex + 1) % PLAYLIST_TRACKS.length);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (!hasTracks) return;
    handleSelectTrack(
      (trackIndex - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length
    );
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio || !durationSec) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetTime = ratio * durationSec;
    audio.currentTime = targetTime;
    setCurrentSec(targetTime);
  };

  const progressPct =
    durationSec > 0 ? Math.min(100, (currentSec / durationSec) * 100) : 0;

  return (
    <>
      {/* Hover Tooltip anchored cleanly above Smartphone */}
      <div
        className="pointer-events-none absolute z-30"
        style={{ left: "58.2%", top: "65.5%", width: "15.2%", height: "27%" }}
      >
        <div
          role="tooltip"
          className={`pointer-events-none absolute -top-9 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171412]/90 px-3 py-1.5 text-xs font-medium tracking-wide text-amber-50 shadow-2xl backdrop-blur-md transition-all duration-200 ${
            isPhoneHovered
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-1 scale-95 opacity-0"
          }`}
        >
          <Music className="h-3.5 w-3.5 text-amber-300" />
          <span>Play Music</span>
        </div>
      </div>

      {/* Live Perspective-Matched Interactive Smartphone Screen */}
      {screenMatrix && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setPlayerOpen((prev) => !prev);
          }}
          onMouseEnter={() => setIsPhoneHovered(true)}
          onMouseLeave={() => setIsPhoneHovered(false)}
          aria-label="Interactive Smartphone Music Player"
          className="absolute top-0 left-0 z-20 cursor-pointer overflow-hidden border-[2.5px] border-[#05060c] bg-[#05060c] text-white select-none"
          style={{
            width: `${SCREEN_W}px`,
            height: `${SCREEN_H}px`,
            borderRadius: "10px / 16px",
            transformOrigin: "0 0",
            transform: screenMatrix,
          }}
        >
          {/* Inner OLED Display */}
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#090c1a] via-[#0f142c] to-[#060812] px-3 pt-2 pb-2 shadow-[inset_0_0_14px_rgba(0,0,0,0.85)]"
            style={{ borderRadius: "8px / 13px" }}
          >
            {/* Top Status Bar & Flush Notch */}
            <div className="relative flex items-center justify-between pt-0.5 text-[9.5px] text-white/80">
              <span className="font-semibold tracking-tight">19:52</span>
              <div className="absolute -top-2 left-1/2 flex h-[15px] w-[62px] -translate-x-1/2 items-center justify-center rounded-b-[8px] bg-[#05060c]">
                <span className="h-[2px] w-6 rounded-full bg-white/10" />
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPlayerOpen((prev) => !prev);
                }}
                title="Open Playlist"
                aria-label="Open study music player from smartphone"
                className="cursor-pointer rounded p-0.5 text-sky-300 transition hover:bg-white/10"
              >
                <ListMusic className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Glowing Sunset Album Artwork (True 3D Perspective Proportions) */}
            <div className="my-auto flex flex-col items-center">
              <div
                className="relative flex h-[88px] w-[88px] items-center justify-center rounded-full border border-amber-200/35 shadow-[0_0_22px_rgba(251,146,60,0.35)]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 62%, #fbbf24 0%, #ea580c 38%, #312e81 74%, #0f172a 100%)",
                }}
              >
                <div className="h-5 w-5 rounded-full border border-white/25 bg-[#090c1a]/70" />
              </div>

              {/* Dynamic Song Name & Track Indicator (Updates live!) */}
              <div className="mt-3 w-full px-1 text-center">
                <p className="truncate text-[14.5px] leading-tight font-bold tracking-tight text-white">
                  {currentTrack.title}
                </p>
                <p className="mt-1 truncate text-[10px] text-indigo-200/75">
                  Track {trackIndex + 1} / {PLAYLIST_TRACKS.length} • Tamil
                </p>
              </div>
            </div>

            {/* Live Equalizer Bars */}
            <div
              aria-hidden="true"
              className="mx-auto flex h-8 w-full items-end justify-center gap-1 px-1.5"
            >
              {[
                0.42, 0.85, 0.55, 1, 0.72, 0.92, 0.5, 0.96, 0.65, 0.82, 0.48,
                0.76, 0.4,
              ].map((s, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 rounded-t-sm bg-gradient-to-t from-indigo-500 via-violet-400 to-sky-300 ${
                    isPlaying ? "eq-bar-anim" : "opacity-60"
                  }`}
                  style={{
                    height: `${Math.round(s * 28)}px`,
                    animationDelay: `${idx * 0.08}s`,
                  }}
                />
              ))}
            </div>

            {/* Progress Bar & Time */}
            <div className="mt-2 space-y-1">
              <div
                onClick={handleSeek}
                className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/20"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-300 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex justify-between text-[8.5px] text-white/65">
                <span>{formatTime(currentSec)}</span>
                <span>{formatTime(durationSec)}</span>
              </div>
            </div>

            {/* Interactive Phone Transport Buttons */}
            <div className="mt-1.5 flex items-center justify-around">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted((m) => !m);
                }}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="cursor-pointer rounded-full p-1 text-white/75 transition hover:bg-white/10"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5 text-rose-300" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Phone previous song"
                className="cursor-pointer rounded-full p-1 text-white/90 transition hover:bg-white/10"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Phone pause song" : "Phone play song"}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 to-indigo-400 text-white shadow-[0_0_14px_rgba(139,92,246,0.75)] transition hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Phone next song"
                className="cursor-pointer rounded-full p-1 text-white/90 transition hover:bg-white/10"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPlayerOpen((prev) => !prev);
                }}
                aria-label="Toggle Now Playing playlist"
                className="cursor-pointer rounded-full p-1 text-sky-300 transition hover:bg-white/10"
              >
                <ListMusic className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Subtle iOS Home Bar */}
            <div className="mx-auto mt-1 h-[3px] w-14 rounded-full bg-white/25" />

            {/* Subtle OLED Glass Reflection Diagonal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 36%, transparent 52%)",
              }}
            />
          </div>
        </div>
      )}

      {/* Floating Frosted-Glass "Now Playing" Panel in Upper-Right */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {playerOpen && (
              <motion.div
                key="now-playing-glass-card"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed top-3 right-3 z-50 max-h-[calc(100dvh-1.5rem)] w-[min(295px,92vw)] overflow-y-auto rounded-2xl border border-white/20 bg-[#1a1715]/84 p-3.5 text-amber-50 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:top-4 sm:right-5 sm:p-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Music className="h-4 w-4 text-sky-300" />
                <span className="text-xs font-semibold tracking-wide text-white/95">
                  Now Playing
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div aria-hidden="true" className="flex h-3.5 items-end gap-0.5">
                  {[0.5, 1, 0.7, 0.9].map((s, idx) => (
                    <span
                      key={idx}
                      className={`w-1 rounded-t-sm bg-sky-400 ${
                        isPlaying ? "eq-bar-anim" : "opacity-50"
                      }`}
                      style={{
                        height: `${Math.round(s * 13)}px`,
                        animationDelay: `${idx * 0.12}s`,
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPlayerOpen(false)}
                  aria-label="Close music player"
                  className="rounded-full p-1 text-white/65 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Active Track Featured Card */}
            <div className="mt-3 flex items-center gap-3">
              <div
                className="h-12 w-12 shrink-0 rounded-lg border border-white/20 shadow-md"
                style={{
                  background:
                    "radial-gradient(circle at 50% 62%, #fbbf24 0%, #ea580c 36%, #312e81 74%, #0f172a 100%)",
                }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {currentTrack.title}
                </p>
                <p className="truncate text-xs text-zinc-300/75">
                  Track {trackIndex + 1} of {PLAYLIST_TRACKS.length}
                </p>
              </div>
            </div>

            {/* Clickable Progress Bar & Time */}
            <div className="mt-2.5 space-y-1">
              <div
                role="slider"
                tabIndex={0}
                aria-label="Song progress"
                aria-valuemin={0}
                aria-valuemax={Math.round(durationSec || 0)}
                aria-valuenow={Math.round(currentSec)}
                onClick={handleSeek}
                className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/15"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-zinc-300/75">
                <span>{isPlaying ? "Playing" : "Paused"}</span>
                <span>
                  {formatTime(currentSec)} / {formatTime(durationSec)}
                </span>
              </div>
            </div>

            {/* Clean Track List (Song Names Only, Brackets Stripped) */}
            <div className="mt-2.5 max-h-40 space-y-1 overflow-y-auto border-t border-white/10 pt-2 notebook-scroll">
              {PLAYLIST_TRACKS.map((track, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(idx)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition ${
                      active
                        ? "bg-white/15 text-white"
                        : "text-zinc-300/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {active && isPlaying ? (
                      <Pause className="h-3 w-3 shrink-0 text-sky-300" />
                    ) : (
                      <Play className="h-3 w-3 shrink-0 text-white/75" />
                    )}
                    <span className="min-w-0 flex-1 truncate text-xs font-medium">
                      {track.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Transport & Volume Bar */}
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous song"
                  className="rounded-full p-1.5 text-white/85 transition hover:bg-white/10"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause song" : "Play song"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#151311] shadow transition hover:bg-amber-200"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next song"
                  className="rounded-full p-1.5 text-white/85 transition hover:bg-white/10"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  className="rounded p-1 text-white/80 hover:bg-white/10"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-rose-300" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setIsMuted(false);
                    setVolume(parseFloat(e.target.value));
                  }}
                  aria-label="Volume"
                  className="h-1 w-16 accent-sky-400"
                />
              </div>
            </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
