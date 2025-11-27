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
          description="Defend the galaxy. High-octane vertical scrolling shooter."
          gradient={`linear-gradient(135deg, ${COLORS.cyan}11, ${COLORS.magenta}11)`}
          tags={["Action", "Shooter", "Endless"]}
          onClick={() => onSelectGame("shooter")}
        />
        <GameCard
          title="FLAPPY BIRD"
          description="Tap to fly. Avoid pipes. A frustratingly addictive classic reborn."
          gradient={`linear-gradient(135deg, ${COLORS.yellow}11, ${COLORS.lime}11)`}
          tags={["Casual", "Physics", "Endless"]}
          onClick={() => onSelectGame("flappy")}
        />
        <GameCard
          title="NEON PONG"
          description="The original esports. 1v1 against an AI that learns (sort of)."
          gradient={`linear-gradient(135deg, ${COLORS.white}11, ${COLORS.cyan}11)`}
          tags={["Retro", "Sports", "1v1"]}
          onClick={() => onSelectGame("pong")}
        />
        <GameCard
          title="BREAKOUT"
          description="Smash bricks. Collect particles. Classic physics puzzle."
          gradient={`linear-gradient(135deg, ${COLORS.magenta}11, ${COLORS.yellow}11)`}
          tags={["Retro", "Arcade", "Levels"]}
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

// --- Game 1: Neon Shooter ---

