
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";

// --- Types & Constants ---

type GameType = "shooter" | "flappy" | "pong" | "breakout" | null;

interface GameCardProps {
  title: string;
  description: string;
  gradient: string;
  onClick: () => void;
  tags: string[];
}

const COLORS = {
  bg: "#050505",
  cyan: "#00f0ff",
  magenta: "#ff00aa",
  lime: "#ccff00",
  yellow: "#ffcc00",
  orange: "#ff5500",
  white: "#ffffff",
  grid: "#1a1a2e",
  purple: "#bd00ff",
};

// --- Helper Functions ---
const randomRange = (min: number, max: number) => Math.random() * (max - min) + min;

// --- Visual Components ---

// Animated Background for Menu
const StarBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random(),
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid
      ctx.strokeStyle = "rgba(0, 240, 255, 0.05)";
      ctx.lineWidth = 1;
      const gridSize = 50;
      const time = Date.now() / 1000;
      const offset = (time * 10) % gridSize;
      
      for(let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for(let y = offset; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw stars
      ctx.fillStyle = "white";
      stars.forEach((star) => {
        star.y += star.speed;
        if (star.y > height) star.y = 0;
        
        ctx.globalAlpha = star.opacity * 0.8 + 0.2 * Math.sin(Date.now() * 0.005 + star.x);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    const animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: -1, background: `radial-gradient(circle at center, #1a1a2e 0%, ${COLORS.bg} 100%)` }} />;
};

// Level Overlay Component
const LevelOverlay = ({ level, text }: { level: number, text?: string }) => (
  <div style={{
    position: "absolute",
    top: "20%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    textAlign: "center",
    pointerEvents: "none",
    animation: "fadeOut 2s forwards",
    zIndex: 20
  }}>
    <h2 style={{
      fontSize: "4rem",
      color: COLORS.yellow,
      textShadow: "0 0 20px orange",
      margin: 0,
      fontFamily: "Orbitron"
    }}>
      LEVEL {level}
    </h2>
    {text && <p style={{ fontSize: "1.5rem", color: "white", fontFamily: "Orbitron" }}>{text}</p>}
    <style>{`
      @keyframes fadeOut {
        0% { opacity: 0; transform: translate(-50%, -40%); }
        20% { opacity: 1; transform: translate(-50%, -50%); }
        80% { opacity: 1; transform: translate(-50%, -50%); }
        100% { opacity: 0; transform: translate(-50%, -60%); }
      }
    `}</style>
  </div>
);

// --- Components ---

// 1. Menu Component
const MainMenu = ({ onSelectGame }: { onSelectGame: (g: GameType) => void }) => {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflowY: "auto",
        padding: "20px",
        position: "relative",
      }}
    >
      <StarBackground />
      <h1
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          background: `linear-gradient(to right, ${COLORS.cyan}, ${COLORS.magenta})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "10px",
          textAlign: "center",
          textShadow: `0 0 30px rgba(0, 240, 255, 0.5)`,
          fontFamily: "Orbitron",
          zIndex: 1,
        }}
      >
        ARCADE HUB
      </h1>
      <p style={{ color: "#aaa", marginBottom: "60px", fontSize: "1.2rem", fontFamily: "Orbitron", textShadow: "0 0 10px rgba(255,255,255,0.3)" }}>
        INSERT COIN TO START
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          width: "100%",
          maxWidth: "1200px",
          zIndex: 1,
        }}
      >
        <GameCard
          title="NEON SHOOTER"
          description="Campaign Mode: 10 Levels. varied enemies, bosses. Click to use Overdrive."
          gradient={`linear-gradient(135deg, ${COLORS.cyan}11, ${COLORS.magenta}11)`}
          tags={["Action", "10 Levels", "Upgrades"]}
          onClick={() => onSelectGame("shooter")}
        />
        <GameCard
          title="FLAPPY BIRD"
          description="Endless runner with evolving stages. Pipes get faster and gaps tighter."
          gradient={`linear-gradient(135deg, ${COLORS.yellow}11, ${COLORS.lime}11)`}
          tags={["Casual", "Stages", "Skill"]}
          onClick={() => onSelectGame("flappy")}
        />
        <GameCard
          title="NEON PONG"
          description="Tournament: Defeat 10 AI opponents of increasing difficulty."
          gradient={`linear-gradient(135deg, ${COLORS.white}11, ${COLORS.cyan}11)`}
          tags={["Sports", "Tournament", "AI"]}
          onClick={() => onSelectGame("pong")}
        />
        <GameCard
          title="BREAKOUT"
          description="10 Unique brick layouts. Collect power-ups. Don't drop the ball."
          gradient={`linear-gradient(135deg, ${COLORS.magenta}11, ${COLORS.yellow}11)`}
          tags={["Puzzle", "10 Levels", "Power-ups"]}
          onClick={() => onSelectGame("breakout")}
        />
      </div>
    </div>
  );
};

const GameCard = ({ title, description, gradient, onClick, tags }: GameCardProps) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: gradient,
        border: `1px solid ${hover ? COLORS.cyan : "#333"}`,
        borderRadius: "16px",
        padding: "24px",
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hover ? "scale(1.02) translateY(-5px)" : "scale(1)",
        boxShadow: hover ? `0 15px 40px -10px ${COLORS.cyan}33` : "0 5px 15px -10px rgba(0,0,0,0.5)",
        position: "relative",
        overflow: "hidden",
        backdropFilter: "blur(10px)",
      }}
    >
      <div style={{ position: "relative", zIndex: 1 }}>
        <h2 style={{ fontSize: "1.5rem", margin: "0 0 10px 0", color: hover ? COLORS.cyan : COLORS.white, transition: "color 0.3s" }}>{title}</h2>
        <p style={{ color: "#bbb", lineHeight: "1.6", marginBottom: "20px", height: "50px", fontSize: "0.95rem" }}>
          {description}
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "0.7rem",
                padding: "4px 10px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: COLORS.white,
                fontFamily: "Orbitron",
                letterSpacing: "1px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Game 1: Neon Shooter (Complex Levels) ---

type EnemyType = "scout" | "fighter" | "dreadnought";

const ShooterGame = ({ onExit }: { onExit: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [showLevelText, setShowLevelText] = useState(true);
  
  // Overdrive State
  const [overdrive, setOverdrive] = useState(0); // 0-100 charge
  const [isOverdriveActive, setIsOverdriveActive] = useState(false);

  useEffect(() => {
    // Show level text for 2s
    setShowLevelText(true);
    const t = setTimeout(() => setShowLevelText(false), 2000);
    return () => clearTimeout(t);
  }, [level]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Game State
    const player = { x: width / 2, y: height - 100, size: 20, speed: 5, hp: 100 };
    const bullets: { x: number; y: number; speed: number; damage: number, isPlayer: boolean }[] = [];
    const enemies: { x: number; y: number; size: number; speed: number; hp: number; maxHp: number; angle: number; type: EnemyType }[] = [];
    const particles: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
    const nebulas: { x: number; y: number; size: number; color: string; speed: number }[] = [];

    let frame = 0;
    let active = true;
    let localScore = score;
    let enemiesKilledInLevel = 0;
    const enemiesToNextLevel = 10 + (level * 5); // Level 1: 15 kills, Level 2: 20 kills...

    // Overdrive Logic
    let odCharge = 0;
    let odActive = false;
    let odTimer = 0;

    // Init Nebula
    for(let i=0; i<10; i++) {
        nebulas.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 200 + 100,
            color: i % 2 === 0 ? COLORS.magenta : COLORS.cyan,
            speed: Math.random() * 0.5 + 0.1
        })
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      player.y = height - 100;
    };
    window.addEventListener("resize", handleResize);

    // Controls
    let mouseX = width / 2;
    let mouseY = height - 100;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
    }
    
    // Activate Overdrive
    const handleClick = () => {
        if (odCharge >= 100 && !odActive) {
            odActive = true;
            setIsOverdriveActive(true);
            odTimer = 180; // 3 seconds at 60fps
            createExplosion(player.x, player.y, COLORS.lime, 30);
        }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("mousedown", handleClick);
    window.addEventListener("touchstart", handleClick);

    const spawnEnemy = () => {
      const rand = Math.random();
      let type: EnemyType = "fighter";
      let size = 30;
      let hp = 3 + level;
      let speed = 3;

      // Difficulty Scaling
      if (level >= 3 && rand > 0.7) {
          type = "scout";
          size = 20;
          hp = 2 + Math.floor(level/2);
          speed = 6;
      }
      if (level >= 5 && rand > 0.9) {
          type = "dreadnought";
          size = 50;
          hp = 20 + level * 2;
          speed = 1.5;
      }

      enemies.push({
        x: randomRange(size, width - size),
        y: -size,
        size,
        speed,
        hp,
        maxHp: hp,
        angle: 0,
        type
      });
    };

    const createExplosion = (x: number, y: number, color: string, count: number = 15) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          color,
        });
      }
    };

    const update = () => {
      if (!active) return;
      
      // Update Player
      player.x += (mouseX - player.x) * 0.15;
      player.y += (mouseY - player.y) * 0.15;

      // Overdrive Logic
      if (odActive) {
          odTimer--;
          odCharge = (odTimer / 180) * 100;
          if (odTimer <= 0) {
              odActive = false;
              setIsOverdriveActive(false);
              odCharge = 0;
          }
      } else {
          odCharge = Math.min(100, odCharge + 0.2); // Charge slowly over time
      }
      setOverdrive(odCharge);

      // Player Shoot
      // Standard: every 8 frames. Overdrive: every 3 frames + spread
      const fireRate = odActive ? 3 : 8;
      if (frame % fireRate === 0) {
        bullets.push({ x: player.x, y: player.y - 20, speed: 20, damage: 1, isPlayer: true });
        if (odActive) {
            bullets.push({ x: player.x - 10, y: player.y - 10, speed: 18, damage: 1, isPlayer: true });
            bullets.push({ x: player.x + 10, y: player.y - 10, speed: 18, damage: 1, isPlayer: true });
        }
      }

      // Update Bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        if (b.isPlayer) b.y -= b.speed;
        else b.y += b.speed;

        if (b.y < -50 || b.y > height + 50) bullets.splice(i, 1);
      }

      // Spawn Enemies based on Level
      // Level 1: spawn every 60 frames. Level 10: spawn every 20 frames
      const spawnRate = Math.max(20, 60 - (level * 3));
      if (frame % spawnRate === 0) spawnEnemy();

      // Update Enemies
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.y += e.speed;
        
        // Complex movement for Scouts
        if (e.type === "scout") {
            e.x += Math.sin(frame * 0.1) * 3;
        }
        
        // Collision with Player
        const dist = Math.hypot(player.x - e.x, player.y - e.y);
        if (dist < player.size + e.size - 5) {
          active = false;
          setGameOver(true);
          createExplosion(player.x, player.y, COLORS.cyan, 50);
        }

        // Collision with Bullets
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          if (!b.isPlayer) continue;

          const distB = Math.hypot(b.x - e.x, b.y - e.y);
          if (distB < e.size + 10) {
            e.hp -= b.damage;
            bullets.splice(j, 1);
            createExplosion(b.x, b.y, COLORS.yellow, 3);
            
            // Charge overdrive on hit
            if(!odActive) odCharge = Math.min(100, odCharge + 2);

            if (e.hp <= 0) {
              enemies.splice(i, 1);
              createExplosion(e.x, e.y, COLORS.magenta, 20);
              localScore += (e.type === "dreadnought" ? 500 : e.type === "scout" ? 200 : 100);
              setScore(localScore);
              
              enemiesKilledInLevel++;
              if (enemiesKilledInLevel >= enemiesToNextLevel) {
                  if (level < 10) {
                      enemiesKilledInLevel = 0;
                      setLevel(prev => prev + 1);
                  } else {
                      // Win condition at end of lvl 10?
                      if (!won && level === 10) {
                          // Endless after 10, or win? Let's make it endless but keep scaling
                          setLevel(prev => prev + 1); 
                      }
                  }
              }
            }
            break;
          }
        }

        if (e.y > height + e.size) enemies.splice(i, 1);
      }

      // Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.03;
        if (p.life <= 0) particles.splice(i, 1);
      }

      // Update Nebula
      nebulas.forEach(n => {
          n.y += n.speed;
          if(n.y > height + n.size) n.y = -n.size;
      });

      frame++;
    };

    const drawEnemy = (ctx: CanvasRenderingContext2D, e: typeof enemies[0]) => {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(Math.PI); // Facing down
        
        ctx.shadowBlur = 10;
        ctx.shadowColor = COLORS.magenta;
        ctx.fillStyle = COLORS.grid;
        ctx.strokeStyle = COLORS.magenta;
        ctx.lineWidth = 2;

        ctx.beginPath();
        if (e.type === "scout") {
            // Triangle
            ctx.moveTo(0, 20);
            ctx.lineTo(-15, -10);
            ctx.lineTo(15, -10);
            ctx.closePath();
        } else if (e.type === "dreadnought") {
            // Big blocky ship
            ctx.rect(-30, -30, 60, 60);
            ctx.moveTo(-30, 0); ctx.lineTo(-45, 10);
            ctx.moveTo(30, 0); ctx.lineTo(45, 10);
        } else {
            // Fighter
            ctx.moveTo(0, 25);
            ctx.lineTo(-20, -15);
            ctx.lineTo(0, -5);
            ctx.lineTo(20, -15);
            ctx.closePath();
        }
        
        ctx.fill();
        ctx.stroke();

        // HP Bar overlay
        if (e.hp < e.maxHp) {
            ctx.fillStyle = "red";
            ctx.fillRect(-15, -e.size, 30, 4);
            ctx.fillStyle = "green";
            ctx.fillRect(-15, -e.size, 30 * (e.hp / e.maxHp), 4);
        }

        ctx.restore();
    };

    const draw = () => {
      // Clear
      ctx.fillStyle = "rgba(5, 5, 5, 1)";
      ctx.fillRect(0, 0, width, height);

      // Nebula
      nebulas.forEach(n => {
          ctx.save();
          ctx.globalAlpha = 0.05;
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
      });

      // Stars
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      for(let i=0; i<20; i++) {
           const speed = (i % 3) + 1;
           const x = (Math.sin(i * 132 + frame * 0.01) * width + width) % width;
           const y = (frame * speed * 2 + i * 100) % height;
          ctx.fillRect(x, y, speed, speed);
      }

      // Player
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.shadowBlur = 20;
      ctx.shadowColor = odActive ? COLORS.lime : COLORS.cyan;
      ctx.fillStyle = odActive ? COLORS.lime : COLORS.cyan;
      
      // Ship body
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(15, 15);
      ctx.lineTo(0, 5);
      ctx.lineTo(-15, 15);
      ctx.closePath();
      ctx.fill();
      
      // Overdrive Glow
      if (odActive) {
          ctx.strokeStyle = "white";
          ctx.lineWidth = 2;
          ctx.stroke();
      }

      // Engine Flame
      ctx.fillStyle = `rgba(${odActive ? "200, 255, 0" : "0, 240, 255"}, ${Math.random()})`;
      ctx.beginPath();
      ctx.moveTo(-5, 15);
      ctx.lineTo(0, 25 + Math.random() * 10);
      ctx.lineTo(5, 15);
      ctx.fill();
      
      ctx.restore();

      // Bullets
      ctx.fillStyle = odActive ? COLORS.lime : COLORS.yellow;
      ctx.shadowBlur = 10;
      ctx.shadowColor = ctx.fillStyle;
      bullets.forEach(b => {
        ctx.fillRect(b.x - 2, b.y - 10, 4, 15);
      });
      ctx.shadowBlur = 0;

      // Enemies
      enemies.forEach(e => drawEnemy(ctx, e));

      // Particles
      particles.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.random() * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    };

    const loop = () => {
      update();
      draw();
      animationId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mousedown", handleClick);
      window.removeEventListener("touchstart", handleClick);
    };
  }, [level]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "black" }}>
      <canvas ref={canvasRef} style={{ touchAction: "none" }} />
      
      {/* HUD */}
      <div style={{ position: "absolute", top: 20, left: 20, pointerEvents: "none" }}>
          <div style={{ fontFamily: "Orbitron", fontSize: "24px", color: COLORS.cyan, textShadow: `0 0 10px ${COLORS.cyan}` }}>
            SCORE: {score}
          </div>
          <div style={{ fontFamily: "Orbitron", fontSize: "18px", color: COLORS.white, marginTop: "5px" }}>
            LEVEL: {level}
          </div>
      </div>

      {/* Overdrive Bar */}
      <div style={{ 
          position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", 
          width: "200px", height: "10px", background: "#333", border: "1px solid #555", borderRadius: "5px" 
      }}>
          <div style={{ 
              width: `${overdrive}%`, height: "100%", background: isOverdriveActive ? COLORS.white : COLORS.lime, 
              boxShadow: isOverdriveActive ? `0 0 15px ${COLORS.lime}` : "none",
              transition: "width 0.1s" 
          }} />
          <div style={{ position: "absolute", top: "-25px", width: "100%", textAlign: "center", fontFamily: "Orbitron", fontSize: "12px", color: overdrive >= 100 ? COLORS.lime : "#aaa" }}>
              {isOverdriveActive ? "OVERDRIVE ACTIVE!" : overdrive >= 100 ? "CLICK FOR OVERDRIVE" : "CHARGING..."}
          </div>
      </div>

      {showLevelText && <LevelOverlay level={level} text="WAVE INCOMING" />}

      <button 
        onClick={onExit}
        style={{
            position: "absolute", top: 20, right: 20,
            background: "rgba(0,0,0,0.5)", border: "1px solid white", color: "white",
            padding: "10px 20px", cursor: "pointer", fontFamily: "Orbitron", zIndex: 10
        }}>
        EXIT
      </button>
      {gameOver && (
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(5px)"
        }}>
          <h1 style={{ color: COLORS.magenta, fontSize: "4rem", margin: 0, textShadow: "0 0 20px purple" }}>GAME OVER</h1>
          <p style={{ color: "white", fontSize: "2rem", fontFamily: "Orbitron" }}>Final Score: {score}</p>
          <p style={{ color: "#aaa", fontSize: "1.2rem", fontFamily: "Orbitron" }}>Reached Level {level}</p>
          <button onClick={onExit} style={{
             marginTop: "30px", padding: "15px 40px", fontSize: "1.5rem",
             background: COLORS.cyan, border: "none", cursor: "pointer", fontFamily: "Orbitron",
             boxShadow: `0 0 20px ${COLORS.cyan}`
          }}>
            BACK TO MENU
          </button>
        </div>
      )}
    </div>
  );
};

// --- Game 2: Flappy Clone (Stages) ---

const FlappyGame = ({ onExit }: { onExit: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [score, setScore] = useState(0);
    const [stage, setStage] = useState(1);
    const [gameState, setGameState] = useState<"start" | "playing" | "gameover">("start");

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let animationId: number;

        let bird = { x: width * 0.2, y: height/2, velocity: 0, radius: 18, rotation: 0 };
        const gravity = 0.45;
        const jump = -8;
        
        let pipeSpeed = 3.5; // Increases with stage
        let pipeGap = 220; // Decreases with stage
        
        const pipeWidth = 70;
        let pipes: { x: number; topHeight: number; passed: boolean }[] = [];
        let clouds: { x: number; y: number; speed: number; scale: number }[] = [];
        let buildings: {x: number, w: number, h: number}[] = [];

        let localScore = 0;
        let frame = 0;
        let currentStage = 1;

        // Init Background
        for(let i=0; i<10; i++) {
           clouds.push({
             x: Math.random() * width,
             y: Math.random() * height * 0.5,
             speed: Math.random() * 0.5 + 0.2,
             scale: Math.random() * 0.5 + 0.5
           })
        }
        for(let i=0; i<20; i++) {
          buildings.push({
            x: i * 60,
            w: 60,
            h: Math.random() * 200 + 50
          })
        }


        const reset = () => {
            bird.y = height/2;
            bird.velocity = 0;
            bird.rotation = 0;
            pipes = [];
            localScore = 0;
            currentStage = 1;
            pipeSpeed = 3.5;
            pipeGap = 220;
            setScore(0);
            setStage(1);
            frame = 0;
        }

        const handleInput = (e: Event) => {
            e.preventDefault();
            if(gameState === "start") {
                setGameState("playing");
                reset();
                bird.velocity = jump;
            } else if (gameState === "playing") {
                bird.velocity = jump;
            }
        };

        window.addEventListener("mousedown", handleInput);
        window.addEventListener("touchstart", handleInput, { passive: false });
        const handleResize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };
        window.addEventListener("resize", handleResize);

        const drawBird = (x: number, y: number, rot: number) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rot);

            // Body
            ctx.fillStyle = COLORS.yellow;
            ctx.beginPath();
            ctx.ellipse(0, 0, 20, 15, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Wing
            ctx.fillStyle = COLORS.orange;
            ctx.beginPath();
            ctx.ellipse(-5, 5, 10, 6, -0.2, 0, Math.PI * 2);
            ctx.fill();

            // Eye
            ctx.fillStyle = "white";
            ctx.beginPath();
            ctx.arc(8, -6, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "black";
            ctx.beginPath();
            ctx.arc(10, -6, 2, 0, Math.PI * 2);
            ctx.fill();

            // Beak
            ctx.fillStyle = COLORS.orange;
            ctx.beginPath();
            ctx.moveTo(12, 0);
            ctx.lineTo(26, 6);
            ctx.lineTo(12, 10);
            ctx.fill();

            ctx.restore();
        }

        const loop = () => {
            // Background Colors based on Stage
            // Stage 1: Blue/Purple. Stage 2: Purple/Red. Stage 3: Dark.
            let bgTop = "#0a0a2a";
            let bgBot = "#2a0a3a";
            
            if (currentStage === 2) { bgTop = "#2a0a2a"; bgBot = "#3a0a0a"; }
            if (currentStage >= 3) { bgTop = "#000000"; bgBot = "#1a1a1a"; }

            const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
            bgGradient.addColorStop(0, bgTop);
            bgGradient.addColorStop(1, bgBot);
            ctx.fillStyle = bgGradient;
            ctx.fillRect(0, 0, width, height);

            // Draw Cityscape
            ctx.fillStyle = "#111";
            buildings.forEach(b => {
                ctx.fillRect(b.x - (frame * 0.5) % 60, height - b.h, b.w + 1, b.h);
            });

            // Draw Clouds
            ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
            clouds.forEach(c => {
               c.x -= c.speed;
               if(c.x < -100) c.x = width + 100;
               ctx.save();
               ctx.translate(c.x, c.y);
               ctx.scale(c.scale, c.scale);
               ctx.beginPath();
               ctx.arc(0, 0, 30, 0, Math.PI*2);
               ctx.arc(40, 0, 40, 0, Math.PI*2);
               ctx.arc(80, 0, 30, 0, Math.PI*2);
               ctx.fill();
               ctx.restore();
            });

            if (gameState === "playing") {
                bird.velocity += gravity;
                bird.y += bird.velocity;
                bird.rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, (bird.velocity * 0.1)));

                // Difficulty scaling: Every 10 points
                if (localScore > 0 && localScore % 10 === 0) {
                     const newStage = Math.floor(localScore / 10) + 1;
                     if (newStage > currentStage) {
                         currentStage = newStage;
                         setStage(currentStage);
                         // Increase difficulty
                         pipeSpeed = Math.min(8, 3.5 + (currentStage * 0.5));
                         pipeGap = Math.max(150, 220 - (currentStage * 10)); 
                     }
                }

                // Pipe Spawning
                // Spawn distance depends on speed to keep gap relative distance consistent
                const spawnInterval = Math.floor(1000 / (pipeSpeed * 3)); 
                if (frame % spawnInterval === 0) {
                    const minPipe = 50;
                    const maxPipe = height - pipeGap - minPipe;
                    const topHeight = Math.random() * (maxPipe - minPipe) + minPipe;
                    pipes.push({ x: width, topHeight, passed: false });
                }

                for (let i = pipes.length - 1; i >= 0; i--) {
                    const p = pipes[i];
                    p.x -= pipeSpeed;

                    if (
                        bird.x + bird.radius - 5 > p.x && 
                        bird.x - bird.radius + 5 < p.x + pipeWidth && 
                        (bird.y - bird.radius + 5 < p.topHeight || bird.y + bird.radius - 5 > p.topHeight + pipeGap)
                    ) {
                        setGameState("gameover");
                    }

                    if (!p.passed && bird.x > p.x + pipeWidth) {
                        p.passed = true;
                        localScore++;
                        setScore(localScore);
                    }

                    if (p.x < -pipeWidth) pipes.splice(i, 1);
                }

                if (bird.y + bird.radius > height || bird.y - bird.radius < 0) {
                    setGameState("gameover");
                }
                
                frame++;
            } else if (gameState === "start") {
                 bird.y = height/2 + Math.sin(Date.now() * 0.005) * 10;
                 bird.rotation = 0;
            }

            // Draw Pipes
            pipes.forEach(p => {
                ctx.fillStyle = "#222";
                ctx.fillRect(p.x, 0, pipeWidth, p.topHeight);
                ctx.fillRect(p.x, p.topHeight + pipeGap, pipeWidth, height - (p.topHeight + pipeGap));
                
                ctx.strokeStyle = currentStage % 2 === 0 ? COLORS.magenta : COLORS.lime;
                ctx.lineWidth = 3;
                ctx.shadowBlur = 10;
                ctx.shadowColor = ctx.strokeStyle;
                ctx.strokeRect(p.x, -5, pipeWidth, p.topHeight);
                ctx.strokeRect(p.x, p.topHeight + pipeGap, pipeWidth, height - (p.topHeight + pipeGap) + 5);
                ctx.shadowBlur = 0;
            });
            
            drawBird(bird.x, bird.y, bird.rotation);
            
            animationId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("mousedown", handleInput);
            window.removeEventListener("touchstart", handleInput);
            window.removeEventListener("resize", handleResize);
        }

    }, [gameState]);

    return (
        <div style={{ position: "fixed", inset: 0, background: "black" }}>
          <canvas ref={canvasRef} style={{ touchAction: "none" }} />
          <div style={{ position: "absolute", top: 20, left: 20, pointerEvents: "none" }}>
            <div style={{ fontFamily: "Orbitron", fontSize: "32px", color: COLORS.yellow, fontWeight: "bold", textShadow: "0 0 10px black" }}>
                {score}
            </div>
            <div style={{ fontFamily: "Orbitron", fontSize: "16px", color: "white" }}>
                STAGE {stage}
            </div>
          </div>
          
          <button onClick={onExit} style={{ position: "absolute", top: 20, right: 20, padding: "10px", background: "rgba(255,255,255,0.2)", border: "none", color: "white", cursor: "pointer", zIndex: 10 }}>EXIT</button>
          
          {gameState !== "playing" && (
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none", background: gameState === "gameover" ? "rgba(0,0,0,0.5)" : "transparent" }}>
                  <h1 style={{ color: "white", fontFamily: "Orbitron", fontSize: "3rem", textShadow: "0 5px 20px black", textAlign: "center" }}>
                      {gameState === "start" ? "TAP TO FLAP" : "CRASHED!"}
                  </h1>
                  {gameState === "gameover" && 
                    <button onClick={() => setGameState("start")} style={{ pointerEvents: "auto", padding: "15px 40px", fontSize: "1.5rem", marginTop: 20, background: COLORS.lime, border: "none", cursor: "pointer", fontFamily: "Orbitron", boxShadow: `0 0 20px ${COLORS.lime}` }}>RETRY</button>
                  }
              </div>
          )}
        </div>
    );
};

// --- Game 3: Pong (Tournament) ---

const PongGame = ({ onExit }: { onExit: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [scores, setScores] = useState({ p1: 0, p2: 0 });
    const scoreRef = useRef({ p1: 0, p2: 0 }); // Fix: Use ref for loop logic
    const [level, setLevel] = useState(1); // 1 to 10
    const [gameState, setGameState] = useState<"menu" | "playing" | "win_match" | "gameover" | "victory">("menu");
    const [flash, setFlash] = useState(0);

    useEffect(() => {
        if(flash > 0) {
            const timer = setTimeout(() => setFlash(0), 100);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    useEffect(() => {
        if (gameState === "menu") return;

        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let animationId: number;

        const paddleH = 100;
        const paddleW = 15;
        let p1Y = height/2 - paddleH/2;
        let p2Y = height/2 - paddleH/2;
        let ball = { x: width/2, y: height/2, dx: 7 + (level * 0.5), dy: 7, size: 8 };
        let particles: {x:number, y:number, vx:number, vy:number, life:number, color:string}[] = [];
        
        // AI Difficulty
        const aiSpeed = 4 + (level * 0.8);

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", handleResize);

        const handleMove = (e: MouseEvent) => {
            p1Y = e.clientY - paddleH/2;
        };
        const handleTouch = (e: TouchEvent) => {
            p1Y = e.touches[0].clientY - paddleH/2;
        };
        window.addEventListener("mousemove", handleMove);
        window.addEventListener("touchmove", handleTouch);

        const spawnParticles = (x:number, y:number, color: string) => {
            for(let i=0; i<10; i++) {
                particles.push({
                    x, y,
                    vx: (Math.random() - 0.5) * 10,
                    vy: (Math.random() - 0.5) * 10,
                    life: 1,
                    color
                })
            }
        }

        const loop = () => {
            if (gameState !== "playing") return;

            ball.x += ball.dx;
            ball.y += ball.dy;

            // AI Logic
            const targetY = ball.y - paddleH/2;
            const diff = targetY - p2Y;
            
            if (ball.dx > 0) { 
                 if (Math.abs(diff) > 10) {
                     if (diff > 0) p2Y += aiSpeed;
                     else p2Y -= aiSpeed;
                 }
            } else {
                if (p2Y + paddleH/2 < height/2 - 20) p2Y += 2;
                if (p2Y + paddleH/2 > height/2 + 20) p2Y -= 2;
            }
            p2Y = Math.max(0, Math.min(height - paddleH, p2Y));
            
            if (ball.y < 0 || ball.y > height) {
                 ball.dy *= -1;
                 spawnParticles(ball.x, ball.y, "white");
            }

            // Paddle 1 Collision
            if (
                ball.dx < 0 && 
                ball.x - ball.size < 30 + paddleW && 
                ball.x + ball.size > 30 && 
                ball.y + ball.size > p1Y && 
                ball.y - ball.size < p1Y + paddleH
            ) {
                ball.dx = Math.abs(ball.dx) + 0.5;
                ball.x = 30 + paddleW + ball.size + 1;
                spawnParticles(ball.x, ball.y, COLORS.cyan);
                ball.dy += (ball.y - (p1Y + paddleH/2)) * 0.1;
            }

            // Paddle 2 Collision
            if (
                ball.dx > 0 && 
                ball.x + ball.size > width - 30 - paddleW && 
                ball.x - ball.size < width - 30 && 
                ball.y + ball.size > p2Y &&
                ball.y - ball.size < p2Y + paddleH
            ) {
                ball.dx = -(Math.abs(ball.dx) + 0.5);
                ball.x = width - 30 - paddleW - ball.size - 1;
                spawnParticles(ball.x, ball.y, COLORS.magenta);
                ball.dy += (ball.y - (p2Y + paddleH/2)) * 0.1;
            }

            // Scoring
            if (ball.x < -20) {
                // AI Scores
                scoreRef.current.p2++;
                setScores({ ...scoreRef.current }); // Update React state for UI
                setFlash(1);
                
                if (scoreRef.current.p2 >= 3) {
                    setGameState("gameover");
                } else {
                    ball = { x: width/2, y: height/2, dx: 6 + level, dy: 6, size: 8 };
                }
            }
            if (ball.x > width + 20) {
                // Player Scores
                scoreRef.current.p1++;
                setScores({ ...scoreRef.current });
                setFlash(1);

                if (scoreRef.current.p1 >= 3) {
                    if (level >= 10) setGameState("victory");
                    else setGameState("win_match");
                } else {
                    ball = { x: width/2, y: height/2, dx: -(6 + level), dy: 6, size: 8 };
                }
            }

            // Draw
            ctx.fillStyle = "rgba(5,5,5,0.3)";
            ctx.fillRect(0,0,width,height);
            
            // Net
            ctx.strokeStyle = "#222";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.setLineDash([20, 20]);
            ctx.moveTo(width/2, 0);
            ctx.lineTo(width/2, height);
            ctx.stroke();
            ctx.setLineDash([]);

            // Paddles
            ctx.shadowBlur = 20;
            ctx.shadowColor = COLORS.cyan;
            ctx.fillStyle = COLORS.cyan;
            ctx.fillRect(30, p1Y, paddleW, paddleH);
            
            ctx.shadowColor = COLORS.magenta;
            ctx.fillStyle = COLORS.magenta;
            ctx.fillRect(width - 30 - paddleW, p2Y, paddleW, paddleH);

            // Ball
            ctx.shadowColor = "white";
            ctx.fillStyle = "white";
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Particles
            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.05;
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life;
                ctx.fillRect(p.x, p.y, 3, 3);
                ctx.globalAlpha = 1;
                if(p.life <= 0) particles.splice(i, 1);
            });

            animationId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("touchmove", handleTouch);
        };
    }, [gameState]); // Restart only on game state change

    const startMatch = () => {
        scoreRef.current = { p1: 0, p2: 0 };
        setScores({ p1: 0, p2: 0 });
        setGameState("playing");
    };

    const nextLevel = () => {
        setLevel(l => l + 1);
        startMatch();
    };

    return (
        <div style={{ position: "fixed", inset: 0, background: "black" }}>
            {gameState !== "menu" && <canvas ref={canvasRef} style={{ touchAction: "none" }} />}
            
            {/* HUD */}
            {gameState === "playing" && (
                <div style={{ position: "absolute", top: 40, width: "100%", display: "flex", justifyContent: "center", gap: "150px", fontFamily: "Orbitron", fontSize: "6rem", fontWeight: "bold", color: "white", pointerEvents: "none" }}>
                    <span style={{ textShadow: `0 0 40px ${COLORS.cyan}` }}>{scores.p1}</span>
                    <span style={{ textShadow: `0 0 40px ${COLORS.magenta}` }}>{scores.p2}</span>
                </div>
            )}
             {gameState === "playing" && (
                 <div style={{ position: "absolute", top: 20, left: 0, width: "100%", textAlign: "center", color: "#666", fontFamily: "Orbitron" }}>MATCH {level} / 10</div>
             )}

            <button onClick={onExit} style={{ position: "absolute", top: 20, right: 20, padding: "10px", background: "rgba(255,255,255,0.2)", border: "none", color: "white", cursor: "pointer", zIndex: 10 }}>EXIT</button>

            {/* Menus */}
            {gameState === "menu" && (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#050505" }}>
                     <h1 style={{ fontFamily: "Orbitron", color: COLORS.cyan, fontSize: "3rem" }}>NEON TOURNAMENT</h1>
                     <p style={{ color: "white", marginBottom: "30px" }}>Defeat 10 AI Opponents to become the champion.</p>
                     <button onClick={startMatch} style={{ padding: "15px 40px", fontSize: "1.5rem", background: COLORS.cyan, border: "none", fontFamily: "Orbitron", cursor: "pointer", boxShadow: `0 0 20px ${COLORS.cyan}` }}>START</button>
                </div>
            )}
            {gameState === "win_match" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.8)" }}>
                    <h1 style={{ color: COLORS.lime, fontFamily: "Orbitron", fontSize: "3rem" }}>MATCH WON!</h1>
                    <p style={{ color: "white" }}>Opponent defeated.</p>
                    <button onClick={nextLevel} style={{ marginTop: 20, padding: "15px 40px", fontSize: "1.5rem", background: COLORS.lime, border: "none", fontFamily: "Orbitron", cursor: "pointer" }}>NEXT OPPONENT</button>
                 </div>
            )}
            {gameState === "gameover" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.8)" }}>
                    <h1 style={{ color: COLORS.magenta, fontFamily: "Orbitron", fontSize: "3rem" }}>ELIMINATED</h1>
                    <p style={{ color: "white" }}>You reached Level {level}</p>
                    <button onClick={() => { setLevel(1); startMatch(); }} style={{ marginTop: 20, padding: "15px 40px", fontSize: "1.5rem", background: COLORS.magenta, border: "none", fontFamily: "Orbitron", cursor: "pointer" }}>TRY AGAIN</button>
                 </div>
            )}
             {gameState === "victory" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.9)" }}>
                    <h1 style={{ color: COLORS.yellow, fontFamily: "Orbitron", fontSize: "4rem", textShadow: "0 0 50px yellow" }}>CHAMPION!</h1>
                    <p style={{ color: "white" }}>You have defeated all 10 opponents.</p>
                    <button onClick={onExit} style={{ marginTop: 20, padding: "15px 40px", fontSize: "1.5rem", background: COLORS.cyan, border: "none", fontFamily: "Orbitron", cursor: "pointer" }}>MAIN MENU</button>
                 </div>
            )}
        </div>
    )
}

// --- Game 4: Breakout (10 Levels + Powerups) ---

const BreakoutGame = ({ onExit }: { onExit: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3);
    const [gameState, setGameState] = useState<"ready" | "playing" | "won" | "lost" | "complete">("ready");

    // Refs for game loop to avoid stale closures and resets
    const physicsRef = useRef<{
        ball: { x: number, y: number, dx: number, dy: number, r: number, active: boolean },
        paddle: { x: number, y: number, w: number, h: number, color: string },
        bricks: { x: number, y: number, w: number, h: number, status: number, color: string }[],
        particles: { x: number, y: number, vx: number, vy: number, life: number, color: string }[],
        powerups: { x: number, y: number, type: "widen" | "points", dy: number }[]
    }>({
        ball: { x: 0, y: 0, dx: 0, dy: 0, r: 8, active: false },
        paddle: { x: 0, y: 0, w: 120, h: 15, color: COLORS.cyan },
        bricks: [],
        particles: [],
        powerups: []
    });

    const initLevel = (fullReset: boolean) => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        // Reset Paddle/Ball
        physicsRef.current.paddle = { x: width/2 - 60, y: height - 60, w: 120, h: 15, color: COLORS.cyan };
        physicsRef.current.ball = { x: width/2, y: height - 80, dx: 0, dy: 0, r: 8, active: false };
        physicsRef.current.powerups = [];
        
        if (fullReset) {
            // Generate Bricks
            const bricks = [];
            const cols = 10;
            const padding = 10;
            const brickWidth = (width - (padding * (cols + 1))) / cols;
            const brickHeight = 30;
            const rows = 4 + Math.floor(level / 2);
            
            for(let c=0; c<cols; c++) {
                for(let r=0; r<rows; r++) {
                    let active = true;
                    let color = COLORS.cyan;

                    // Patterns
                    if (level === 2 && (c + r) % 2 === 0) active = false; 
                    if (level === 3 && c % 2 === 0) active = false; 
                    if (level === 5 && r > 2 && c > 2 && c < 7) active = false; 

                    if (r === 0) color = COLORS.magenta;
                    if (r === 1) color = COLORS.purple;
                    if (r === 2) color = COLORS.orange;
                    
                    if (active) {
                        bricks.push({
                            x: c * (brickWidth + padding) + padding,
                            y: r * (brickHeight + padding) + 80,
                            w: brickWidth,
                            h: brickHeight,
                            status: 1,
                            color: color
                        });
                    }
                }
            }
            physicsRef.current.bricks = bricks;
        }
    };

    // Init on level change
    useEffect(() => {
        initLevel(true);
        setGameState("ready");
    }, [level]);

    // Game Loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        
        let animationId: number;
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const handleResize = () => {
             width = canvas.width = window.innerWidth;
             height = canvas.height = window.innerHeight;
             // Re-center paddle if needed, but simple resize is okay
        };

        const handleMove = (e: MouseEvent) => { 
            physicsRef.current.paddle.x = e.clientX - physicsRef.current.paddle.w/2; 
        };
        const handleTouch = (e: TouchEvent) => { 
            physicsRef.current.paddle.x = e.touches[0].clientX - physicsRef.current.paddle.w/2; 
        };
        
        const launchBall = () => {
             if (!physicsRef.current.ball.active && gameState === "ready") {
                 physicsRef.current.ball.active = true;
                 physicsRef.current.ball.dx = 6 * (Math.random() > 0.5 ? 1 : -1);
                 physicsRef.current.ball.dy = -6;
                 setGameState("playing");
             }
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMove);
        window.addEventListener("touchmove", handleTouch);
        window.addEventListener("mousedown", launchBall);
        window.addEventListener("touchstart", launchBall);

        const spawnParticles = (x: number, y: number, color: string) => {
            for(let i=0; i<8; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 4;
                physicsRef.current.particles.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1.0,
                    color
                })
            }
        };

        const loop = () => {
            // Logic
            const { ball, paddle, bricks, particles, powerups } = physicsRef.current;
            
            if (ball.active) {
                ball.x += ball.dx;
                ball.y += ball.dy;

                // Walls
                if(ball.x + ball.dx > width - ball.r || ball.x + ball.dx < ball.r) ball.dx = -ball.dx;
                if(ball.y + ball.dy < ball.r) ball.dy = -ball.dy;
                
                // Floor (Loss)
                if(ball.y + ball.dy > height - ball.r) {
                   ball.active = false;
                   setLives(l => {
                       const newLives = l - 1;
                       if (newLives <= 0) {
                           setGameState("lost");
                       } else {
                           // Reset ball only
                           ball.x = paddle.x + paddle.w/2;
                           ball.y = height - 80;
                           setGameState("ready");
                       }
                       return newLives;
                   });
                }

                // Paddle Collision
                if(ball.x > paddle.x && ball.x < paddle.x + paddle.w && ball.y + ball.r > paddle.y && ball.y - ball.r < paddle.y + paddle.h) {
                    ball.dy = -Math.abs(ball.dy);
                    const hitPoint = ball.x - (paddle.x + paddle.w/2);
                    ball.dx = hitPoint * 0.15;
                    ball.y = paddle.y - ball.r - 2; 
                }

                // Brick Collision
                let activeBricks = 0;
                bricks.forEach(b => {
                    if(b.status === 1) {
                        activeBricks++;
                        if(ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
                            ball.dy = -ball.dy;
                            b.status = 0;
                            setScore(s => s + 10);
                            spawnParticles(b.x + b.w/2, b.y + b.h/2, b.color);
                            
                            if (Math.random() < 0.1) {
                                powerups.push({
                                    x: b.x + b.w/2,
                                    y: b.y,
                                    type: Math.random() > 0.5 ? "widen" : "points",
                                    dy: 3
                                });
                            }
                        }
                    }
                });
                
                if(activeBricks === 0) {
                    ball.active = false;
                    if (level < 10) setGameState("won");
                    else setGameState("complete");
                }
            } else {
                // Ball stuck to paddle
                if (gameState === "ready") {
                    ball.x = paddle.x + paddle.w/2;
                    ball.y = paddle.y - 20;
                }
            }

            // Powerups
            for(let i=powerups.length-1; i>=0; i--) {
                const p = powerups[i];
                p.y += p.dy;
                if (p.x > paddle.x && p.x < paddle.x + paddle.w && p.y > paddle.y && p.y < paddle.y + paddle.h) {
                    powerups.splice(i, 1);
                    if (p.type === "widen") {
                        paddle.w = Math.min(200, paddle.w + 30);
                        setTimeout(() => paddle.w = 120, 5000); 
                    } else {
                        setScore(s => s + 500);
                    }
                } else if (p.y > height) {
                    powerups.splice(i, 1);
                }
            }

            // Draw
            ctx.fillStyle = COLORS.bg;
            ctx.fillRect(0,0,width,height);

            // Paddle
            ctx.shadowBlur = 20;
            ctx.shadowColor = paddle.color;
            ctx.fillStyle = paddle.color;
            ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
            
            // Ball
            ctx.shadowColor = "white";
            ctx.fillStyle = "white";
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI*2);
            ctx.fill();

            // Bricks
            bricks.forEach(b => {
                if(b.status === 1) {
                    ctx.shadowColor = b.color;
                    ctx.shadowBlur = 10;
                    ctx.fillStyle = b.color;
                    ctx.fillRect(b.x, b.y, b.w, b.h);
                }
            });
            ctx.shadowBlur = 0;

            // Powerups
            powerups.forEach(p => {
                ctx.fillStyle = p.type === "widen" ? COLORS.lime : COLORS.yellow;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 6, 0, Math.PI*2);
                ctx.fill();
            });

            // Particles
            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.02;
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
                ctx.fill();
                ctx.globalAlpha = 1;
                if(p.life <= 0) particles.splice(i, 1);
            });

            animationId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("touchmove", handleTouch);
            window.removeEventListener("mousedown", launchBall);
            window.removeEventListener("touchstart", launchBall);
        }
    }, [gameState]); // Re-bind if game state changes significantly, but logic persists via ref

    const retry = () => {
        setLevel(1);
        setLives(3);
        setScore(0);
        // Reset Physics
        initLevel(true);
        setGameState("ready");
    };

    const nextLevel = () => {
        setLevel(l => l + 1);
        // Effect will trigger initLevel
    };

    return (
        <div style={{ position: "fixed", inset: 0, background: "black" }}>
            <canvas ref={canvasRef} style={{ touchAction: "none" }} />
            
            {/* HUD */}
            <div style={{ position: "absolute", top: 20, left: 20, pointerEvents: "none", color: "white", fontFamily: "Orbitron" }}>
                <div>SCORE: {score}</div>
                <div>LIVES: {lives}</div>
                <div>LEVEL: {level}/10</div>
            </div>

            <button onClick={onExit} style={{ position: "absolute", top: 20, right: 20, padding: "10px", background: "rgba(255,255,255,0.2)", border: "none", color: "white", cursor: "pointer", zIndex: 10 }}>EXIT</button>
            
            {/* Overlays */}
            {gameState === "ready" && (
                <div style={{ position: "absolute", bottom: "20%", width: "100%", textAlign: "center", color: "#aaa", fontFamily: "Orbitron", pointerEvents: "none" }}>
                    CLICK TO LAUNCH
                </div>
            )}
            
            {gameState === "won" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.8)" }}>
                     <h1 style={{ color: COLORS.lime, fontFamily: "Orbitron" }}>LEVEL {level} COMPLETE</h1>
                     <button onClick={nextLevel} style={{ padding: "15px 30px", fontSize: "1.2rem", background: COLORS.cyan, border: "none", cursor: "pointer", fontFamily: "Orbitron" }}>NEXT LEVEL</button>
                 </div>
            )}
            
            {gameState === "lost" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.8)" }}>
                     <h1 style={{ color: "red", fontFamily: "Orbitron", fontSize: "4rem" }}>GAME OVER</h1>
                     <button onClick={retry} style={{ padding: "15px 30px", fontSize: "1.2rem", background: COLORS.white, border: "none", cursor: "pointer", fontFamily: "Orbitron" }}>RETRY</button>
                 </div>
            )}
             {gameState === "complete" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.9)" }}>
                     <h1 style={{ color: COLORS.yellow, fontFamily: "Orbitron", fontSize: "4rem" }}>YOU WIN!</h1>
                     <p style={{color: "white"}}>All levels cleared.</p>
                     <button onClick={onExit} style={{ padding: "15px 30px", fontSize: "1.2rem", background: COLORS.cyan, border: "none", cursor: "pointer", fontFamily: "Orbitron" }}>MENU</button>
                 </div>
            )}
        </div>
    )
}


// --- Main App ---

const App = () => {
  const [activeGame, setActiveGame] = useState<GameType>(null);

  return (
    <>
      {activeGame === null && <MainMenu onSelectGame={setActiveGame} />}
      {activeGame === "shooter" && <ShooterGame onExit={() => setActiveGame(null)} />}
      {activeGame === "flappy" && <FlappyGame onExit={() => setActiveGame(null)} />}
      {activeGame === "pong" && <PongGame onExit={() => setActiveGame(null)} />}
      {activeGame === "breakout" && <BreakoutGame onExit={() => setActiveGame(null)} />}
    </>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
