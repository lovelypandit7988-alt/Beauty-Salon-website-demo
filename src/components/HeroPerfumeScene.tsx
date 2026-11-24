import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

interface HeroPerfumeSceneProps {
  monogram?: string;
}

function createMonogramPlaqueTexture(monogram: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Warm ivory silk-paper plaque
    ctx.fillStyle = '#F7F3ED';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle hairline champagne frame
    ctx.strokeStyle = '#AD8B62';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, 456, 456);

    ctx.strokeStyle = 'rgba(173, 139, 98, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, 420, 420);

    // Monogram mark
    ctx.fillStyle = '#241C19';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = (monogram || 'ÉLÉVÉ').slice(0, 8).toUpperCase();
    ctx.font = label.length > 5 ? '500 66px Georgia, serif' : '500 84px Georgia, serif';
    ctx.fillText(label, 256, 232);

    // Subtitle
    ctx.fillStyle = '#AD8B62';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('ATELIER DE BEAUTÉ', 256, 316);

    // Delicate divider
    ctx.beginPath();
    ctx.moveTo(196, 280);
    ctx.lineTo(316, 280);
    ctx.strokeStyle = '#AD8B62';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  texture.needsUpdate = true;
  return texture;
}

function StaticPerfumeSculptureFallback({ monogram }: { monogram: string }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      aria-label="Sculptural glass cosmetic flacon and champagne rings illustration"
    >
      <svg
        viewBox="0 0 320 380"
        className="h-full max-h-[340px] w-auto drop-shadow-[0_24px_36px_rgba(36,28,25,0.16)]"
        fill="none"
      >
        <defs>
          <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4E6CE" />
            <stop offset="50%" stopColor="#AD8B62" />
            <stop offset="100%" stopColor="#D7C1A3" />
          </linearGradient>
          <linearGradient id="glassBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#E8D9CB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D7C1A3" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="elixirCore" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E5C89E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B88E56" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        <ellipse
          cx="160"
          cy="205"
          rx="126"
          ry="44"
          transform="rotate(-22 160 205)"
          stroke="url(#goldRing)"
          strokeWidth="2.5"
        />
        <ellipse
          cx="160"
          cy="195"
          rx="104"
          ry="34"
          transform="rotate(28 160 195)"
          stroke="url(#goldRing)"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
        {/* Sculptural cap */}
        <rect x="132" y="66" width="56" height="44" rx="8" fill="url(#goldRing)" />
        {/* Fluted neck collar */}
        <rect x="142" y="110" width="36" height="20" rx="3" fill="#C4A57B" />
        {/* Crystal glass flacon */}
        <rect
          x="98"
          y="130"
          width="124"
          height="168"
          rx="26"
          fill="url(#glassBody)"
          stroke="#FFFFFF"
          strokeOpacity="0.75"
          strokeWidth="2"
        />
        {/* Golden elixir interior */}
        <rect x="112" y="156" width="96" height="126" rx="18" fill="url(#elixirCore)" />
        {/* Ivory plaque */}
        <rect x="126" y="176" width="68" height="72" rx="4" fill="#F7F3ED" stroke="#AD8B62" />
        <text
          x="160"
          y="214"
          textAnchor="middle"
          fill="#241C19"
          fontFamily="Georgia, serif"
          fontSize="13"
          letterSpacing="2"
        >
          {(monogram || 'ÉLÉVÉ').slice(0, 7)}
        </text>
        <text
          x="160"
          y="230"
          textAnchor="middle"
          fill="#AD8B62"
          fontFamily="sans-serif"
          fontSize="6.5"
          letterSpacing="1.6"
        >
          ATELIER
        </text>
        {/* Floating glass droplets */}
        <circle cx="62" cy="144" r="10" fill="url(#glassBody)" stroke="#FFFFFF" strokeOpacity="0.7" />
        <circle cx="262" cy="242" r="13" fill="url(#glassBody)" stroke="#FFFFFF" strokeOpacity="0.7" />
        <circle cx="248" cy="122" r="7" fill="url(#goldRing)" />
      </svg>
    </div>
  );
}

