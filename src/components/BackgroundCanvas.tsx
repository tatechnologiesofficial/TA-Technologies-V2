import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const BackgroundCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // --- THREE.JS SCENE SETUP ---
    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.012);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 0, 30);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // --- PROCEDURAL PARTICLE TEXTURE ---
    const createParticleTexture = (): THREE.CanvasTexture => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.3, 'rgba(56, 189, 248, 0.8)');
        grad.addColorStop(0.6, 'rgba(59, 130, 246, 0.3)');
        grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(canvas);
    };

    // --- 3D PARTICLE CLOUD GEOMETRY ---
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const palette = [
      new THREE.Color('#38bdf8'), // Sky blue
      new THREE.Color('#60a5fa'), // Blue
      new THREE.Color('#818cf8'), // Indigo
      new THREE.Color('#34d399'), // Emerald
      new THREE.Color('#06b6d4'), // Cyan
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 70;
      positions[i3 + 1] = (Math.random() - 0.5) * 70;
      positions[i3 + 2] = (Math.random() - 0.5) * 60;

      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      scales[i] = Math.random() * 0.4 + 0.1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTexture = createParticleTexture();
    const material = new THREE.PointsMaterial({
      size: 0.65,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // --- CONNECTING NEURAL LINE GRID (LIGHTWEIGHT) ---
    const lineCount = 120;
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(lineCount * 6);

    for (let i = 0; i < lineCount * 6; i += 6) {
      const p1Index = Math.floor(Math.random() * particleCount) * 3;
      const p2Index = Math.floor(Math.random() * particleCount) * 3;

      linePositions[i] = positions[p1Index];
      linePositions[i + 1] = positions[p1Index + 1];
      linePositions[i + 2] = positions[p1Index + 2];

      linePositions[i + 3] = positions[p2Index];
      linePositions[i + 4] = positions[p2Index + 1];
      linePositions[i + 5] = positions[p2Index + 2];
    }

    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
    });

    const lineSystem = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineSystem);

    // --- INTERACTIVE MOUSE & SCROLL STATE ---
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetScrollY = 0;
    let currentScrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP ---
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation (lerp)
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      currentScrollY += (targetScrollY - currentScrollY) * 0.05;

      // Particle rotation on scroll & idle float
      particleSystem.rotation.y = elapsedTime * 0.03 + mouseX * 0.25 + currentScrollY * 0.0003;
      particleSystem.rotation.x = Math.sin(elapsedTime * 0.1) * 0.05 + mouseY * 0.15;
      particleSystem.position.y = Math.cos(elapsedTime * 0.2) * 0.5 - currentScrollY * 0.002;

      lineSystem.rotation.y = particleSystem.rotation.y;
      lineSystem.rotation.x = particleSystem.rotation.x;
      lineSystem.position.y = particleSystem.position.y;

      // Camera parallax movement
      camera.position.x = mouseX * 2.5;
      camera.position.y = -mouseY * 2.5;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // --- CLEANUP ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      geometry.dispose();
      material.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none"
    >
      {/* 3D Three.js Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Aurora Ambient Glow Overlays */}
      <div className="absolute -inset-[10%] opacity-35 filter blur-[100px] mix-blend-screen bg-[radial-gradient(38%_28%_at_18%_12%,rgba(47,107,255,0.35),transparent_60%),radial-gradient(34%_26%_at_82%_8%,rgba(139,92,246,0.25),transparent_60%),radial-gradient(30%_24%_at_55%_28%,rgba(125,211,252,0.2),transparent_60%)] animate-pulse-glow" />

      {/* Cyber Tech Grid Line Overlay */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `linear-gradient(rgba(125, 180, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 180, 255, 0.06) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 20%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 20%, transparent 85%)',
        }}
      />

      {/* Soft Vignette Edge Shadow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_40%,transparent_40%,rgba(3,7,18,0.85)_100%)]" />
    </div>
  );
};

