/**
 * TKIET SGPA Calculator - Web Audio Synthesizer Engine
 * 100% self-contained audio synthesis using the standard Web Audio API.
 * Requires zero external audio files and works offline.
 */
const TKIET_AUDIO = (function () {
  'use strict';

  let audioCtx = null;
  let isMuted = (typeof localStorage !== 'undefined' && localStorage.getItem('TKIET_AUDIO_MUTED') === 'true');

  function getContext() {
    if (!audioCtx && typeof (window.AudioContext || window.webkitAudioContext) !== 'undefined') {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, type, duration, startTime, gainLevel = 0.15) {
    const ctx = getContext();
    if (!ctx || isMuted) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(gainLevel, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  function playSuspenseCountdown(durationMs, onComplete) {
    if (isMuted) {
      if (onComplete) setTimeout(onComplete, durationMs);
      return;
    }

    const ctx = getContext();
    if (!ctx) {
      if (onComplete) setTimeout(onComplete, durationMs);
      return;
    }

    const start = ctx.currentTime;
    const ticks = 8;
    const step = (durationMs / 1000) / ticks;

    for (let i = 0; i < ticks; i++) {
      const t = start + (i * step);
      const pitch = 220 + (i * 35); // Accelerating pitch
      playTone(pitch, 'triangle', 0.08, t, 0.18);

      // Low dramatic heartbeat pulse
      playTone(75 + (i * 10), 'sine', 0.15, t, 0.25);
    }

    if (onComplete) {
      setTimeout(onComplete, durationMs);
    }
  }

  function playVictoryFanfare() {
    if (isMuted) return;
    const ctx = getContext();
    if (!ctx) return;

    const start = ctx.currentTime + 0.05;
    // Triumphant fanfare arpeggio: C4, E4, G4, C5, E5, G5
    const notes = [
      { f: 261.63, d: 0.12, wait: 0.00 },
      { f: 329.63, d: 0.12, wait: 0.12 },
      { f: 392.00, d: 0.12, wait: 0.24 },
      { f: 523.25, d: 0.35, wait: 0.38 },
      { f: 659.25, d: 0.35, wait: 0.55 },
      { f: 783.99, d: 0.85, wait: 0.75 }
    ];

    notes.forEach(n => {
      playTone(n.f, 'triangle', n.d, start + n.wait, 0.22);
      playTone(n.f * 1.002, 'sine', n.d, start + n.wait, 0.15); // rich harmonic
    });
  }

  function playAverageSound() {
    if (isMuted) return;
    const ctx = getContext();
    if (!ctx) return;

    const start = ctx.currentTime + 0.05;
    // Pleasant reflective 3-tone chime: F4, A4, C5
    playTone(349.23, 'sine', 0.25, start, 0.20);
    playTone(440.00, 'sine', 0.28, start + 0.18, 0.20);
    playTone(523.25, 'triangle', 0.60, start + 0.36, 0.22);
  }

  function playSomberTone() {
    if (isMuted) return;
    const ctx = getContext();
    if (!ctx) return;

    const start = ctx.currentTime + 0.05;
    // Gentle encouraging low chord (D4 -> C#4 -> C4)
    playTone(293.66, 'sawtooth', 0.25, start, 0.12);
    playTone(277.18, 'sawtooth', 0.25, start + 0.22, 0.12);
    playTone(261.63, 'triangle', 0.70, start + 0.44, 0.18);
    playTone(130.81, 'sine', 0.80, start + 0.44, 0.25);
  }

  return {
    isMuted: () => isMuted,
    setMuted: (muted) => {
      isMuted = !!muted;
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('TKIET_AUDIO_MUTED', isMuted ? 'true' : 'false');
      }
    },
    playSuspenseCountdown,
    playVictoryFanfare,
    playAverageSound,
    playSomberTone,
    playClick: () => playTone(800, 'sine', 0.04, (getContext()?.currentTime || 0), 0.08),
    playPop: () => {
      const ctx = getContext();
      if (!ctx || isMuted) return;
      const t = ctx.currentTime;
      playTone(400, 'sine', 0.04, t, 0.12);
      playTone(880, 'triangle', 0.08, t + 0.04, 0.16);
    },
    triggerConfetti: () => {
      if (typeof document === 'undefined') return;
      const canvas = document.createElement('canvas');
      canvas.style.position = 'fixed';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '999999';
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);

      const colors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#fcd34d', '#692c2c'];
      const particles = [];
      const particleCount = 130;

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: window.innerWidth * (0.3 + Math.random() * 0.4),
          y: window.innerHeight * 0.4,
          vx: (Math.random() - 0.5) * 16,
          vy: -Math.random() * 14 - 4,
          size: Math.random() * 8 + 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 12,
          opacity: 1
        });
      }

      let animationFrame;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.38; // gravity
          p.vx *= 0.98; // drag
          p.rotation += p.rotationSpeed;
          if (elapsed > 1800) {
            p.opacity = Math.max(0, 1 - (elapsed - 1800) / 1200);
          }

          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        });

        if (elapsed < 3000) {
          animationFrame = requestAnimationFrame(update);
        } else {
          cancelAnimationFrame(animationFrame);
          if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }
      }

      animationFrame = requestAnimationFrame(update);
    }
  };
})();
