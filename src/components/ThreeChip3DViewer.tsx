import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Cpu, Zap, ShieldCheck, Sparkles, Activity, Layers, Radio, RefreshCw } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';

export const ThreeChip3DViewer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeMode, setActiveMode] = useState<'compute' | 'efficiency' | 'quantum'>('compute');
  const [chipStats, setChipStats] = useState({
    clockSpeed: '4.8 GHz',
    tensorCores: '1,024 Cores',
    energyUse: '120W TDP',
    p99Latency: '1.2 ms',
  });

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.015);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 8, 18);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // --- LIGHTS ---
    const ambientLight = new THREE.AmbientLight(0x1e293b, 2.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x38bdf8, 5, 50);
    pointLight1.position.set(10, 15, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x818cf8, 4, 50);
    pointLight2.position.set(-10, -10, -10);
    scene.add(pointLight2);

    // --- 3D NEURAL PROCESSOR CHIP GROUP ---
    const chipGroup = new THREE.Group();
    scene.add(chipGroup);

    // Main Silicon Base Plate
    const baseGeo = new THREE.BoxGeometry(8, 0.4, 8);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.3,
      metalness: 0.8,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    chipGroup.add(baseMesh);

    // Golden Circuit Traces Grid (Gold Contacts)
    const contactsGroup = new THREE.Group();
    chipGroup.add(contactsGroup);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.9,
      roughness: 0.2,
    });

    for (let i = -3.6; i <= 3.6; i += 0.8) {
      // Top & Bottom Contact Pins
      const pinGeo1 = new THREE.BoxGeometry(0.3, 0.1, 0.8);
      const pin1 = new THREE.Mesh(pinGeo1, goldMat);
      pin1.position.set(i, 0.22, 3.8);
      contactsGroup.add(pin1);

      const pin2 = pin1.clone();
      pin2.position.set(i, 0.22, -3.8);
      contactsGroup.add(pin2);

      // Left & Right Pins
      const pin3 = new THREE.BoxGeometry(0.8, 0.1, 0.3);
      const pin3Mesh = new THREE.Mesh(pin3, goldMat);
      pin3Mesh.position.set(3.8, 0.22, i);
      contactsGroup.add(pin3Mesh);

      const pin4 = pin3Mesh.clone();
      pin4.position.set(-3.8, 0.22, i);
      contactsGroup.add(pin4);
    }

    // Central Glass Heat Spreader Die
    const dieGeo = new THREE.BoxGeometry(4.8, 0.8, 4.8);
    const dieMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      transmission: 0.8,
      opacity: 1,
      transparent: true,
      roughness: 0.1,
      ior: 1.5,
      reflectivity: 0.9,
      clearcoat: 1.0,
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    dieMesh.position.set(0, 0.6, 0);
    chipGroup.add(dieMesh);

    // Core Glowing Tensor Nodes
    const coresGroup = new THREE.Group();
    chipGroup.add(coresGroup);

    const coreGeo = new THREE.BoxGeometry(0.8, 0.6, 0.8);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });

    for (let x = -1.5; x <= 1.5; x += 1.0) {
      for (let z = -1.5; z <= 1.5; z += 1.0) {
        const core = new THREE.Mesh(coreGeo, coreMat);
        core.position.set(x, 0.8, z);
        coresGroup.add(core);
      }
    }

    // Outer Orbiting Holographic Energy Rings
    const ringGeo1 = new THREE.TorusGeometry(6.5, 0.04, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.4,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2;
    chipGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(7.2, 0.03, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.3,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 3;
    ring2.rotation.y = Math.PI / 4;
    chipGroup.add(ring2);

    // Floating Data Energy Sparks
    const sparkCount = 80;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);

    for (let i = 0; i < sparkCount * 3; i += 3) {
      sparkPositions[i] = (Math.random() - 0.5) * 12;
      sparkPositions[i + 1] = Math.random() * 4 + 0.5;
      sparkPositions[i + 2] = (Math.random() - 0.5) * 12;
    }

    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: 0.25,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const sparkField = new THREE.Points(sparkGeo, sparkMat);
    chipGroup.add(sparkField);

    // --- MOUSE ROTATION CONTROLS ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      if (!containerRef.current || !renderer || !camera) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP ---
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Continuous 3D rotation
      chipGroup.rotation.y = time * 0.35 + mouseX * 0.8;
      chipGroup.rotation.x = Math.sin(time * 0.2) * 0.15 + mouseY * 0.5 + 0.3;

      // Floating rings counter-rotation
      ring1.rotation.z = -time * 0.5;
      ring2.rotation.z = time * 0.6;

      // Pulsing Tensor Core Emissive Intensity
      const pulse = Math.sin(time * 4) * 0.4 + 1.2;
      coreMat.emissiveIntensity = pulse;

      // Spark particles slow float
      const positionsArr = sparkGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < sparkCount * 3; i += 3) {
        positionsArr[i] += 0.02;
        if (positionsArr[i] > 5) positionsArr[i] = 0.5;
      }
      sparkGeo.attributes.position.needsUpdate = true;

      camera.lookAt(0, 1, 0);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      baseGeo.dispose();
      baseMat.dispose();
      goldMat.dispose();
      dieGeo.dispose();
      dieMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Mode switcher handler
  const handleModeChange = (mode: 'compute' | 'efficiency' | 'quantum') => {
    setActiveMode(mode);
    if (mode === 'compute') {
      setChipStats({
        clockSpeed: '5.2 GHz Turbo',
        tensorCores: '1,024 Cores',
        energyUse: '140W TDP',
        p99Latency: '0.8 ms',
      });
    } else if (mode === 'efficiency') {
      setChipStats({
        clockSpeed: '3.6 GHz Eco',
        tensorCores: '512 Active Cores',
        energyUse: '45W Ultra-Low',
        p99Latency: '2.4 ms',
      });
    } else {
      setChipStats({
        clockSpeed: 'Quantum Sync 120Q',
        tensorCores: '2,048 Entangled',
        energyUse: '90W Cryo',
        p99Latency: '0.2 ms',
      });
    }
  };

  return (
    <section id="architecture-3d" className="py-24 relative z-10 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-sky-400/30 text-xs font-mono text-sky-400 mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>INTERACTIVE 3D SILICON ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Next-Gen <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Neural Core</span> Processor
          </h2>
          <p className="mt-4 text-slate-400 text-sm md:text-base">
            Rotate and inspect TA Technologies' proprietary 4nm FinFET neural hardware engine designed for real-time edge AI inference and quantum-resistant encryption.
          </p>
        </div>

        {/* 3D Viewer Container & Telemetry Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive 3D Canvas Card */}
          <TiltCard3D className="lg:col-span-8 relative h-[420px] md:h-[500px] rounded-3xl glass-card border border-slate-800/90 overflow-hidden shadow-2xl bg-slate-950/80">
            <div ref={containerRef} className="absolute inset-0 w-full h-full">
              <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            </div>

            {/* Top Overlay Badge */}
            <div className="absolute top-6 left-6 z-10 flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-2xl backdrop-blur-md">
              <Radio className="w-4 h-4 text-sky-400 animate-pulse" />
              <span className="text-xs font-mono font-bold text-slate-200">3D REAL-TIME VIEW</span>
            </div>

            {/* Bottom Overlay Modes */}
            <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-2.5 rounded-2xl backdrop-blur-xl">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline ml-2">HARDWARE PROFILE:</span>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
                <button
                  onClick={() => handleModeChange('compute')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    activeMode === 'compute'
                      ? 'bg-sky-500 text-slate-950 font-bold shadow-lg shadow-sky-500/20'
                      : 'bg-slate-800/80 text-slate-300 hover:text-white'
                  }`}
                >
                  MAX COMPUTE
                </button>
                <button
                  onClick={() => handleModeChange('efficiency')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    activeMode === 'efficiency'
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-800/80 text-slate-300 hover:text-white'
                  }`}
                >
                  ECO MODE
                </button>
                <button
                  onClick={() => handleModeChange('quantum')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    activeMode === 'quantum'
                      ? 'bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-800/80 text-slate-300 hover:text-white'
                  }`}
                >
                  QUANTUM SYNC
                </button>
              </div>
            </div>
          </TiltCard3D>

          {/* Right Live Telemetry Card */}
          <div className="lg:col-span-4 space-y-4">
            
            <div className="glass-card p-6 rounded-3xl border border-slate-800/90 shadow-xl bg-slate-950/90">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-sky-400" />
                  <span className="text-sm font-mono font-bold text-white uppercase">Processor Spec</span>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  ONLINE
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-slate-400">CLOCK SPEED</span>
                  <span className="text-sky-300 font-bold">{chipStats.clockSpeed}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-slate-400">NEURAL TENSOR CORES</span>
                  <span className="text-emerald-400 font-bold">{chipStats.tensorCores}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-slate-400">POWER CONSUMPTION</span>
                  <span className="text-amber-400 font-bold">{chipStats.energyUse}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-slate-400">P99 EDGE LATENCY</span>
                  <span className="text-purple-300 font-bold">{chipStats.p99Latency}</span>
                </div>
              </div>
            </div>

            {/* Quick Tech Highlights */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800/90 shadow-xl bg-slate-950/90 space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
                <p className="text-xs text-slate-300">
                  <strong className="text-white font-mono">Quantum Vault:</strong> Hardware-level AES-256-GCM encryption baked into chip silicon.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
                <p className="text-xs text-slate-300">
                  <strong className="text-white font-mono">Zero Latency:</strong> Direct memory access (DMA) bypasses standard kernel stack overhead.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
