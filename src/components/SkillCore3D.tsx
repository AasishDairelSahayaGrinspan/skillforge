import React, { useEffect, useRef } from 'react';
import type { AgentPlatform } from '../types/marketplace';
import type { ThemeMode } from './icons';

interface SkillCore3DProps {
  agents: AgentPlatform[];
  targetAgent: AgentPlatform;
  theme: ThemeMode;
  className?: string;
}

const PANE_SPECS = [
  { x: 94, y: 126, w: 124, h: 118, label: '1.625', speed: 13, phase: 0 },
  { x: 334, y: 148, w: 144, h: 150, label: '1.75', speed: -10, phase: 1.8 },
  { x: 254, y: 58, w: 116, h: 102, label: '1.4375', speed: 8, phase: 3.6 },
];

export function SkillCore3D({ agents, targetAgent, theme, className = '' }: SkillCore3DProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let frame = 0;
    let elapsed = 0;
    let lastTime = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    const resize = (w: number, h: number) => {
      width = w; height = h; dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    };
    const observer = new ResizeObserver(([entry]) => {
      if (entry) resize(Math.max(1, entry.contentRect.width), Math.max(1, entry.contentRect.height));
    });
    observer.observe(container);
    resize(container.clientWidth || 640, container.clientHeight || 460);

    const move = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / rect.width;
      pointer.ty = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };
    const leave = () => { pointer.active = false; };
    container.addEventListener('pointermove', move);
    container.addEventListener('pointerleave', leave);

    const wingPath = (side: number, lower = false) => {
      const p = new Path2D();
      p.moveTo(0, -12);
      if (!lower) {
        p.bezierCurveTo(side * 42, -116, side * 188, -188, side * 206, -106);
        p.bezierCurveTo(side * 224, -38, side * 130, 5, side * 24, 20);
      } else {
        p.bezierCurveTo(side * 28, 16, side * 146, -10, side * 176, 30);
        p.bezierCurveTo(side * 193, 74, side * 116, 130, side * 60, 106);
        p.bezierCurveTo(side * 30, 94, side * 23, 50, 0, 18);
      }
      p.closePath();
      return p;
    };
    const upper = [wingPath(-1), wingPath(1)];
    const lower = [wingPath(-1, true), wingPath(1, true)];

    const paintWing = (path: Path2D, side: number, isLower: boolean, light: boolean, t: number) => {
      ctx.save();
      ctx.clip(path);
      const grad = ctx.createRadialGradient(side * 46, -8, 4, side * 106, -10, 220);
      if (isLower) {
        grad.addColorStop(0, light ? 'rgba(217,119,6,.95)' : 'rgba(255,192,77,.98)');
        grad.addColorStop(.28, light ? 'rgba(225,29,72,.86)' : 'rgba(255,90,54,.9)');
        grad.addColorStop(.62, light ? 'rgba(37,99,235,.94)' : 'rgba(13,82,255,.92)');
        grad.addColorStop(1, light ? 'rgba(30,58,138,.9)' : 'rgba(4,36,184,.94)');
      } else {
        grad.addColorStop(0, light ? 'rgba(30,58,138,.97)' : 'rgba(255,255,255,1)');
        grad.addColorStop(.20, light ? 'rgba(37,99,235,.97)' : 'rgba(230,243,255,.98)');
        grad.addColorStop(.48, light ? 'rgba(56,189,248,.9)' : 'rgba(13,82,255,.96)');
        grad.addColorStop(1, light ? 'rgba(30,58,138,.98)' : 'rgba(4,36,184,.98)');
      }
      ctx.fillStyle = grad;
      ctx.shadowColor = light ? '#2563eb' : '#2674ff';
      ctx.shadowBlur = light ? 24 : 40;
      ctx.fill(path);
      ctx.shadowBlur = 0;
      // Fine curved veins give the luminous surface a silky, dimensional finish.
      ctx.globalAlpha = light ? .24 : .22;
      for (let i = 0; i < 9; i++) {
        const f = i / 8;
        ctx.beginPath(); ctx.moveTo(side * 12, -5 + f * 12);
        ctx.bezierCurveTo(side * (48 + f * 22), -42 + f * 40, side * (122 + f * 34), -98 + f * 150, side * (196 - f * 28), -110 + f * 138);
        ctx.strokeStyle = light ? '#dbeafe' : '#fff'; ctx.lineWidth = 1.1; ctx.stroke();
      }
      // Iridescent edge glints and soft breathing highlight.
      ctx.globalAlpha = .12 + .1 * Math.sin(t * 1.2 + side);
      const glow = ctx.createRadialGradient(side * 135, isLower ? 64 : -98, 0, side * 135, isLower ? 64 : -98, 92);
      glow.addColorStop(0, '#fff'); glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow; ctx.fillRect(side * 55, -180, side * 180, 340);
      ctx.restore();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (document.visibilityState === 'hidden') return;
      const dt = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0;
      elapsed += dt; lastTime = now;
      pointer.x += (pointer.tx - pointer.x) * .06;
      pointer.y += (pointer.ty - pointer.y) * .06;
      const scale = Math.min(width / 640, height / 460);
      const light = themeRef.current === 'light';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.save(); ctx.translate(width / 2, height / 2); ctx.scale(scale, scale);
      ctx.translate(pointer.x ? (pointer.x - .5) * -16 : 0, Math.sin(elapsed * .8) * 4);
      ctx.rotate((pointer.x - .5) * .055);
      const breathe = 1 + Math.sin(elapsed * 1.4) * .012;
      ctx.scale(breathe, 1);
      const flap = Math.sin(elapsed * 2.2) * .045;
      ctx.save(); ctx.rotate(-flap);
      paintWing(upper[0], -1, false, light, elapsed); paintWing(upper[1], 1, false, light, elapsed);
      paintWing(lower[0], -1, true, light, elapsed); paintWing(lower[1], 1, true, light, elapsed);
      ctx.restore();
      // Thorax and antennae.
      const core = ctx.createRadialGradient(0, 2, 1, 0, 2, 36);
      core.addColorStop(0, light ? '#fff' : '#fff'); core.addColorStop(.25, light ? '#60a5fa' : '#dff4ff'); core.addColorStop(1, 'transparent');
      ctx.fillStyle = core; ctx.beginPath(); ctx.ellipse(0, 2, 36, 64, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = light ? 'rgba(30,58,138,.9)' : 'rgba(226,245,255,.94)'; ctx.lineWidth = 2; ctx.shadowBlur = 12; ctx.shadowColor = light ? '#2563eb' : '#fff';
      for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(side * 5, -36); ctx.bezierCurveTo(side * 12, -76, side * 40, -87, side * 45, -120); ctx.stroke(); }
      ctx.shadowBlur = 0;

      // Gliding refractive panes, stipple and fine scanlines.
      PANE_SPECS.forEach((pane) => {
        const x = pane.x + Math.sin(elapsed * .28 + pane.phase) * pane.speed;
        const y = pane.y + Math.cos(elapsed * .22 + pane.phase) * 7;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, pane.w, pane.h); ctx.clip();
        ctx.fillStyle = light ? 'rgba(37,99,235,.075)' : 'rgba(210,235,255,.075)'; ctx.fillRect(x, y, pane.w, pane.h);
        for (let iy = 0; iy < pane.h; iy += 4) {
          ctx.fillStyle = `rgba(${light ? '30,58,138' : '220,240,255'},${.025 + (iy % 12) * .001})`;
          ctx.fillRect(x, y + iy, pane.w, 1);
        }
        for (let i = 0; i < 110; i++) {
          const nx = x + ((i * 47) % pane.w), ny = y + ((i * 83) % pane.h);
          ctx.fillStyle = light ? 'rgba(30,58,138,.2)' : 'rgba(255,255,255,.25)'; ctx.fillRect(nx, ny, 1, 1);
        }
        ctx.restore();
      });
      // Small horizontal pixel streaks from the outer wing tips.
      for (const side of [-1, 1]) for (let i = 0; i < 8; i++) {
        const sy = -102 + i * 7;
        ctx.globalAlpha = .14 - i * .012; ctx.fillStyle = light ? '#2563eb' : '#b9d9ff';
        ctx.fillRect(side > 0 ? 198 : -198 - (30 + i * 5), sy, 30 + i * 5, 1);
      }
      ctx.globalAlpha = 1;
      if (pointer.active) {
        const px = (pointer.x - .5) * (width / scale), py = (pointer.y - .5) * (height / scale);
        ctx.save(); ctx.beginPath(); ctx.arc(px, py, 76, 0, Math.PI * 2); ctx.clip();
        ctx.globalAlpha = .18; ctx.fillStyle = light ? '#60a5fa' : '#d9f0ff'; ctx.fillRect(px - 76, py - 76, 152, 152);
        ctx.globalAlpha = .45; ctx.lineWidth = 1; for (let i = -60; i <= 60; i += 8) { ctx.beginPath(); ctx.moveTo(px - 76, py + i); ctx.lineTo(px + 76, py + i); ctx.strokeStyle = '#fff'; ctx.stroke(); }
        ctx.restore();
      }
      ctx.restore();
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      container.removeEventListener('pointermove', move); container.removeEventListener('pointerleave', leave);
    };
  }, [agents]);

  return (
    <div className={`relative select-none overflow-hidden ${className}`} role="img" aria-label={`Interactive luminous butterfly for ${targetAgent.name}`}>
      <div ref={containerRef} className="absolute inset-0 cursor-crosshair">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
      <svg aria-hidden="true" viewBox="0 0 640 460" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
        <line x1="20" y1="230" x2="620" y2="230" stroke="currentColor" strokeOpacity=".1" />
        <line x1="320" y1="16" x2="320" y2="444" stroke="currentColor" strokeOpacity=".1" />
        <rect x="64" y="42" width="126" height="106" stroke="currentColor" strokeOpacity=".24" /><circle cx="190" cy="42" r="2.8" fill="currentColor" /><circle cx="64" cy="148" r="2.8" fill="currentColor" /><text x="158" y="34" fill="currentColor" fillOpacity=".58" fontSize="10" fontFamily="Geist Mono, monospace">1.875</text>
        {PANE_SPECS.map((p, i) => <g key={p.label + i}><rect x={p.x} y={p.y} width={p.w} height={p.h} fill={theme === 'light' ? 'rgba(37,99,235,.035)' : 'rgba(255,255,255,.025)'} stroke="currentColor" strokeOpacity=".4" /><circle cx={p.x} cy={p.y} r="2.5" fill="currentColor" /><text x={p.x + p.w - 30} y={p.y - 8} fill="currentColor" fillOpacity=".62" fontSize="10" fontFamily="Geist Mono, monospace">{p.label}</text></g>)}
        <rect x="518" y="54" width="96" height="148" stroke="currentColor" strokeOpacity=".22" /><circle cx="614" cy="54" r="2.8" fill="currentColor" /><circle cx="518" cy="202" r="2.8" fill="currentColor" /><text x="572" y="46" fill="currentColor" fillOpacity=".56" fontSize="10" fontFamily="Geist Mono, monospace">1.8125</text>
        <rect x="132" y="328" width="116" height="92" stroke="currentColor" strokeOpacity=".2" /><circle cx="248" cy="328" r="2.5" fill="currentColor" /><text x="140" y="320" fill="currentColor" fillOpacity=".56" fontSize="10" fontFamily="Geist Mono, monospace">1.5</text>
        <rect x="424" y="346" width="136" height="82" stroke="currentColor" strokeOpacity=".2" /><circle cx="424" cy="428" r="2.5" fill="currentColor" /><text x="520" y="338" fill="currentColor" fillOpacity=".56" fontSize="10" fontFamily="Geist Mono, monospace">1.625</text>
      </svg>
    </div>
  );
}
