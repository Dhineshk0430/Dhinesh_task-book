import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Eraser,
  PenTool,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";

const STORAGE_SKETCH_KEY = "daily-task-notebook-sketch-v1";

const PEN_COLORS = [
  { id: "black", label: "Black Ink", color: "#1c1917" },
  { id: "blue", label: "Blue Ink", color: "#1d4ed8" },
  { id: "red", label: "Red Ink", color: "#b91c1c" },
  { id: "graphite", label: "Graphite", color: "#57534e" },
];

const PEN_SIZES = [
  { id: "fine", label: "Fine", width: 2.5 },
  { id: "med", label: "Med", width: 5.5 },
  { id: "bold", label: "Bold", width: 10 },
];

/**
 * SketchPad
 * Interactive HTML5 Canvas sketchpad matching the 4 pens in the wooden PenBox
 * (Black, Blue, Red, Graphite) plus Eraser, Undo, Clear, Download PNG, and
 * automatic localStorage persistence.
 */
export default function SketchPad({ onClose }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const historyRef = useRef([]);

  const [tool, setTool] = useState("pen"); // 'pen' | 'eraser'
  const [penColor, setPenColor] = useState(PEN_COLORS[0].color);
  const [penSize, setPenSize] = useState(PEN_SIZES[1].width);
  const [paperStyle, setPaperStyle] = useState("dot"); // 'plain' | 'dot' | 'ruled'
  const [canUndo, setCanUndo] = useState(false);

  // Close cleanly on Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL("image/png");
      historyRef.current = [...historyRef.current.slice(-19), dataUrl];
      setCanUndo(historyRef.current.length > 1);
      window.localStorage.setItem(STORAGE_SKETCH_KEY, dataUrl);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  // Initialize crisp canvas dimensions & restore saved sketch
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = containerRef.current;
    if (!canvas || !wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(240, Math.floor(rect.height));

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const saved = (() => {
      try {
        return window.localStorage.getItem(STORAGE_SKETCH_KEY);
      } catch {
        return null;
      }
    })();

    if (saved) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, w, h);
        historyRef.current = [saved];
        setCanUndo(false);
      };
      img.src = saved;
    } else {
      historyRef.current = [canvas.toDataURL("image/png")];
      setCanUndo(false);
    }
  }, []);

  const getPointerPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPointerPos(e);
    lastPointRef.current = pt;

    const ctx = canvas.getContext("2d");
    ctx.save();
    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = penSize * 2.8;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor;
      ctx.fillStyle = penColor;
      ctx.lineWidth = penSize;
    }
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, (tool === "eraser" ? penSize * 1.4 : penSize / 2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pt = getPointerPos(e);
    const ctx = canvas.getContext("2d");

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = penSize * 2.8;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor;
      ctx.lineWidth = penSize;
    }
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    saveSnapshot();
  };

  const handleUndo = () => {
    if (historyRef.current.length <= 1) return;
    const canvas = canvasRef.current;
    const wrapper = containerRef.current;
    if (!canvas || !wrapper) return;

    const nextHistory = historyRef.current.slice(0, -1);
    historyRef.current = nextHistory;
    setCanUndo(nextHistory.length > 1);

    const prevUrl = nextHistory[nextHistory.length - 1];
    const rect = wrapper.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
      try {
        window.localStorage.setItem(STORAGE_SKETCH_KEY, prevUrl);
      } catch {
        // Ignore
      }
    };
    img.src = prevUrl;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const wrapper = containerRef.current;
    if (!canvas || !wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, rect.width, rect.height);
    saveSnapshot();
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const wrapper = containerRef.current;
    if (!canvas || !wrapper) return;
    // Composite drawing onto cream paper background for download
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext("2d");
    ectx.fillStyle = "#faf1d6";
    ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ectx.drawImage(canvas, 0, 0);

    const link = document.createElement("a");
    link.download = "study-sketch.png";
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  const paperBgStyle =
    paperStyle === "ruled"
      ? {
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 29px, rgba(94, 134, 184, 0.28) 29px, rgba(94, 134, 184, 0.28) 30px)",
        }
      : paperStyle === "dot"
        ? {
            backgroundImage:
              "radial-gradient(rgba(87, 82, 73, 0.28) 1.2px, transparent 1.2px)",
            backgroundSize: "20px 20px",
          }
        : {};

  return (
    <motion.div
      key="sketchpad-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Desk Sketchpad"
        initial={{ scale: 0.94, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 14, opacity: 0 }}
        transition={{ type: "spring", stiffness: 230, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[min(86dvh,620px)] max-h-[90dvh] w-full max-w-[860px] flex-col overflow-hidden rounded-2xl border border-amber-200/20 bg-[#1a110b] shadow-[0_30px_80px_rgba(0,0,0,0.9)]"
      >
        {/* Top Studio Toolbar */}
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/15 bg-[#23160e] px-3 py-2.5 text-amber-50 sm:px-5">
          <div className="flex items-center gap-2">
            <PenTool className="h-4 w-4 text-amber-300" />
            <span className="font-hand-caveat text-xl font-bold tracking-wide text-amber-100">
              Desk Sketchpad
            </span>
          </div>

          {/* Pen Colors (matching the 4 pens in the PenBox) & Eraser */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {PEN_COLORS.map((p) => {
              const active = tool === "pen" && penColor === p.color;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setTool("pen");
                    setPenColor(p.color);
                  }}
                  title={p.label}
                  aria-label={p.label}
                  aria-pressed={active}
                  className={`h-6 w-6 cursor-pointer rounded-full border-2 transition ${
                    active
                      ? "scale-115 border-amber-300 ring-2 ring-amber-300/40"
                      : "border-white/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: p.color }}
                />
              );
            })}

            <button
              type="button"
              onClick={() => setTool("eraser")}
              title="Eraser"
              aria-label="Eraser"
              aria-pressed={tool === "eraser"}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${
                tool === "eraser"
                  ? "border-amber-300 bg-amber-400/20 text-amber-100"
                  : "border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10"
              }`}
            >
              <Eraser className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Eraser</span>
            </button>

            <span className="mx-1 hidden h-4 w-[1px] bg-white/15 sm:inline-block" />

            {/* Stroke Width */}
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/30 p-0.5">
              {PEN_SIZES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setPenSize(s.width)}
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-medium transition ${
                    penSize === s.width
                      ? "bg-amber-400 text-[#1b1008]"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Paper Grid Mode */}
            <select
              value={paperStyle}
              onChange={(e) => setPaperStyle(e.target.value)}
              aria-label="Paper style"
              className="cursor-pointer rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-xs text-amber-100 focus:outline-none"
            >
              <option value="dot" className="bg-[#1a110b]">
                Dot Grid
              </option>
              <option value="ruled" className="bg-[#1a110b]">
                Ruled
              </option>
              <option value="plain" className="bg-[#1a110b]">
                Blank
              </option>
            </select>
          </div>

          {/* Actions: Undo, Clear, Save, Close */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!canUndo}
              title="Undo"
              aria-label="Undo"
              className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-1.5 text-amber-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              title="Clear sketch"
              aria-label="Clear sketch"
              className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-1.5 text-rose-200 transition hover:bg-rose-900/40"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              title="Download PNG"
              aria-label="Download sketch as PNG"
              className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-1.5 text-emerald-200 transition hover:bg-emerald-900/40"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sketchpad"
              className="ml-1 cursor-pointer rounded-full border border-amber-300/35 bg-amber-950/70 p-1.5 text-amber-100 transition hover:bg-amber-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Cream Sketch Paper Surface */}
        <div className="flex min-h-0 flex-1 bg-[#2c1b10] p-2.5 sm:p-4">
          <div
            ref={containerRef}
            className="relative h-full w-full overflow-hidden rounded-xl border border-[#cbb788] bg-[#faf1d6] shadow-inner"
            style={paperBgStyle}
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="h-full w-full touch-none cursor-crosshair"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
