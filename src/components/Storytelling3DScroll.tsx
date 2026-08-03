import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Globe, Shield, Sparkles, Rocket, ChevronDown, Layers, Terminal, ArrowRight } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';

interface StoryChapter {
  id: number;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  techSpecs: string[];
  icon: React.ReactNode;
  color: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 1,
    badge: 'STAGE 01 • GENESIS',
    title: 'Atomic Precision',
    highlight: '4nm FinFET Silicon',
    description: 'Every TA processor begins at the atomic layer. Millions of FinFET transistors are etched with sub-nanometer accuracy on high-purity silicon wafers.',
    techSpecs: ['4nm EUV Lithography', '128 Billion Transistors', '0.4V Ultra-Low Voltage'],
    icon: <Cpu className="w-5 h-5 text-sky-400" />,
    color: '#38bdf8',
  },
  {
    id: 2,
    badge: 'STAGE 02 • NEURAL NEXUS',
    title: 'Synthetic Intelligence',
    highlight: 'Tensor Acceleration Engine',
    description: 'Neural cores assemble into a symmetrical 3D matrix. Custom matrix multiplication units execute trillions of floating-point operations per second.',
    techSpecs: ['1,024 Tensor Cores', '12.8 TFLOPS FP16', 'Hardware Attention Cache'],
    icon: <Sparkles className="w-5 h-5 text-indigo-400" />,
    color: '#818cf8',
  },
  {
    id: 3,
    badge: 'STAGE 03 • GLOBAL MESH',
    title: 'Zero Latency Edge',
    highlight: 'Laser Mesh Interconnect',
    description: 'Nodes connect across 28 global datacenters through optical laser beams, creating a unified zero-egress distributed compute plane.',
    techSpecs: ['Sub-12ms Global P99', 'Direct Memory Access', 'Autonomous Route Healing'],
    icon: <Globe className="w-5 h-5 text-emerald-400" />,
    color: '#34d399',
  },
  {
    id: 4,
    badge: 'STAGE 04 • QUANTUM VAULT',
    title: 'Immure Protection',
    highlight: 'Post-Quantum Encryption',
    description: 'Lattice-based cryptography forms an impenetrable protective vault around live memory channels, neutralizing quantum decryption threats.',
    techSpecs: ['AES-256-GCM Hardware', 'Lattice Cryptography', 'Zero-Trust Isolation'],
    icon: <Shield className="w-5 h-5 text-purple-400" />,
    color: '#c084fc',
  },
  {
    id: 5,
    badge: 'STAGE 05 • AUTONOMOUS ERA',
    title: 'The Infinite Horizon',
    highlight: 'Self-Evolving Intelligence',
    description: 'The architecture scales indefinitely, adapting workloads autonomously to power the next generation of humanoid robotics, space systems, and AI enterprise.',
    techSpecs: ['Unlimited Mesh Scaling', 'Zero-Downtime Hot-Swaps', 'Autonomous Self-Healing'],
    icon: <Rocket className="w-5 h-5 text-amber-400" />,
    color: '#fbbf24',
  },
];

