import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Multi-depth Three.js WebGL 3D atmospheric scene:
 * - Hero Centerpiece: Studio-lit iridescent glass TorusKnot + geodesic cage + triple orbital rings
 * - Mid-depth floating 3D geometric satellites with independent scroll parallax
 * - Dual-layer volumetric starlight dust & soft bokeh orbs
 * - Automatically recedes smoothly on deep scroll so section content stays crisp and unobstructed
 */
export function ThreeScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const width = window.innerWidth;
    const height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    // Realistic Studio Environment Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Cinematic 3-Point Atmospheric Lighting
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.52);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 40, 26);
    cyanLight.position.set(4.5, 3.6, 5.2);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 46, 26);
    purpleLight.position.set(-4.8, -2.5, 4.4);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 34, 24);
    blueLight.position.set(0.4, 4.6, -2.2);
    scene.add(blueLight);

    // Hero Centerpiece Group
    const heroGroup = new THREE.Group();
    const isDesktopInit = width >= 960;
    heroGroup.position.set(isDesktopInit ? 1.55 : 0, isDesktopInit ? 0.15 : 0.4, 0.35);
    scene.add(heroGroup);

    // 1. Liquid-Glass Iridescent TorusKnot Core
    const knotGeo = new THREE.TorusKnotGeometry(1.22, 0.36, 200, 30);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b2f8f,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.4,
      metalness: 0.34,
      roughness: 0.06,
      transmission: 0.72,
      thickness: 1.8,
      ior: 1.5,
      iridescence: 1.0,
      iridescenceIOR: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.4,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    heroGroup.add(knotMesh);

    // 2. Geodesic Wireframe Shell
    const icoGeo = new THREE.IcosahedronGeometry(2.22, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const icoShell = new THREE.Mesh(icoGeo, wireMat);
    heroGroup.add(icoShell);

    // 3. Triple Gyroscopic Orbital Rings + Energy Spheres
    const ringGeo1 = new THREE.TorusGeometry(2.65, 0.015, 16, 130);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.6, Math.PI / 6, 0);
    heroGroup.add(ring1);

    const orbGeo = new THREE.SphereGeometry(0.072, 18, 18);
    const orb1Mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const orb1 = new THREE.Mesh(orbGeo, orb1Mat);
    orb1.position.set(2.65, 0, 0);
    ring1.add(orb1);

    const ringGeo2 = new THREE.TorusGeometry(2.98, 0.012, 16, 130);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.34,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.1, -Math.PI / 5, 0);
    heroGroup.add(ring2);

    const orb2Mat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const orb2 = new THREE.Mesh(orbGeo, orb2Mat);
    orb2.position.set(-2.98, 0, 0);
    ring2.add(orb2);

    const ringGeo3 = new THREE.TorusGeometry(2.35, 0.01, 16, 110);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.25,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI / 1.8, -Math.PI / 3.2, 0);
    heroGroup.add(ring3);

    // 4. Mid-Depth Floating Abstract Polyhedra Satellites (visible along side margins on scroll)
    const satGroup = new THREE.Group();
    scene.add(satGroup);

    const satOctGeo = new THREE.OctahedronGeometry(0.55, 0);
    const satOctMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const satLeft = new THREE.Mesh(satOctGeo, satOctMat);
    satLeft.position.set(-4.6, -1.8, -2.4);
    satGroup.add(satLeft);

    const satTorusGeo = new THREE.TorusGeometry(0.65, 0.08, 16, 60);
    const satTorusMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      metalness: 0.2,
      roughness: 0.12,
      transparent: true,
      opacity: 0.28,
      clearcoat: 1.0,
    });
    const satRight = new THREE.Mesh(satTorusGeo, satTorusMat);
    satRight.position.set(4.5, -2.8, -3.2);
    satGroup.add(satRight);

    // 5. Soft Radial Particle Texture & Dual-Layer Particle Field
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.28, 'rgba(255,255,255,0.65)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }
    const particleTex = new THREE.CanvasTexture(spriteCanvas);

    const buildParticleLayer = (count, size, opacity, spreadX, spreadY, spreadZ) => {
      const pos = new Float32Array(count * 3);
      const cols = new Float32Array(count * 3);
      const palette = [
        new THREE.Color(0x22d3ee),
        new THREE.Color(0x60a5fa),
        new THREE.Color(0xa855f7),
        new THREE.Color(0xe0e7ff),
      ];
      for (let i = 0; i < count; i += 1) {
        pos[i * 3] = (Math.random() - 0.5) * spreadX;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ - 1.5;
        const c = palette[i % palette.length];
        cols[i * 3] = c.r;
        cols[i * 3 + 1] = c.g;
        cols[i * 3 + 2] = c.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      return { geo, mat, points: new THREE.Points(geo, mat) };
    };

    const starDust = buildParticleLayer(width < 768 ? 400 : 820, 0.075, 0.48, 24, 16, 14);
    const bokehOrbs = buildParticleLayer(width < 768 ? 45 : 90, 0.22, 0.22, 19, 13, 10);
    scene.add(starDust.points);
    scene.add(bokehOrbs.points);

    // Mouse & Scroll Reactivity
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollRatio = 0;

    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;

      // Hero centerpiece rotates & smoothly recedes into depth as user scrolls down sections
      knotMesh.rotation.x = elapsed * 0.22 + mouse.y * 0.36 + scrollRatio * 1.8;
      knotMesh.rotation.y = elapsed * 0.3 + mouse.x * 0.45 + scrollRatio * 2.5;

      icoShell.rotation.x = -elapsed * 0.13 + mouse.y * 0.2;
      icoShell.rotation.y = -elapsed * 0.17 - mouse.x * 0.24;

      ring1.rotation.z = elapsed * 0.34;
      ring2.rotation.z = -elapsed * 0.26;
      ring3.rotation.z = elapsed * 0.2;

      const isDesktop = window.innerWidth >= 960;
      const targetX = isDesktop
        ? 1.55 + Math.sin(scrollRatio * Math.PI * 1.5) * 1.6
        : 0;
      const targetY =
        (isDesktop ? 0.15 : 0.4) - scrollRatio * 1.4 + Math.sin(elapsed * 0.85) * 0.12;
      const targetZ = 0.35 - scrollRatio * 5.2;

      heroGroup.position.x += (targetX - heroGroup.position.x) * 0.045;
      heroGroup.position.y += (targetY - heroGroup.position.y) * 0.05;
      heroGroup.position.z += (targetZ - heroGroup.position.z) * 0.045;

      const scaleTarget = Math.max(0.42, 1 - scrollRatio * 0.55);
      heroGroup.scale.setScalar(
        heroGroup.scale.x + (scaleTarget - heroGroup.scale.x) * 0.05
      );

      // Mid-depth geometric satellites glide with independent parallax
      satLeft.rotation.x = elapsed * 0.25;
      satLeft.rotation.y = elapsed * 0.32;
      satLeft.position.y = -1.8 + scrollRatio * 4.2 + Math.sin(elapsed * 0.7) * 0.2;

      satRight.rotation.x = -elapsed * 0.22;
      satRight.rotation.z = elapsed * 0.28;
      satRight.position.y = -2.8 + scrollRatio * 5.1 + Math.cos(elapsed * 0.65) * 0.22;

      cyanLight.position.x = Math.cos(elapsed * 0.48) * 4.8;
      cyanLight.position.y = Math.sin(elapsed * 0.38) * 3.6;
      purpleLight.position.x = Math.sin(elapsed * 0.42) * -4.8;
      purpleLight.position.z = Math.cos(elapsed * 0.32) * 4.0 + 1.5;

      starDust.points.rotation.y = elapsed * 0.022 + mouse.x * 0.07;
      starDust.points.rotation.x = mouse.y * 0.05 + scrollRatio * 0.3;

      bokehOrbs.points.rotation.y = -elapsed * 0.016 + mouse.x * 0.1;
      bokehOrbs.points.rotation.x = mouse.y * 0.07 - scrollRatio * 0.2;

      camera.position.x += (mouse.x * 0.38 - camera.position.x) * 0.045;
      camera.position.y += (-mouse.y * 0.26 - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      envRT.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      icoGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      orbGeo.dispose();
      orb1Mat.dispose();
      orb2Mat.dispose();
      satOctGeo.dispose();
      satOctMat.dispose();
      satTorusGeo.dispose();
      satTorusMat.dispose();
      starDust.geo.dispose();
      starDust.mat.dispose();
      bokehOrbs.geo.dispose();
      bokehOrbs.mat.dispose();
      particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

export default ThreeScene;
