/**
 * TKIET SGPA Calculator - Realistic 3D Solar System
 * Features:
 * 1. Sun placed at the true center (0, 0, 0) with radiating omni-directional sunlight.
 * 2. 8 realistic planets (Mercury, Venus, Earth with Moon, Mars, Jupiter, Saturn with rings, Uranus, Neptune)
 *    revolving in concentric orbits around the central Sun.
 * 3. Photorealistic procedural 2D canvas planetary surface textures (craters, oceans, continents,
 *    cloud systems, polar ice caps, gas belts, Great Red Spot, rings with Cassini Division).
 * 4. Day/night terminator shading: each planet is illuminated on the side facing the Sun
 *    and realistically shadowed on the opposite side.
 * 5. Clean cursor: NO cursor highlight or stardust particles, with subtle cinematic camera parallax.
 * 6. Responsive layout-framing with touch controls & optional MediaPipe hand tracking.
 */

(function () {
  'use strict';

  // Config & State
  let scene, camera, renderer, animationFrameId;
  let planets = [];
  let sunMesh, sunGlow, sunLight;
  let starField;
  let isTabActive = true;
  let isMobile = false;

  // Camera & Interaction parameters
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const cameraBasePos = { x: 0, y: 32, z: 92 };
  let cameraZoomFactor = 1.0;
  let targetZoomFactor = 1.0;

  // MediaPipe Hand Tracking State
  let handTrackingActive = false;
  let mediaPipeHandsInstance = null;
  let mediaPipeCameraInstance = null;

  // Realistic Procedural Texture Generator (High Resolution: 1024x512)
  function createPlanetTexture(type) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    if (type === 'sun') {
      // Dynamic incandescent solar core
      const grad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.2, '#fff4b8');
      grad.addColorStop(0.5, '#ff9900');
      grad.addColorStop(0.8, '#e64a00');
      grad.addColorStop(1, '#991100');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Granulation & solar convective cells
      for (let i = 0; i < 900; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 16 + 4;
        ctx.fillStyle = `rgba(255, 235, 140, ${Math.random() * 0.35})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sunspots with umbra & penumbra
      for (let i = 0; i < 18; i++) {
        const sx = Math.random() * w;
        const sy = (0.25 + Math.random() * 0.5) * h;
        const sr = Math.random() * 14 + 5;
        // Penumbra
        ctx.fillStyle = 'rgba(180, 50, 10, 0.7)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
        // Umbra
        ctx.fillStyle = 'rgba(60, 10, 5, 0.9)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'mercury') {
      // Rocky, heavily cratered gray-brown silicate surface
      ctx.fillStyle = '#837e78';
      ctx.fillRect(0, 0, w, h);

      // Basaltic lowlands & crater rays
      for (let i = 0; i < 700; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 14 + 2;
        const isDark = Math.random() > 0.4;
        ctx.fillStyle = isDark
          ? `rgba(45, 42, 38, ${Math.random() * 0.45})`
          : `rgba(195, 190, 182, ${Math.random() * 0.45})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'venus') {
      // Dense, swirling opaque sulfuric acid atmosphere
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#f2dfb8');
      grad.addColorStop(0.3, '#deb87b');
      grad.addColorStop(0.7, '#cfa05d');
      grad.addColorStop(1, '#f7e7ca');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Atmospheric cloud sweeps
      for (let i = 0; i < 50; i++) {
        ctx.fillStyle = `rgba(255, 245, 220, ${0.08 + Math.random() * 0.12})`;
        ctx.beginPath();
        ctx.ellipse(Math.random() * w, (i / 50) * h, Math.random() * 140 + 60, Math.random() * 18 + 4, 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'earth') {
      // Deep blue ocean bathymetry
      const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
      oceanGrad.addColorStop(0, '#0a2244');
      oceanGrad.addColorStop(0.5, '#133a68');
      oceanGrad.addColorStop(1, '#0a2244');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, w, h);

      // Realistic continents (Eurasia, Americas, Africa, Australia)
      ctx.fillStyle = '#2e6b48'; // Vegetation green
      for (let i = 0; i < 70; i++) {
        const cx = Math.random() * w;
        const cy = 0.2 * h + Math.random() * (0.6 * h);
        const rx = Math.random() * 70 + 25;
        const ry = Math.random() * 45 + 15;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();

        // Arid / desert inland tones
        ctx.fillStyle = 'rgba(165, 120, 65, 0.4)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * 0.6, ry * 0.6, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2e6b48';
      }

      // Swirling white weather cloud patterns
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      for (let i = 0; i < 45; i++) {
        ctx.beginPath();
        ctx.ellipse(Math.random() * w, Math.random() * h, Math.random() * 85 + 25, Math.random() * 24 + 8, Math.random() * 0.4 - 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Polar ice caps
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fillRect(0, 0, w, 28);
      ctx.fillRect(0, h - 28, w, 28);
    } else if (type === 'moon') {
      ctx.fillStyle = '#8f8f8f';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(40, 40, 40, 0.4)';
      for (let i = 0; i < 60; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 25 + 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'mars') {
      // Reddish-orange iron oxide desert
      ctx.fillStyle = '#c1441e';
      ctx.fillRect(0, 0, w, h);

      // Dark volcanic basalt regions (Syrtis Major)
      for (let i = 0; i < 350; i++) {
        ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '100, 30, 15' : '180, 85, 45'}, 0.38)`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 28 + 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Brilliant white polar caps
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, 18);
      ctx.fillRect(0, h - 18, w, 18);
    } else if (type === 'jupiter') {
      // Grand gas giant bands
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#caa278');
      grad.addColorStop(0.15, '#e0caa0');
      grad.addColorStop(0.3, '#9d5828');
      grad.addColorStop(0.45, '#e5d1b5');
      grad.addColorStop(0.6, '#b86b36');
      grad.addColorStop(0.75, '#e0caa0');
      grad.addColorStop(0.9, '#8c4820');
      grad.addColorStop(1, '#caa278');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Atmospheric wavy turbulence
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = `rgba(${i % 2 === 0 ? '145, 65, 25' : '245, 225, 195'}, 0.28)`;
        ctx.fillRect(0, (i / 60) * h + Math.sin(i * 0.4) * 4, w, 6);
      }

      // The Great Red Spot with inner swirl
      ctx.fillStyle = '#a82c16';
      ctx.beginPath();
      ctx.ellipse(w * 0.62, h * 0.65, 42, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d45439';
      ctx.beginPath();
      ctx.ellipse(w * 0.62, h * 0.65, 24, 13, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'saturn') {
      // Butterscotch & golden haze atmosphere
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#e5cca0');
      grad.addColorStop(0.25, '#d6b884');
      grad.addColorStop(0.5, '#c7a36c');
      grad.addColorStop(0.75, '#dbc092');
      grad.addColorStop(1, '#e5cca0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 35; i++) {
        ctx.fillStyle = 'rgba(255, 245, 215, 0.2)';
        ctx.fillRect(0, (i / 35) * h, w, 7);
      }
    } else if (type === 'uranus') {
      // Pale cyan-aquamarine methane atmosphere
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#7ce8eb');
      grad.addColorStop(0.5, '#4bbac2');
      grad.addColorStop(1, '#7ce8eb');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      for (let i = 0; i < 20; i++) {
        ctx.fillRect(0, (i / 20) * h, w, 8);
      }
    } else if (type === 'neptune') {
      // Deep azure-blue ice giant with white cirrus streaks
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#2954a8');
      grad.addColorStop(0.5, '#1b3b75');
      grad.addColorStop(1, '#2954a8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // High altitude white cirrus cloud bands
      ctx.fillStyle = 'rgba(180, 220, 255, 0.35)';
      for (let i = 0; i < 15; i++) {
        ctx.fillRect(0, (i / 15) * h, w, 5);
      }

      // Dark spot storm
      ctx.fillStyle = '#102248';
      ctx.beginPath();
      ctx.ellipse(w * 0.45, h * 0.55, 28, 14, -0.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'saturn_ring') {
      // Concentric rings with Cassini Division
      const ringCanvas = document.createElement('canvas');
      ringCanvas.width = 1024;
      ringCanvas.height = 64;
      const rCtx = ringCanvas.getContext('2d');
      const rGrad = rCtx.createLinearGradient(0, 0, 1024, 0);
      rGrad.addColorStop(0, 'rgba(0,0,0,0)');
      rGrad.addColorStop(0.12, 'rgba(190, 160, 120, 0.4)');
      rGrad.addColorStop(0.35, 'rgba(235, 210, 175, 0.85)');
      rGrad.addColorStop(0.62, 'rgba(185, 150, 110, 0.75)');
      rGrad.addColorStop(0.70, 'rgba(0, 0, 0, 0)'); // Cassini division gap
      rGrad.addColorStop(0.74, 'rgba(215, 185, 145, 0.7)');
      rGrad.addColorStop(0.96, 'rgba(170, 140, 100, 0.4)');
      rGrad.addColorStop(1, 'rgba(0,0,0,0)');
      rCtx.fillStyle = rGrad;
      rCtx.fillRect(0, 0, 1024, 64);
      return new THREE.CanvasTexture(ringCanvas);
    }

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  // Initialize Three.js Scene
  function initSolarSystem() {
    if (typeof THREE === 'undefined') {
      setTimeout(initSolarSystem, 200);
      return;
    }

    const canvas = document.getElementById('solarCanvas');
    if (!canvas) return;

    isMobile = window.innerWidth < 768;

    // 1. Scene & Camera
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(cameraBasePos.x, cameraBasePos.y, cameraBasePos.z);
    camera.lookAt(0, 0, 0);

    // 2. WebGL Renderer
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));

    // 3. Central Sunlight & Ambient Starlight
    // Soft deep cosmic ambient starlight (night-side illumination)
    const ambientLight = new THREE.AmbientLight(0x0c1527, 0.9);
    scene.add(ambientLight);

    // Brilliant central Sunlight radiating outward from (0, 0, 0)
    sunLight = new THREE.PointLight(0xfffaee, 4.2, 500, 0.4);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // 4. Construct Central Sun & Concentric Planetary System
    buildCentralSun();
    buildConcentricPlanets();
    buildStarfield();

    // 5. Interaction Setup
    setupInteractions();

    // 6. Start Loop
    animate();
  }

  // 1. Build the radiant Sun placed at the TRUE CENTER (0, 0, 0)
  function buildCentralSun() {
    const sunRadius = isMobile ? 4.8 : 6.2;
    const sunGeo = new THREE.SphereGeometry(sunRadius, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({
      map: createPlanetTexture('sun'),
      color: 0xfff0b3
    });
    sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.set(0, 0, 0);
    scene.add(sunMesh);

    // Radiant Corona Flare Layer
    const coronaGeo = new THREE.SphereGeometry(sunRadius * 1.35, 24, 24);
    const coronaMat = new THREE.MeshBasicMaterial({
      color: 0xff9900,
      transparent: true,
      opacity: 0.22,
      side: THREE.BackSide
    });
    sunGlow = new THREE.Mesh(coronaGeo, coronaMat);
    sunGlow.position.set(0, 0, 0);
    scene.add(sunGlow);
  }

  // 2. Build 8 Realistic Planets revolving in concentric orbits around the central Sun
  function buildConcentricPlanets() {
    planets = [];

    // Concentric orbit specifications centered at (0, 0, 0):
    // Speeds follow Keplerian proportion (closer planets revolve faster)
    const specs = [
      { name: 'Mercury', type: 'mercury', r: 0.75, a: 15, b: 13.5, speed: 0.026, tilt: 0.12, angle: 0.4 },
      { name: 'Venus',   type: 'venus',   r: 1.15, a: 22, b: 20,   speed: 0.019, tilt: -0.09, angle: 1.9 },
      { name: 'Earth',   type: 'earth',   r: 1.35, a: 31, b: 28,   speed: 0.014, tilt: 0.06, angle: 3.4, hasMoon: true },
      { name: 'Mars',    type: 'mars',    r: 0.95, a: 40, b: 36,   speed: 0.011, tilt: 0.15, angle: 4.8 },
      { name: 'Jupiter', type: 'jupiter', r: 3.2,  a: 52, b: 46,   speed: 0.007, tilt: -0.11, angle: 1.2 },
      { name: 'Saturn',  type: 'saturn',  r: 2.6,  a: 66, b: 58,   speed: 0.005, tilt: 0.18, angle: 2.7, hasRing: true },
      { name: 'Uranus',  type: 'uranus',  r: 1.8,  a: 79, b: 70,   speed: 0.0035, tilt: -0.22, angle: 4.1 },
      { name: 'Neptune', type: 'neptune', r: 1.7,  a: 92, b: 81,   speed: 0.0025, tilt: 0.16, angle: 5.6 }
    ];

    specs.forEach(spec => {
      const segs = isMobile ? 20 : 36;
      const geo = new THREE.SphereGeometry(spec.r * (isMobile ? 0.78 : 1.0), segs, segs);
      const mat = new THREE.MeshStandardMaterial({
        map: createPlanetTexture(spec.type),
        roughness: 0.75,
        metalness: 0.08
      });

      const mesh = new THREE.Mesh(geo, mat);

      // Saturn Ring System
      let ringMesh = null;
      if (spec.hasRing) {
        const ringGeo = new THREE.RingGeometry(spec.r * 1.45, spec.r * 2.6, 64);
        const ringMat = new THREE.MeshBasicMaterial({
          map: createPlanetTexture('saturn_ring'),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.88
        });
        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.3;
        ringMesh.rotation.y = 0.18;
        mesh.add(ringMesh);
      }

      // Earth's Orbiting Moon
      let moonMesh = null;
      if (spec.hasMoon) {
        const moonGeo = new THREE.SphereGeometry(0.32, 16, 16);
        const moonMat = new THREE.MeshStandardMaterial({
          map: createPlanetTexture('moon'),
          roughness: 0.85
        });
        moonMesh = new THREE.Mesh(moonGeo, moonMat);
        moonMesh.position.set(2.6, 0.4, 0);
        mesh.add(moonMesh);
      }

      // Concentric Orbit Path Ring centered at (0, 0, 0)
      const orbitCurve = new THREE.EllipseCurve(0, 0, spec.a, spec.b, 0, 2 * Math.PI, false, 0);
      const points = orbitCurve.getPoints(isMobile ? 64 : 100);
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(
        points.map(pt => new THREE.Vector3(pt.x, 0, pt.y))
      );
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0x00f2ff,
        transparent: true,
        opacity: isMobile ? 0.07 : 0.12
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      orbitLine.rotation.x = Math.PI / 2 + spec.tilt;
      scene.add(orbitLine);

      scene.add(mesh);

      planets.push({
        spec,
        mesh,
        angle: spec.angle,
        orbitLine,
        moonMesh
      });
    });
  }

  // 3. Deep-Space Starfield
  function buildStarfield() {
    const starCount = isMobile ? 500 : 1300;
    const starGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 360;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 240;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 260 - 30;

      const c = Math.random();
      if (c > 0.7) {
        colors[i * 3] = 0.0; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 1.0; // Cyan
      } else if (c > 0.4) {
        colors[i * 3] = 0.65; colors[i * 3 + 1] = 0.8; colors[i * 3 + 2] = 1.0; // Soft azure
      } else if (c > 0.2) {
        colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.9; colors[i * 3 + 2] = 0.65; // Warm gold
      } else {
        colors[i * 3] = 0.95; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 1.0; // Pure white
      }
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: isMobile ? 1.2 : 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);
  }

  // 4. Clean Cursor & Subtle Perspective Interaction (NO cursor point highlight)
  function setupInteractions() {
    // Subtle desktop parallax without any highlighted cursor or trail
    window.addEventListener('mousemove', (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Mobile touch interaction
    let touchStartX = 0;
    let touchStartY = 0;
    let initialPinchDist = null;

    window.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        const normX = (touchStartX / window.innerWidth) * 2 - 1;
        const normY = -(touchStartY / window.innerHeight) * 2 + 1;
        mouse.targetX = normX * 0.5;
        mouse.targetY = normY * 0.5;
      } else if (e.touches.length === 2) {
        initialPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1) {
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        mouse.targetX += (dx / window.innerWidth) * 0.35;
        mouse.targetY -= (dy / window.innerHeight) * 0.35;
        mouse.targetX = Math.max(-1, Math.min(1, mouse.targetX));
        mouse.targetY = Math.max(-1, Math.min(1, mouse.targetY));
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      } else if (e.touches.length === 2 && initialPinchDist) {
        const currentDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const ratio = currentDist / initialPinchDist;
        if (ratio > 1.05) targetZoomFactor = Math.max(0.75, targetZoomFactor - 0.02);
        else if (ratio < 0.95) targetZoomFactor = Math.min(1.4, targetZoomFactor + 0.02);
        initialPinchDist = currentDist;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      initialPinchDist = null;
    });

    // Tab Inactivity GPU Pausing
    document.addEventListener('visibilitychange', () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        lastTime = performance.now();
        animate();
      } else {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      }
    });

    window.addEventListener('resize', onWindowResize);
  }

  function onWindowResize() {
    if (!camera || !renderer) return;
    isMobile = window.innerWidth < 768;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
  }

  // 5. Animation Loop
  let lastTime = performance.now();
  function animate(now = performance.now()) {
    if (!isTabActive) return;

    animationFrameId = requestAnimationFrame(animate);

    const delta = (now - lastTime) * 0.001;
    lastTime = now;

    // Smooth subtle camera tilt (observatory viewpoint)
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    cameraZoomFactor += (targetZoomFactor - cameraZoomFactor) * 0.08;

    // Camera framed on the central Sun at (0, 0, 0)
    camera.position.x = cameraBasePos.x + (mouse.x * (isMobile ? 3 : 7));
    camera.position.y = cameraBasePos.y + (mouse.y * (isMobile ? 2.5 : 5));
    camera.position.z = cameraBasePos.z * cameraZoomFactor;
    camera.lookAt(0, 0, 0);

    // Sun Subtle Rotation & Atmospheric Pulse at (0, 0, 0)
    if (sunMesh) {
      sunMesh.rotation.y += 0.0018;
    }
    if (sunGlow) {
      const pulse = 1.0 + Math.sin(now * 0.0018) * 0.04;
      sunGlow.scale.set(pulse, pulse, pulse);
    }

    // Planets Revolution around the Central Sun (0, 0, 0)
    planets.forEach((p) => {
      p.angle += p.spec.speed * 0.65;

      // Concentric orbital coordinates centered at (0, 0, 0)
      const x = Math.cos(p.angle) * p.spec.a;
      const z = Math.sin(p.angle) * p.spec.b;
      const y = Math.sin(p.angle + p.spec.tilt) * (p.spec.b * 0.12);

      p.mesh.position.set(x, y, z);
      p.mesh.rotation.y += 0.012;

      // Moon revolution around Earth
      if (p.moonMesh) {
        const moonAngle = now * 0.003;
        p.moonMesh.position.set(
          Math.cos(moonAngle) * 2.6,
          Math.sin(moonAngle) * 0.5,
          Math.sin(moonAngle) * 2.6
        );
      }
    });

    // Starfield gentle rotation
    if (starField) {
      starField.rotation.y += 0.00015;
    }

    renderer.render(scene, camera);
  }

  // 6. Optional MediaPipe Hand Tracking (Camera Perspective Steering only, no cursor highlight)
  function enableMediaPipeHandControl(callback) {
    if (handTrackingActive) {
      disableMediaPipeHandControl();
      if (callback) callback(false, 'Hand control disabled');
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (callback) callback(false, 'Camera access not supported on this device/browser.');
      return;
    }

    loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js', () => {
      loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js', () => {
        setupMediaPipeCamera(callback);
      }, () => {
        if (callback) callback(false, 'Unable to load MediaPipe Hands library.');
      });
    }, () => {
      if (callback) callback(false, 'Unable to load MediaPipe Camera library.');
    });
  }

  function setupMediaPipeCamera(callback) {
    try {
      const videoElement = document.createElement('video');
      videoElement.style.display = 'none';
      videoElement.autoplay = true;
      videoElement.playsInline = true;
      document.body.appendChild(videoElement);

      const hands = new window.Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 0,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });

      hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const landmarks = results.multiHandLandmarks[0];

          // Index finger controls subtle camera perspective
          const indexFinger = landmarks[8];
          mouse.targetX = (1 - indexFinger.x) * 2 - 1;
          mouse.targetY = -(indexFinger.y * 2 - 1);

          // Pinch gesture controls camera zoom
          const thumb = landmarks[4];
          const pinchDist = Math.hypot(indexFinger.x - thumb.x, indexFinger.y - thumb.y);
          if (pinchDist < 0.08) {
            targetZoomFactor = Math.min(1.35, targetZoomFactor + 0.015);
          } else if (pinchDist > 0.22) {
            targetZoomFactor = Math.max(0.75, targetZoomFactor - 0.015);
          }

          // Open palm tilts inclination
          const middleTip = landmarks[12];
          const wrist = landmarks[0];
          const handSpread = Math.hypot(middleTip.x - wrist.x, middleTip.y - wrist.y);
          if (handSpread > 0.45) {
            mouse.targetY += 0.2;
          }
        }
      });

      const cameraInstance = new window.Camera(videoElement, {
        onFrame: async () => {
          if (handTrackingActive && videoElement.videoWidth > 0) {
            await hands.send({ image: videoElement });
          }
        },
        width: 320,
        height: 240
      });

      cameraInstance.start().then(() => {
        handTrackingActive = true;
        mediaPipeHandsInstance = hands;
        mediaPipeCameraInstance = cameraInstance;
        if (callback) callback(true, 'Hand Control Active (Tilt perspective / Pinch to zoom)');
      }).catch((err) => {
        console.warn('Camera permission denied or unavailable:', err);
        handTrackingActive = false;
        if (videoElement.parentNode) videoElement.parentNode.removeChild(videoElement);
        if (callback) callback(false, 'Camera permission was denied. Touch controls remain active!');
      });
    } catch (e) {
      console.error('MediaPipe initialization error:', e);
      if (callback) callback(false, 'Hand tracking failed to initialize. Using touch fallback.');
    }
  }

  function disableMediaPipeHandControl() {
    handTrackingActive = false;
    if (mediaPipeCameraInstance && mediaPipeCameraInstance.stop) {
      try { mediaPipeCameraInstance.stop(); } catch (e) {}
    }
    targetZoomFactor = 1.0;
  }

  function loadScript(src, onSuccess, onError) {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (onSuccess) onSuccess();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.crossOrigin = 'anonymous';
    script.onload = onSuccess;
    script.onerror = onError;
    document.head.appendChild(script);
  }

  // Public Interface
  window.TKIET_SOLAR = {
    init: initSolarSystem,
    toggleHandControl: enableMediaPipeHandControl,
    isHandControlActive: () => handTrackingActive,
    setZoom: (z) => { targetZoomFactor = Math.max(0.7, Math.min(1.4, z)); }
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initSolarSystem);
  } else {
    initSolarSystem();
  }
})();
