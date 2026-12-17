"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * PortraitStream — the 3D aura behind the hero portrait.
 *
 * Replaces the earlier neural sphere with a design shaped to the portrait
 * itself: a tall curtain of flowing vertical wave strands (a "data stream")
 * that undulates downward behind the image, framed by two slow orbital
 * ellipse rings that echo the portrait's vertical proportions.
 *
 * Same engineering rules as the rest of the site: raw Three.js, one rAF
 * loop, DPR capped, paused off-screen / hidden tab, geometry disposed on
 * unmount, static frame for reduced motion, CSS fallback without WebGL.
 */

const LIGHT = new THREE.Color("#ff9f43"); // warm orange core strands
const MID = new THREE.Color("#f97316"); // deeper orange strands
const EDGE = new THREE.Color("#49200e"); // dim burnt-orange edges

interface PortraitStreamProps {
  className?: string;
}

export default function PortraitStream({ className = "" }: PortraitStreamProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- WebGL support check ---------- */
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!gl) {
      wrap.classList.add("gl-fallback");
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      wrap.classList.add("gl-fallback");
      return;
    }

    const width = wrap.clientWidth || 420;
    const height = wrap.clientHeight || 640;
    const isSmall = width < 380;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.classList.add("gl-canvas");
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 30);
    camera.position.set(0, 0, 5.6);

    const pivot = new THREE.Group();
    scene.add(pivot);

    /* ---------- vertical wave-strand curtain ---------- */
    const COLS = isSmall ? 16 : 22; // strands
    const ROWS = isSmall ? 64 : 84; // points per strand
    const W = 3.1; // curtain width
    const H = 4.9; // curtain height (matches portrait proportions)

    const N = COLS * ROWS;
    const pts = new Float32Array(N * 3);
    const cols = new Float32Array(N * 3);

    const colPhase: number[] = [];
    for (let j = 0; j < COLS; j++) colPhase.push(Math.random() * Math.PI * 2);

    // static colours: light core strands, dim edges
    for (let j = 0; j < COLS; j++) {
      const u = j / (COLS - 1);
      const core = Math.exp(-Math.pow((u - 0.5) / 0.26, 2)); // 1 at centre → 0 at edges
      const mix = Math.max(0, core - 0.18);
      const c = LIGHT.clone().lerp(MID, u * 0.5).lerp(EDGE, 1 - mix);
      const dim = 0.55 + 0.45 * core;
      for (let r = 0; r < ROWS; r++) {
        const i = (j * ROWS + r) * 3;
        cols[i] = c.r * dim;
        cols[i + 1] = c.g * dim;
        cols[i + 2] = c.b * dim;
      }
    }

    const fillPositions = (t: number) => {
      for (let j = 0; j < COLS; j++) {
        const u = j / (COLS - 1);
        const baseX = (u - 0.5) * W;
        const ph = colPhase[j];
        const amp = 0.1 + 0.34 * Math.exp(-Math.pow((u - 0.5) / 0.3, 2)); // centre strands swing wider
        for (let r = 0; r < ROWS; r++) {
          const v = r / (ROWS - 1);
          const y = (0.5 - v) * H;
          const i = (j * ROWS + r) * 3;
          pts[i] = baseX + Math.sin(y * 1.05 + t * 0.5 + ph) * amp;
          pts[i + 1] = y;
          pts[i + 2] = Math.sin(y * 0.62 - t * 0.36 + ph * 1.7) * 0.42;
        }
      }
    };

    fillPositions(0);

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    ptsGeo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    pivot.add(new THREE.Points(ptsGeo, ptsMat));

    /* ---------- strand lines (connect consecutive rows) ---------- */
    const SEGMENTS = COLS * (ROWS - 1);
    const linePos = new Float32Array(SEGMENTS * 6);
    const lineCol = new Float32Array(SEGMENTS * 6);

    const fillLines = () => {
      let k = 0;
      for (let j = 0; j < COLS; j++) {
        for (let r = 0; r < ROWS - 1; r++) {
          const a = (j * ROWS + r) * 3;
          const b = (j * ROWS + r + 1) * 3;
          linePos[k] = pts[a]; linePos[k + 1] = pts[a + 1]; linePos[k + 2] = pts[a + 2];
          linePos[k + 3] = pts[b]; linePos[k + 4] = pts[b + 1]; linePos[k + 5] = pts[b + 2];
          lineCol[k] = cols[a] * 0.55; lineCol[k + 1] = cols[a + 1] * 0.55; lineCol[k + 2] = cols[a + 2] * 0.55;
          lineCol[k + 3] = cols[b] * 0.55; lineCol[k + 4] = cols[b + 1] * 0.55; lineCol[k + 5] = cols[b + 2] * 0.55;
          k += 6;
        }
      }
    };

    fillLines();
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
    lineGeo.setAttribute("color", new THREE.BufferAttribute(lineCol, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    pivot.add(new THREE.LineSegments(lineGeo, lineMat));

    /* ---------- orbital ellipse rings echoing the portrait shape ---------- */
    const ringGeos: THREE.BufferGeometry[] = [];
    const ringMats: THREE.Material[] = [];
    const rings: THREE.Object3D[] = [];

    const makeRing = (rx: number, ry: number, color: number, opacity: number, tiltX: number, tiltZ: number) => {
      const curve = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
      const p = curve.getPoints(120);
      const geo = new THREE.BufferGeometry().setFromPoints(p);
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring = new THREE.LineLoop(geo, mat);
      ring.rotation.x = tiltX;
      ring.rotation.z = tiltZ;
      ringGeos.push(geo); ringMats.push(mat); rings.push(ring);
      pivot.add(ring);
    };

    makeRing(1.85, 2.7, 0xfb923c, 0.18, Math.PI / 2 + 0.42, 0.1);  // wide orange orbit
    makeRing(1.45, 2.15, 0xc2410c, 0.1, Math.PI / 2 - 0.35, -0.16); // dim companion orbit

    /* ---------- sparse drifting motes ---------- */
    const MOTES = isSmall ? 60 : 100;
    const motePos = new Float32Array(MOTES * 3);
    const moteBase: number[] = [];
    const motePhase: number[] = [];
    for (let i = 0; i < MOTES; i++) {
      const x = (Math.random() - 0.5) * 3.4;
      const y = (Math.random() - 0.5) * 5.4;
      const z = (Math.random() - 0.5) * 1.6;
      motePos[i * 3] = x; motePos[i * 3 + 1] = y; motePos[i * 3 + 2] = z;
      moteBase.push(x, y, z);
      motePhase.push(Math.random() * Math.PI * 2);
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xfb923c,
      size: 0.05,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    pivot.add(new THREE.Points(moteGeo, moteMat));

    /* ---------- interaction + resize + visibility ---------- */
    let tRX = 0, tRY = 0;
    const onPointer = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      tRY = nx * 0.16;
      tRX = ny * 0.1;
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = wrap.clientWidth || 420;
      const h = wrap.clientHeight || 640;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => { inView = entries[0]?.isIntersecting ?? true; },
      { threshold: 0.02 }
    );
    io.observe(wrap);

    let pageVisible = !document.hidden;
    const onVis = () => { pageVisible = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    /* ---------- render loop ---------- */
    const moteAttr = moteGeo.getAttribute("position") as THREE.BufferAttribute;
    let raf = 0;
    let start = performance.now();

    const render = (t: number) => {
      fillPositions(t);
      fillLines();
      ptsGeo.getAttribute("position").needsUpdate = true;
      lineGeo.getAttribute("position").needsUpdate = true;

      rings[0].rotation.z = 0.1 + Math.sin(t * 0.1) * 0.08;
      rings[1].rotation.z = -0.16 + Math.cos(t * 0.12) * 0.08;

      moteMat.opacity = 0.3 + Math.sin(t * 0.7) * 0.08;
      for (let i = 0; i < MOTES; i++) {
        const ph = motePhase[i];
        moteAttr.setXYZ(
          i,
          moteBase[i * 3] + Math.sin(t * 0.3 + ph) * 0.09,
          moteBase[i * 3 + 1] + Math.cos(t * 0.24 + ph * 1.3) * 0.12,
          moteBase[i * 3 + 2] + Math.sin(t * 0.2 + ph * 0.7) * 0.09
        );
      }
      moteAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (inView && pageVisible) {
        const t = (performance.now() - start) / 1000;
        pivot.rotation.x += (tRX - pivot.rotation.x) * 0.035;
        pivot.rotation.y += (tRY - pivot.rotation.y) * 0.035;
        render(t);
      } else {
        start = performance.now();
      }
      raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      render(1.6); // single static frame
    } else {
      raf = requestAnimationFrame(loop);
    }

    /* ---------- cleanup ---------- */
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      ptsGeo.dispose(); ptsMat.dispose();
      lineGeo.dispose(); lineMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      moteGeo.dispose(); moteMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`gl-wrap pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
