import React, { useEffect, useRef } from 'react';
import { SYSTEM_DATA } from '@/lib/planets';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  offset: number;
}

interface SolarSystemProps {
  speedMultiplier: number;
  onSelectPlanet: (id: string | null) => void;
  selectedPlanetId: string | null;
}

export function SolarSystem({ speedMultiplier, onSelectPlanet, selectedPlanetId }: SolarSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedPlanetIdRef = useRef<string | null>(selectedPlanetId);
  const hoveredPlanetIdRef = useRef<string | null>(null);
  
  const planetPositions = useRef<Record<string, { x: number; y: number; r: number }>>({});
  const timeRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);
  const speedMultiplierRef = useRef(speedMultiplier);

  // Interaction state
  const offsetRef = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragDistance = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    selectedPlanetIdRef.current = selectedPlanetId;
  }, [selectedPlanetId]);

  useEffect(() => {
    speedMultiplierRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      
      starsRef.current = Array.from({ length: 800 }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.003 + 0.001,
        offset: Math.random() * Math.PI * 2,
      }));
    };
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    let animationFrameId: number;
    let lastTime = performance.now();

    const draw = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;
      
      timeRef.current += Math.min(deltaTime, 50) * speedMultiplierRef.current;

      ctx.fillStyle = '#050714';
      ctx.fillRect(0, 0, width, height);

      const now = performance.now();

      // Draw stars with parallax wrap
      ctx.save();
      starsRef.current.forEach(star => {
        star.alpha = 0.4 + 0.6 * Math.sin(now * star.speed + star.offset);
        
        let sx = (star.x + offsetRef.current.x * 0.08) % width;
        let sy = (star.y + offsetRef.current.y * 0.08) % height;
        if (sx < 0) sx += width;
        if (sy < 0) sy += height;

        ctx.beginPath();
        ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
      });
      ctx.restore();

      ctx.save();
      ctx.translate(offsetRef.current.x, offsetRef.current.y);

      const cx = width / 2;
      const cy = height / 2;
      
      const maxRx = Math.max(width * 0.45, 600);
      const maxRy = Math.max(height * 0.45, 600);

      // Draw orbits
      SYSTEM_DATA.forEach(body => {
        if (body.type === 'star') return;
        ctx.beginPath();
        ctx.ellipse(cx, cy, body.renderOrbitFactor * maxRx, body.renderOrbitFactor * maxRy, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Calculate physical positions & occlusions
      const bodiesWithPositions = SYSTEM_DATA.map(body => {
        let px = cx;
        let py = cy;
        
        if (body.type === 'planet') {
          const earthOrbitDuration = 20000;
          const earthSpeed = (Math.PI * 2) / earthOrbitDuration;
          const speed = earthSpeed * (365.25 / body.orbitDays);
          
          const angle = body.initialAngle + timeRef.current * speed;
          
          px = cx + Math.cos(angle) * (body.renderOrbitFactor * maxRx);
          py = cy + Math.sin(angle) * (body.renderOrbitFactor * maxRy);
        }
        
        planetPositions.current[body.id] = { x: px, y: py, r: body.renderRadius };
        return { body, px, py };
      });

      // Sort by Y so planets "in back" are drawn first
      bodiesWithPositions.sort((a, b) => a.py - b.py);

      bodiesWithPositions.forEach(({ body, px, py }) => {
        const isHovered = hoveredPlanetIdRef.current === body.id;
        const isSelected = selectedPlanetIdRef.current === body.id;

        if (isHovered || isSelected) {
          ctx.beginPath();
          ctx.arc(px, py, body.renderRadius + 8, 0, Math.PI * 2);
          ctx.strokeStyle = isSelected ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = isSelected ? 2 : 1;
          
          if (isSelected) {
            ctx.setLineDash([4, 4]);
            ctx.lineDashOffset = -timeRef.current * 0.05;
          } else {
            ctx.setLineDash([]);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Saturn back ring
        if (body.ring) {
          ctx.beginPath();
          ctx.ellipse(px, py, body.renderRadius * 2.2, body.renderRadius * 0.6, Math.PI / 6, Math.PI, Math.PI * 2);
          ctx.strokeStyle = 'rgba(234, 214, 184, 0.4)';
          ctx.lineWidth = body.renderRadius * 0.4;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, body.renderRadius, 0, Math.PI * 2);
        
        if (body.type === 'star') {
          const grad = ctx.createRadialGradient(px, py, 0, px, py, body.renderRadius);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.3, body.color);
          grad.addColorStop(1, '#ff6600');
          ctx.fillStyle = grad;
          ctx.fill();
          
          const sunGlow = ctx.createRadialGradient(px, py, body.renderRadius, px, py, body.renderRadius * 4);
          sunGlow.addColorStop(0, 'rgba(253, 184, 19, 0.4)');
          sunGlow.addColorStop(1, 'rgba(253, 184, 19, 0)');
          ctx.beginPath();
          ctx.arc(px, py, body.renderRadius * 4, 0, Math.PI * 2);
          ctx.fillStyle = sunGlow;
          ctx.fill();
        } else {
          // Dynamic lighting pointing to the sun (cx, cy)
          const ldx = cx - px;
          const ldy = cy - py;
          const lDist = Math.sqrt(ldx * ldx + ldy * ldy);
          const nx = lDist === 0 ? 0 : ldx / lDist;
          const ny = lDist === 0 ? 0 : ldy / lDist;

          const hx = px + nx * body.renderRadius * 0.6;
          const hy = py + ny * body.renderRadius * 0.6;

          const grad = ctx.createRadialGradient(
            hx, hy, body.renderRadius * 0.1, 
            px, py, body.renderRadius
          );
          grad.addColorStop(0, '#ffffff'); 
          grad.addColorStop(0.3, body.color);
          grad.addColorStop(0.85, '#0a0a14'); 
          grad.addColorStop(1, '#000000');
          
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Saturn front ring
        if (body.ring) {
          ctx.beginPath();
          ctx.ellipse(px, py, body.renderRadius * 2.2, body.renderRadius * 0.6, Math.PI / 6, 0, Math.PI);
          ctx.strokeStyle = 'rgba(234, 214, 184, 0.8)';
          ctx.lineWidth = body.renderRadius * 0.4;
          ctx.stroke();
        }

        ctx.font = '11px "Inter", sans-serif';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.textAlign = 'center';
        ctx.fillText(body.name, px, py - body.renderRadius - 12);
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDragging.current = true;
    dragDistance.current = 0;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging.current) {
      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;
      dragDistance.current += Math.abs(dx) + Math.abs(dy);
      offsetRef.current.x += dx;
      offsetRef.current.y += dy;
      lastMousePos.current = { x: e.clientX, y: e.clientY };
      return; 
    }

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left - offsetRef.current.x;
    const my = e.clientY - rect.top - offsetRef.current.y;

    let hovered: string | null = null;
    for (const body of SYSTEM_DATA) {
      const pos = planetPositions.current[body.id];
      if (!pos) continue;
      const dx = mx - pos.x;
      const dy = my - pos.y;
      if (Math.sqrt(dx * dx + dy * dy) <= pos.r + 12) {
        hovered = body.id;
        break;
      }
    }

    if (hoveredPlanetIdRef.current !== hovered) {
      hoveredPlanetIdRef.current = hovered;
      if (canvasRef.current) {
        canvasRef.current.style.cursor = hovered ? 'pointer' : 'grab';
      }
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (canvasRef.current && !hoveredPlanetIdRef.current) {
      canvasRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    hoveredPlanetIdRef.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (dragDistance.current > 5) return;
    if (hoveredPlanetIdRef.current) {
      onSelectPlanet(hoveredPlanetIdRef.current);
    } else {
      onSelectPlanet(null);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full bg-[#050714] cursor-grab active:cursor-grabbing outline-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    />
  );
}
