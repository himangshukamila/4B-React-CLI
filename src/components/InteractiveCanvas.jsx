import React, { useEffect, useRef } from "react";

export const InteractiveCanvas = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Click Sparks handler
    const handleClick = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const sparkCount = 8;
      const angleStep = (2 * Math.PI) / sparkCount;
      const now = performance.now();

      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x,
          y,
          angle: angleStep * i,
          startTime: now,
          radius: 18,
          size: 8,
          duration: 350,
        });
      }
    };
    window.addEventListener("click", handleClick);

    // Particle Setup
    const particleCount = 70;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6,
      color: Math.random() < 0.65 ? "#00fee6" : Math.random() < 0.85 ? "#ffffff" : "#d2bbff",
      opacity: Math.random() * 0.45 + 0.15,
    }));

    const draw = (timestamp) => {
      ctx.clearRect(0, 0, W, H);

      // Subtle radial glow from mouse pointer
      const mX = mouseRef.current.x;
      const mY = mouseRef.current.y;
      if (mX > 0 && mY > 0) {
        const grad = ctx.createRadialGradient(mX, mY, 0, mX, mY, 400);
        grad.addColorStop(0, "rgba(0, 254, 230, 0.08)");
        grad.addColorStop(0.5, "rgba(210, 187, 255, 0.04)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      // Update and Draw Particles
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];

        // Mouse repulsion
        const dx = p.x - mX;
        const dy = p.y - mY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120 * 0.008;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        // Apply friction
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Drift speed bounds
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 0.6) {
          p.vx = (p.vx / speed) * 0.6;
          p.vy = (p.vy / speed) * 0.6;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around borders
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Draw connections
        for (let j = i + 1; j < particleCount; j++) {
          const q = particles[j];
          const lx = p.x - q.x;
          const ly = p.y - q.y;
          const ld = Math.sqrt(lx * lx + ly * ly);
          if (ld < 110) {
            const alpha = (1 - ld / 110) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 254, 230, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw Click Sparks
      const sparks = sparksRef.current;
      const easeOut = (t) => t * (2 - t);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= spark.duration) {
          sparks.splice(i, 1);
          continue;
        }

        const progress = elapsed / spark.duration;
        const eased = easeOut(progress);
        const distance = eased * spark.radius;
        const lineLength = spark.size * (1 - eased);

        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

        ctx.strokeStyle = "#00fee6";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ opacity: 0.8 }}
    />
  );
};
