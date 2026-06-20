"use client";

import React, { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
}

interface PathConfig {
  p0: Point;
  p1: Point;
  p2: Point;
  p3: Point;
}

interface Particle {
  progress: number;
  speed: number;
  size: number;
  pathIndex: number;
  glowSize: number;
  alpha: number;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Define 4 structural curves that frame the page, leaving the center clean
    let paths: PathConfig[] = [];
    const particles: Particle[] = [];
    const particleCount = 20;

    // Calculate bezier curves based on screen dimensions
    const calculatePaths = (w: number, h: number) => {
      paths = [
        // Path 0: Curves high over the hero section
        {
          p0: { x: -50, y: h * 0.15 },
          p1: { x: w * 0.25, y: h * 0.05 },
          p2: { x: w * 0.75, y: h * 0.05 },
          p3: { x: w + 50, y: h * 0.2 },
        },
        // Path 1: Curves low under the main inputs
        {
          p0: { x: -50, y: h * 0.65 },
          p1: { x: w * 0.3, y: h * 0.8 },
          p2: { x: w * 0.7, y: h * 0.8 },
          p3: { x: w + 50, y: h * 0.7 },
        },
        // Path 2: Left frame (vertical bow)
        {
          p0: { x: w * 0.1, y: -50 },
          p1: { x: w * 0.02, y: h * 0.35 },
          p2: { x: w * 0.05, y: h * 0.65 },
          p3: { x: w * 0.08, y: h + 50 },
        },
        // Path 3: Right frame (vertical bow)
        {
          p0: { x: w * 0.9, y: -50 },
          p1: { x: w * 0.98, y: h * 0.3 },
          p2: { x: w * 0.95, y: h * 0.7 },
          p3: { x: w * 0.92, y: h + 50 },
        },
      ];
    };

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      // Scale canvas buffer for high-DPI displays
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      calculatePaths(width, height);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // Initialize particles moving along paths
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        progress: Math.random(),
        speed: 0.0006 + Math.random() * 0.0012, // slow, organic travel speed
        size: 1.5 + Math.random() * 2.0,
        pathIndex: Math.floor(Math.random() * 4),
        glowSize: 6 + Math.random() * 12,
        alpha: 0.3 + Math.random() * 0.6,
      });
    }

    // Cubic Bezier evaluation
    const getBezierPoint = (t: number, p0: Point, p1: Point, p2: Point, p3: Point): Point => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;

      return {
        x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
        y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
      };
    };

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw flowing energy curves (Layer 2)
      paths.forEach((path, idx) => {
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, "rgba(212, 175, 55, 0.0)"); // fade on edges
        gradient.addColorStop(0.3, "rgba(232, 200, 122, 0.15)"); // gold
        gradient.addColorStop(0.7, "rgba(217, 119, 6, 0.12)");  // amber
        gradient.addColorStop(1, "rgba(212, 175, 55, 0.0)");

        // Draw main path line
        ctx.beginPath();
        ctx.moveTo(path.p0.x, path.p0.y);
        ctx.bezierCurveTo(path.p1.x, path.p1.y, path.p2.x, path.p2.y, path.p3.x, path.p3.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = idx < 2 ? 1.5 : 1.0;
        ctx.stroke();

        // Draw volumetric glow behind ribbons (Double stroke technique)
        ctx.strokeStyle = idx < 2 ? "rgba(232, 200, 122, 0.04)" : "rgba(217, 119, 6, 0.02)";
        ctx.lineWidth = idx < 2 ? 8 : 6;
        ctx.stroke();
      });

      const activePositions: Point[] = [];

      // 2. Draw moving energy particles (Layer 3)
      particles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) {
          p.progress = 0;
          p.pathIndex = Math.floor(Math.random() * 4); // transfer path index for complexity
        }

        const path = paths[p.pathIndex];
        const pt = getBezierPoint(p.progress, path.p0, path.p1, path.p2, path.p3);
        activePositions.push(pt);

        // Draw halo glow around particles
        const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, p.glowSize);
        glow.addColorStop(0, `rgba(232, 200, 122, ${p.alpha * 0.3})`);
        glow.addColorStop(0.4, `rgba(217, 119, 6, ${p.alpha * 0.1})`);
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Draw core white particle
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.95})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw neural-inspired connections between close active particles (Layer 3 details)
      ctx.strokeStyle = "rgba(232, 200, 122, 0.06)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < activePositions.length; i++) {
        for (let j = i + 1; j < activePositions.length; j++) {
          const dx = activePositions[i].x - activePositions[j].x;
          const dy = activePositions[i].y - activePositions[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Draw line if particles are relatively close
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(activePositions[i].x, activePositions[i].y);
            ctx.lineTo(activePositions[j].x, activePositions[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-1" />;
}
