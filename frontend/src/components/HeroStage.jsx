import { useEffect, useRef } from 'react';
import ScrollDustPortrait from './ScrollDustPortrait';

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uDark;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  vec2 lightCenterA = vec2(0.42 + uPointer.x * 0.14, 0.06 - uPointer.y * 0.12);
  vec2 lightCenterB = vec2(-0.38 - uPointer.x * 0.08, -0.22 + uPointer.y * 0.08);

  float waveA = sin(uTime * 0.35 + p.x * 2.1) * 0.06;
  float waveB = cos(uTime * 0.28 + p.y * 1.9) * 0.06;

  float dA = length(p - lightCenterA + vec2(waveA, waveB));
  float dB = length(p - lightCenterB - vec2(waveB, waveA));

  float glowA = smoothstep(1.15, 0.05, dA);
  float glowB = smoothstep(1.25, 0.1, dB);

  vec3 lightBase = vec3(0.914, 0.925, 0.953);
  vec3 lightWash = vec3(0.780, 0.800, 0.847);
  vec3 lightAccent = vec3(1.000, 0.753, 0.212);

  vec3 darkBase = vec3(0.063, 0.063, 0.063);
  vec3 darkWash = vec3(0.118, 0.122, 0.145);
  vec3 darkAccent = vec3(1.000, 0.753, 0.212);

  vec3 baseCol = mix(lightBase, darkBase, uDark);
  vec3 washCol = mix(lightWash, darkWash, uDark);
  vec3 accentCol = mix(lightAccent, darkAccent, uDark);

  vec3 col = mix(baseCol, washCol, glowB * 0.72);
  col = mix(col, accentCol, glowA * mix(0.26, 0.20, uDark));

  float grain = (hash(gl_FragCoord.xy + fract(uTime * 0.7) * 97.0) - 0.5) * 0.04;
  col = clamp(col + grain, 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`;

const compileShader = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const getReducedMotion = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const readIsDark = () => {
  if (typeof document === 'undefined') return false;
  return document.documentElement.getAttribute('data-theme') === 'dark';
};

const HeroStage = ({ children }) => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const backdropRef = useRef(null);
  const bgWordRef = useRef(null);
  const subjectRef = useRef(null);
  const rimRef = useRef(null);
  const portraitCardRef = useRef(null);

  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
    hasPointer: false,
  });
  const isDarkRef = useRef(readIsDark());

  useEffect(() => {
    const syncTheme = () => {
      isDarkRef.current = readIsDark();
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
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    let gl = null;
    let program = null;
    let buffer = null;
    let uTimeLoc = null;
    let uResLoc = null;
    let uPointerLoc = null;
    let uDarkLoc = null;

    try {
      gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
      if (gl) {
        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        if (vs && fs) {
          program = gl.createProgram();
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          gl.deleteShader(vs);
          gl.deleteShader(fs);

          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
              gl.STATIC_DRAW
            );
            const posLoc = gl.getAttribLocation(program, 'aPosition');
            gl.enableVertexAttribArray(posLoc);
            gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

            uTimeLoc = gl.getUniformLocation(program, 'uTime');
            uResLoc = gl.getUniformLocation(program, 'uResolution');
            uPointerLoc = gl.getUniformLocation(program, 'uPointer');
            uDarkLoc = gl.getUniformLocation(program, 'uDark');
          } else {
            gl.deleteProgram(program);
            program = null;
          }
        }
      }
    } catch {
      gl = null;
    }

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (gl) {
        gl.viewport(0, 0, w, h);
      }
    };

    resizeCanvas();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resizeCanvas);
      ro.observe(canvas);
    }

    const handlePointerMove = (e) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerRef.current.targetX = Math.max(-1, Math.min(1, nx));
      pointerRef.current.targetY = Math.max(-1, Math.min(1, ny));
      pointerRef.current.hasPointer = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.hasPointer = false;
    };

    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let lastNow = performance.now();
    const startTime = lastNow;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const elapsed = (now - startTime) / 1000;
      const reduced = getReducedMotion();

      const ptr = pointerRef.current;
      if (reduced) {
        ptr.x = 0;
        ptr.y = 0;
      } else {
        const autoX = Math.sin(elapsed * 0.95) * 0.55;
        const autoY = Math.sin(elapsed * 1.9) * 0.32;
        const destX = ptr.hasPointer ? ptr.targetX : autoX;
        const destY = ptr.hasPointer ? ptr.targetY : autoY;
        const lerp = 1 - Math.exp(-5.5 * dt);
        ptr.x += (destX - ptr.x) * lerp;
        ptr.y += (destY - ptr.y) * lerp;
      }

      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(${(-ptr.x * 12).toFixed(2)}px, ${(
          -ptr.y * 10
        ).toFixed(2)}px, 0)`;
      }

      if (bgWordRef.current) {
        bgWordRef.current.style.opacity = String(isDarkRef.current ? 0.12 : 0.09);
        bgWordRef.current.style.transform = `translate3d(${(-ptr.x * 8).toFixed(2)}px, ${(
          -ptr.y * 6
        ).toFixed(2)}px, 0)`;
      }

      if (subjectRef.current) {
        const scale = 1.12;
        const tx = ptr.x * 16;
        const ty = ptr.y * 12;
        const rotY = ptr.x * 7.5;
        const rotX = -ptr.y * 6.5;
        subjectRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 18px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
          2
        )}deg) scale(${scale})`;
      }

      if (rimRef.current) {
        rimRef.current.style.transform = `translate3d(${(-ptr.x * 18).toFixed(2)}px, ${(
          -ptr.y * 14
        ).toFixed(2)}px, 0)`;
      }

      if (portraitCardRef.current) {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const isMobile = window.innerWidth <= 960;
        const start = isMobile ? 120 : 16;
        const fadeSpan = isMobile ? 420 : 260;
        const scrollFade = Math.max(0, 1 - Math.max(0, scrollY - start) / fadeSpan);
        portraitCardRef.current.style.opacity = String(scrollFade);
      }

      if (gl && program) {
        gl.useProgram(program);
        gl.uniform1f(uTimeLoc, reduced ? 0 : elapsed);
        gl.uniform2f(uResLoc, canvas.width, canvas.height);
        gl.uniform2f(uPointerLoc, ptr.x, ptr.y);
        gl.uniform1f(uDarkLoc, isDarkRef.current ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      if (gl) {
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-section">
      <div ref={backdropRef} className="hero-backdrop-layer" aria-hidden="true">
        <canvas ref={canvasRef} className="hero-grain-canvas" />
      </div>

      <div ref={bgWordRef} className="hero-bg-word" aria-hidden="true">
        FIRAOL
      </div>

      <div className="hero-content">{children}</div>

      <div className="hero-stage-col">
        <div className="hero-portrait-frame">
          <div ref={portraitCardRef} className="hero-portrait-backdrop-card" aria-hidden="true">
            <div ref={rimRef} className="hero-portrait-rim" />
          </div>
          <div ref={subjectRef} className="hero-subject-plane">
            <ScrollDustPortrait
              src="/firaol-cutout.png"
              alt="Firaol Bayisa"
              className="hero-portrait-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroStage;
