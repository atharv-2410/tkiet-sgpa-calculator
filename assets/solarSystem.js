/**
 * TKIET SGPA Calculator - Layout-Aware Interactive 3D Solar System
 * Built with Three.js (WebGL), responsive layout-framing, cursor celestial star,
 * stardust trail, touch controls, and optional MediaPipe hand tracking.
 */

(function () {
  'use strict';

  // Config & State
  let scene, camera, renderer, animationFrameId;
  let planets = [];
  let sunMesh, sunGlow;
  let starField, cosmicDust;
  let cursorStar, cursorStarLight, stardustTrail = [];
  let isTabActive = true;
  let isMobile = false;

  // Camera & Interaction parameters
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const cameraBasePos = { x: 0, y: 15, z: 75 };
  let cameraZoomFactor = 1.0;
  let targetZoomFactor = 1.0;

  // MediaPipe Hand Tracking State
  let handTrackingActive = false;
  let handCameraStream = null;
  let mediaPipeHandsInstance = null;
  let mediaPipeCameraInstance = null;

  // Procedural Texture Generator (100% self-contained, no external image assets required)
  function createPlanetTexture(type) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    if (type === 'sun') {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#fff5cc');
      grad.addColorStop(0.2, '#ffcc00');
      grad.addColorStop(0.6, '#ff6600');
      grad.addColorStop(1, '#cc2200');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Solar granules / flare noise
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 12 + 4;
        ctx.fillStyle = `rgba(255, 230, 120, ${Math.random() * 0.4})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'mercury') {
      ctx.fillStyle = '#8c8680';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 250; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 8 + 2;
        ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '50,48,45' : '170,165,160'}, ${Math.random() * 0.4})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'venus') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#e3bb7b');
      grad.addColorStop(0.3, '#d49b4b');
      grad.addColorStop(0.7, '#c68a3a');
      grad.addColorStop(1, '#e8caa4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 35; i++) {
        ctx.fillStyle = 'rgba(255, 240, 200, 0.12)';
        ctx.fillRect(0, (i / 35) * h, w, Math.random() * 12 + 2);
      }
    } else if (type === 'earth') {
      // Deep blue ocean
      ctx.fillStyle = '#143e6c';
      ctx.fillRect(0, 0, w, h);
      // Continents (greenish cyan & brown)
      ctx.fillStyle = '#2d6a4f';
      for (let i = 0; i < 40; i++) {
        const cx = Math.random() * w;
        const cy = Math.random() * h;
        const rx = Math.random() * 50 + 20;
        const ry = Math.random() * 30 + 10;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      // White cloud swirl bands
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      for (let i = 0; i < 25; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 45 + 15, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'mars') {
      ctx.fillStyle = '#b34728';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 150; i++) {
        ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '130,40,20' : '200,100,50'}, 0.3)`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 18 + 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Polar ice cap
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(0, 0, w, 14);
      ctx.fillRect(0, h - 14, w, 14);
    } else if (type === 'jupiter') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#c99065');
      grad.addColorStop(0.2, '#e3b586');
      grad.addColorStop(0.4, '#a66a3d');
      grad.addColorStop(0.6, '#d8a47f');
      grad.addColorStop(0.8, '#8c5228');
      grad.addColorStop(1, '#c99065');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Atmospheric turbulent bands
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(${i % 2 === 0 ? '160,80,30' : '245,210,170'}, 0.25)`;
        ctx.fillRect(0, (i / 40) * h + Math.sin(i) * 3, w, 5);
      }
      // Great Red Spot
      ctx.fillStyle = '#b33924';
      ctx.beginPath();
      ctx.ellipse(w * 0.65, h * 0.62, 32, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'saturn') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#e2c69b');
      grad.addColorStop(0.3, '#d4b27d');
      grad.addColorStop(0.7, '#c29b63');
      grad.addColorStop(1, '#e8cca3');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 20; i++) {
        ctx.fillStyle = 'rgba(255, 240, 210, 0.18)';
        ctx.fillRect(0, (i / 20) * h, w, 4);
      }
    } else if (type === 'uranus') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#6fe5e8');
      grad.addColorStop(0.5, '#4bbac2');
      grad.addColorStop(1, '#78eff0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      for (let i = 0; i < 15; i++) {
        ctx.fillRect(0, (i / 15) * h, w, 6);
      }
    } else if (type === 'neptune') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#274690');
      grad.addColorStop(0.5, '#1b3b6f');
      grad.addColorStop(1, '#21295c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(120, 180, 255, 0.2)';
      for (let i = 0; i < 18; i++) {
        ctx.fillRect(0, (i / 18) * h, w, 4);
      }
    } else if (type === 'saturn_ring') {
      const ringCanvas = document.createElement('canvas');
      ringCanvas.width = 512;
      ringCanvas.height = 64;
      const rCtx = ringCanvas.getContext('2d');
      const rGrad = rCtx.createLinearGradient(0, 0, 512, 0);
      rGrad.addColorStop(0, 'rgba(0,0,0,0)');
      rGrad.addColorStop(0.15, 'rgba(210,180,140,0.7)');
      rGrad.addColorStop(0.4, 'rgba(240,215,180,0.9)');
      rGrad.addColorStop(0.65, 'rgba(180,150,110,0.6)');
      rGrad.addColorStop(0.72, 'rgba(0,0,0,0)'); // Cassini division
      rGrad.addColorStop(0.78, 'rgba(200,175,135,0.7)');
      rGrad.addColorStop(1, 'rgba(0,0,0,0)');
      rCtx.fillStyle = rGrad;
      rCtx.fillRect(0, 0, 512, 64);
      return new THREE.CanvasTexture(ringCanvas);
    }

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  // Initialize Three.js Scene
  function initSolarSystem() {
    if (typeof THREE === 'undefined') {
      console.warn('Three.js not loaded. Retrying in 200ms...');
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

    // 2. Renderer
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));

    // 3. Ambient & Celestial Lights
    const ambientLight = new THREE.AmbientLight(0x0e172a, 1.2);
    scene.add(ambientLight);

    // Sunlight (radiating from top-right Sun position)
    const sunLight = new THREE.PointLight(0xfff5e6, 3.2, 350, 0.8);
    sunLight.position.set(38, 26, -30);
    scene.add(sunLight);

    // Subtle cyan rim fill light from the cosmic deep
    const cosmicRimLight = new THREE.DirectionalLight(0x00d4ff, 0.6);
    cosmicRimLight.position.set(-40, -10, 40);
    scene.add(cosmicRimLight);

    // 4. Construct Layout-Aware Solar System
    buildSun(sunLight.position);
    buildPlanets();
    buildStarfield();
    buildCursorStar();

    // 5. Event Listeners
    setupInteractions();

    // 6. Start Loop
    animate();
  }

  // Build the radiant Sun in the upper-right cosmic corner
  function buildSun(pos) {
    const sunGeo = new THREE.SphereGeometry(isMobile ? 5.5 : 7.0, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({
      map: createPlanetTexture('sun'),
      color: 0xffe099
    });
    sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.copy(pos);
    scene.add(sunMesh);

    // Glowing Corona Layer
    const coronaGeo = new THREE.SphereGeometry(isMobile ? 7.2 : 9.0, 24, 24);
    const coronaMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide
    });
    sunGlow = new THREE.Mesh(coronaGeo, coronaMat);
    sunGlow.position.copy(pos);
    scene.add(sunGlow);
  }

  // Build 8 Planets framed specifically around the outer margins of the calculator layout
  function buildPlanets() {
    planets = [];

    // Layout-aware orbit configs:
    // Orbits are arranged with wide radii, tilted angles and speeds so they traverse
    // the left, top, right and deep horizon flanks without cluttering the center.
    const planetSpecs = [
      { name: 'Mercury', type: 'mercury', r: 0.7, a: 16, b: 12, speed: 0.024, tilt: 0.14, color: '#8c8680', angle: 0.8 },
      { name: 'Venus',   type: 'venus',   r: 1.1, a: 22, b: 17, speed: 0.018, tilt: -0.12, color: '#d49b4b', angle: 2.1 },
      { name: 'Earth',   type: 'earth',   r: 1.3, a: 29, b: 22, speed: 0.014, tilt: 0.08, color: '#2d6a4f', angle: 3.6, hasMoon: true },
      { name: 'Mars',    type: 'mars',    r: 0.9, a: 36, b: 27, speed: 0.011, tilt: 0.18, color: '#b34728', angle: 4.9 },
      { name: 'Jupiter', type: 'jupiter', r: 3.2, a: 46, b: 34, speed: 0.007, tilt: -0.15, color: '#c99065', angle: 1.4 },
      { name: 'Saturn',  type: 'saturn',  r: 2.5, a: 57, b: 41, speed: 0.005, tilt: 0.22, color: '#e2c69b', angle: 2.9, hasRing: true },
      { name: 'Uranus',  type: 'uranus',  r: 1.7, a: 68, b: 49, speed: 0.0035, tilt: -0.28, color: '#4bbac2', angle: 4.2 },
      { name: 'Neptune', type: 'neptune', r: 1.6, a: 78, b: 56, speed: 0.0025, tilt: 0.19, color: '#274690', angle: 5.7 }
    ];

    planetSpecs.forEach(spec => {
      const segs = isMobile ? 18 : 32;
      const geo = new THREE.SphereGeometry(spec.r * (isMobile ? 0.75 : 1.0), segs, segs);
      const mat = new THREE.MeshStandardMaterial({
        map: createPlanetTexture(spec.type),
        roughness: 0.8,
        metalness: 0.1
      });

      const mesh = new THREE.Mesh(geo, mat);

      // Saturn Rings
      let ringMesh = null;
      if (spec.hasRing) {
        const ringGeo = new THREE.RingGeometry(spec.r * 1.4, spec.r * 2.5, 48);
        const ringMat = new THREE.MeshBasicMaterial({
          map: createPlanetTexture('saturn_ring'),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85
        });
        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.3;
        ringMesh.rotation.y = 0.2;
        mesh.add(ringMesh);
      }

      // Earth Moon
      let moonMesh = null;
      if (spec.hasMoon) {
        const moonGeo = new THREE.SphereGeometry(0.3, 14, 14);
        const moonMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.9 });
        moonMesh = new THREE.Mesh(moonGeo, moonMat);
        moonMesh.position.set(2.4, 0.4, 0);
        mesh.add(moonMesh);
      }

      // Subtle Orbital Path Ring
      const orbitCurve = new THREE.EllipseCurve(
        0, 0,
        spec.a, spec.b,
        0, 2 * Math.PI,
        false,
        0
      );
      const points = orbitCurve.getPoints(isMobile ? 48 : 80);
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(
        points.map(p => new THREE.Vector3(p.x, 0, p.y))
      );
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0x00f2ff,
        transparent: true,
        opacity: isMobile ? 0.06 : 0.11
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      orbitLine.rotation.x = 0.35 + spec.tilt;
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

  // Starfield & Cosmic Dust Particles
  function buildStarfield() {
    const starCount = isMobile ? 450 : 1200;
    const starGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      // Wide distribution surrounding the screen
      positions[i * 3] = (Math.random() - 0.5) * 320;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 220;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 240 - 40;

      // Celestial color mix: warm golden, azure blue, cyan, crisp white
      const colorType = Math.random();
      if (colorType > 0.7) {
        colors[i * 3] = 0.0; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 1.0; // Cyan
      } else if (colorType > 0.4) {
        colors[i * 3] = 0.6; colors[i * 3 + 1] = 0.75; colors[i * 3 + 2] = 1.0; // Soft Blue
      } else if (colorType > 0.2) {
        colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.88; colors[i * 3 + 2] = 0.6; // Warm gold
      } else {
        colors[i * 3] = 0.95; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 1.0; // White
      }
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: isMobile ? 1.2 : 1.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);
  }

  // Celestial Glowing Star following Cursor with Particle Wake
  function buildCursorStar() {
    const starGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const starMat = new THREE.MeshBasicMaterial({
      color: 0x00f2ff,
      transparent: true,
      opacity: 0.9
    });
    cursorStar = new THREE.Mesh(starGeo, starMat);
    cursorStar.position.set(0, 0, 30);
    scene.add(cursorStar);

    cursorStarLight = new THREE.PointLight(0x00f2ff, 1.4, 25);
    cursorStarLight.position.set(0, 0, 30);
    scene.add(cursorStarLight);

    // Stardust Trail Particles
    const trailCount = 35;
    for (let i = 0; i < trailCount; i++) {
      const pGeo = new THREE.SphereGeometry(Math.random() * 0.12 + 0.04, 8, 8);
      const pMat = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0x00f2ff : 0xd9ad68,
        transparent: true,
        opacity: 0
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      pMesh.visible = false;
      scene.add(pMesh);
      stardustTrail.push({
        mesh: pMesh,
        x: 0,
        y: 0,
        z: 30,
        life: 0,
        maxLife: 28 + Math.floor(Math.random() * 20),
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08
      });
    }
  }

  let trailIdx = 0;
  function emitStardust(x, y, z) {
    const p = stardustTrail[trailIdx % stardustTrail.length];
    p.mesh.position.set(x, y, z);
    p.x = x;
    p.y = y;
    p.z = z;
    p.life = p.maxLife;
    p.mesh.visible = true;
    trailIdx++;
  }

  // Event & Interaction Handlers
  function setupInteractions() {
    // 1. Mouse Tracking for Desktop Parallax & Cursor Star
    window.addEventListener('mousemove', (e) => {
      // Normalize coords to [-1, 1]
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;

      // Project cursor into 3D space near camera plane
      if (cursorStar && camera) {
        const vector = new THREE.Vector3(mouse.targetX * 0.88, mouse.targetY * 0.88, 0.5);
        vector.unproject(camera);
        const dir = vector.sub(camera.position).normalize();
        const distance = 45;
        const pos = camera.position.clone().add(dir.multiplyScalar(distance));
        cursorStar.position.lerp(pos, 0.35);
        if (cursorStarLight) cursorStarLight.position.copy(cursorStar.position);
        emitStardust(cursorStar.position.x, cursorStar.position.y, cursorStar.position.z);
      }
    });

    // 2. Touch Interaction Fallback for Mobile
    let touchStartX = 0;
    let touchStartY = 0;
    let initialPinchDist = null;

    window.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        const normX = (touchStartX / window.innerWidth) * 2 - 1;
        const normY = -(touchStartY / window.innerHeight) * 2 + 1;
        mouse.targetX = normX * 0.6;
        mouse.targetY = normY * 0.6;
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
        mouse.targetX += (dx / window.innerWidth) * 0.4;
        mouse.targetY -= (dy / window.innerHeight) * 0.4;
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

    // 3. Tab Inactivity Optimization (Pause loop to eliminate GPU load when backgrounded)
    document.addEventListener('visibilitychange', () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        lastTime = performance.now();
        animate();
      } else {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      }
    });

    // 4. Responsive Resize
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

  // Animation Loop
  let lastTime = performance.now();
  function animate(now = performance.now()) {
    if (!isTabActive) return;

    animationFrameId = requestAnimationFrame(animate);

    const delta = (now - lastTime) * 0.001;
    lastTime = now;

    // Smooth Mouse / Tilt Lerp
    mouse.x += (mouse.targetX - mouse.x) * 0.06;
    mouse.y += (mouse.targetY - mouse.y) * 0.06;

    // Smooth Zoom Lerp
    cameraZoomFactor += (targetZoomFactor - cameraZoomFactor) * 0.08;

    // Camera Framing (Subtle, non-distracting observatory view)
    camera.position.x = cameraBasePos.x + (mouse.x * (isMobile ? 4 : 8));
    camera.position.y = cameraBasePos.y + (mouse.y * (isMobile ? 3 : 6));
    camera.position.z = cameraBasePos.z * cameraZoomFactor;
    camera.lookAt(0, 0, 0);

    // Sun Subtle Rotation & Glow Pulse
    if (sunMesh) {
      sunMesh.rotation.y += 0.002;
    }
    if (sunGlow) {
      const pulse = 1.0 + Math.sin(now * 0.002) * 0.05;
      sunGlow.scale.set(pulse, pulse, pulse);
    }

    // Planetary Orbital Evolution
    planets.forEach((p) => {
      p.angle += p.spec.speed * 0.8;

      // Position in layout-aware tilted ellipse
      const x = Math.cos(p.angle) * p.spec.a;
      const z = Math.sin(p.angle) * p.spec.b;
      const y = Math.sin(p.angle + p.spec.tilt) * (p.spec.b * 0.35);

      p.mesh.position.set(x, y, z);
      p.mesh.rotation.y += 0.015;

      // Moon rotation around Earth
      if (p.moonMesh) {
        const moonAngle = now * 0.003;
        p.moonMesh.position.set(
          Math.cos(moonAngle) * 2.5,
          Math.sin(moonAngle) * 0.6,
          Math.sin(moonAngle) * 2.5
        );
      }
    });

    // Twinkling Starfield Rotation
    if (starField) {
      starField.rotation.y += 0.0002;
      starField.rotation.x += 0.0001;
    }

    // Update Stardust Trail
    stardustTrail.forEach((p) => {
      if (p.life > 0) {
        p.life--;
        p.x += p.vx;
        p.y += p.vy;
        p.mesh.position.set(p.x, p.y, p.z);
        p.mesh.material.opacity = Math.max(0, p.life / p.maxLife) * 0.8;
      } else {
        p.mesh.visible = false;
      }
    });

    renderer.render(scene, camera);
  }

  // ==========================================
  // Optional MediaPipe Hand Tracking Controls
  // ==========================================
  function enableMediaPipeHandControl(callback) {
    if (handTrackingActive) {
      disableMediaPipeHandControl();
      if (callback) callback(false, 'Hand control disabled');
      return;
    }

    // Check if browser supports camera
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (callback) callback(false, 'Camera access not supported on this device/browser.');
      return;
    }

    // Dynamically load MediaPipe Hands SDK on-demand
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
        modelComplexity: 0, // Lite model for performance
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });

      hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const landmarks = results.multiHandLandmarks[0];

          // 1. Index Fingertip (Landmark 8) controls cursor star
          const indexFinger = landmarks[8];
          mouse.targetX = (1 - indexFinger.x) * 2 - 1; // Mirrored
          mouse.targetY = -(indexFinger.y * 2 - 1);

          // 2. Pinch Gesture (Distance between Thumb 4 and Index 8) controls zoom
          const thumb = landmarks[4];
          const pinchDist = Math.hypot(indexFinger.x - thumb.x, indexFinger.y - thumb.y);
          if (pinchDist < 0.08) {
            targetZoomFactor = Math.min(1.35, targetZoomFactor + 0.015); // Zoom out
          } else if (pinchDist > 0.22) {
            targetZoomFactor = Math.max(0.75, targetZoomFactor - 0.015); // Zoom in
          }

          // 3. Open Palm vs Closed Fist perspective steering
          const middleTip = landmarks[12];
          const wrist = landmarks[0];
          const handSpread = Math.hypot(middleTip.x - wrist.x, middleTip.y - wrist.y);
          if (handSpread > 0.45) {
            // Open palm: tilt space perspective
            mouse.targetY += 0.25;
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
        if (callback) callback(true, 'Hand Gesture Control Active (Point index finger / Pinch to zoom)');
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

  // Auto-init on load
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initSolarSystem);
  } else {
    initSolarSystem();
  }
})();
