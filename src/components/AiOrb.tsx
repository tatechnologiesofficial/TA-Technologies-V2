import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const AiOrb: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [interactiveEnergy, setInteractiveEnergy] = useState(0);

  useEffect(() => {
    const mountNode = mountRef.current;
    if (!mountNode) return;

    const width = mountNode.clientWidth || 600;
    const height = mountNode.clientHeight || 600;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mountNode.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Inner Core Geometry
    const icoGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const edges = new THREE.EdgesGeometry(icoGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0x2f6bff,
      transparent: true,
      opacity: 0.65,
    });
    const core = new THREE.LineSegments(edges, coreMat);
    group.add(core);

    // Glowing Particle Vertices
    const ptsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.065,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(icoGeo, ptsMat);
    group.add(pts);

    // Orbiting Cyber Rings
    const ring1Geo = new THREE.TorusGeometry(3.0, 0.012, 12, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x5b8dff,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.3;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.55, 0.008, 12, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 3;
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // Outer Floating Ambient Particles
    const starCount = 80;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 12;
      starPositions[i + 1] = (Math.random() - 0.5) * 12;
      starPositions[i + 2] = (Math.random() - 0.5) * 12;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x8b5cf6,
      size: 0.04,
      transparent: true,
      opacity: 0.7,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Mouse Interaction Parallax
    let mouseX = 0;
    let mouseY = 0;
    let pulseScale = 1;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Rotation & Floating
      group.rotation.y += 0.003;
      group.rotation.x += 0.0012;
      ring1.rotation.z += 0.002;
      ring2.rotation.z -= 0.0015;
      starField.rotation.y -= 0.0005;

      // Breathing Scale
      const s = 1 + Math.sin(elapsedTime * 1.8) * 0.035;
      group.scale.set(s, s, s);

      // Camera Mouse Follow Parallax
      camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Handle Window Resize
    const handleResize = () => {
      if (!mountNode) return;
      const newWidth = mountNode.clientWidth;
      const newHeight = mountNode.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && mountNode.contains(renderer.domElement)) {
        mountNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const triggerEnergyPulse = () => {
    setInteractiveEnergy((prev) => prev + 1);
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center cursor-pointer group"
      onClick={triggerEnergyPulse}
      title="Click to pulse AI core energy"
    >
      <div ref={mountRef} className="w-full h-full max-w-[550px] max-h-[550px]" />
      <div className="absolute inset-0 pointer-events-none rounded-full bg-radial from-sky-400/10 via-blue-600/5 to-transparent blur-2xl group-hover:from-sky-400/20 transition-all duration-500" />
    </div>
  );
};
