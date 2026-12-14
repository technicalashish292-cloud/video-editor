import { useEffect, useRef } from 'react';

interface ConstellationBackgroundProps {
  theme: 'dark' | 'light';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function ConstellationBackground({ theme }: ConstellationBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = Math.min(40, Math.max(20, Math.floor((width * height) / 42000)));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const seed = (i + 1) * 9301 + 49297;
      const rx = ((seed * 17) % 1000) / 1000;
      const ry = ((seed * 31) % 1000) / 1000;
      return {
        x: rx * width,
        y: ry * height,
        vx: (((i % 5) - 2) * 0.12) || 0.07,
        vy: ((((i + 2) % 5) - 2) * 0.12) || -0.06,
        radius: 1 + (i % 3) * 0.4,
        alpha: 0.22 + (i % 4) * 0.1,
      };
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';
      const dotRgb = isDark ? '245, 240, 228' : '41, 37, 36';
      const lineRgb = isDark ? '245, 158, 11' : '180, 83, 9';
      const maxDist = 140;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${isDark ? p.alpha * 0.45 : p.alpha * 0.22})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / maxDist) * (isDark ? 0.11 : 0.07);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${opacity})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    drawFrame();

    let lastTime = 0;
    const loop = (time: number) => {
      if (document.visibilityState === 'visible' && time - lastTime >= 34) {
        lastTime = time;
        drawFrame();
      }
      animationId = window.requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle warm cinema amber lighting accents */}
      <div className="absolute -top-36 -left-32 h-[500px] w-[500px] rounded-full bg-amber-500/[0.07] blur-[130px] dark:bg-amber-500/[0.09]" />
      <div className="absolute top-1/3 -right-44 h-[520px] w-[520px] rounded-full bg-stone-400/[0.08] blur-[150px] dark:bg-amber-700/[0.06]" />
      <div className="absolute bottom-0 left-1/3 h-[380px] w-[420px] rounded-full bg-amber-600/[0.05] blur-[140px] dark:bg-amber-600/[0.06]" />
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
    </div>
  );
}
