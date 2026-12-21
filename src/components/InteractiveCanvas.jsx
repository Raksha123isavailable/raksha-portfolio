import React, { useEffect, useRef } from 'react';

/**
 * Pure 3D software-projected HTML5 Canvas engine:
 * - Real 3D rotating Icosahedron + nested Octahedron with perspective projection
 * - 3D volumetric starfield moving along the Z-axis
 * - Mouse-tilt angular steering, scroll-linked rotation, and click wave bursts
 */
export function InteractiveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Build unit Icosahedron vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawIcoVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    const icoEdges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
      [5, 9], [4, 11], [2, 10], [6, 7], [8, 1],
      [9, 1], [4, 5], [2, 11], [6, 10], [8, 7],
    ];

    // Nested inner Octahedron vertices & edges
    const octVerts = [
      { x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 },
      { x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 },
      { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 },
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    // 3D volumetric starfield
    const starCount = width < 768 ? 42 : 78;
    const stars = Array.from({ length: starCount }, (_, idx) => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1200,
      z: Math.random() * 1100 + 100,
      hue: idx % 3 === 0 ? '34, 211, 238' : idx % 3 === 1 ? '129, 140, 248' : '244, 114, 182',
    }));

    const mouse = { nx: 0, ny: 0, targetNx: 0, targetNy: 0 };
    let scrollFactor = 0;
    const ripples = [];

    const onMouseMove = (e) => {
      mouse.targetNx = (e.clientX / width - 0.5) * 2;
      mouse.targetNy = (e.clientY / height - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = window.scrollY * 0.0014;
    };

    const onClick = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.45 });
      if (ripples.length > 5) ripples.shift();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const rotate3D = (pt, rx, ry, rz) => {
      // X rotation
      const cy = Math.cos(rx);
      const sy = Math.sin(rx);
      const y1 = pt.y * cy - pt.z * sy;
      const z1 = pt.y * sy + pt.z * cy;
      // Y rotation
      const cx = Math.cos(ry);
      const sx = Math.sin(ry);
      const x2 = pt.x * cx + z1 * sx;
      const z2 = -pt.x * sx + z1 * cx;
      // Z rotation
      const cz = Math.cos(rz);
      const sz = Math.sin(rz);
      const x3 = x2 * cz - y1 * sz;
      const y3 = x2 * sz + y1 * cz;
      return { x: x3, y: y3, z: z2 };
    };

    let t = 0;
    const render = () => {
      t += 0.0065;
      mouse.nx += (mouse.targetNx - mouse.nx) * 0.05;
      mouse.ny += (mouse.targetNy - mouse.ny) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Render 3D Starfield flying toward camera
      const fov = 560;
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.z -= 1.35;
        if (s.z <= 40) {
          s.z = 1150;
          s.x = (Math.random() - 0.5) * 1800;
          s.y = (Math.random() - 0.5) * 1200;
        }
        const scale = fov / s.z;
        const px = cx + (s.x - mouse.nx * 90) * scale;
        const py = cy + (s.y - mouse.ny * 70) * scale;
        if (px < -20 || px > width + 20 || py < -20 || py > height + 20) continue;

        const alpha = Math.min(0.75, (1 - s.z / 1200) * 0.78);
        const rad = Math.max(0.9, scale * 2.4);
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // 2. Render 3D Geodesic Wireframe Polyhedron anchored in background
      const polyCenterX = width < 960 ? width * 0.5 : width * 0.76;
      const polyCenterY = height * 0.44;
      const radiusOuter = Math.min(width, height) * (width < 768 ? 0.34 : 0.28);
      const radiusInner = radiusOuter * 0.56;

      const rx = t * 0.7 + mouse.ny * 0.55 + scrollFactor;
      const ry = t * 1.05 + mouse.nx * 0.7 + scrollFactor * 1.2;
      const rz = t * 0.35;

      const project = (v, r) => {
        const worldZ = v.z * r + 720;
        const scale = fov / worldZ;
        return {
          x: polyCenterX + v.x * r * scale,
          y: polyCenterY + v.y * r * scale,
          z: v.z,
          scale,
        };
      };

      const outerProj = rawIcoVerts.map((v) => project(rotate3D(v, rx, ry, rz), radiusOuter));

      // Draw outer Icosahedron edges with depth-based alpha
      for (let e = 0; e < icoEdges.length; e += 1) {
        const [aIdx, bIdx] = icoEdges[e];
        const a = outerProj[aIdx];
        const b = outerProj[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = 0.08 + ((1 - avgZ) * 0.5) * 0.22;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          e % 2 === 0
            ? `rgba(56, 189, 248, ${Math.max(0.05, alpha).toFixed(2)})`
            : `rgba(139, 92, 246, ${Math.max(0.05, alpha).toFixed(2)})`;
        ctx.lineWidth = avgZ < 0 ? 1.5 : 0.9;
        ctx.stroke();
      }

      // Draw glowing vertices
      for (let i = 0; i < outerProj.length; i += 1) {
        const p = outerProj[i];
        const vAlpha = Math.max(0.14, 0.45 - p.z * 0.25);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z < 0 ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${vAlpha.toFixed(2)})`;
        ctx.fill();
      }

      // Draw counter-rotating nested Octahedron
      const innerProj = octVerts.map((v) =>
        project(rotate3D(v, -rx * 1.3, -ry * 1.2, rz), radiusInner)
      );

      for (let e = 0; e < octEdges.length; e += 1) {
        const [aIdx, bIdx] = octEdges[e];
        const a = innerProj[aIdx];
        const b = innerProj[bIdx];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.22)';
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // 3. Draw click ripple rings
      for (let r = ripples.length - 1; r >= 0; r -= 1) {
        const rip = ripples[r];
        rip.r += 3.8;
        rip.alpha *= 0.93;
        if (rip.alpha < 0.02) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${rip.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="interactive-constellation" aria-hidden="true" />;
}
