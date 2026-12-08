import { useEffect, useRef, useState } from 'react';

const GRID_COLS = 240;
const DESKTOP_SCROLL_START = 16;
const DESKTOP_SCROLL_RANGE = 460;
const MOBILE_SCROLL_START = 120;
const MOBILE_SCROLL_RANGE = 760;

const hash2D = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
};

const readIsDark = () => {
  if (typeof document === 'undefined') return false;
  return document.documentElement.getAttribute('data-theme') === 'dark';
};

const getReducedMotion = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const ScrollDustPortrait = ({ src, alt, className = '' }) => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const [isDissolving, setIsDissolving] = useState(false);

  const dataRef = useRef({
    ready: false,
    img: null,
    gridW: 0,
    gridH: 0,
    particles: [],
    maskCanvas: null,
    maskCtx: null,
    maskImageData: null,
    currentProgress: 0,
    targetProgress: 0,
    isDark: readIsDark(),
    isDissolving: false,
  });

  useEffect(() => {
    const syncTheme = () => {
      dataRef.current.isDark = readIsDark();
    };
    syncTheme();
    if (typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!img || !canvas || !container) return undefined;

    let rafId = 0;
    let disposed = false;

    const buildSamplingData = () => {
      if (disposed || !img.naturalWidth || !img.naturalHeight) return;

      const aspect = img.naturalHeight / img.naturalWidth;
      const gridW = GRID_COLS;
      const gridH = Math.max(1, Math.round(GRID_COLS * aspect));

      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = gridW;
      sampleCanvas.height = gridH;
      const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
      if (!sampleCtx) return;

      sampleCtx.clearRect(0, 0, gridW, gridH);
      sampleCtx.drawImage(img, 0, 0, gridW, gridH);
      const pixels = sampleCtx.getImageData(0, 0, gridW, gridH).data;

      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = gridW;
      maskCanvas.height = gridH;
      const maskCtx = maskCanvas.getContext('2d');
      if (!maskCtx) return;
      const maskImageData = maskCtx.createImageData(gridW, gridH);

      const particles = [];
      for (let y = 0; y < gridH; y++) {
        const ny = y / gridH;
        for (let x = 0; x < gridW; x++) {
          const idx = y * gridW + x;
          const pIdx = idx * 4;
          const a = pixels[pIdx + 3];
          if (a < 24) continue;

          const nx = x / gridW;
          const r = pixels[pIdx];
          const g = pixels[pIdx + 1];
          const b = pixels[pIdx + 2];

          const n1 = hash2D(x, y);
          const n2 = hash2D(x + 19.3, y + 73.1);
          const n3 = hash2D(x * 0.5, y * 0.5);

          // Organic wind-carved erosion frontier from top-right crown/shoulder toward bottom-left
          const wave = (1 - nx) * 0.45 + ny * 0.35;
          const ridge =
            Math.sin(nx * 7.5 + ny * 4.2) * 0.075 +
            Math.cos(nx * 13.0 - ny * 11.0) * 0.04;
          const thresh = Math.min(0.76, Math.max(0.012, wave * 0.72 + ridge + n1 * 0.22));

          const isDustGrain = n2 > 0.36;

          particles.push({
            idx,
            nx,
            ny,
            r,
            g,
            b,
            a: a / 255,
            thresh,
            isDustGrain,
            speedBias: 0.42 + n2 * 0.62 + (1 - ny) * 0.16,
            liftBias: -(0.14 + n3 * 0.38),
            spreadX: (n1 - 0.5) * 0.12,
            spreadY: (n2 - 0.5) * 0.10,
            size: 0.55 + Math.pow(n3, 2.6) * 0.95,
          });
        }
      }

      dataRef.current.ready = true;
      dataRef.current.img = img;
      dataRef.current.gridW = gridW;
      dataRef.current.gridH = gridH;
      dataRef.current.particles = particles;
      dataRef.current.maskCanvas = maskCanvas;
      dataRef.current.maskCtx = maskCtx;
      dataRef.current.maskImageData = maskImageData;
    };

    const resizeDisplayCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const renderFrame = (progress) => {
      const state = dataRef.current;
      if (!state.ready || !state.img) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      resizeDisplayCanvas();
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      if (progress <= 0.004) return;

      // The portrait container sits inside the expanded dust canvas:
      // canvas CSS is width: 150%, height: 136%, left: -12%, top: -26%
      const baseX = (0.12 / 1.5) * cw;
      const baseY = (0.26 / 1.36) * ch;
      const baseW = (1 / 1.5) * cw;
      const baseH = (1 / 1.36) * ch;

      // Match object-fit: contain; object-position: center bottom inside base box
      const imgRatio = state.img.naturalWidth / Math.max(1, state.img.naturalHeight);
      const boxRatio = baseW / Math.max(1, baseH);
      let drawW = baseW;
      let drawH = baseH;
      if (imgRatio > boxRatio) {
        drawH = baseW / imgRatio;
      } else {
        drawW = baseH * imgRatio;
      }
      const drawX = baseX + (baseW - drawW) * 0.5;
      const drawY = baseY + (baseH - drawH);

      const { gridW, gridH, particles, maskCanvas, maskCtx, maskImageData, isDark } = state;
      const maskBuf = maskImageData.data;
      maskBuf.fill(0);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const diff = progress - pt.thresh;
        if (diff <= 0) {
          const m = pt.idx * 4;
          maskBuf[m + 3] = 255;
        } else if (diff < 0.105) {
          const m = pt.idx * 4;
          maskBuf[m + 3] = Math.round(255 * (1 - diff / 0.105));
        }
      }

      maskCtx.putImageData(maskImageData, 0, 0);

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(state.img, drawX, drawY, drawW, drawH);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(maskCanvas, 0, 0, gridW, gridH, drawX, drawY, drawW, drawH);
      ctx.restore();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isMobile = typeof window !== 'undefined' && window.innerWidth <= 960;
      const lifeWindow = isMobile ? 0.92 : 0.68;
      const fadeExp = isMobile ? 0.95 : 1.55;
      const driftScale = isMobile ? 0.56 : 0.78;
      const liftScale = isMobile ? 0.48 : 0.64;

      // Draw fine wind-blown sand/dust grains along a coherent curl flow field
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!pt.isDustGrain) continue;

        const elapsed = progress - pt.thresh;
        if (elapsed <= 0) continue;

        const t = Math.min(1, elapsed / lifeWindow);
        if (t >= 0.99) continue;

        const windDrift = Math.pow(t, 1.38);
        const liftDrift = Math.pow(t, 1.18);
        const s1 = pt.nx * 5.6 + pt.ny * 4.2 - t * 3.4;
        const s2 = pt.nx * 11.2 - pt.ny * 9.4 + t * 5.1;
        const curlWeight = Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.9);

        const flowX = (Math.cos(s1) * 0.072 + Math.sin(s2) * 0.028) * baseW * curlWeight;
        const flowY = (Math.sin(s1) * 0.085 + Math.cos(s2) * 0.032) * baseH * curlWeight;

        const px =
          drawX +
          pt.nx * drawW +
          pt.speedBias * windDrift * baseW * driftScale +
          flowX +
          pt.spreadX * t * t * baseW;
        const py =
          drawY +
          pt.ny * drawH +
          pt.liftBias * liftDrift * baseH * liftScale +
          flowY +
          pt.spreadY * t * t * baseH;

        const alpha = pt.a * Math.pow(1 - t, fadeExp) * Math.min(1, elapsed / 0.045);
        if (alpha <= 0.015) continue;

        const goldMix = Math.min(0.88, t * 1.2);
        let cr;
        let cg;
        let cb;
        if (isDark) {
          const baseR = Math.max(pt.r, 118);
          const baseG = Math.max(pt.g, 102);
          const baseB = Math.max(pt.b, 84);
          cr = Math.round(baseR + (255 - baseR) * goldMix);
          cg = Math.round(baseG + (192 - baseG) * goldMix);
          cb = Math.round(baseB + (54 - baseB) * goldMix);
        } else {
          cr = Math.round(pt.r + (164 - pt.r) * goldMix);
          cg = Math.round(pt.g + (108 - pt.g) * goldMix);
          cb = Math.round(pt.b + (22 - pt.b) * goldMix);
        }

        const sz = pt.size * dpr * (1 - t * 0.25);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
        ctx.fillRect(px, py, sz, sz);
      }
    };

    let lastTime = performance.now();
    let animating = false;
    let lastRenderedDark = dataRef.current.isDark;

    const loop = (now) => {
      if (disposed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const state = dataRef.current;
      const reduced = getReducedMotion();

      if (reduced) {
        state.currentProgress = state.targetProgress;
      } else {
        const isMobile = window.innerWidth <= 960;
        const lerpSpeed = isMobile ? 3.8 : 8.5;
        const lerp = 1 - Math.exp(-lerpSpeed * dt);
        state.currentProgress += (state.targetProgress - state.currentProgress) * lerp;
      }

      if (Math.abs(state.targetProgress - state.currentProgress) < 0.001) {
        state.currentProgress = state.targetProgress;
      }

      const active = state.currentProgress > 0.004;
      if (active !== state.isDissolving) {
        state.isDissolving = active;
        setIsDissolving(active);
      }

      if (state.ready) {
        renderFrame(state.currentProgress);
      }
      lastRenderedDark = state.isDark;

      if (
        Math.abs(state.targetProgress - state.currentProgress) > 0.001 ||
        lastRenderedDark !== state.isDark
      ) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        animating = false;
      }
    };

    const ensureAnimating = () => {
      if (!animating && !disposed) {
        animating = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const updateTargetFromScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const isMobile = window.innerWidth <= 960;
      const start = isMobile ? MOBILE_SCROLL_START : DESKTOP_SCROLL_START;
      const range = isMobile ? MOBILE_SCROLL_RANGE : DESKTOP_SCROLL_RANGE;
      const nextTarget = Math.max(0, Math.min(1, (scrollY - start) / range));
      dataRef.current.targetProgress = nextTarget;
      ensureAnimating();
    };

    const handleThemeCheck = () => {
      if (dataRef.current.currentProgress > 0.004) {
        ensureAnimating();
      }
    };

    const themeObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(handleThemeCheck)
        : null;
    if (themeObserver) {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    }

    const onImgLoad = () => {
      buildSamplingData();
      updateTargetFromScroll();
    };

    if (img.complete && img.naturalWidth > 0) {
      buildSamplingData();
    } else {
      img.addEventListener('load', onImgLoad);
    }

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll);
    updateTargetFromScroll();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      img.removeEventListener('load', onImgLoad);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
      if (themeObserver) themeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="scroll-dust-wrapper">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={className}
        style={{ opacity: isDissolving ? 0 : 1 }}
      />
      <canvas
        ref={canvasRef}
        className="scroll-dust-canvas"
        aria-hidden="true"
        style={{ opacity: isDissolving ? 1 : 0 }}
      />
    </div>
  );
};

export default ScrollDustPortrait;
