import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const HIGH_SCORE_KEY = "taskbook-gaming-highscores-v1";

const GAMES = [
  { id: "snake", label: "Snake" },
  { id: "pacman", label: "Pac-Man" },
  { id: "tetris", label: "Tetris" },
];

const DIFFICULTIES = [
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];

const SPEED_PRESETS = {
  easy: {
    snake: 280,
    snakeBoost: 175,
    pacman: 280,
    tetrisBase: 640,
    tetrisStep: 12,
    tetrisMin: 260,
  },
  medium: {
    snake: 185,
    snakeBoost: 115,
    pacman: 195,
    tetrisBase: 440,
    tetrisStep: 18,
    tetrisMin: 160,
  },
  hard: {
    snake: 115,
    snakeBoost: 72,
    pacman: 135,
    tetrisBase: 280,
    tetrisStep: 22,
    tetrisMin: 105,
  },
};

const CANVAS_W = 360;
const CANVAS_H = 300;

// ---------------------------------------------------------------------------
// Pac-Man Maze Layout (15 cols x 13 rows): 1=Wall, 2=Pellet, 3=Power, 0=Empty
// ---------------------------------------------------------------------------
const PAC_BASE_MAP = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 3, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 3, 1],
  [1, 2, 1, 1, 2, 1, 2, 1, 2, 1, 2, 1, 1, 2, 1],
  [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
  [1, 2, 1, 1, 2, 1, 1, 0, 1, 1, 2, 1, 1, 2, 1],
  [1, 2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 1, 1],
  [1, 2, 2, 2, 2, 2, 2, 0, 2, 2, 2, 2, 2, 2, 1],
  [1, 2, 1, 1, 2, 1, 2, 1, 2, 1, 2, 1, 1, 2, 1],
  [1, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 1],
  [1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1],
  [1, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const PAC_DIRS = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
};

// ---------------------------------------------------------------------------
// Tetris Shapes & Palette (10 cols x 18 rows)
// ---------------------------------------------------------------------------
const TETRIS_COLS = 10;
const TETRIS_ROWS = 18;
const TETROMINOES = [
  { shape: [[1, 1, 1, 1]], color: "#22d3ee" }, // I
  {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "#facc15",
  }, // O
  {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
    ],
    color: "#c084fc",
  }, // T
  {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    color: "#4ade80",
  }, // S
  {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
    color: "#f87171",
  }, // Z
  {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
    color: "#60a5fa",
  }, // J
  {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
    color: "#fb923c",
  }, // L
];

function rotateMatrixCW(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  return Array.from({ length: cols }, (_, c) =>
    Array.from({ length: rows }, (__, r) => mat[rows - 1 - r][c])
  );
}

function loadHighScores() {
  if (typeof window === "undefined") return { snake: 0, pacman: 0, tetris: 0 };
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    return raw
      ? { snake: 0, pacman: 0, tetris: 0, ...JSON.parse(raw) }
      : { snake: 0, pacman: 0, tetris: 0 };
  } catch {
    return { snake: 0, pacman: 0, tetris: 0 };
  }
}

function createInitialSnakeState() {
  return {
    cols: 18,
    rows: 15,
    snake: [
      { x: 7, y: 7 },
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ],
    dir: "right",
    nextDir: "right",
    food: { x: 13, y: 7 },
    score: 0,
    boost: false,
  };
}

function spawnSnakeFood(snake, cols, rows) {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  const free = [];
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

function createInitialPacmanState() {
  const map = PAC_BASE_MAP.map((row) => [...row]);
  let pelletsLeft = 0;
  for (const row of map) {
    for (const cell of row) {
      if (cell === 2 || cell === 3) pelletsLeft += 1;
    }
  }
  return {
    map,
    pelletsLeft,
    player: { x: 7, y: 9 },
    dir: "left",
    desiredDir: "left",
    ghosts: [
      { x: 7, y: 5, dir: "left", color: "#ef4444" },
      { x: 6, y: 5, dir: "right", color: "#f472b6" },
      { x: 8, y: 5, dir: "up", color: "#38bdf8" },
    ],
    frightTicks: 0,
    mouthOpen: true,
    lives: 3,
    score: 0,
  };
}

function spawnTetrisPiece() {
  const pick = TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)];
  const shape = pick.shape.map((r) => [...r]);
  return {
    shape,
    color: pick.color,
    x: Math.floor((TETRIS_COLS - shape[0].length) / 2),
    y: 0,
  };
}

