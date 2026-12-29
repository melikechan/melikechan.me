"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@melikechan/ui";

const randomAngle = (base: number, spread: number) =>
  base + (Math.random() * 2 - 1) * spread;

const createStar = (width: number, height: number) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  length: 5 + Math.random() * 10,
  speed: 1 + Math.random() * 2,
  size: 1 + Math.random() * 2,
  angle: randomAngle(Math.PI / 4, Math.PI / 8),
});

type Star = ReturnType<typeof createStar>;

function moveStar(star: Star, width: number, height: number) {
  star.x += Math.cos(star.angle) * star.speed;
  star.y += Math.sin(star.angle) * star.speed;

  const isVisible =
    star.x >= -star.length &&
    star.x <= width + star.length &&
    star.y >= -star.length &&
    star.y <= height + star.length;
  if (isVisible) return;

  if (Math.random() < 0.5) {
    star.x = Math.random() * width;
    star.y = -star.length;
    star.angle = randomAngle(Math.PI / 2, Math.PI / 4);
  } else {
    star.x = -star.length;
    star.y = Math.random() * height;
    star.angle = randomAngle(Math.PI / 4, Math.PI / 8);
  }
}

function readStarColor(): [string, number] {
  const root = document.documentElement;
  return root.classList.contains("dark")
    ? ["0 0% 100%", 0.8]
    : [getComputedStyle(root).getPropertyValue("--primary").trim(), 1];
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  { x, y, length, size, angle }: Star,
  [color, opacity]: [string, number],
) {
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fillStyle = `hsl(${color} / ${opacity})`;
  ctx.fill();

  const tailX = x - Math.cos(angle) * length;
  const tailY = y - Math.sin(angle) * length;
  const tail = ctx.createLinearGradient(tailX, tailY, x, y);
  tail.addColorStop(0, `hsl(${color} / 0)`);
  tail.addColorStop(1, `hsl(${color} / 0.6)`);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(tailX, tailY);
  ctx.strokeStyle = tail;
  ctx.lineWidth = size;
  ctx.stroke();
}

const ShootingStars = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const label = paused ? "Play the stars" : "Pause the stars";

  const togglePaused = () => {
    pausedRef.current = !paused;
    setPaused(!paused);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let color = readStarColor();
    const observer = new MutationObserver(() => {
      color = readStarColor();
    });
    observer.observe(document.documentElement, {
      attributeFilter: ["class"],
    });

    const count = Math.min(50, Math.round(canvas.width / 16));
    const stars = Array.from({ length: count }, () =>
      createStar(canvas.width, canvas.height),
    );

    let rafId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const star of stars) {
        if (!pausedRef.current) moveStar(star, canvas.width, canvas.height);
        drawStar(ctx, star, color);
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 -z-1 opacity-50"
        aria-hidden="true"
      />
      <Button
        variant="ghost"
        size="icon"
        className="text-muted-foreground motion-reduce:hidden"
        aria-label={label}
        title={label}
        onClick={togglePaused}
      >
        <span className="material-symbols-outlined" aria-hidden>
          {paused ? "play_arrow" : "pause"}
        </span>
      </Button>
    </>
  );
};

export default ShootingStars;
