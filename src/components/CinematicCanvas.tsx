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

interface DepthParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  baseSize: number;
  alpha: number;
}

interface SwirlParticle {
  progress: number;
  speed: number;
  size: number;
  pathIndex: number;
  orbitRadius: number;
  orbitSpeed: number;
  orbitAngle: number;
  alpha: number;
}

export default function CinematicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Mouse position values managed inside a Ref to bypass React state updates (60 FPS optimization)
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Background Depth Particles (Layer 4 - Dust/Depth nodes)
    const depthParticles: DepthParticle[] = [];
    const depthCount = 180;

    // Swirling Path Particles (Layer 3 - Traveling curves)
    const swirlParticles: SwirlParticle[] = [];
    const swirlCount = 120;

    // Bezier Paths Config
    let basePaths: PathConfig[] = [];

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      const targetX = (e.clientX / window.innerWidth - 0.5) * 20; // max 20px translation
      const targetY = (e.clientY / window.innerHeight - 0.5) * 20;
      mouseRef.current.targetX = targetX;
      mouseRef.current.targetY = targetY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Scaling handler for retina/high-DPI screens
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      // Reconfigure paths for new sizes (bowing outwards to keep the center layout clear)
      basePaths = [
        // Path 1: Sweeps high top-left to top-right
        {
          p0: { x: -100, y: height * 0.16 },
          p1: { x: width * 0.3, y: height * 0.04 },
          p2: { x: width * 0.7, y: height * 0.04 },
          p3: { x: width + 100, y: height * 0.18 },
        },
        // Path 2: Sweeps low bottom-left to bottom-right
        {
          p0: { x: -100, y: height * 0.76 },
          p1: { x: width * 0.3, y: height * 0.92 },
          p2: { x: width * 0.7, y: height * 0.92 },
          p3: { x: width + 100, y: height * 0.72 },
        },
        // Path 3: Sweeps diagonally bottom-left to top-right
        {
          p0: { x: -100, y: height * 0.85 },
          p1: { x: width * 0.18, y: height * 0.4 },
          p2: { x: width * 0.82, y: height * 0.12 },
          p3: { x: width + 100, y: height * 0.08 },
        },
        // Path 4: Sweeps diagonally top-left to bottom-right
        {
          p0: { x: -100, y: height * 0.08 },
          p1: { x: width * 0.18, y: height * 0.12 },
          p2: { x: width * 0.82, y: height * 0.65 },
          p3: { x: width + 100, y: height * 0.82 },
        },
      ];
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // 3. Initialize Background 3D Depth dust particles
    for (let i = 0; i < depthCount; i++) {
      depthParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 400 - 100, // Depth axis
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.10,
        vz: -0.05 - Math.random() * 0.15, // float towards user
        baseSize: 0.6 + Math.random() * 1.4,
        alpha: 0.12 + Math.random() * 0.3,
      });
    }

    // 4. Initialize Swirling Path particles
    for (let i = 0; i < swirlCount; i++) {
      swirlParticles.push({
        progress: Math.random(),
        speed: 0.0003 + Math.random() * 0.0007, // Slow travel speed
        size: 0.8 + Math.random() * 1.5,
        pathIndex: Math.floor(Math.random() * 4),
        orbitRadius: 4 + Math.random() * 24, // Radius of bezier orbit
        orbitSpeed: 0.015 + Math.random() * 0.03,
        orbitAngle: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.65,
      });
    }

    // Bernstein Polynomial Helper for Bezier coords
    const getBezierPoint = (t: number, path: PathConfig): Point => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;

      return {
        x: uuu * path.p0.x + 3 * uu * t * path.p1.x + 3 * u * tt * path.p2.x + ttt * path.p3.x,
        y: uuu * path.p0.y + 3 * uu * t * path.p1.y + 3 * u * tt * path.p2.y + ttt * path.p3.y,
      };
    };

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Spring physics interpolation for mouse parallax offsets
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.07;
      mouse.y += (mouse.targetY - mouse.y) * 0.07;

      const time = Date.now() * 0.00045; // Time constant for silk wave loops

      // 1. Draw Large Ambient Light Fields (Layer 1)
      const glowCenters = [
        { cx: width * 0.15 + mouse.x * 0.25, cy: height * 0.25 + mouse.y * 0.25, r: 420, color: "rgba(232, 200, 122, 0.08)" },
        { cx: width * 0.85 + mouse.x * 0.25, cy: height * 0.35 + mouse.y * 0.25, r: 480, color: "rgba(217, 119, 6, 0.05)" },
        { cx: width * 0.45 + mouse.x * 0.25, cy: height * 0.75 + mouse.y * 0.25, r: 520, color: "rgba(239, 230, 214, 0.4)" },
      ];

      glowCenters.forEach((glow) => {
        const radGlow = ctx.createRadialGradient(glow.cx, glow.cy, 0, glow.cx, glow.cy, glow.r);
        radGlow.addColorStop(0, glow.color);
        radGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = radGlow;
        ctx.beginPath();
        ctx.arc(glow.cx, glow.cy, glow.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Modulate & Draw Volumetric Silk Light Ribbons (Layer 2)
      // Morph control points slowly over time using sine/cosine waves to simulate silk floating underwater
      const animatedPaths = basePaths.map((path, idx) => {
        const wave1 = Math.sin(time + idx * 1.5) * 35;
        const wave2 = Math.cos(time * 0.78 + idx * 2.2) * 25;
        return {
          p0: path.p0,
          p1: { x: path.p1.x, y: path.p1.y + wave1 },
          p2: { x: path.p2.x, y: path.p2.y + wave2 },
          p3: path.p3,
        };
      });

      animatedPaths.forEach((path) => {
        // Apply mouse parallax translation directly to the paths
        const px = mouse.x * 0.7;
        const py = mouse.y * 0.7;

        ctx.shadowBlur = 0; // Disable heavy canvas shadow blur for performance

        // Multi-pass stroke rendering to create volumetric light layers (Layer 5/Atmospheric)
        const colors = [
          { width: 75, opacity: 0.015, color: "#D4AF37" },  // Softest wide glow
          { width: 35, opacity: 0.04, color: "#E8C87A" },   // Volumetric fill
          { width: 14, opacity: 0.09, color: "#D97706" },   // Inner ribbon body
          { width: 2.2, opacity: 0.28, color: "#FFFDF8" },  // Intense silky core
        ];

        colors.forEach((pass) => {
          const gradient = ctx.createLinearGradient(0, 0, width, 0);
          gradient.addColorStop(0, "rgba(255, 255, 255, 0)");
          gradient.addColorStop(0.3, `rgba(${pass.color === "#D97706" ? "217, 119, 6" : pass.color === "#FFFDF8" ? "255, 253, 248" : "232, 200, 122"}, ${pass.opacity})`);
          gradient.addColorStop(0.7, `rgba(${pass.color === "#D97706" ? "217, 119, 6" : "212, 175, 55"}, ${pass.opacity * 0.85})`);
          gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.beginPath();
          ctx.moveTo(path.p0.x + px, path.p0.y + py);
          ctx.bezierCurveTo(
            path.p1.x + px, path.p1.y + py,
            path.p2.x + px, path.p2.y + py,
            path.p3.x + px, path.p3.y + py
          );
          ctx.strokeStyle = gradient;
          ctx.lineWidth = pass.width;
          ctx.lineCap = "round";
          ctx.stroke();
        });
      });

      // 3. Draw Background 3D Depth Dust Particles (Layer 4)
      const fov = 320; // 3D Camera Focal Length
      depthParticles.forEach((p) => {
        // Apply physics drift
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Reset positions if they scroll too close or float off-screen
        if (p.z < -90) {
          p.z = 300;
          p.x = Math.random() * width;
          p.y = Math.random() * height;
        }

        // Apply mouse parallax relative to depth (closer nodes move more)
        const depthFactor = fov / (fov + p.z);
        const px = p.x + mouse.x * 0.4 * depthFactor;
        const py = p.y + mouse.y * 0.4 * depthFactor;

        // Project 3D coordinates onto 2D canvas viewport
        const projX = (px - width / 2) * depthFactor + width / 2;
        const projY = (py - height / 2) * depthFactor + height / 2;

        const size = p.baseSize * depthFactor;
        const alpha = p.alpha * depthFactor;

        if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
          ctx.fillStyle = `rgba(232, 200, 122, ${alpha})`;
          ctx.beginPath();
          ctx.arc(projX, projY, size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 4. Draw Swirling Path Particles clustering and orbiting the silk ribbons (Layer 3)
      swirlParticles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) {
          p.progress = 0;
          p.pathIndex = Math.floor(Math.random() * 4);
        }

        p.orbitAngle += p.orbitSpeed;

        const path = animatedPaths[p.pathIndex];
        const pt = getBezierPoint(p.progress, path);

        // Core bezier point translation + mouse parallax
        const px = pt.x + mouse.x * 0.9;
        const py = pt.y + mouse.y * 0.9;

        // Calculate orbit offset (tight at ends, sweeps wider in the middle of paths)
        const densityEnvelope = Math.sin(p.progress * Math.PI); // 0 at ends, 1 at peak center
        const orbitX = Math.cos(p.orbitAngle) * p.orbitRadius * densityEnvelope;
        const orbitY = Math.sin(p.orbitAngle) * p.orbitRadius * densityEnvelope * 0.4; // elliptical bow

        const drawX = px + orbitX;
        const drawY = py + orbitY;

        // Draw particle cores
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Draw halo glowing aura
        const radGlow = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, p.size * 3.5);
        radGlow.addColorStop(0, `rgba(232, 200, 122, ${p.alpha * 0.4})`);
        radGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = radGlow;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size * 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-1"
    />
  );
}
