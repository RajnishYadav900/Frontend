import React, { useEffect, useRef } from "react";

interface TechBackgroundProps {
  isDark: boolean;
  intensity?: "high" | "medium" | "subtle";
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  pulseSpeed: number;
  type: "node" | "binary" | "star";
  char?: string;
}

export const TechBackground: React.FC<TechBackgroundProps> = ({ isDark, intensity = "medium" }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Responsive particle count
    const isMobile = width < 768;
    let particleCount = isMobile ? 24 : 55;
    if (intensity === "high") particleCount = isMobile ? 35 : 85;
    if (intensity === "subtle") particleCount = isMobile ? 15 : 35;
    if (prefersReducedMotion) particleCount = 15;

    const binaryChars = ["0", "1", "<>", "{ }", "λ", "[]", "=>", "AI"];

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const typeRand = Math.random();
      const type = typeRand > 0.8 ? "binary" : typeRand > 0.4 ? "node" : "star";
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * (isMobile ? 0.25 : 0.45),
        vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * (isMobile ? 0.25 : 0.45),
        radius: type === "binary" ? 10 : Math.random() * 2 + 1.2,
        alpha: Math.random() * 0.4 + 0.2,
        baseAlpha: Math.random() * 0.4 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        type,
        char: binaryChars[Math.floor(Math.random() * binaryChars.length)],
      });
    }

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 120,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const nodeColor = isDark ? "rgba(56, 189, 248, " : "rgba(2, 132, 199, ";
    const altColor = isDark ? "rgba(168, 85, 247, " : "rgba(99, 102, 241, ";
    const maxDistance = isMobile ? 85 : 130;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particle connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const linkAlpha = (1 - dist / maxDistance) * (isDark ? 0.22 : 0.14);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `${nodeColor}${linkAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particles & binary glyphs
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          // Mouse attraction / gentle repel
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - p.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < mouse.radius && mdist > 0) {
            const force = (mouse.radius - mdist) / mouse.radius;
            p.x -= (mdx / mdist) * force * 1.5;
            p.y -= (mdy / mdist) * force * 1.5;
          }
        }

        // Pulse alpha
        p.alpha = p.baseAlpha + Math.sin(Date.now() * 0.001 * (i + 1)) * 0.15;
        const boundedAlpha = Math.max(0.1, Math.min(0.8, p.alpha));

        if (p.type === "binary" && p.char) {
          ctx.font = "10px 'Fira Code', monospace";
          ctx.fillStyle = i % 2 === 0 ? `${nodeColor}${boundedAlpha * 0.65})` : `${altColor}${boundedAlpha * 0.65})`;
          ctx.fillText(p.char, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = i % 3 === 0 ? `${altColor}${boundedAlpha})` : `${nodeColor}${boundedAlpha})`;
          ctx.fill();

          if (isDark && p.radius > 2) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = i % 3 === 0 ? "#a855f7" : "#38bdf8";
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [isDark, intensity]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Elegant Dark Radial Gradients */}
      {isDark && (
        <div
          className="absolute inset-0 z-0 opacity-60 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, #1e293b 0%, transparent 40%), radial-gradient(circle at 20% 80%, #0c4a6e 0%, transparent 40%)",
          }}
        />
      )}

      {/* Dynamic Cyber Grid Overlay */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark
            ? "cyber-grid-dark opacity-10"
            : "cyber-grid-light opacity-60"
        }`}
      />

      {/* Ambient Radial Gradient Glow */}
      <div
        className={`absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] transition-all duration-1000 ${
          isDark
            ? "bg-cyan-600/10"
            : "bg-cyan-500/10"
        }`}
      />
      <div
        className={`absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full blur-[160px] transition-all duration-1000 ${
          isDark
            ? "bg-indigo-600/10"
            : "bg-indigo-500/10"
        }`}
      />
      <div
        className={`absolute bottom-1/4 left-1/3 w-[600px] h-[600px] rounded-full blur-[160px] transition-all duration-1000 ${
          isDark
            ? "bg-purple-600/10"
            : "bg-purple-500/10"
        }`}
      />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