export const Storytelling3DScroll: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  // Framer Motion scroll progress inside container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // --- THREE.JS SCENE SETUP ---
    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.012);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 25);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0x0f172a, 3);
    scene.add(ambientLight);

    const light1 = new THREE.PointLight(0x38bdf8, 6, 60);
    light1.position.set(15, 20, 15);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x818cf8, 4, 60);
    light2.position.set(-15, -15, -10);
    scene.add(light2);

    // --- MAIN 3D STORY OBJECTS ---
    const storyGroup = new THREE.Group();
    scene.add(storyGroup);

    // 1. SILICON WAFER / BASE
    const waferGeo = new THREE.CylinderGeometry(6, 6, 0.3, 64);
    const waferMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.2,
      metalness: 0.9,
    });
    const waferMesh = new THREE.Mesh(waferGeo, waferMat);
    waferMesh.rotation.x = Math.PI / 6;
    storyGroup.add(waferMesh);

    // Circuit grid lines on wafer
    const gridHelper = new THREE.GridHelper(10, 20, 0x38bdf8, 0x1e293b);
    gridHelper.position.y = 0.16;
    gridHelper.rotation.x = Math.PI / 6;
    storyGroup.add(gridHelper);

    // 2. TENSOR AI CORE
    const coreGroup = new THREE.Group();
    storyGroup.add(coreGroup);

    const coreGeo = new THREE.BoxGeometry(2.5, 2.5, 2.5);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      transmission: 0.7,
      transparent: true,
      roughness: 0.1,
      metalness: 0.5,
      ior: 1.5,
      clearcoat: 1.0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Inner Glowing Cube
    const innerGeo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.5,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 3. GLOBAL MESH ORBITING NODES & BEAMS
    const meshGroup = new THREE.Group();
    storyGroup.add(meshGroup);

    const nodeGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 1.2,
    });

    const nodePositions: THREE.Vector3[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 7.5;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 3;

      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(x, y, z);
      meshGroup.add(node);
      nodePositions.push(node.position);
    }

    // Connecting Beams (Lines)
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(nodePositions.length * 6);
    for (let i = 0; i < nodePositions.length; i++) {
      const nextIdx = (i + 1) % nodePositions.length;
      linePositions[i * 6] = nodePositions[i].x;
      linePositions[i * 6 + 1] = nodePositions[i].y;
      linePositions[i * 6 + 2] = nodePositions[i].z;

      linePositions[i * 6 + 3] = nodePositions[nextIdx].x;
      linePositions[i * 6 + 4] = nodePositions[nextIdx].y;
      linePositions[i * 6 + 5] = nodePositions[nextIdx].z;
    }
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 });
    const beamLines = new THREE.LineSegments(lineGeo, lineMat);
    meshGroup.add(beamLines);

    // 4. QUANTUM SHIELD HOLOGRAM SPHERE
    const shieldGeo = new THREE.IcosahedronGeometry(5.2, 2);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    storyGroup.add(shieldMesh);

    // 5. STARFIELD / PARTICLES
    const particleCount = 600;
    const particleGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      pPositions[i] = (Math.random() - 0.5) * 60;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.3,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP (BOUND TO SCROLL) ---
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Reliable direct scroll calculation
      let scrollRatio = 0;
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const totalScrollable = rect.height - window.innerHeight;
        if (totalScrollable > 0) {
          scrollRatio = Math.max(0, Math.min(1, -rect.top / totalScrollable));
        }
      }

      // Update active chapter index
      const chIndex = Math.min(
        CHAPTERS.length - 1,
        Math.floor(scrollRatio * CHAPTERS.length)
      );
      setActiveChapterIndex(chIndex);

      // --- STORY TELLING CAMERA & OBJECT DYNAMICS BASED ON SCROLL ---
      // Rotation interpolation
      storyGroup.rotation.y = scrollRatio * Math.PI * 4 + elapsedTime * 0.1;
      storyGroup.rotation.x = Math.sin(scrollRatio * Math.PI * 2) * 0.3 + 0.2;

      // Core scaling & floating
      coreGroup.position.y = Math.sin(elapsedTime * 2) * 0.4 + scrollRatio * 2;
      coreGroup.rotation.y = -elapsedTime * 0.5;

      // Shield expansion & pulsing
      const shieldScale = 1 + scrollRatio * 0.5 + Math.sin(elapsedTime * 3) * 0.05;
      shieldMesh.scale.set(shieldScale, shieldScale, shieldScale);
      shieldMesh.rotation.y = elapsedTime * 0.2;

      // Mesh rotation
      meshGroup.rotation.y = -scrollRatio * Math.PI * 3;

      // Dynamic Camera Zoom/Pan based on chapter
      const targetCamZ = 28 - scrollRatio * 10;
      const targetCamY = Math.sin(scrollRatio * Math.PI * 2) * 4;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);

      waferGeo.dispose();
      waferMat.dispose();
      gridHelper.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      shieldGeo.dispose();
      shieldMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [scrollYProgress]);

  return (
    <section id="story-3d" ref={containerRef} className="relative bg-slate-950" style={{ height: '450vh' }}>
      
      {/* Sticky Fullscreen 3D Canvas Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* 3D WebGL Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Ambient Glow Gradient Background */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,transparent_20%,rgba(3,7,18,0.92)_100%)]" />

        {/* Header HUD Bar */}
        <div className="absolute top-8 left-8 right-8 z-20 flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-400">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                3D SCROLL STORYTELLING EXPERIENCE
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                SCROLL DOWN TO PROGRESS THE HARDWARE EVOLUTION
              </span>
            </div>
          </div>

          {/* Chapter Progress Indicators */}
          <div className="hidden md:flex items-center gap-2">
            {CHAPTERS.map((ch, idx) => (
              <div
                key={ch.id}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === activeChapterIndex
                    ? 'w-8 bg-sky-400 shadow-md shadow-sky-400/50'
                    : 'w-2 bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Floating Active Chapter Card (Centered / Responsive) */}
        <div className="relative z-20 max-w-xl w-full mx-4 sm:mx-auto">
          {CHAPTERS.map((chapter, idx) => {
            if (idx !== activeChapterIndex) return null;
            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <TiltCard3D className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800/90 shadow-2xl bg-slate-950/90 backdrop-blur-2xl">
                  
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-mono font-bold px-3 py-1 rounded-full border"
                      style={{
                        color: chapter.color,
                        borderColor: `${chapter.color}40`,
                        backgroundColor: `${chapter.color}15`,
                      }}
                    >
                      {chapter.badge}
                    </span>
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      {chapter.icon}
                    </div>
                  </div>

                  {/* Title & Highlight */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mb-2">
                    {chapter.title}: <span style={{ color: chapter.color }}>{chapter.highlight}</span>
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                    {chapter.description}
                  </p>

                  {/* Tech Specs List */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-t border-slate-800/80 pt-4">
                    {chapter.techSpecs.map((spec, i) => (
                      <div
                        key={i}
                        className="p-2 rounded-xl bg-slate-900/80 border border-slate-800/80 text-[10px] font-mono text-slate-300 text-center"
                      >
                        {spec}
                      </div>
                    ))}
                  </div>

                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Scroll Prompt */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none opacity-80 animate-bounce">
          <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest">
            KEEP SCROLLING FOR NEXT CHAPTER
          </span>
          <ChevronDown className="w-4 h-4 text-sky-400" />
        </div>

      </div>

    </section>
  );
};