function createInitialTetrisState() {
  return {
    board: Array.from({ length: TETRIS_ROWS }, () =>
      Array(TETRIS_COLS).fill(null)
    ),
    piece: spawnTetrisPiece(),
    nextPiece: spawnTetrisPiece(),
    score: 0,
    lines: 0,
  };
}

function tetrisCollides(board, piece, nx, ny, shape = piece.shape) {
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (!shape[r][c]) continue;
      const bx = nx + c;
      const by = ny + r;
      if (bx < 0 || bx >= TETRIS_COLS || by >= TETRIS_ROWS) return true;
      if (by >= 0 && board[by][bx]) return true;
    }
  }
  return false;
}

/**
 * GamingPadModal
 * Realistic, straight-facing handheld console overlay mounted on the wooden desk
 * with tactile D-Pad + A/B arcade button controls for Snake, Pac-Man, and Tetris.
 */
export default function GamingPadModal({ onClose }) {
  const [activeGame, setActiveGame] = useState("snake");
  const [difficulty, setDifficulty] = useState("easy");
  const [snakeBoost, setSnakeBoost] = useState(false);
  const [status, setStatus] = useState("ready"); // 'ready' | 'playing' | 'paused' | 'gameover'
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [highScores, setHighScores] = useState(loadHighScores);
  const [muted, setMuted] = useState(false);

  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const snakeRef = useRef(createInitialSnakeState());
  const pacRef = useRef(createInitialPacmanState());
  const tetrisRef = useRef(createInitialTetrisState());
  const statusRef = useRef(status);
  statusRef.current = status;
  const activeGameRef = useRef(activeGame);
  activeGameRef.current = activeGame;
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const playTone = useCallback((freq, duration = 0.06, type = "square") => {
    if (mutedRef.current || typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext || window.webkitAudioContext || null;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.045, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio is non-critical
    }
  }, []);

  const commitScore = useCallback((gameId, nextScore) => {
    setScore(nextScore);
    setHighScores((prev) => {
      if (nextScore <= (prev[gameId] || 0)) return prev;
      const updated = { ...prev, [gameId]: nextScore };
      try {
        window.localStorage.setItem(HIGH_SCORE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage restrictions
      }
      return updated;
    });
  }, []);

  const resetGameState = useCallback((gameId, autoStart = false) => {
    if (gameId === "snake") {
      snakeRef.current = createInitialSnakeState();
    } else if (gameId === "pacman") {
      pacRef.current = createInitialPacmanState();
      setLives(3);
    } else {
      tetrisRef.current = createInitialTetrisState();
    }
    setSnakeBoost(false);
    setScore(0);
    setStatus(autoStart ? "playing" : "ready");
  }, []);

  const handleSelectGame = (gameId) => {
    playTone(520, 0.05);
    setActiveGame(gameId);
    resetGameState(gameId, false);
  };

  // Lock down & draw current game canvas cleanly
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const gameId = activeGameRef.current;

    ctx.fillStyle = "#060c11";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    if (gameId === "snake") {
      const st = snakeRef.current;
      const cell = 20;
      // Subtle grid lines
      ctx.strokeStyle = "rgba(52, 211, 153, 0.07)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= st.cols; x++) {
        ctx.beginPath();
        ctx.moveTo(x * cell, 0);
        ctx.lineTo(x * cell, st.rows * cell);
        ctx.stroke();
      }
      for (let y = 0; y <= st.rows; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * cell);
        ctx.lineTo(st.cols * cell, y * cell);
        ctx.stroke();
      }

      // Food orb
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(
        st.food.x * cell + cell / 2,
        st.food.y * cell + cell / 2,
        cell * 0.36,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Snake segments
      st.snake.forEach((seg, idx) => {
        const isHead = idx === 0;
        ctx.fillStyle = isHead ? "#34d399" : idx % 2 === 0 ? "#10b981" : "#059669";
        ctx.beginPath();
        ctx.roundRect(
          seg.x * cell + 2,
          seg.y * cell + 2,
          cell - 4,
          cell - 4,
          isHead ? 6 : 4
        );
        ctx.fill();
      });
      return;
    }

    if (gameId === "pacman") {
      const st = pacRef.current;
      const rows = st.map.length;
      const cols = st.map[0].length;
      const cell = Math.min(Math.floor(CANVAS_W / cols), Math.floor(CANVAS_H / rows));
      const ox = Math.floor((CANVAS_W - cols * cell) / 2);
      const oy = Math.floor((CANVAS_H - rows * cell) / 2);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const val = st.map[r][c];
          const px = ox + c * cell;
          const py = oy + r * cell;
          if (val === 1) {
            ctx.fillStyle = "#1d4ed8";
            ctx.fillRect(px + 1, py + 1, cell - 2, cell - 2);
            ctx.strokeStyle = "#60a5fa";
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 2, py + 2, cell - 4, cell - 4);
          } else if (val === 2) {
            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.arc(px + cell / 2, py + cell / 2, 2.3, 0, Math.PI * 2);
            ctx.fill();
          } else if (val === 3) {
            ctx.fillStyle = "#f59e0b";
            ctx.beginPath();
            ctx.arc(px + cell / 2, py + cell / 2, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw Pac-Man
      const pcx = ox + st.player.x * cell + cell / 2;
      const pcy = oy + st.player.y * cell + cell / 2;
      const angleMap = {
        right: 0,
        down: Math.PI / 2,
        left: Math.PI,
        up: -Math.PI / 2,
      };
      const baseAngle = angleMap[st.dir] || 0;
      const mouth = st.mouthOpen ? 0.34 : 0.06;
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(pcx, pcy);
      ctx.arc(
        pcx,
        pcy,
        cell * 0.42,
        baseAngle + mouth,
        baseAngle + Math.PI * 2 - mouth
      );
      ctx.closePath();
      ctx.fill();

      // Draw Ghosts
      st.ghosts.forEach((g) => {
        const gx = ox + g.x * cell + cell / 2;
        const gy = oy + g.y * cell + cell / 2;
        const rad = cell * 0.4;
        ctx.fillStyle = st.frightTicks > 0 ? "#38bdf8" : g.color;
        ctx.beginPath();
        ctx.arc(gx, gy - 1, rad, Math.PI, 0);
        ctx.lineTo(gx + rad, gy + rad);
        ctx.lineTo(gx - rad, gy + rad);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(gx - 4, gy - 4, 3, 3);
        ctx.fillRect(gx + 1, gy - 4, 3, 3);
      });
      return;
    }

    // Tetris render
    const st = tetrisRef.current;
    const cell = 16;
    const boardW = TETRIS_COLS * cell;
    const boardH = TETRIS_ROWS * cell;
    const ox = Math.floor((CANVAS_W - boardW) / 2) - 28;
    const oy = Math.floor((CANVAS_H - boardH) / 2);

    ctx.fillStyle = "#0b131d";
    ctx.fillRect(ox, oy, boardW, boardH);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(ox - 1, oy - 1, boardW + 2, boardH + 2);

    // Locked blocks
    for (let r = 0; r < TETRIS_ROWS; r++) {
      for (let c = 0; c < TETRIS_COLS; c++) {
        const color = st.board[r][c];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
      }
    }

    // Ghost drop preview
    let ghostY = st.piece.y;
    while (!tetrisCollides(st.board, st.piece, st.piece.x, ghostY + 1)) {
      ghostY += 1;
    }
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    st.piece.shape.forEach((row, r) => {
      row.forEach((v, c) => {
        if (!v) return;
        ctx.fillRect(
          ox + (st.piece.x + c) * cell + 1,
          oy + (ghostY + r) * cell + 1,
          cell - 2,
          cell - 2
        );
      });
    });

    // Active piece
    ctx.fillStyle = st.piece.color;
    st.piece.shape.forEach((row, r) => {
      row.forEach((v, c) => {
        if (!v) return;
        ctx.fillRect(
          ox + (st.piece.x + c) * cell + 1,
          oy + (st.piece.y + r) * cell + 1,
          cell - 2,
          cell - 2
        );
      });
    });

    // Next Piece Box
    const nxBoxX = ox + boardW + 16;
    const nxBoxY = oy + 12;
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 10px monospace";
    ctx.fillText("NEXT", nxBoxX, nxBoxY - 4);
    ctx.strokeStyle = "rgba(148,163,184,0.25)";
    ctx.strokeRect(nxBoxX, nxBoxY, 64, 56);
    ctx.fillStyle = st.nextPiece.color;
    st.nextPiece.shape.forEach((row, r) => {
      row.forEach((v, c) => {
        if (!v) return;
        ctx.fillRect(nxBoxX + 10 + c * 12, nxBoxY + 14 + r * 12, 10, 10);
      });
    });
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(`LINES`, nxBoxX, nxBoxY + 86);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 13px monospace";
    ctx.fillText(`${st.lines}`, nxBoxX, nxBoxY + 102);
  }, []);

  // Tetris lock + line clear helper
  const lockTetrisPiece = useCallback(() => {
    const st = tetrisRef.current;
    st.piece.shape.forEach((row, r) => {
      row.forEach((v, c) => {
        if (!v) return;
        const bx = st.piece.x + c;
        const by = st.piece.y + r;
        if (by >= 0 && by < TETRIS_ROWS && bx >= 0 && bx < TETRIS_COLS) {
          st.board[by][bx] = st.piece.color;
        }
      });
    });

    let cleared = 0;
    for (let r = TETRIS_ROWS - 1; r >= 0; r--) {
      if (st.board[r].every(Boolean)) {
        st.board.splice(r, 1);
        st.board.unshift(Array(TETRIS_COLS).fill(null));
        cleared += 1;
        r += 1;
      }
    }

    if (cleared > 0) {
      const bonus = [0, 100, 300, 500, 800][cleared] || 800;
      st.lines += cleared;
      st.score += bonus;
      commitScore("tetris", st.score);
      playTone(680, 0.1);
    } else {
      playTone(220, 0.03);
    }

    st.piece = st.nextPiece;
    st.nextPiece = spawnTetrisPiece();

    if (tetrisCollides(st.board, st.piece, st.piece.x, st.piece.y)) {
      playTone(130, 0.25, "sawtooth");
      setStatus("gameover");
    }
  }, [commitScore, playTone]);

  // Unified D-Pad & A/B button handler
  const handleControlInput = useCallback(
    (action) => {
      const gameId = activeGameRef.current;
      const curStatus = statusRef.current;

      if (action === "start") {
        if (curStatus === "playing") {
          setStatus("paused");
        } else if (curStatus === "paused") {
          setStatus("playing");
        } else if (curStatus === "gameover") {
          resetGameState(gameId, true);
        } else {
          setStatus("playing");
        }
        playTone(440, 0.05);
        return;
      }

      if (curStatus !== "playing") {
        if (action === "a" || action === "up" || action === "right") {
          if (curStatus === "gameover") resetGameState(gameId, true);
          else setStatus("playing");
          playTone(440, 0.05);
        }
        return;
      }

      if (gameId === "snake") {
        const st = snakeRef.current;
        const opposites = {
          up: "down",
          down: "up",
          left: "right",
          right: "left",
        };
        if (PAC_DIRS[action] && opposites[st.dir] !== action) {
          st.nextDir = action;
          playTone(300, 0.02);
        } else if (action === "a") {
          st.boost = !st.boost;
          setSnakeBoost(st.boost);
          playTone(580, 0.04);
        } else if (action === "b") {
          setStatus("paused");
          playTone(340, 0.04);
        }
        return;
      }

      if (gameId === "pacman") {
        const st = pacRef.current;
        if (PAC_DIRS[action]) {
          st.desiredDir = action;
          playTone(320, 0.02);
        } else if (action === "b") {
          setStatus("paused");
          playTone(340, 0.04);
        }
        return;
      }

      if (gameId === "tetris") {
        const st = tetrisRef.current;
        if (action === "left") {
          if (!tetrisCollides(st.board, st.piece, st.piece.x - 1, st.piece.y)) {
            st.piece.x -= 1;
            playTone(280, 0.02);
          }
        } else if (action === "right") {
          if (!tetrisCollides(st.board, st.piece, st.piece.x + 1, st.piece.y)) {
            st.piece.x += 1;
            playTone(280, 0.02);
          }
        } else if (action === "down") {
          if (!tetrisCollides(st.board, st.piece, st.piece.x, st.piece.y + 1)) {
            st.piece.y += 1;
            st.score += 1;
            commitScore("tetris", st.score);
          }
        } else if (action === "up" || action === "a") {
          const rotated = rotateMatrixCW(st.piece.shape);
          const kicks = [0, -1, 1, -2, 2];
          for (const k of kicks) {
            if (!tetrisCollides(st.board, st.piece, st.piece.x + k, st.piece.y, rotated)) {
              st.piece.shape = rotated;
              st.piece.x += k;
              playTone(460, 0.03);
              break;
            }
          }
        } else if (action === "b") {
          while (!tetrisCollides(st.board, st.piece, st.piece.x, st.piece.y + 1)) {
            st.piece.y += 1;
            st.score += 2;
          }
          commitScore("tetris", st.score);
          lockTetrisPiece();
        }
        renderCanvas();
      }
    },
    [commitScore, lockTetrisPiece, playTone, renderCanvas, resetGameState]
  );

  // Main game tick loop (adapts immediately to Easy / Medium / Hard difficulty)
  useEffect(() => {
    renderCanvas();
    if (status !== "playing") return;

    const preset = SPEED_PRESETS[difficulty] || SPEED_PRESETS.easy;
    const intervalMs =
      activeGame === "snake"
        ? snakeBoost
          ? preset.snakeBoost
          : preset.snake
        : activeGame === "pacman"
          ? preset.pacman
          : Math.max(
              preset.tetrisMin,
              preset.tetrisBase - tetrisRef.current.lines * preset.tetrisStep
            );

    const id = window.setInterval(() => {
      const gameId = activeGameRef.current;

      if (gameId === "snake") {
        const st = snakeRef.current;
        st.dir = st.nextDir;
        const vec = PAC_DIRS[st.dir];
        const head = { x: st.snake[0].x + vec.dx, y: st.snake[0].y + vec.dy };

        if (
          head.x < 0 ||
          head.x >= st.cols ||
          head.y < 0 ||
          head.y >= st.rows ||
          st.snake.some((s) => s.x === head.x && s.y === head.y)
        ) {
          playTone(130, 0.25, "sawtooth");
          setStatus("gameover");
          renderCanvas();
          return;
        }

        const ate = head.x === st.food.x && head.y === st.food.y;
        const nextSnake = [head, ...st.snake];
        if (!ate) {
          nextSnake.pop();
        } else {
          st.score += 10;
          commitScore("snake", st.score);
          st.food = spawnSnakeFood(nextSnake, st.cols, st.rows);
          playTone(620, 0.06);
        }
        st.snake = nextSnake;
        renderCanvas();
        return;
      }

      if (gameId === "pacman") {
        const st = pacRef.current;
        st.mouthOpen = !st.mouthOpen;
        if (st.frightTicks > 0) st.frightTicks -= 1;

        const canMove = (x, y, d) => {
          const v = PAC_DIRS[d];
          const nx = x + v.dx;
          const ny = y + v.dy;
          return st.map[ny]?.[nx] !== 1;
        };

        if (canMove(st.player.x, st.player.y, st.desiredDir)) {
          st.dir = st.desiredDir;
        }
        if (canMove(st.player.x, st.player.y, st.dir)) {
          const v = PAC_DIRS[st.dir];
          st.player.x += v.dx;
          st.player.y += v.dy;
        }

        const tile = st.map[st.player.y][st.player.x];
        if (tile === 2 || tile === 3) {
          st.map[st.player.y][st.player.x] = 0;
          st.pelletsLeft -= 1;
          st.score += tile === 3 ? 50 : 10;
          if (tile === 3) {
            st.frightTicks = 28;
            playTone(760, 0.12);
          } else {
            playTone(480, 0.03);
          }
          commitScore("pacman", st.score);

          if (st.pelletsLeft <= 0) {
            const nextScore = st.score + 200;
            const nextLives = st.lives;
            pacRef.current = createInitialPacmanState();
            pacRef.current.score = nextScore;
            pacRef.current.lives = nextLives;
            commitScore("pacman", nextScore);
            playTone(880, 0.18);
          }
        }

        // Move ghosts smoothly along open corridors
        const allDirs = ["up", "down", "left", "right"];
        const opp = { up: "down", down: "up", left: "right", right: "left" };
        st.ghosts.forEach((g) => {
          let options = allDirs.filter(
            (d) => d !== opp[g.dir] && canMove(g.x, g.y, d)
          );
          if (options.length === 0) {
            options = allDirs.filter((d) => canMove(g.x, g.y, d));
          }
          if (options.length > 0) {
            // Bias slightly toward player unless frightened
            options.sort((a, b) => {
              const va = PAC_DIRS[a];
              const vb = PAC_DIRS[b];
              const da =
                Math.hypot(g.x + va.dx - st.player.x, g.y + va.dy - st.player.y);
              const db =
                Math.hypot(g.x + vb.dx - st.player.x, g.y + vb.dy - st.player.y);
              return st.frightTicks > 0 ? db - da : da - db;
            });
            const pick =
              Math.random() < 0.72
                ? options[0]
                : options[Math.floor(Math.random() * options.length)];
            g.dir = pick;
            g.x += PAC_DIRS[pick].dx;
            g.y += PAC_DIRS[pick].dy;
          }
        });

        // Ghost collision check
        for (const g of st.ghosts) {
          if (g.x === st.player.x && g.y === st.player.y) {
            if (st.frightTicks > 0) {
              st.score += 100;
              commitScore("pacman", st.score);
              g.x = 7;
              g.y = 5;
              playTone(720, 0.09);
            } else {
              st.lives -= 1;
              setLives(st.lives);
              playTone(150, 0.22, "sawtooth");
              if (st.lives <= 0) {
                setStatus("gameover");
              } else {
                st.player = { x: 7, y: 9 };
                st.dir = "left";
                st.desiredDir = "left";
              }
              break;
            }
          }
        }
        renderCanvas();
        return;
      }

      // Tetris gravity tick
      const st = tetrisRef.current;
      if (!tetrisCollides(st.board, st.piece, st.piece.x, st.piece.y + 1)) {
        st.piece.y += 1;
      } else {
        lockTetrisPiece();
      }
      renderCanvas();
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [
    activeGame,
    difficulty,
    snakeBoost,
    status,
    commitScore,
    lockTetrisPiece,
    playTone,
    renderCanvas,
  ]);

  // Keyboard bindings (Arrows / WASD / Space / Enter / Escape)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      const keyMap = {
        ArrowUp: "up",
        w: "up",
        W: "up",
        ArrowDown: "down",
        s: "down",
        S: "down",
        ArrowLeft: "left",
        a: "left",
        A: "left",
        ArrowRight: "right",
        d: "right",
        D: "right",
        " ": "b",
        Enter: "start",
      };
      const mapped = keyMap[e.key];
      if (mapped) {
        e.preventDefault();
        handleControlInput(mapped);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleControlInput, onClose]);

  const highScore = highScores[activeGame] || 0;

  return (
    <motion.div
      key="gaming-pad-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Retro Handheld Gaming Console"
        initial={{ scale: 0.92, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 14, opacity: 0 }}
        transition={{ type: "spring", stiffness: 230, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[94dvh] w-full max-w-[780px] flex-col rounded-[28px] border-2 border-zinc-600/60 bg-gradient-to-b from-[#252832] via-[#1b1e26] to-[#111319] p-3 text-zinc-100 shadow-[0_32px_90px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.18)] sm:p-4"
      >
        {/* Top Console Bezel Bar */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <Gamepad2 className="h-4 w-4 text-amber-300" />
            <span className="text-xs font-bold tracking-wider text-amber-100 uppercase">
              PocketBoy Studio
            </span>
          </div>

          {/* Cartridge Game Selector */}
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-0.5">
            {GAMES.map((g) => {
              const active = activeGame === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleSelectGame(g.id)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-amber-400 text-[#1b1008] shadow"
                      : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute game sounds" : "Mute game sounds"}
              className="cursor-pointer rounded-full border border-white/10 bg-white/5 p-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 text-rose-400" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-emerald-300" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gaming console"
              className="cursor-pointer rounded-full border border-white/10 bg-white/5 p-1.5 text-zinc-300 transition hover:bg-rose-500/20 hover:text-rose-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Console Body: Left D-Pad + Center Screen + Right Action Buttons */}
        <div className="grid grid-cols-2 items-center gap-3 md:grid-cols-[128px_1fr_128px]">
          {/* Center Display Screen (first on mobile, middle column on desktop) */}
          <div className="col-span-2 flex flex-col rounded-2xl border-4 border-[#090b10] bg-[#060c11] p-2 shadow-[inset_0_0_24px_rgba(0,0,0,0.95)] md:col-span-1 md:order-2">
            {/* Live HUD & Difficulty Selector */}
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 px-1.5 pb-1 text-[11px] font-mono">
              <span className="text-emerald-300">
                SCORE: <strong className="text-white">{score}</strong>
              </span>

              <div
                role="group"
                aria-label="Game Difficulty"
                className="flex items-center gap-0.5 rounded-full border border-white/10 bg-black/50 p-0.5 font-sans"
              >
                {DIFFICULTIES.map((d) => {
                  const active = difficulty === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        playTone(460, 0.04);
                        setDifficulty(d.id);
                      }}
                      className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold transition ${
                        active
                          ? d.id === "easy"
                            ? "bg-emerald-400 text-[#051a12]"
                            : d.id === "medium"
                              ? "bg-amber-400 text-[#1b1008]"
                              : "bg-rose-500 text-white"
                          : "text-zinc-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                {activeGame === "pacman" && (
                  <span className="text-amber-300">
                    LIVES: <strong className="text-white">{lives}</strong>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <Trophy className="h-3 w-3" />
                  <span>{highScore}</span>
                </span>
              </div>
            </div>

            {/* Canvas Viewport */}
            <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-lg bg-[#050a0e]">
              <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className="block aspect-[6/5] max-h-[44dvh] w-full object-contain"
              />

              {/* Ready / Paused / Game Over Overlay */}
              {status !== "playing" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/68 p-3 text-center backdrop-blur-[2px]">
                  <p className="text-sm font-bold tracking-widest text-amber-300 uppercase">
                    {status === "gameover"
                      ? "Game Over"
                      : status === "paused"
                        ? "Paused"
                        : `${GAMES.find((g) => g.id === activeGame)?.label} Ready`}
                  </p>
                  {status === "gameover" && (
                    <p className="mt-1 font-mono text-xs text-zinc-200">
                      Final Score: {score}
                    </p>
                  )}
                  <p className="mt-1 text-[11px] text-zinc-300">
                    Mode:{" "}
                    <span className="font-semibold capitalize text-emerald-300">
                      {difficulty}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => handleControlInput("start")}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-bold text-[#051a12] shadow-lg transition hover:bg-emerald-300"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>
                      {status === "paused"
                        ? "Resume"
                        : status === "gameover"
                          ? "Play Again"
                          : "Start Game"}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Left Tactile D-Pad */}
          <div className="flex flex-col items-center justify-center md:order-1">
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-black/35 p-2 shadow-inner">
              <div />
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleControlInput("up");
                }}
                aria-label="D-Pad Up"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-zinc-800 text-zinc-100 shadow active:translate-y-0.5 active:bg-zinc-700"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              <div />

              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleControlInput("left");
                }}
                aria-label="D-Pad Left"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-zinc-800 text-zinc-100 shadow active:translate-y-0.5 active:bg-zinc-700"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleControlInput("right");
                }}
                aria-label="D-Pad Right"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-zinc-800 text-zinc-100 shadow active:translate-y-0.5 active:bg-zinc-700"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div />
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleControlInput("down");
                }}
                aria-label="D-Pad Down"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-zinc-800 text-zinc-100 shadow active:translate-y-0.5 active:bg-zinc-700"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
              <div />
            </div>
            <span className="mt-1.5 text-[10px] tracking-wider text-zinc-400 uppercase">
              D-Pad / Arrows
            </span>
          </div>

          {/* Right Arcade Action Buttons (A, B, Pause, Reset) */}
          <div className="flex flex-col items-center justify-center gap-3 md:order-3">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    handleControlInput("b");
                  }}
                  aria-label="Button B"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-rose-300/40 bg-gradient-to-b from-rose-500 to-rose-700 text-sm font-black text-white shadow-[0_4px_12px_rgba(244,63,94,0.45)] active:translate-y-0.5"
                >
                  B
                </button>
                <span className="text-[9px] text-zinc-400">
                  {activeGame === "tetris" ? "Drop" : "Pause"}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1 -mt-4">
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    handleControlInput("a");
                  }}
                  aria-label="Button A"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-emerald-200/40 bg-gradient-to-b from-emerald-400 to-emerald-600 text-sm font-black text-[#041b11] shadow-[0_4px_12px_rgba(52,211,153,0.45)] active:translate-y-0.5"
                >
                  A
                </button>
                <span className="text-[9px] text-zinc-400">
                  {activeGame === "tetris"
                    ? "Rotate"
                    : activeGame === "snake"
                      ? "Boost"
                      : "Start"}
                </span>
              </div>
            </div>

            {/* Start/Pause & Reset Console Pill Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleControlInput("start")}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-zinc-800 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-zinc-200 uppercase hover:bg-zinc-700"
              >
                {status === "playing" ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
                <span>{status === "playing" ? "Pause" : "Start"}</span>
              </button>

              <button
                type="button"
                onClick={() => resetGameState(activeGame, true)}
                aria-label="Reset current game"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-zinc-800 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-zinc-200 uppercase hover:bg-zinc-700"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
