import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

// Pre-allocated math helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _targetCam = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(0, 168, 255, 0.85)');
    grad.addColorStop(0.6, 'rgba(8, 123, 255, 0.25)');
    grad.addColorStop(1, 'rgba(5, 7, 11, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroStudio3D({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let frameId = 0;
    let isDisposed = false;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070b, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 9.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    // Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point Studio Lighting + RectAreaLight softboxes on GPU
    const hemiLight = new THREE.HemisphereLight(0x00a8ff, 0x05070b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 7, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLightBlue = new THREE.PointLight(0x087bff, 18, 26, 1.8);
    rimLightBlue.position.set(-4.5, 2.4, 3.5);
    scene.add(rimLightBlue);

    const rimLightCyan = new THREE.PointLight(0x00a8ff, 14, 24, 1.8);
    rimLightCyan.position.set(4.8, -2.0, 2.8);
    scene.add(rimLightCyan);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0x00a8ff, 4.5, 5, 2.2);
      softbox.position.set(2.5, 3.8, 4.5);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Track disposable geometries, materials, and textures
    const disposables: Array<{ dispose: () => void }> = [envTarget];

    // === Composite 3D Architectural Creative Studio Sculpture ===
    const sculptureGroup = new THREE.Group();
    // Offset slightly right on wide viewports so left headline remains unobstructed
    const updateSculptureAnchor = (w: number) => {
      sculptureGroup.position.x = 0;
      sculptureGroup.position.y = w >= 1024 ? 0.05 : -0.2;
      const s = w >= 1024 ? 1.05 : 0.78;
      sculptureGroup.scale.setScalar(s);
    };
    updateSculptureAnchor(width);
    scene.add(sculptureGroup);

    // Materials with calibrated metalness/roughness contrast (>= 0.25 delta)
    const obsidianMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1628,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const brushedSilverMat = new THREE.MeshStandardMaterial({
      color: 0xe6edf7,
      metalness: 0.88,
      roughness: 0.28,
    });
    const electricGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x087bff,
      metalness: 0.1,
      roughness: 0.08,
      clearcoat: 1.0,
      ior: 1.55,
      thickness: 1.4,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 1.0,
      emissive: 0x043a8a,
      emissiveIntensity: 0.45,
    });
    const brightBlueTrimMat = new THREE.MeshStandardMaterial({
      color: 0x00a8ff,
      metalness: 0.4,
      roughness: 0.45,
      emissive: 0x0088ff,
      emissiveIntensity: 0.65,
    });
    disposables.push(obsidianMetalMat, brushedSilverMat, electricGlassMat, brightBlueTrimMat);

    // Part 1: Inner Faceted Core Crystal
    const coreGeo = new THREE.OctahedronGeometry(1.12, 0);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMetalMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    sculptureGroup.add(coreMesh);
    disposables.push(coreGeo);

    // Part 2: Precision Wireframe Cage around Core
    const cageGeo = new THREE.IcosahedronGeometry(1.42, 0);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageLineMat = new THREE.LineBasicMaterial({
      color: 0x00a8ff,
      transparent: true,
      opacity: 0.55,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageLineMat);
    sculptureGroup.add(cageLines);
    disposables.push(cageGeo, cageEdges, cageLineMat);

    // Part 3: Three Interlocking Precision Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.065, 24, 96);
    const ring1 = new THREE.Mesh(ring1Geo, brushedSilverMat);
    ring1.rotation.set(Math.PI * 0.28, Math.PI * 0.14, 0);
    sculptureGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.42, 0.042, 20, 96);
    const ring2 = new THREE.Mesh(ring2Geo, electricGlassMat);
    ring2.rotation.set(-Math.PI * 0.34, Math.PI * 0.22, Math.PI * 0.12);
    sculptureGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.78, 0.025, 16, 96);
    const ring3 = new THREE.Mesh(ring3Geo, brightBlueTrimMat);
    ring3.rotation.set(Math.PI * 0.12, -Math.PI * 0.4, Math.PI * 0.2);
    sculptureGroup.add(ring3);
    disposables.push(ring1Geo, ring2Geo, ring3Geo);

    // Part 4: Extruded Diagonal Architectural Blades (echoing Brand Diagonal Motif)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.14, -1.75);
    bladeShape.lineTo(0.14, -1.55);
    bladeShape.lineTo(0.14, 1.75);
    bladeShape.lineTo(-0.14, 1.55);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    bladeGeo.center();
    disposables.push(bladeGeo);

    const bladeGroup = new THREE.Group();
    const bladeOffsets = [
      { x: -1.65, y: 0.3, z: -0.45, s: 1.0, mat: electricGlassMat },
      { x: 1.72, y: -0.25, z: 0.45, s: 0.88, mat: brushedSilverMat },
      { x: 0.1, y: 1.75, z: -0.75, s: 0.65, mat: brightBlueTrimMat },
    ];
    bladeOffsets.forEach((cfg) => {
      const m = new THREE.Mesh(bladeGeo, cfg.mat);
      m.position.set(cfg.x, cfg.y, cfg.z);
      m.rotation.z = -Math.PI / 6;
      m.scale.setScalar(cfg.s);
      bladeGroup.add(m);
    });
    sculptureGroup.add(bladeGroup);

    // Part 5: Floating Creative Geometry Satellites (InstancedMesh > 20 items)
    const satCount = 28;
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.7,
      roughness: 0.22,
    });
    const satInstanced = new THREE.InstancedMesh(satGeo, satMat, satCount);
    const satSeeds = Array.from({ length: satCount }, (_, i) => {
      const angle = (i / satCount) * Math.PI * 2;
      const radius = 2.8 + (i % 5) * 0.65;
      const yOffset = ((i % 7) - 3) * 0.68;
      const speed = 0.14 + (i % 4) * 0.05;
      const scale = 0.6 + (i % 5) * 0.24;
      const palette = [0xffffff, 0x087bff, 0x00a8ff, 0x89b4ff];
      satInstanced.setColorAt(i, new THREE.Color(palette[i % palette.length]));
      return { angle, radius, yOffset, speed, scale, phase: i * 0.9 };
    });
    satInstanced.instanceMatrix.needsUpdate = true;
    if (satInstanced.instanceColor) satInstanced.instanceColor.needsUpdate = true;
    satInstanced.frustumCulled = false;
    sculptureGroup.add(satInstanced);
    disposables.push(satGeo, satMat);

    // Part 6: Glowing Blue Ambient Particles
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const cElectric = new THREE.Color(0x087bff);
    const cBright = new THREE.Color(0x00a8ff);
    const cWhite = new THREE.Color(0xdbeafe);

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 18;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;

      const chosen = i % 5 === 0 ? cWhite : i % 2 === 0 ? cBright : cElectric;
      pColors[i * 3] = chosen.r;
      pColors[i * 3 + 1] = chosen.g;
      pColors[i * 3 + 2] = chosen.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleTex, particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax tracking
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // WebGL context loss/restore resilience
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const handleResize = () => {
      if (!container || isDisposed) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || 680;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      updateSculptureAnchor(nextW);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    // Software WebGL frame pacing helper (per threejs/SKILL.md)
    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateSceneAtTime = (elapsed: number, delta: number) => {
      coreMesh.rotation.y = elapsed * 0.35;
      coreMesh.rotation.x = Math.sin(elapsed * 0.4) * 0.25;
      cageLines.rotation.y = -elapsed * 0.22;
      cageLines.rotation.z = elapsed * 0.16;

      ring1.rotation.z = elapsed * 0.28;
      ring2.rotation.x = -Math.PI * 0.34 + Math.sin(elapsed * 0.35) * 0.14;
      ring2.rotation.y = Math.PI * 0.22 + elapsed * 0.2;
      ring3.rotation.z = -elapsed * 0.18;

      bladeGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.18;
      bladeGroup.position.y = Math.sin(elapsed * 0.65) * 0.12;

      for (let i = 0; i < satCount; i++) {
        const seed = satSeeds[i];
        const a = seed.angle + elapsed * seed.speed;
        _dummy.position.set(
          Math.cos(a) * seed.radius,
          seed.yOffset + Math.sin(elapsed * 0.9 + seed.phase) * 0.22,
          Math.sin(a) * seed.radius * 0.55
        );
        _dummy.rotation.set(elapsed * 0.6 + seed.phase, elapsed * 0.4, 0);
        _dummy.scale.setScalar(seed.scale);
        _dummy.updateMatrix();
        satInstanced.setMatrixAt(i, _dummy.matrix);
      }
      satInstanced.instanceMatrix.needsUpdate = true;

      particles.rotation.y = elapsed * 0.03;

      // Smooth exponential damped camera movement toward cursor
      _targetCam.set(pointerRef.current.x * 0.75, 0.4 + pointerRef.current.y * 0.45, 9.2);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCam.x, 3.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCam.y, 3.5, delta);
      camera.lookAt(sculptureGroup.position.x * 0.35, 0, 0);
    };

    if (prefersReducedMotion) {
      updateSceneAtTime(1.2, 0.016);
      renderer.render(scene, camera);
    } else {
      const clock = new THREE.Clock();
      const tick = () => {
        if (isDisposed) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();
        updateSceneAtTime(elapsed, delta);
        renderer.render(scene, camera);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      tick();
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`w-full h-full overflow-hidden bg-[#05070B] ${className || 'relative'}`}
      aria-hidden="true"
    >
      {/* Subtle diagonal brand energy backdrop behind the 3D scene */}
      <img
        src="/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM__1__95af0120.jpeg"
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05070B] via-[#05070B]/70 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-[#05070B]/60 pointer-events-none" />

      {!contextLost && <div ref={mountRef} className="absolute inset-0 w-full h-full" />}
    </div>
  );
}
