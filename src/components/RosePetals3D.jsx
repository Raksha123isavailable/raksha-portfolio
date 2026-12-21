import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Three.js 3D Flowing Red Rose Petals
 * Renders only a graceful stream of curved crimson & ruby rose petals
 * drifting across Raksha's portrait frame (no rose flower model).
 */
function createCurvedPetalGeometry(width = 0.28, height = 0.35, curl = 0.14) {
  const segW = 8;
  const segH = 10;
  const geo = new THREE.PlaneGeometry(width, height, segW, segH);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / (width * 0.5);
    const v = (y + height * 0.5) / height;

    // Taper base and round the petal tip naturally
    const petalShape = Math.sin(Math.pow(v, 0.68) * Math.PI * 0.92);
    const shapedX = x * (0.35 + 0.85 * petalShape);

    // Gentle cupped interior with outward tip curl
    const cupZ = (1 - u * u) * 0.08 * Math.sin(v * Math.PI);
    const tipCurlZ = -Math.pow(Math.max(0, v - 0.55), 2) * curl * 3.1;

    pos.setXYZ(i, shapedX, y + height * 0.5, cupZ + tipCurlZ);
  }

  geo.computeVertexNormals();
  return geo;
}

export function RosePetals3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 420;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    // Warm crimson & studio rim lighting so velvet petals catch light while tumbling
    const ambient = new THREE.AmbientLight(0xffe4e6, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1f2, 2.2);
    keyLight.position.set(2.8, 4.2, 4.0);
    scene.add(keyLight);

    const crimsonFill = new THREE.PointLight(0xe11d48, 10, 14);
    crimsonFill.position.set(-1.5, 1.0, 2.4);
    scene.add(crimsonFill);

    const coolRim = new THREE.PointLight(0x38bdf8, 6, 14);
    coolRim.position.set(2.4, -1.6, 2.0);
    scene.add(coolRim);

    const petalGeo = createCurvedPetalGeometry(0.25, 0.31, 0.14);
    const petalMaterials = [
      new THREE.MeshPhysicalMaterial({
        color: 0xbe123c,
        emissive: 0x4c0519,
        emissiveIntensity: 0.28,
        roughness: 0.36,
        clearcoat: 0.35,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xe11d48,
        emissive: 0x881337,
        emissiveIntensity: 0.24,
        roughness: 0.32,
        clearcoat: 0.4,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xf43f5e,
        emissive: 0x9f1239,
        emissiveIntensity: 0.2,
        roughness: 0.3,
        clearcoat: 0.42,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xfb7185,
        emissive: 0xbe123c,
        emissiveIntensity: 0.16,
        roughness: 0.28,
        clearcoat: 0.35,
        transparent: true,
        opacity: 0.86,
        side: THREE.DoubleSide,
      }),
    ];

    const petalCount = 44;
    const petals = [];

    const resetPetal = (p, initialProgress = 0) => {
      p.life = initialProgress;
      p.maxLife = 4.2 + Math.random() * 2.8;

      // Distribute along upper & left entry edges so petals drift gently across the portrait
      const spawnFromTop = Math.random() > 0.35;
      p.startX = spawnFromTop ? -2.0 + Math.random() * 3.4 : -2.2 + Math.random() * 0.4;
      p.startY = spawnFromTop ? 2.15 + Math.random() * 0.55 : -0.4 + Math.random() * 2.5;
      p.startZ = (Math.random() - 0.35) * 1.1;

      // Soft diagonal breeze across the picture from top-left toward bottom-right
      p.vx = 0.42 + Math.random() * 0.52;
      p.vy = -(0.52 + Math.random() * 0.48);
      p.vz = (Math.random() - 0.5) * 0.28;

      p.rxSpeed = (Math.random() - 0.5) * 2.4;
      p.rySpeed = (Math.random() - 0.5) * 2.4;
      p.rzSpeed = (Math.random() - 0.5) * 2.0;
      p.swayPhase = Math.random() * Math.PI * 2;
      p.swayAmp = 0.2 + Math.random() * 0.25;
      p.swayFreq = 1.4 + Math.random() * 1.2;

      const s = 0.62 + Math.random() * 0.58;
      p.mesh.scale.set(s, s, s);
      p.mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      p.mesh.position.set(p.startX, p.startY, p.startZ);
    };

    for (let i = 0; i < petalCount; i += 1) {
      const mat = petalMaterials[i % petalMaterials.length].clone();
      const mesh = new THREE.Mesh(petalGeo, mat);
      scene.add(mesh);
      const pObj = { mesh, mat };
      resetPetal(pObj, (i / petalCount) * 4.8);
      petals.push(pObj);
    }

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / (rect.width || 1) - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / (rect.height || 1) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          resetPetal(p, 0);
        }

        const age = p.life;
        const x =
          p.startX +
          (p.vx + mouse.x * 0.2) * age +
          Math.sin(age * p.swayFreq + p.swayPhase) * p.swayAmp;
        const y =
          p.startY +
          (p.vy - mouse.y * 0.1) * age -
          0.08 * age * age +
          Math.cos(age * 1.1 + p.swayPhase) * 0.08;
        const z = p.startZ + p.vz * age + Math.cos(age * 1.8 + p.swayPhase) * 0.18;

        p.mesh.position.set(x, y, z);
        p.mesh.rotation.x += p.rxSpeed * dt;
        p.mesh.rotation.y += p.rySpeed * dt;
        p.mesh.rotation.z += p.rzSpeed * dt;

        const progress = age / p.maxLife;
        const fade =
          progress < 0.14
            ? progress / 0.14
            : progress > 0.78
              ? (1 - progress) / 0.22
              : 1;
        p.mat.opacity = Math.max(0, Math.min(0.92, fade * 0.9));
      }

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      petalGeo.dispose();
      petalMaterials.forEach((m) => m.dispose());
      petals.forEach((p) => p.mat.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="rose-3d-canvas-stage" aria-hidden="true" />;
}

export default RosePetals3D;