const ShooterGame = ({ onExit }: { onExit: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Game State
    const player = { x: width / 2, y: height - 100, size: 20, speed: 5 };
    const bullets: { x: number; y: number; speed: number }[] = [];
    const enemies: { x: number; y: number; size: number; speed: number; hp: number; angle: number }[] = [];
    const particles: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
    const nebulas: { x: number; y: number; size: number; color: string; speed: number }[] = [];

    let frame = 0;
    let active = true;
    let scoreLocal = 0;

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
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    const spawnEnemy = () => {
      const size = randomRange(20, 35);
      enemies.push({
        x: randomRange(size, width - size),
        y: -size,
        size,
        speed: randomRange(3, 7),
        hp: Math.ceil(size / 10),
        angle: 0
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
      
      // Update Player (Lerp for smoothness)
      player.x += (mouseX - player.x) * 0.15;
      player.y += (mouseY - player.y) * 0.15;

      // Shoot
      if (frame % 8 === 0) {
        bullets.push({ x: player.x, y: player.y - 20, speed: 20 });
      }

      // Update Bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= bullets[i].speed;
        if (bullets[i].y < 0) bullets.splice(i, 1);
      }

      // Update Enemies
      if (frame % 30 === 0) spawnEnemy();
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.y += e.speed;
        e.angle += 0.05;
        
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
          const distB = Math.hypot(b.x - e.x, b.y - e.y);
          if (distB < e.size + 10) {
            e.hp--;
            bullets.splice(j, 1);
            createExplosion(b.x, b.y, COLORS.yellow, 3);
            if (e.hp <= 0) {
              enemies.splice(i, 1);
              createExplosion(e.x, e.y, COLORS.magenta, 20);
              scoreLocal += 100;
              setScore(scoreLocal);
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
      for(let i=0; i<5; i++) {
           const x = (Math.sin(frame * 0.01 + i) * width + width) % width;
           const y = (frame * (5+i)) % height;
          ctx.fillRect(x, y, 2, 2);
      }

      // Player
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.shadowBlur = 20;
      ctx.shadowColor = COLORS.cyan;
      ctx.fillStyle = COLORS.cyan;
      
      // Ship body
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(15, 15);
      ctx.lineTo(0, 5);
      ctx.lineTo(-15, 15);
      ctx.closePath();
      ctx.fill();

      // Engine Flame
      ctx.fillStyle = `rgba(0, 240, 255, ${Math.random()})`;
      ctx.beginPath();
      ctx.moveTo(-5, 15);
      ctx.lineTo(0, 25 + Math.random() * 10);
      ctx.lineTo(5, 15);
      ctx.fill();
      
      ctx.restore();

      // Bullets
      ctx.fillStyle = COLORS.yellow;
      ctx.shadowBlur = 10;
      ctx.shadowColor = COLORS.yellow;
      bullets.forEach(b => {
        ctx.fillRect(b.x - 2, b.y - 10, 4, 15);
      });
      ctx.shadowBlur = 0;

      // Enemies
      enemies.forEach(e => {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.angle);
        ctx.shadowBlur = 15;
        ctx.shadowColor = COLORS.magenta;
        ctx.strokeStyle = COLORS.magenta;
        ctx.lineWidth = 3;
        
        ctx.beginPath();
        const sides = 5;
        for (let i = 0; i < sides; i++) {
          const angle = (i * 2 * Math.PI) / sides - Math.PI/2;
          ctx.lineTo(Math.cos(angle) * e.size, Math.sin(angle) * e.size);
        }
        ctx.closePath();
        ctx.stroke();

        // Inner Core
        ctx.fillStyle = `rgba(255, 0, 170, ${e.hp / 3})`;
        ctx.fill();
        ctx.restore();
      });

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
    };
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, background: "black" }}>
      <canvas ref={canvasRef} style={{ touchAction: "none" }} />
      <div style={{ position: "absolute", top: 20, left: 20, fontFamily: "Orbitron", fontSize: "24px", color: COLORS.cyan, textShadow: `0 0 10px ${COLORS.cyan}` }}>
        SCORE: {score}
      </div>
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

// --- Game 2: Flappy Clone ---

const FlappyGame = ({ onExit }: { onExit: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [score, setScore] = useState(0);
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
        const gravity = 0.4;
        const jump = -7;
        const pipeSpeed = 3.5;
        const pipeWidth = 70;
        const pipeGap = 220;
        let pipes: { x: number; topHeight: number; passed: boolean }[] = [];
        let clouds: { x: number; y: number; speed: number; scale: number }[] = [];
        let buildings: {x: number, w: number, h: number}[] = [];

        let localScore = 0;
        let frame = 0;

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
            setScore(0);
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
            // Draw Background (Sky)
            const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
            bgGradient.addColorStop(0, "#0a0a2a");
            bgGradient.addColorStop(1, "#2a0a3a");
            ctx.fillStyle = bgGradient;
            ctx.fillRect(0, 0, width, height);

            // Draw Cityscape (Parallax)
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
                // Bird physics
                bird.velocity += gravity;
                bird.y += bird.velocity;
                
                // Rotation logic
                bird.rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, (bird.velocity * 0.1)));

                // Pipe logic
                if (frame % 100 === 0) {
                    const minPipe = 100;
                    const maxPipe = height - pipeGap - minPipe;
                    const topHeight = Math.random() * (maxPipe - minPipe) + minPipe;
                    pipes.push({ x: width, topHeight, passed: false });
                }

                for (let i = pipes.length - 1; i >= 0; i--) {
                    const p = pipes[i];
                    p.x -= pipeSpeed;

                    // Collision logic
                    // Simple box collision for pipes
                    if (
                        bird.x + bird.radius - 5 > p.x && 
                        bird.x - bird.radius + 5 < p.x + pipeWidth && 
                        (bird.y - bird.radius + 5 < p.topHeight || bird.y + bird.radius - 5 > p.topHeight + pipeGap)
                    ) {
                        setGameState("gameover");
                    }

                    // Score
                    if (!p.passed && bird.x > p.x + pipeWidth) {
                        p.passed = true;
                        localScore++;
                        setScore(localScore);
                    }

                    if (p.x < -pipeWidth) pipes.splice(i, 1);
                }

                // Floor/Ceiling collision
                if (bird.y + bird.radius > height || bird.y - bird.radius < 0) {
                    setGameState("gameover");
                }
                
                frame++;
            } else if (gameState === "start") {
                 // Idle animation
                 bird.y = height/2 + Math.sin(Date.now() * 0.005) * 10;
                 bird.rotation = 0;
            }

            // Draw Pipes
            pipes.forEach(p => {
                // Pipe Body
                ctx.fillStyle = "#222";
                ctx.fillRect(p.x, 0, pipeWidth, p.topHeight);
                ctx.fillRect(p.x, p.topHeight + pipeGap, pipeWidth, height - (p.topHeight + pipeGap));
                
                // Neon Border
                ctx.strokeStyle = COLORS.lime;
                ctx.lineWidth = 3;
                ctx.shadowBlur = 10;
                ctx.shadowColor = COLORS.lime;
                ctx.strokeRect(p.x, -5, pipeWidth, p.topHeight);
                ctx.strokeRect(p.x, p.topHeight + pipeGap, pipeWidth, height - (p.topHeight + pipeGap) + 5);
                ctx.shadowBlur = 0;
            });
            
            // Draw Bird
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
          <div style={{ position: "absolute", top: 20, left: 20, fontFamily: "Orbitron", fontSize: "32px", color: COLORS.yellow, fontWeight: "bold", textShadow: "0 0 10px black" }}>
            {score}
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

// --- Game 3: Pong ---

const PongGame = ({ onExit }: { onExit: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [scores, setScores] = useState({ p1: 0, p2: 0 });
    const [flash, setFlash] = useState(0);

    useEffect(() => {
        if(flash > 0) {
            const timer = setTimeout(() => setFlash(0), 100);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let animationId: number;

        const paddleH = 100, paddleW = 15;
        let p1Y = height/2 - paddleH/2;
        let p2Y = height/2 - paddleH/2;
        let ball = { x: width/2, y: height/2, dx: 7, dy: 7, size: 8 };
        let particles: {x:number, y:number, vx:number, vy:number, life:number, color:string}[] = [];
        const aiSpeed = 5.5;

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
            // Update
            ball.x += ball.dx;
            ball.y += ball.dy;

            // AI (with slight imperfection)
            const targetY = ball.y - paddleH/2;
            if (targetY > p2Y + 10) p2Y += aiSpeed;
            if (targetY < p2Y - 10) p2Y -= aiSpeed;
            
            // Clamp AI & Player
            p2Y = Math.max(0, Math.min(height - paddleH, p2Y));
            
            // Bounce Y
            if (ball.y < 0 || ball.y > height) {
                 ball.dy *= -1;
                 spawnParticles(ball.x, ball.y, "white");
            }

            // Paddle 1 Collision (Left)
            // Strict check: ball must be within paddle Y, and its X must be touching the face
            // Also pushing ball out to avoid "stuck" glitch
            if (
                ball.dx < 0 && // Moving left
                ball.x - ball.size < 30 + paddleW && // Reached face
                ball.x + ball.size > 30 && // Not past back
                ball.y + ball.size > p1Y && 
                ball.y - ball.size < p1Y + paddleH
            ) {
                ball.dx = Math.abs(ball.dx) + 0.5; // Bounce right
                ball.x = 30 + paddleW + ball.size + 1; // Force position out
                spawnParticles(ball.x, ball.y, COLORS.cyan);
                ball.dy += (ball.y - (p1Y + paddleH/2)) * 0.1; // Spin
            }

            // Paddle 2 Collision (Right)
            if (
                ball.dx > 0 && // Moving right
                ball.x + ball.size > width - 30 - paddleW && // Reached face
                ball.x - ball.size < width - 30 && // Not past back
                ball.y + ball.size > p2Y &&
                ball.y - ball.size < p2Y + paddleH
            ) {
                ball.dx = -(Math.abs(ball.dx) + 0.5); // Bounce left
                ball.x = width - 30 - paddleW - ball.size - 1; // Force position out
                spawnParticles(ball.x, ball.y, COLORS.magenta);
                ball.dy += (ball.y - (p2Y + paddleH/2)) * 0.1; // Spin
            }

            // Score Logic
            if (ball.x < -20) {
                setScores(s => ({ ...s, p2: s.p2 + 1 }));
                setFlash(1);
                ball = { x: width/2, y: height/2, dx: 6, dy: 6, size: 8 };
            }
            if (ball.x > width + 20) {
                setScores(s => ({ ...s, p1: s.p1 + 1 }));
                setFlash(1);
                ball = { x: width/2, y: height/2, dx: -6, dy: 6, size: 8 };
            }

            // Draw
            ctx.fillStyle = "rgba(5,5,5,0.3)"; // Trail effect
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

            // Paddles with Glow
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
    }, []);

    return (
        <div style={{ position: "fixed", inset: 0, background: "black" }}>
            <canvas ref={canvasRef} style={{ touchAction: "none" }} />
            {flash > 0 && <div style={{ position: "absolute", inset: 0, background: "white", opacity: 0.2, pointerEvents: "none" }} />}
            <div style={{ position: "absolute", top: 40, width: "100%", display: "flex", justifyContent: "center", gap: "150px", fontFamily: "Orbitron", fontSize: "6rem", fontWeight: "bold", color: "white", pointerEvents: "none" }}>
                <span style={{ textShadow: `0 0 40px ${COLORS.cyan}` }}>{scores.p1}</span>
                <span style={{ textShadow: `0 0 40px ${COLORS.magenta}` }}>{scores.p2}</span>
            </div>
            <button onClick={onExit} style={{ position: "absolute", top: 20, right: 20, padding: "10px", background: "rgba(255,255,255,0.2)", border: "none", color: "white", cursor: "pointer", zIndex: 10 }}>EXIT</button>
        </div>
    )
}

// --- Game 4: Breakout ---

const BreakoutGame = ({ onExit }: { onExit: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [gameState, setGameState] = useState<"playing" | "won" | "lost">("playing");

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let animationId: number;

        const paddle = { x: width/2 - 60, y: height - 60, w: 120, h: 15 };
        let ball = { x: width/2, y: height/2, dx: 6, dy: -6, r: 8 };
        let particles: {x:number, y:number, vx:number, vy:number, life:number, color:string}[] = [];
        
        const rows = 6;
        const cols = 9;
        const bricks: {x:number, y:number, w:number, h:number, status: number, color: string}[] = [];
        const padding = 15;
        const brickWidth = (width - (padding * (cols + 1))) / cols;
        const brickHeight = 35;

        // Init bricks with rainbow colors
        const colors = [COLORS.magenta, COLORS.cyan, COLORS.lime, COLORS.yellow, COLORS.orange, "#ff0000"];
        for(let c=0; c<cols; c++) {
            for(let r=0; r<rows; r++) {
                bricks.push({
                    x: c * (brickWidth + padding) + padding,
                    y: r * (brickHeight + padding) + 60,
                    w: brickWidth,
                    h: brickHeight,
                    status: 1,
                    color: colors[r % colors.length]
                });
            }
        }

        const handleMove = (e: MouseEvent) => { paddle.x = e.clientX - paddle.w/2; };
        const handleTouch = (e: TouchEvent) => { paddle.x = e.touches[0].clientX - paddle.w/2; };
        window.addEventListener("mousemove", handleMove);
        window.addEventListener("touchmove", handleTouch);

        const spawnParticles = (x: number, y: number, color: string) => {
            for(let i=0; i<8; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 4;
                particles.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1.0,
                    color
                })
            }
        }

        const loop = () => {
            if(gameState !== "playing") return;

            // Move
            ball.x += ball.dx;
            ball.y += ball.dy;

            // Walls
            if(ball.x + ball.dx > width - ball.r || ball.x + ball.dx < ball.r) ball.dx = -ball.dx;
            if(ball.y + ball.dy < ball.r) ball.dy = -ball.dy;
            if(ball.y + ball.dy > height - ball.r) {
               setGameState("lost");
            }

            // Paddle
            if(ball.x > paddle.x && ball.x < paddle.x + paddle.w && ball.y + ball.r > paddle.y && ball.y - ball.r < paddle.y + paddle.h) {
                ball.dy = -Math.abs(ball.dy);
                // Add spin based on where it hit
                const hitPoint = ball.x - (paddle.x + paddle.w/2);
                ball.dx = hitPoint * 0.15;
            }

            // Bricks
            let activeBricks = 0;
            bricks.forEach(b => {
                if(b.status === 1) {
                    activeBricks++;
                    if(ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
                        ball.dy = -ball.dy;
                        b.status = 0;
                        spawnParticles(b.x + b.w/2, b.y + b.h/2, b.color);
                    }
                }
            });
            if(activeBricks === 0) setGameState("won");

            // Draw
            ctx.fillStyle = COLORS.bg;
            ctx.fillRect(0,0,width,height);

            // Paddle
            ctx.shadowBlur = 20;
            ctx.shadowColor = COLORS.cyan;
            ctx.fillStyle = COLORS.cyan;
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

            if (gameState === "playing") animationId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("touchmove", handleTouch);
        }
    }, [gameState]);

    return (
        <div style={{ position: "fixed", inset: 0, background: "black" }}>
            <canvas ref={canvasRef} style={{ touchAction: "none" }} />
            <button onClick={onExit} style={{ position: "absolute", top: 20, right: 20, padding: "10px", background: "rgba(255,255,255,0.2)", border: "none", color: "white", cursor: "pointer", zIndex: 10 }}>EXIT</button>
            {gameState !== "playing" && (
                 <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none", background: "rgba(0,0,0,0.8)" }}>
                 <h1 style={{ color: gameState==="won" ? COLORS.lime : COLORS.magenta, fontFamily: "Orbitron", fontSize: "4rem", textShadow: "0 0 30px currentColor" }}>
                     {gameState === "won" ? "VICTORY" : "GAME OVER"}
                 </h1>
                 <button onClick={() => setGameState("playing")} style={{ pointerEvents: "auto", marginTop: 20, padding: "15px 40px", fontSize: "1.5rem", background: COLORS.cyan, border: "none", cursor: "pointer", fontFamily: "Orbitron", boxShadow: `0 0 20px ${COLORS.cyan}` }}>
                    PLAY AGAIN
                 </button>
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