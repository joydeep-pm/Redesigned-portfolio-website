"use client";

import { useEffect, useRef, useState } from "react";

/* Wing geometry, as fractions of the cut-out bird. The wing is everything on
   the tail side of the hinge and above the line that separates it from the body. */
const HINGE_X = 0.34;
const SPLIT = { x0: 0.34, y0: 0.42, x1: 1, y1: 0.62 };
const ROOT_X = 0.72;
const FLEX = 0.14;
const SLICE = 2;

type Bird = { body: HTMLCanvasElement; wing: HTMLCanvasElement; w: number; h: number };

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

/* The backdrop is light grey and the bird has feathers brighter than it, so a
   plain luma threshold would cut holes in the plumage. Only backdrop-coloured
   pixels connected to the photo's edge are removed. */
function cutOut(image: HTMLImageElement): Bird | null {
  const w = image.naturalWidth;
  const h = image.naturalHeight;
  const source = makeCanvas(w, h);
  const ctx = source.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0);
  const photo = ctx.getImageData(0, 0, w, h);
  const px = photo.data;
  const n = w * h;

  const luma = new Float32Array(n);
  for (let i = 0; i < n; i++)
    luma[i] = 0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2];

  const border: number[] = [];
  for (let x = 0; x < w; x++) border.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) border.push(y * w, y * w + w - 1);
  const backdrop = border.map((i) => luma[i]).sort((a, b) => a - b)[border.length >> 1];

  /* 0 = unknown, 1 = backdrop, 2+ = a separate object */
  const label = new Uint16Array(n);
  const queue = new Int32Array(n);
  const flood = (seeds: number[], id: number, accept: (i: number) => boolean) => {
    let head = 0;
    let tail = 0;
    const push = (i: number) => {
      if (label[i] === 0 && accept(i)) {
        label[i] = id;
        queue[tail++] = i;
      }
    };
    seeds.forEach(push);
    while (head < tail) {
      const i = queue[head++];
      const x = i % w;
      if (x > 0) push(i - 1);
      if (x < w - 1) push(i + 1);
      if (i >= w) push(i - w);
      if (i < n - w) push(i + w);
    }
    return tail;
  };
  flood(border, 1, (i) => Math.abs(luma[i] - backdrop) < 7);

  /* Keep the largest object; anything else is sensor noise. */
  let bird = 0;
  let largest = 0;
  for (let i = 0, id = 2; i < n && id < 65535; i++) {
    if (label[i] !== 0) continue;
    const size = flood([i], id, () => true);
    if (size > largest) {
      largest = size;
      bird = id;
    }
    id++;
  }
  if (!bird) return null;

  let x0 = w;
  let y0 = h;
  let x1 = 0;
  let y1 = 0;
  for (let i = 0; i < n; i++) {
    if (label[i] !== bird) {
      px[i * 4 + 3] = 0;
      continue;
    }
    const x = i % w;
    const y = (i / w) | 0;
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);

    /* Feather the outline, and take the grey backdrop back out of it. */
    let edge = false;
    for (let dy = -2; dy <= 2 && !edge; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const j = i + dy * w + dx;
        if (j >= 0 && j < n && label[j] === 1) {
          edge = true;
          break;
        }
      }
    if (!edge) continue;
    const difference = luma[i] - backdrop;
    const alpha = Math.min(1, difference < 0 ? -difference / 90 : difference / 14);
    for (let c = 0; c < 3; c++)
      px[i * 4 + c] = (px[i * 4 + c] - (1 - alpha) * backdrop) / Math.max(alpha, 0.05);
    px[i * 4 + 3] = alpha * 255;
  }
  ctx.putImageData(photo, 0, 0);

  const bw = x1 - x0 + 1;
  const bh = y1 - y0 + 1;
  /* The body keeps a strip of the wing's root, as deep as the wing can lift
     there, so no gap opens at the join during the upstroke. */
  const layer = (keepWing: boolean) => {
    const canvas = makeCanvas(bw, bh);
    const c = canvas.getContext("2d")!;
    c.beginPath();
    c.moveTo(SPLIT.x0 * bw, 0);
    for (let x = SPLIT.x0; x <= 1.001; x += 0.01) {
      const reach = Math.max(0, (x - HINGE_X) / (1 - HINGE_X));
      const strip = keepWing || x > ROOT_X ? 0 : FLEX * Math.pow(reach, 1.55) + 0.02;
      const y = SPLIT.y0 + ((x - SPLIT.x0) / (SPLIT.x1 - SPLIT.x0)) * (SPLIT.y1 - SPLIT.y0);
      c.lineTo(x * bw, (y - strip) * bh);
    }
    c.lineTo(bw, 0);
    c.closePath();
    if (!keepWing) c.rect(0, 0, bw, bh);
    c.clip("evenodd");
    c.drawImage(source, -x0, -y0);
    return canvas;
  };
  return { body: layer(false), wing: layer(true), w: bw, h: bh };
}

