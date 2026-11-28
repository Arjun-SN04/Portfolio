"use client";

import { useEffect, useRef } from "react";
import type { IconType } from "react-icons";

export interface SphereItem {
  name: string;
  Icon?: IconType;
  color: string;
}

/**
 * Rotating 3D sphere of skill icons. Positions are computed with a
 * Fibonacci lattice and updated directly on the DOM each frame (no React
 * re-renders). Cursor position steers the rotation; pauses when offscreen.
 */
export default function SkillSphere({ items }: { items: SphereItem[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const target = useRef({ x: 0.0015, y: 0.004 });

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      return [Math.cos(t) * r, y, Math.sin(t) * r] as const;
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let radius = box.clientWidth * 0.4;
    let ax = 0.35;
    let ay = 0;
    const speed = { x: target.current.x, y: target.current.y };
    let raf = 0;
    let visible = false;

    const render = () => {
      const cx = Math.cos(ax), sx = Math.sin(ax);
      const cy = Math.cos(ay), sy = Math.sin(ay);
      for (let i = 0; i < n; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const [x0, y0, z0] = pts[i];
        // rotate around Y, then X
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const scale = 0.55 + depth * 0.6;
        el.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${scale})`;
        el.style.opacity = String(0.15 + depth * 0.85);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 4}px)` : "none";
      }
    };

    const tick = () => {
      speed.x += (target.current.x - speed.x) * 0.05;
      speed.y += (target.current.y - speed.y) * 0.05;
      ax += speed.x;
      ay += speed.y;
      render();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      radius = box.clientWidth * 0.4;
      render();
    });
    ro.observe(box);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(tick);
    });
    io.observe(box);
    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [items]);

  const onMove = (e: React.MouseEvent) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    target.current = { x: -dy * 0.03, y: dx * 0.03 };
  };
  const onLeave = () => {
    target.current = { x: 0.0015, y: 0.004 };
  };

  return (
    <div
      ref={boxRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto aspect-square w-full max-w-[560px] select-none"
    >
      {/* soft core glow */}
      <div
        aria-hidden
        className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06),transparent_70%)]"
      />
      {/* orbit rings */}
      <div aria-hidden className="absolute inset-[8%] rounded-full border border-white/[0.05]" />
      <div aria-hidden className="absolute inset-[8%] rounded-full border border-white/[0.05] [transform:rotateX(72deg)]" />

      {items.map(({ name, Icon, color }, i) => (
        <div
          key={name}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          className="group absolute left-1/2 top-1/2 flex flex-col items-center gap-1 will-change-transform"
        >
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-surface-dim/90 backdrop-blur-sm transition-colors duration-300 group-hover:border-white/30"
            style={{ boxShadow: `0 0 18px ${color}22` }}
          >
            {Icon ? (
              <Icon className="text-[22px]" style={{ color }} />
            ) : (
              <span className="font-hanken text-[15px] font-extrabold" style={{ color }}>
                {name.slice(0, 2)}
              </span>
            )}
          </div>
          <span className="whitespace-nowrap font-mono text-[8px] uppercase tracking-wider text-text-muted">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}
