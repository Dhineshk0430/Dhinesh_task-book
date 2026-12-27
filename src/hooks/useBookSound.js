import { useCallback, useEffect, useRef, useState } from "react";

const SOUND_PATHS = {
  open: "/sounds/book-open.mp3",
  forward: "/sounds/page-forward.mp3",
  backward: "/sounds/page-backward.mp3",
  close: "/sounds/book-close.mp3",
};

/**
 * Synthesizes realistic paper/cover sounds via Web Audio API as a graceful
 * fallback whenever external MP3 assets are missing or fail to decode.
 */
function playSynthesizedFallback(ctx, type) {
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === "open" || type === "close") {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(type === "close" ? 96 : 72, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.18);
    oscGain.gain.setValueAtTime(type === "close" ? 0.22 : 0.12, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  // Filtered noise burst for paper rustle
  const duration = type === "open" ? 0.42 : type === "close" ? 0.25 : 0.28;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(type === "backward" ? 1350 : 1850, now);
  filter.Q.setValueAtTime(1.1, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + duration * 0.35);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + duration);
}

/**
 * Custom hook managing HTML5 Audio playback for book opening, closing,
 * and page turns, with autoplay-safe user-interaction gating and fallback synthesis.
 */
export function useBookSound() {
  const [isMuted, setIsMuted] = useState(false);
  const audioTemplatesRef = useRef({});
  const audioContextRef = useRef(null);
  const hasInteractedRef = useRef(false);

  // Preload HTML5 Audio elements gracefully
  useEffect(() => {
    const templates = {};
    Object.entries(SOUND_PATHS).forEach(([key, src]) => {
      try {
        const audio = new Audio(src);
        audio.preload = "auto";
        audio.volume = key === "open" || key === "close" ? 0.55 : 0.45;
        templates[key] = { element: audio, failed: false };
        audio.addEventListener(
          "error",
          () => {
            if (templates[key]) templates[key].failed = true;
          },
          { once: true }
        );
      } catch {
        templates[key] = { element: null, failed: true };
      }
    });
    audioTemplatesRef.current = templates;

    const unlock = () => {
      hasInteractedRef.current = true;
      if (!audioContextRef.current && typeof window !== "undefined") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          audioContextRef.current = new AudioCtx();
        }
      }
      if (audioContextRef.current?.state === "suspended") {
        audioContextRef.current.resume().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const playSound = useCallback(
    (type, volumeScale = 1) => {
      if (isMuted) return;
      // Comply with browser autoplay rules: only emit sound after user gesture
      if (!hasInteractedRef.current) return;

      const template = audioTemplatesRef.current[type];
      if (template && template.element && !template.failed) {
        try {
          const instance = template.element.cloneNode(true);
          const baseVol = type === "open" || type === "close" ? 0.58 : 0.48;
          instance.volume = Math.min(1, Math.max(0.05, baseVol * volumeScale));
          const playPromise = instance.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
              playSynthesizedFallback(audioContextRef.current, type);
            });
          }
          return;
        } catch {
          // Fall through to synthesized sound
        }
      }

      playSynthesizedFallback(audioContextRef.current, type);
    },
    [isMuted]
  );

  const markUserInteraction = useCallback(() => {
    hasInteractedRef.current = true;
    if (!audioContextRef.current && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioContextRef.current = new AudioCtx();
      }
    }
    if (audioContextRef.current?.state === "suspended") {
      audioContextRef.current.resume().catch(() => {});
    }
  }, []);

  const toggleMute = useCallback(() => {
    markUserInteraction();
    setIsMuted((prev) => !prev);
  }, [markUserInteraction]);

  return {
    isMuted,
    toggleMute,
    playSound,
    markUserInteraction,
  };
}
