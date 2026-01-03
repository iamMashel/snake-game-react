import { useState, useEffect, useRef } from "react";

// Grid size
const ROWS = 20;
const COLS = 20;

// Directions
const DIRECTIONS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};

function getRandomCell(exclude = []) {
  while (true) {
    const cell = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS)
    };
    const isExcluded = exclude.some(p => p.x === cell.x && p.y === cell.y);
    if (!isExcluded) return cell;
  }
}

export default function SnakeGame() {
  const [snake, setSnake] = useState([{ x: 8, y: 8 }]);
  const [direction, setDirection] = useState(DIRECTIONS.ArrowRight);
  const [food, setFood] = useState(getRandomCell([{ x: 8, y: 8 }]));
  const [speed, setSpeed] = useState(140); // ms
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const dirRef = useRef(direction);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  // Handle keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (!DIRECTIONS[e.key]) return;

      const next = DIRECTIONS[e.key];
      // Prevent reversing directly
      if (snake.length > 1) {
        const [head, neck] = snake;
        if (head.x + next.x === neck.x && head.y + next.y === neck.y) return;
      }
      setDirection(next);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [snake]);

  // Game loop
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setSnake(prev => {
        const head = prev[0];
        const nextHead = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };

        // Wall collision
        if (
          nextHead.x < 0 ||
          nextHead.y < 0 ||
          nextHead.x >= COLS ||
          nextHead.y >= ROWS
        ) {
          setRunning(false);
          return prev;
        }

        // Self collision
        if (prev.some(p => p.x === nextHead.x && p.y === nextHead.y)) {
          setRunning(false);
          return prev;
        }

        const newSnake = [nextHead, ...prev];

        // Eat food
        if (nextHead.x === food.x && nextHead.y === food.y) {
          setScore(s => s + 1);
          setFood(getRandomCell(newSnake));
          // Slightly increase speed
          setSpeed(sp => Math.max(60, sp - 6));
          return newSnake; // grow
        }

        newSnake.pop();
        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [running, speed, food]);

  const startGame = () => {
    setSnake([{ x: 8, y: 8 }]);
    setDirection(DIRECTIONS.ArrowRight);
    setFood(getRandomCell([{ x: 8, y: 8 }]));
    setSpeed(140);
    setScore(0);
    setRunning(true);
  };

  const isSnakeCell = (x, y) => snake.some(p => p.x === x && p.y === y);
  const isHead = (x, y) => snake[0].x === x && snake[0].y === y;

  return (
    <div style={{ 
      minHeight: "100vh", 
      width: "100%", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: 20,
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ 
        padding: 32, 
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)", 
        borderRadius: 24, 
        maxWidth: 520, 
        width: "100%", 
        background: "#ffffff",
        backdropFilter: "blur(10px)"
      }}>
        <div>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between", 
            marginBottom: 24 
          }}>
            <div>
              <h1 style={{ 
                fontSize: "2rem", 
                fontWeight: 700, 
                margin: 0,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
                🐍 Snake Game
              </h1>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                padding: "8px 16px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: 12,
                color: "white",
                fontWeight: 600,
                fontSize: "1rem",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)"
              }}>
                Score: {score}
              </div>
              <button 
                onClick={startGame} 
                style={{ 
                  padding: "10px 20px", 
                  borderRadius: 12, 
                  border: "none",
                  cursor: "pointer", 
                  fontWeight: 600, 
                  background: running 
                    ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                    : "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                  color: "white",
                  fontSize: "0.9rem",
                  boxShadow: running
                    ? "0 4px 12px rgba(245, 87, 108, 0.4)"
                    : "0 4px 12px rgba(79, 172, 254, 0.4)",
                  transition: "transform 0.2s, box-shadow 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = running
                    ? "0 6px 16px rgba(245, 87, 108, 0.5)"
                    : "0 6px 16px rgba(79, 172, 254, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = running
                    ? "0 4px 12px rgba(245, 87, 108, 0.4)"
                    : "0 4px 12px rgba(79, 172, 254, 0.4)";
                }}
              >
                {running ? "🔄 Restart" : "▶️ Start"}
              </button>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
              margin: "0 auto",
              borderRadius: 20,
              overflow: "hidden",
              border: "4px solid #e0e7ff",
              boxShadow: "inset 0 2px 8px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.15)",
              width: "100%",
              maxWidth: 480,
              aspectRatio: "1 / 1",
              background: "#f8fafc",
              gap: 1
            }}
          >
            {Array.from({ length: ROWS }).map((_, y) =>
              Array.from({ length: COLS }).map((_, x) => {
                const snakeCell = isSnakeCell(x, y);
                const head = isHead(x, y);
                const foodCell = food.x === x && food.y === y;

                return (
                  <div
                    key={`${x}-${y}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: snakeCell || foodCell ? "transparent" : "#ffffff",
                      transition: "background-color 0.1s ease-out"
                    }}
                  >
                    {snakeCell && (
                      <div
                        style={{
                          width: "90%",
                          height: "90%",
                          borderRadius: head ? "40% 40% 40% 40%" : "50%",
                          background: head 
                            ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                            : "linear-gradient(135deg, #34d399 0%, #10b981 100%)",
                          boxShadow: head
                            ? "0 2px 8px rgba(16, 185, 129, 0.5), inset 0 1px 2px rgba(255,255,255,0.3)"
                            : "0 1px 4px rgba(16, 185, 129, 0.3)",
                          border: head ? "2px solid rgba(255,255,255,0.3)" : "none",
                          transition: "all 0.1s ease-out"
                        }}
                      />
                    )}
                    {foodCell && !snakeCell && (
                      <div style={{ 
                        width: "70%", 
                        height: "70%", 
                        borderRadius: "50%", 
                        background: "radial-gradient(circle at 30% 30%, #fef3c7, #f43f5e)",
                        boxShadow: "0 2px 8px rgba(244, 63, 94, 0.5), inset 0 1px 2px rgba(255,255,255,0.4)",
                        border: "2px solid rgba(255,255,255,0.3)",
                        animation: "pulse 1.5s ease-in-out infinite"
                      }} />
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ 
            marginTop: 24, 
            padding: 16, 
            background: "linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)",
            borderRadius: 12,
            border: "1px solid #e0e7ff"
          }}>
            <p style={{ 
              fontSize: "0.875rem", 
              color: "#475569", 
              textAlign: "center", 
              margin: 0,
              lineHeight: 1.6
            }}>
              <strong>🎮 Controls:</strong> Use arrow keys to move • <strong>🍎 Goal:</strong> Eat food to grow • <strong>⚠️ Avoid:</strong> Walls and yourself
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.9; }
        }
      `}</style>
    </div>
  );
}