interface KingfisherFlightProps {
  /** Exact path to your B&W Pied Kingfisher photo in /public */
  imageSrc: string;
  /** "mount" for /about route, or "section" to trigger when #about scrolls into view */
  trigger?: "mount" | "section";
  targetId?: string;
  /** Which way the bird crosses the screen */
  direction?: "rtl" | "ltr";
  /** Mirror the photo, for when the bird in it faces away from the flight direction */
  flipX?: boolean;
  /** Adjust so your bird's diagonal dive beak aligns with the flight curve (degrees) */
  beakAngleOffsetDeg?: number;
  /** Play once per browser session */
  oncePerSession?: boolean;
}

export default function KingfisherFlight({
  imageSrc,
  trigger = "mount",
  targetId = "about",
  direction = "rtl",
  flipX = false,
  beakAngleOffsetDeg = -32,
  oncePerSession = false,
}: KingfisherFlightProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (oncePerSession && sessionStorage.getItem("kf-about-played") === "1") return;

    const launch = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      if (oncePerSession) sessionStorage.setItem("kf-about-played", "1");
      setActive(true);
    };

    if (trigger === "mount") {
      const id = window.setTimeout(launch, 120);
      return () => window.clearTimeout(id);
    }

    const el = document.getElementById(targetId);
    if (!el) {
      launch();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          launch();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger, targetId, oncePerSession]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const img = new Image();
    img.onerror = () => {
      if (!cancelled) setActive(false);
    };

    img.onload = () => {
      if (cancelled) return;
      const bird = cutOut(img);
      if (!bird) {
        setActive(false);
        return;
      }
      const pad = Math.ceil(bird.h * FLEX) + 4;
      const pose = makeCanvas(bird.w, bird.h + pad * 2);
      const pen = pose.getContext("2d")!;
      const hinge = Math.floor(HINGE_X * bird.w);

      const duration = 2600;
      const start = performance.now();
      const baseAngleRad = (beakAngleOffsetDeg * Math.PI) / 180;

      const bezier = (t: number, p0: number, p1: number, p2: number, p3: number) => {
        const u = 1 - t;
        return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
      };

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - start;
        const rawT = Math.min(elapsed / duration, 1);
        const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

        const W = window.innerWidth;
        const H = window.innerHeight;

        // Swooping diagonal glide that mirrors a kingfisher's dive-and-climb
        const x = bezier(t, -140, W * 0.28, W * 0.72, W + 160);
        const y = bezier(t, H * 0.22, H * 0.48, H * 0.34, H * 0.18);

        const t2 = Math.min(1, t + 0.004);
        const nx = bezier(t2, -140, W * 0.28, W * 0.72, W + 160);
        const ny = bezier(t2, H * 0.22, H * 0.48, H * 0.34, H * 0.18);
        const pathAngle = Math.atan2(ny - y, nx - x);

        ctx.clearRect(0, 0, W, H);

        // Target visual width scales cleanly with viewport
        const targetW = Math.max(120, Math.min(210, W * 0.145));
        const scale = targetW / bird.w;
        const drawW = bird.w * scale;
        const drawH = pose.height * scale;

        const alpha =
          rawT < 0.08 ? rawT / 0.08 : rawT > 0.88 ? (1 - rawT) / 0.12 : 1;

        // Wingbeat rhythm: fast hover beats early, brief glide through the swoop
        const wingPhase = elapsed * 0.018;
        const beat = Math.sin(wingPhase);

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        // The path is worked out left to right, then mirrored for a right-to-left flight
        const heading = direction === "rtl" ? -1 : 1;
        ctx.translate(heading < 0 ? W - x : x, y);
        ctx.rotate(heading * (pathAngle + baseAngleRad));
        if (flipX) ctx.scale(-1, 1);

        // Only the raised wing flexes, from the shoulder out; head, body and tail stay rigid
        pen.clearRect(0, 0, pose.width, pose.height);
        pen.drawImage(bird.body, 0, pad);
        for (let sx = hinge; sx < bird.w; sx += SLICE) {
          const reach = (sx - hinge) / (bird.w - hinge);
          const lift = beat * bird.h * FLEX * Math.pow(reach, 1.55);
          pen.drawImage(bird.wing, sx, 0, SLICE, bird.h, sx, pad - lift, SLICE, bird.h);
        }
        ctx.drawImage(pose, -drawW / 2, -drawH / 2, drawW, drawH);

        ctx.restore();

        if (rawT < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, W, H);
          setActive(false);
        }
      };

      rafId = requestAnimationFrame(tick);
    };
    img.src = imageSrc;

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active, imageSrc, direction, flipX, beakAngleOffsetDeg]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
}