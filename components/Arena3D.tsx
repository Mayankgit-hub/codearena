"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Arena3DProps = {
  /** "hero" = full arena core; "faceoff" = compact two-orb combat strip */
  variant?: "hero" | "faceoff";
  /** 0–100, battle progress — drives the orbs in faceoff mode */
  myProgress?: number;
  rivalProgress?: number;
  className?: string;
};

/**
 * Lightweight 3D arena: wireframe combat sphere, orbit rings, an orbiting
 * rival orb and a particle field. Client-only (loaded with ssr:false).
 * Falls back to a CSS radar visual when WebGL is unavailable, and renders
 * a single static frame when prefers-reduced-motion is set.
 */
export default function Arena3D({
  variant = "hero",
  myProgress = 0,
  rivalProgress = 0,
  className = "",
}: Arena3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef({ my: myProgress, rival: rivalProgress });
  const [webglFailed, setWebglFailed] = useState(false);
  progressRef.current = { my: myProgress, rival: rivalProgress };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.6, 7.2);

    const disposables: { dispose(): void }[] = [];
    const track = <T extends { dispose(): void }>(x: T): T => {
      disposables.push(x);
      return x;
    };

    // Arena floor: polar grid
    const grid = new THREE.PolarGridHelper(3.4, 12, 6, 64, 0x22d3ee, 0x7c3aed);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.35;
    grid.position.y = -2.1;
    scene.add(grid);

    // Combat core: wireframe sphere + solid inner core
    const coreGroup = new THREE.Group();
    const wireGeo = track(new THREE.IcosahedronGeometry(1.35, 1));
    const wireMat = track(
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.85 })
    );
    coreGroup.add(new THREE.Mesh(wireGeo, wireMat));
    const innerGeo = track(new THREE.IcosahedronGeometry(0.72, 2));
    const innerMat = track(
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x4c1d95, metalness: 0.7, roughness: 0.25 })
    );
    coreGroup.add(new THREE.Mesh(innerGeo, innerMat));
    scene.add(coreGroup);

    // Orbit rings
    const rings: THREE.Mesh[] = [];
    const ringDefs = [
      { r: 2.1, color: 0x22d3ee, tilt: [Math.PI / 2.4, 0, 0.35] as const },
      { r: 2.55, color: 0xd946ef, tilt: [Math.PI / 1.9, 0, -0.5] as const },
    ];
    for (const d of ringDefs) {
      const geo = track(new THREE.TorusGeometry(d.r, 0.015, 8, 120));
      const mat = track(
        new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.7 })
      );
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2]);
      rings.push(ring);
      scene.add(ring);
    }

    // Orbiting orbs: hero = one gold rival orb; faceoff = cyan (you) + rose (rival)
    const orbs: { mesh: THREE.Mesh; orbitR: number; speed: number; phase: number; base: number }[] = [];
    const makeOrb = (color: number, orbitR: number, speed: number, phase: number) => {
      const geo = track(new THREE.SphereGeometry(0.16, 24, 24));
      const mat = track(
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, metalness: 0.4, roughness: 0.3 })
      );
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      orbs.push({ mesh, orbitR, speed, phase, base: 0.16 });
      return mesh;
    };
    if (variant === "faceoff") {
      makeOrb(0x22d3ee, 2.1, 0.5, 0);
      makeOrb(0xfb7185, 2.55, -0.4, Math.PI);
    } else {
      makeOrb(0xfbbf24, 2.1, 0.45, 0);
    }

    // Particle field
    const particleCount = variant === "faceoff" ? 160 : 320;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.7;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = track(
      new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.045, transparent: true, opacity: 0.8 })
    );
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const point = new THREE.PointLight(0xa78bfa, 60, 20);
    point.position.set(3, 4, 4);
    scene.add(point);

    // Pointer parallax (hero only, mouse only)
    let targetX = 0;
    let targetY = 0;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = mount.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    if (!reduced) mount.addEventListener("pointermove", onPointer);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    let raf = 0;
    const render = () => {
      const t = clock.getElapsedTime();
      coreGroup.rotation.y = t * 0.25;
      coreGroup.rotation.x = Math.sin(t * 0.3) * 0.15;
      rings.forEach((r, i) => (r.rotation.z = t * (i === 0 ? 0.3 : -0.22)));
      particles.rotation.y = t * 0.03;
      orbs.forEach((o, i) => {
        const angle = o.phase + t * o.speed;
        o.mesh.position.set(Math.cos(angle) * o.orbitR, Math.sin(angle * 0.9) * 0.55, Math.sin(angle) * o.orbitR);
        // Faceoff: the leading orb grows/brighter with progress
        const prog = variant === "faceoff" ? (i === 0 ? progressRef.current.my : progressRef.current.rival) / 100 : 0;
        const s = 1 + prog * 0.9 + Math.sin(t * 3 + i) * 0.08;
        o.mesh.scale.setScalar(s);
      });
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (1.6 - targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (reduced) {
      render(); // single static frame
    } else {
      const loop = () => {
        raf = requestAnimationFrame(loop);
        render();
      };
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      mount.removeEventListener("pointermove", onPointer);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentElement === mount) mount.removeChild(canvas);
    };
  }, [variant]);

  if (webglFailed) {
    // CSS fallback: radar rings, no WebGL needed
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-cyan-400/20 bg-black/40 ${className}`}
        role="img"
        aria-label="Arena core (3D unavailable — radar fallback)"
      >
        <div className="animate-spin-slow h-28 w-28 rounded-full border border-dashed border-cyan-400/50" />
        <div className="absolute h-16 w-16 rounded-full border border-violet-400/60 bg-violet-500/20" />
        <div className="absolute h-3 w-3 rounded-full bg-fuchsia-400 shadow-[0_0_16px_rgba(217,70,239,0.9)]" />
        <span className="absolute bottom-2 text-[10px] tracking-widest text-zinc-500">ARENA CORE · 3D UNAVAILABLE</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/10 bg-black/30 ${className}`}>
      <div ref={mountRef} className="h-full w-full" />
      <span className="pointer-events-none absolute left-3 top-2 text-[10px] font-semibold tracking-widest text-zinc-500">
        {variant === "faceoff" ? "3D COMBAT RAIL" : "ARENA CORE · 3D"}
      </span>
    </div>
  );
}
