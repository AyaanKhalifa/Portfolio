/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — 3D WEBGL SHADER HERO & INTERACTIVE CONSTELLATION ENGINE
═════════════════════════════════════════════════════════════════════════════ */

(() => {
  const canvas = document.getElementById('heroWebGL');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. THREE.JS 3D HERO NEURAL GALAXY + SHARDS + SHOCKWAVE PULSE ──────── */
  if (canvas && window.THREE && !reducedMotion) {
    try {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 7.6;

      // Custom GLSL Shader Starfield Galaxy (with twinkling phase!)
      const count = window.innerWidth < 768 ? 1100 : 2400;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const scales = new Float32Array(count);
      const phases = new Float32Array(count);

      const palette = [
        new THREE.Color('#7c3aed'),
        new THREE.Color('#a855f7'),
        new THREE.Color('#00d4ff'),
        new THREE.Color('#ff2d78'),
        new THREE.Color('#38bdf8')
      ];

      for (let i = 0; i < count; i++) {
        const radius = 2.0 + Math.random() * 11.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
        positions[i * 3 + 2] = radius * Math.cos(phi) - 2.4;

        const c = palette[Math.floor(Math.random() * palette.length)];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        scales[i] = Math.random() * 2.5 + 0.65;
        phases[i] = Math.random() * Math.PI * 2;
      }

      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      starGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
      starGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

      const starMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
          uBoost: { value: 0 }
        },
        vertexShader: `
          uniform float uTime;
          uniform float uPixelRatio;
          uniform float uBoost;
          attribute float aScale;
          attribute float aPhase;
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            vColor = color;
            vTwinkle = 0.65 + 0.35 * sin(uTime * 2.4 + aPhase);
            vec3 pos = position;
            pos.y += sin(uTime * 0.5 + pos.x * 0.5) * (0.2 + uBoost * 0.35);
            pos.x += cos(uTime * 0.38 + pos.z * 0.4) * (0.16 + uBoost * 0.25);
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aScale * vTwinkle * (18.0 + uBoost * 9.0) * uPixelRatio * (1.0 / -mvPosition.z);
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            if (d > 0.5) discard;
            float glow = pow(1.0 - d * 2.0, 2.0);
            gl_FragColor = vec4(vColor, glow * 0.9 * vTwinkle);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
      });

      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      // Custom GLSL Vertex-Displacement Morphing Core Sculpture
      const coreGroup = new THREE.Group();
      scene.add(coreGroup);

      const morphMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uBoost: { value: 0 }
        },
        vertexShader: `
          uniform float uTime;
          uniform float uBoost;
          varying vec3 vNormal;
          varying float vWave;
          void main() {
            vNormal = normal;
            float wave = sin(position.x * 3.2 + uTime * 1.8) * cos(position.y * 3.2 + uTime * 1.4) * sin(position.z * 3.2 + uTime);
            vWave = wave;
            vec3 displaced = position + normal * wave * (0.14 + uBoost * 0.25);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying float vWave;
          void main() {
            vec3 c1 = vec3(0.49, 0.23, 0.93);
            vec3 c2 = vec3(0.0, 0.83, 1.0);
            vec3 col = mix(c1, c2, vWave * 0.5 + 0.5);
            float rim = pow(1.0 - abs(vNormal.z), 2.0);
            gl_FragColor = vec4(col, 0.18 + rim * 0.28);
          }
        `,
        transparent: true,
        wireframe: false,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const morphSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 4), morphMat);
      coreGroup.add(morphSphere);

      const icoMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.82, 1),
        new THREE.MeshBasicMaterial({ color: '#a855f7', wireframe: true, transparent: true, opacity: 0.26 })
      );
      coreGroup.add(icoMesh);

      const innerMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.06, 0),
        new THREE.MeshBasicMaterial({ color: '#00d4ff', wireframe: true, transparent: true, opacity: 0.36 })
      );
      coreGroup.add(innerMesh);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.55, 0.016, 16, 120),
        new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.38 })
      );
      ring1.rotation.x = Math.PI * 0.38;
      coreGroup.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(3.1, 0.013, 16, 120),
        new THREE.MeshBasicMaterial({ color: '#ff2d78', transparent: true, opacity: 0.28 })
      );
      ring2.rotation.y = Math.PI * 0.3;
      ring2.rotation.x = -Math.PI * 0.25;
      coreGroup.add(ring2);

      const ring3 = new THREE.Mesh(
        new THREE.TorusGeometry(3.55, 0.01, 16, 120),
        new THREE.MeshBasicMaterial({ color: '#ffb700', transparent: true, opacity: 0.22 })
      );
      ring3.rotation.y = -Math.PI * 0.42;
      ring3.rotation.x = Math.PI * 0.18;
      coreGroup.add(ring3);

      // Floating Orbiting Polyhedron Shards
      const shards = [];
      const shardColors = ['#00d4ff', '#a855f7', '#ff2d78', '#ffb700'];
      for (let i = 0; i < 8; i++) {
        const shard = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.16, 0),
          new THREE.MeshBasicMaterial({
            color: shardColors[i % shardColors.length],
            wireframe: true,
            transparent: true,
            opacity: 0.65
          })
        );
        shard.userData = {
          radius: 2.3 + (i % 3) * 0.55,
          speed: (0.45 + i * 0.07) * (i % 2 === 0 ? 1 : -1),
          angle: (i / 8) * Math.PI * 2,
          yAmp: 0.55 + (i % 2) * 0.4
        };
        coreGroup.add(shard);
        shards.push(shard);
      }

      // Click Shockwave Ring
      const pulseMat = new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0 });
      const pulseRing = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.03, 12, 80), pulseMat);
      coreGroup.add(pulseRing);
      let pulseScale = 1;
      let pulseAlpha = 0;

      const heroEl = document.getElementById('hero');
      if (heroEl) {
        heroEl.addEventListener('click', () => {
          pulseScale = 0.6;
          pulseAlpha = 0.9;
          starMat.uniforms.uBoost.value = 1.0;
        });
      }

      coreGroup.position.set(0, 0.2, -1.2);

      let targetX = 0;
      let targetY = 0;
      let scrollRatio = 0;

      window.addEventListener('mousemove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 1.45;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.95;
      }, { passive: true });

      window.addEventListener('scroll', () => {
        scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      }, { passive: true });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }, { passive: true });

      const clock = new THREE.Clock();
      let rafId = null;

      const tick = () => {
        const elapsed = clock.getElapsedTime();
        starMat.uniforms.uTime.value = elapsed;
        starMat.uniforms.uBoost.value *= 0.94;
        morphMat.uniforms.uTime.value = elapsed;
        morphMat.uniforms.uBoost.value = starMat.uniforms.uBoost.value;

        stars.rotation.y = elapsed * 0.04 + targetX * 0.16;
        stars.rotation.x = targetY * 0.12;

        coreGroup.rotation.y = elapsed * 0.24 + targetX * 0.36;
        coreGroup.rotation.x = elapsed * 0.14 - targetY * 0.26;
        innerMesh.rotation.y = -elapsed * 0.48;
        innerMesh.rotation.z = elapsed * 0.22;
        ring1.rotation.z = elapsed * 0.32;
        ring2.rotation.z = -elapsed * 0.26;
        ring3.rotation.z = elapsed * 0.19;
        ring3.rotation.y = elapsed * 0.15;

        shards.forEach((sh) => {
          const d = sh.userData;
          const a = d.angle + elapsed * d.speed;
          sh.position.set(
            Math.cos(a) * d.radius,
            Math.sin(a * 1.3) * d.yAmp,
            Math.sin(a) * d.radius
          );
          sh.rotation.x = elapsed * 1.4;
          sh.rotation.y = elapsed * 1.1;
        });

        if (pulseAlpha > 0.01) {
          pulseScale += 0.11;
          pulseAlpha *= 0.92;
          pulseRing.scale.set(pulseScale, pulseScale, 1);
          pulseMat.opacity = pulseAlpha;
        } else {
          pulseMat.opacity = 0;
        }

        const scale = 1 + scrollRatio * 0.7;
        coreGroup.scale.set(scale, scale, scale);
        camera.position.z = 7.6 - scrollRatio * 2.4;
        camera.position.x += (targetX * 0.7 - camera.position.x) * 0.055;
        camera.position.y += (-targetY * 0.48 - camera.position.y) * 0.055;
        camera.lookAt(0, 0, -1);

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(tick);
      };

      tick();

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          tick();
        }
      });
    } catch {
      // Graceful fallback if WebGL is unavailable
    }
  }

  /* ── 2. REAL-ICON ORBITING TECH CONSTELLATION ───────────────────────────── */
  const orbitStage = document.getElementById('skillsOrbit');
  const orbitNodesEl = document.getElementById('orbitNodes');
  if (!orbitStage || !orbitNodesEl) return;

  const nodes = [
    { label: 'React', icon: 'devicon-react-original colored', color: '#61dafb', r: 63, speed: 0.011, angle: 0.2 },
    { label: 'TypeScript', icon: 'devicon-typescript-plain colored', color: '#38bdf8', r: 63, speed: 0.011, angle: 2.3 },
    { label: 'Flutter', icon: 'devicon-flutter-plain colored', color: '#22d3ee', r: 63, speed: 0.011, angle: 4.4 },
    { label: 'Python', icon: 'devicon-python-plain colored', color: '#3b82f6', r: 102, speed: -0.008, angle: 0.8 },
    { label: 'Three.js', icon: 'devicon-threejs-original', color: '#c084fc', r: 102, speed: -0.008, angle: 2.9 },
    { label: 'PHP', icon: 'devicon-php-plain colored', color: '#a855f7', r: 102, speed: -0.008, angle: 5.0 },
    { label: 'AI', icon: 'fa-solid fa-brain', color: '#ff2d78', r: 137, speed: 0.006, angle: 0.4 },
    { label: 'Firebase', icon: 'devicon-firebase-plain colored', color: '#fbbf24', r: 137, speed: 0.006, angle: 2.5 },
    { label: 'Supabase', icon: 'devicon-supabase-plain colored', color: '#10b981', r: 137, speed: 0.006, angle: 4.6 }
  ];

  orbitNodesEl.innerHTML = nodes.map((n, idx) => `
    <div class="orbit-node" data-orbit-idx="${idx}" style="--node-color:${n.color};--node-glow:${n.color}55;" title="${n.label}">
      <div class="orbit-node-badge"><i class="${n.icon}" style="color:${n.color};"></i></div>
      <span class="orbit-node-lbl">${n.label}</span>
    </div>
  `).join('');

  const nodeEls = Array.from(orbitNodesEl.querySelectorAll('.orbit-node'));
  let orbitPaused = false;
  orbitStage.addEventListener('mouseenter', () => { orbitPaused = true; });
  orbitStage.addEventListener('mouseleave', () => { orbitPaused = false; });

  const renderOrbit = () => {
    nodes.forEach((n, idx) => {
      if (!reducedMotion && !orbitPaused) n.angle += n.speed;
      const x = Math.cos(n.angle) * n.r;
      const y = Math.sin(n.angle) * n.r;
      const el = nodeEls[idx];
      if (el) {
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0)`;
      }
    });
    requestAnimationFrame(renderOrbit);
  };

  renderOrbit();
})();
