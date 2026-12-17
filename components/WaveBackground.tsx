"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Global 3D background — a restrained orange particle-wave field:
 * a black canvas with a restrained orange wave grid rolling toward the
 * viewer, fading into the dark with distance.
 *
 * Built with raw Three.js (no per-frame React work, single rAF loop).
 * Performance: DPR capped (1.5 desktop / 1.25 mobile), reduced grid on small
 * screens, paused when the tab is hidden, all geometry disposed on unmount,
 * a single static frame for prefers-reduced-motion, and a CSS-only fallback
 * when WebGL is unavailable.
 */

const NEAR_LIGHT = new THREE.Color("#fb923c"); // warm orange base
const CREST = new THREE.Color("#ff9f43"); // controlled orange crests
const DEEP = new THREE.Color("#3b1d0d"); // dim burnt-orange far edge
const INK = new THREE.Color("#06060a");

interface WaveBackgroundProps {
  className?: string;
}

export default function WaveBackground({ className = "" }: WaveBackgroundProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = Math.min(window.innerWidth, window.innerHeight) < 640;

    /* ---------- WebGL support check (CSS fallback otherwise) ---------- */
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!gl) {
      wrap.classList.add("gl-fallback");
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "high-performance" });
    } catch {
      wrap.classList.add("gl-fallback");
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.classList.add("gl-canvas");
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(INK, 11, 30);

    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 60);
    camera.position.set(0, 5.1, 12.5);
    camera.lookAt(0, 0.5, -3);

    const pivot = new THREE.Group(); // mouse parallax target
    scene.add(pivot);

    /* ---------- wave field grid ---------- */
    const COLS = isMobile ? 90 : 138;
    const ROWS = isMobile ? 46 : 62;
    const PLANE_W = 66; // x extent
    const PLANE_D = 36; // z extent (near +7 → far -29)
    const N = COLS * ROWS;

    const pts = new Float32Array(N * 3);
    const ptsCol = new Float32Array(N * 3);
    const heights = new Float32Array(N);

    // static per-point tint: brighter core band, dimmer edges
    const baseCol = new Float32Array(N * 3);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const u = c / (COLS - 1);
        const edgeFade = 1 - Math.pow(Math.abs(u - 0.5) * 2, 1.6) * 0.85;
        const t = 0.28 + 0.72 * edgeFade;
        baseCol[i * 3] = (DEEP.r + (NEAR_LIGHT.r - DEEP.r) * t) * 0.72;
        baseCol[i * 3 + 1] = (DEEP.g + (NEAR_LIGHT.g - DEEP.g) * t) * 0.72;
        baseCol[i * 3 + 2] = (DEEP.b + (NEAR_LIGHT.b - DEEP.b) * t) * 0.72;
      }
    }

    const wave = (x: number, z: number, t: number) =>
      0.55 * Math.sin(x * 0.28 + t * 0.6) * Math.cos(z * 0.16 + t * 0.3) +
      0.42 * Math.sin(z * 0.4 - t * 0.85 + x * 0.05) +
      0.16 * Math.sin(x * 0.85 - z * 0.5 + t * 1.05);

    const fillPositions = (t: number) => {
      for (let r = 0; r < ROWS; r++) {
        const v = r / (ROWS - 1);
        const z = 7 - v * PLANE_D;
        for (let c = 0; c < COLS; c++) {
          const u = c / (COLS - 1);
          const x = (u - 0.5) * PLANE_W;
          const i = r * COLS + c;
          const y = wave(x, z, t);
          pts[i * 3] = x;
          pts[i * 3 + 1] = y;
          pts[i * 3 + 2] = z;
          heights[i] = y;

          // Crests gain a restrained orange highlight instead of white bloom.
          const h01 = Math.max(0, Math.min(1, (y + 1.15) / 2.3));
          const glow = h01 * h01 * 0.38;
          ptsCol[i * 3] = baseCol[i * 3] + (CREST.r - NEAR_LIGHT.r) * glow;
          ptsCol[i * 3 + 1] = baseCol[i * 3 + 1] + (CREST.g - NEAR_LIGHT.g) * glow;
          ptsCol[i * 3 + 2] = baseCol[i * 3 + 2] + (CREST.b - NEAR_LIGHT.b) * glow;
        }
      }
    };

    fillPositions(0);

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    ptsGeo.setAttribute("color", new THREE.BufferAttribute(ptsCol, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: isMobile ? 0.11 : 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    pivot.add(new THREE.Points(ptsGeo, ptsMat));

    /* ---------- faint wireframe grid over the same field ---------- */
    const rowSegs = ROWS * (COLS - 1);
    const colSegs = COLS * (ROWS - 1);
    const linePos = new Float32Array((rowSegs + colSegs) * 6);
    const lineCol = new Float32Array((rowSegs + colSegs) * 6);

    const fillLines = () => {
      let k = 0;
      // rows (along x)
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS - 1; c++) {
          const a = r * COLS + c, b = a + 1;
          linePos[k] = pts[a * 3]; linePos[k + 1] = pts[a * 3 + 1]; linePos[k + 2] = pts[a * 3 + 2];
          linePos[k + 3] = pts[b * 3]; linePos[k + 4] = pts[b * 3 + 1]; linePos[k + 5] = pts[b * 3 + 2];
          lineCol[k] = ptsCol[a * 3] * 0.5; lineCol[k + 1] = ptsCol[a * 3 + 1] * 0.5; lineCol[k + 2] = ptsCol[a * 3 + 2] * 0.5;
          lineCol[k + 3] = ptsCol[b * 3] * 0.5; lineCol[k + 4] = ptsCol[b * 3 + 1] * 0.5; lineCol[k + 5] = ptsCol[b * 3 + 2] * 0.5;
          k += 6;
        }
      }
      // columns (along z)
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS - 1; r++) {
          const a = r * COLS + c, b = a + COLS;
          linePos[k] = pts[a * 3]; linePos[k + 1] = pts[a * 3 + 1]; linePos[k + 2] = pts[a * 3 + 2];
          linePos[k + 3] = pts[b * 3]; linePos[k + 4] = pts[b * 3 + 1]; linePos[k + 5] = pts[b * 3 + 2];
          lineCol[k] = ptsCol[a * 3] * 0.34; lineCol[k + 1] = ptsCol[a * 3 + 1] * 0.34; lineCol[k + 2] = ptsCol[a * 3 + 2] * 0.34;
          lineCol[k + 3] = ptsCol[b * 3] * 0.34; lineCol[k + 4] = ptsCol[b * 3 + 1] * 0.34; lineCol[k + 5] = ptsCol[b * 3 + 2] * 0.34;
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
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    pivot.add(new THREE.LineSegments(lineGeo, lineMat));

    /* ---------- ambient drifting dust above the field ---------- */
    const DUST = isMobile ? 80 : 150;
    const dustPos = new Float32Array(DUST * 3);
    const dustBase: number[] = [];
    const dustPhase: number[] = [];
    for (let i = 0; i < DUST; i++) {
      const x = (Math.random() - 0.5) * 46;
      const y = 0.8 + Math.random() * 5.2;
      const z = 6 - Math.random() * 26;
      dustPos[i * 3] = x; dustPos[i * 3 + 1] = y; dustPos[i * 3 + 2] = z;
      dustBase.push(x, y, z);
      dustPhase.push(Math.random() * Math.PI * 2);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xf97316,
      size: 0.09,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    pivot.add(new THREE.Points(dustGeo, dustMat));

    /* ---------- interaction + resize + visibility ---------- */
    let tx = 0, ty = 0;
    const onPointer = (e: PointerEvent) => {
      tx = ((e.clientX / window.innerWidth) * 2 - 1) * 1.1;
      ty = ((e.clientY / window.innerHeight) * 2 - 1) * 0.5;
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let pageVisible = !document.hidden;
    const onVis = () => { pageVisible = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    /* ---------- render loop ---------- */
    const dustAttr = dustGeo.getAttribute("position") as THREE.BufferAttribute;
    let raf = 0;
    let start = performance.now();
    let cx = 0, cy = 0;

    const render = (t: number) => {
      fillPositions(t);
      fillLines();
      ptsGeo.getAttribute("position").needsUpdate = true;
      ptsGeo.getAttribute("color").needsUpdate = true;
      lineGeo.getAttribute("position").needsUpdate = true;
      lineGeo.getAttribute("color").needsUpdate = true;

      dustMat.opacity = 0.24 + Math.sin(t * 0.6) * 0.06;
      for (let i = 0; i < DUST; i++) {
        const ph = dustPhase[i];
        dustAttr.setXYZ(
          i,
          dustBase[i * 3] + Math.sin(t * 0.22 + ph) * 0.8,
          dustBase[i * 3 + 1] + Math.sin(t * 0.16 + ph * 1.4) * 0.55,
          dustBase[i * 3 + 2] + Math.cos(t * 0.2 + ph) * 0.8
        );
      }
      dustAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (pageVisible) {
        const t = (performance.now() - start) / 1000;
        // gentle camera parallax, lerped
        cx += (tx - cx) * 0.03;
        cy += (ty - cy) * 0.03;
        camera.position.x = cx;
        camera.position.y = 5.1 - cy * 0.6;
        camera.lookAt(0, 0.5, -3);
        render(t);
      } else {
        start = performance.now(); // re-anchor time so nothing jumps on resume
      }
      raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      render(2.4); // single static frame at a lively phase
    } else {
      raf = requestAnimationFrame(loop);
    }

    /* ---------- cleanup ---------- */
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
      ptsGeo.dispose(); ptsMat.dispose();
      lineGeo.dispose(); lineMat.dispose();
      dustGeo.dispose(); dustMat.dispose();
      scene.fog = null;
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`gl-wrap pointer-events-none fixed inset-0 z-0 ${className}`}
      aria-hidden="true"
    />
  );
}