export function HeroPerfumeScene({ monogram = 'ÉLÉVÉ' }: HeroPerfumeSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const plaqueMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const maxAnisoRef = useRef<number>(4);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  // Detect mobile or reduced-motion upfront for graceful lightweight fallback
  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const smallViewport = window.innerWidth < 768;
      setUseStaticFallback(reduced || smallViewport);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Update monogram plaque live when user edits studio shortMark in Studio Editor
  useEffect(() => {
    if (!plaqueMaterialRef.current) return;
    const prevMap = plaqueMaterialRef.current.map;
    plaqueMaterialRef.current.map = createMonogramPlaqueTexture(monogram, maxAnisoRef.current);
    plaqueMaterialRef.current.needsUpdate = true;
    prevMap?.dispose();
  }, [monogram]);

  useEffect(() => {
    if (useStaticFallback) return;
    const mountEl = containerRef.current;
    if (!mountEl) return;

    // Software WebGL detection from GPU renderer string (never UA)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseStaticFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const width = mountEl.clientWidth || 380;
    const height = mountEl.clientHeight || 440;
    renderer.setSize(width, height);
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    maxAnisoRef.current = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.3, 6.2);

    // Mandatory studio environment reflections (RoomEnvironment + PMREMGenerator)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced warm/cool studio lighting rig
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(4.5, 6, 5);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xfefaf3, 0x8b6e52, 1.0);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0xf6d8ad, 1.35);
    rimLight.position.set(-4.5, 2.5, -3.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff5e6, 3.2, 3.5, 4.5);
      softbox.position.set(-3.2, 2.4, 3.6);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Track disposable geometries & materials
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const registerMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials
    const crystalGlassMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xfefaf4,
        metalness: 0.02,
        roughness: 0.06,
        transmission: isSoftwareGl ? 0 : 0.92,
        transparent: true,
        opacity: isSoftwareGl ? 0.38 : 1,
        ior: 1.54,
        thickness: 0.95,
        attenuationColor: new THREE.Color(0xe8d4b7),
        attenuationDistance: 2.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        depthWrite: false,
        envMapIntensity: 1.45,
      })
    );

    const elixirMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd9a86c,
        metalness: 0.08,
        roughness: 0.14,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        emissive: new THREE.Color(0x5a3c1a),
        emissiveIntensity: 0.14,
        envMapIntensity: 1.2,
      })
    );

    const brushedGoldMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4b282,
        metalness: 0.95,
        roughness: 0.18,
        anisotropy: 0.85,
        anisotropyRotation: Math.PI * 0.25,
        clearcoat: 0.35,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.5,
      })
    );

    const satinChampagneMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe6d0b1,
        metalness: 0.88,
        roughness: 0.28,
        clearcoat: 0.2,
        envMapIntensity: 1.35,
      })
    );

    const darkEspressoRimMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x2a201c,
        metalness: 0.35,
        roughness: 0.42,
      })
    );

    const plaqueTex = createMonogramPlaqueTexture(monogram, maxAnisoRef.current);
    const plaqueMat = registerMat(
      new THREE.MeshStandardMaterial({
        map: plaqueTex,
        roughness: 0.58,
        metalness: 0.06,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    plaqueMaterialRef.current = plaqueMat;

    // Master sculptural composition group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Composite 9-part luxury perfume flacon (THREE.Group)
    const flaconGroup = new THREE.Group();
    flaconGroup.position.set(0, -0.08, 0);
    flaconGroup.rotation.set(0.08, -0.28, -0.06);
    rootGroup.add(flaconGroup);

    // Part 1: Sculpted fluted crystal glass vessel (LatheGeometry silhouette)
    const vesselProfile = [
      new THREE.Vector2(0.0, -1.05),
      new THREE.Vector2(0.76, -1.05),
      new THREE.Vector2(0.88, -0.92),
      new THREE.Vector2(0.92, -0.25),
      new THREE.Vector2(0.86, 0.52),
      new THREE.Vector2(0.68, 0.74),
      new THREE.Vector2(0.32, 0.82),
      new THREE.Vector2(0.28, 0.94),
    ];
    const outerGlassGeo = registerGeo(new THREE.LatheGeometry(vesselProfile, 48));
    const outerGlassMesh = new THREE.Mesh(outerGlassGeo, crystalGlassMat);
    outerGlassMesh.renderOrder = 3;
    flaconGroup.add(outerGlassMesh);

    // Part 2: Weighted solid crystal base plinth
    const basePlinthGeo = registerGeo(new THREE.CylinderGeometry(0.79, 0.72, 0.22, 40));
    const basePlinthMesh = new THREE.Mesh(basePlinthGeo, crystalGlassMat);
    basePlinthMesh.position.y = -0.94;
    basePlinthMesh.renderOrder = 2;
    flaconGroup.add(basePlinthMesh);

    // Part 3: Warm golden champagne elixir interior core
    const elixirProfile = [
      new THREE.Vector2(0.0, -0.78),
      new THREE.Vector2(0.68, -0.78),
      new THREE.Vector2(0.77, -0.66),
      new THREE.Vector2(0.8, -0.15),
      new THREE.Vector2(0.74, 0.42),
      new THREE.Vector2(0.62, 0.54),
      new THREE.Vector2(0.0, 0.54),
    ];
    const elixirGeo = registerGeo(new THREE.LatheGeometry(elixirProfile, 40));
    const elixirMesh = new THREE.Mesh(elixirGeo, elixirMat);
    elixirMesh.renderOrder = 1;
    flaconGroup.add(elixirMesh);

    // Part 4: Interior dip tube
    const dipTubeGeo = registerGeo(new THREE.CylinderGeometry(0.025, 0.025, 1.5, 16));
    const dipTubeMesh = new THREE.Mesh(dipTubeGeo, crystalGlassMat);
    dipTubeMesh.position.y = 0.05;
    dipTubeMesh.renderOrder = 2;
    flaconGroup.add(dipTubeMesh);

    // Part 5: Brushed champagne-gold fluted neck collar
    const collarGeo = registerGeo(new THREE.CylinderGeometry(0.33, 0.35, 0.24, 36));
    const collarMesh = new THREE.Mesh(collarGeo, brushedGoldMat);
    collarMesh.position.y = 0.96;
    flaconGroup.add(collarMesh);

    // Part 6: Espresso accent ring band beneath cap
    const accentBandGeo = registerGeo(new THREE.TorusGeometry(0.335, 0.026, 16, 48));
    const accentBandMesh = new THREE.Mesh(accentBandGeo, darkEspressoRimMat);
    accentBandMesh.rotation.x = Math.PI / 2;
    accentBandMesh.position.y = 1.07;
    flaconGroup.add(accentBandMesh);

    // Part 7: Sculptural beveled golden cap (ExtrudeGeometry / smooth faceted profile)
    const capProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.38, 0.0),
      new THREE.Vector2(0.46, 0.12),
      new THREE.Vector2(0.48, 0.58),
      new THREE.Vector2(0.41, 0.7),
      new THREE.Vector2(0.0, 0.72),
    ];
    const capGeo = registerGeo(new THREE.LatheGeometry(capProfile, 28));
    const capMesh = new THREE.Mesh(capGeo, brushedGoldMat);
    capMesh.position.y = 1.08;
    flaconGroup.add(capMesh);

    // Part 8: Recessed crown finial inlay on top of cap
    const crownGeo = registerGeo(new THREE.TorusGeometry(0.24, 0.018, 12, 40));
    const crownMesh = new THREE.Mesh(crownGeo, satinChampagneMat);
    crownMesh.rotation.x = Math.PI / 2;
    crownMesh.position.y = 1.79;
    flaconGroup.add(crownMesh);

    // Part 9: Curved luxury monogram plaque mounted flush on front face
    const plaqueGeo = registerGeo(
      new THREE.CylinderGeometry(0.925, 0.925, 0.84, 32, 1, true, -0.42, 0.84)
    );
    const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
    plaqueMesh.position.y = -0.1;
    plaqueMesh.renderOrder = 4;
    flaconGroup.add(plaqueMesh);

    // 2. Orbiting brushed champagne metallic rings
    const outerRingGeo = registerGeo(new THREE.TorusGeometry(1.68, 0.024, 24, 96));
    const outerRing = new THREE.Mesh(outerRingGeo, brushedGoldMat);
    outerRing.rotation.set(Math.PI * 0.36, -0.32, 0.25);
    rootGroup.add(outerRing);

    const innerRingGeo = registerGeo(new THREE.TorusGeometry(1.36, 0.014, 20, 84));
    const innerRing = new THREE.Mesh(innerRingGeo, satinChampagneMat);
    innerRing.rotation.set(-Math.PI * 0.28, 0.44, -0.35);
    rootGroup.add(innerRing);

    // 3. Floating translucent cosmetic serum droplets & metallic pearl accents
    const dropletsGroup = new THREE.Group();
    rootGroup.add(dropletsGroup);

    const dropletConfigs = [
      { pos: [-1.45, 0.82, 0.48], r: 0.17, mat: crystalGlassMat },
      { pos: [1.42, -0.74, 0.56], r: 0.21, mat: crystalGlassMat },
      { pos: [1.28, 0.95, -0.28], r: 0.11, mat: brushedGoldMat },
      { pos: [-1.18, -0.92, -0.32], r: 0.09, mat: satinChampagneMat },
    ] as const;

    const dropletMeshes = dropletConfigs.map((cfg) => {
      const geo = registerGeo(new THREE.SphereGeometry(cfg.r, 28, 28));
      const mesh = new THREE.Mesh(geo, cfg.mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      dropletsGroup.add(mesh);
      return { mesh, baseY: cfg.pos[1], phase: cfg.pos[0] * 1.7 };
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking with exponential damping (zero GC inside animation loop)
    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!mountEl) return;
      const w = mountEl.clientWidth || 380;
      const h = mountEl.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Render loop with software-WebGL fenceSync pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Smooth exponential damping toward pointer
      pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4.2, dt);
      pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4.2, dt);

      // Gentle levitation and luxury showcase rotation
      flaconGroup.position.y = -0.08 + Math.sin(elapsed * 1.15) * 0.09;
      flaconGroup.rotation.y = -0.28 + elapsed * 0.24 + pointerSmooth.x * 0.42;
      flaconGroup.rotation.x = 0.08 - pointerSmooth.y * 0.24;

      outerRing.rotation.z = 0.25 + elapsed * 0.16;
      outerRing.rotation.x = Math.PI * 0.36 + pointerSmooth.y * 0.28;
      outerRing.rotation.y = -0.32 + pointerSmooth.x * 0.22;

      innerRing.rotation.z = -0.35 - elapsed * 0.22;
      innerRing.rotation.y = 0.44 - pointerSmooth.x * 0.3;

      for (let i = 0; i < dropletMeshes.length; i++) {
        const d = dropletMeshes[i];
        d.mesh.position.y = d.baseY + Math.sin(elapsed * 1.4 + d.phase) * 0.1;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      plaqueMaterialRef.current = null;
      plaqueTex.dispose();
      envRT.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    };
  }, [useStaticFallback]);

  if (useStaticFallback) {
    return <StaticPerfumeSculptureFallback monogram={monogram} />;
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-label="Interactive 3D glass perfume flacon and rotating brushed champagne gold rings"
    />
  );
}
