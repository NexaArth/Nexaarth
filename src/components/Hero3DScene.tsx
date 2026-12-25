import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ArrowRight, Layers, Minimize2, RotateCcw } from 'lucide-react';
import { useRouter } from './RouterContext';

interface SystemNodeConfig {
  id: 'web' | 'data' | 'software' | 'advisory';
  index: string;
  label: string;
  tagline: string;
  href: string;
  emissiveColor: number;
  rimHex: string;
  assembledPos: [number, number, number];
  explodedPos: [number, number, number];
}

const SYSTEM_NODES: SystemNodeConfig[] = [
  {
    id: 'web',
    index: '01',
    label: 'Web Platforms',
    tagline: 'Fast, responsive websites & public portals',
    href: '/services/website-design-development',
    emissiveColor: 0x3b82f6,
    rimHex: '#3B82F6',
    assembledPos: [-1.72, 0.96, 0.42],
    explodedPos: [-2.42, 1.4, 0.78],
  },
  {
    id: 'data',
    index: '02',
    label: 'Data Systems',
    tagline: 'Structured records, forms & analytics',
    href: '/services/data-management-analytics',
    emissiveColor: 0x22d3ee,
    rimHex: '#22D3EE',
    assembledPos: [1.74, 0.9, -0.34],
    explodedPos: [2.44, 1.32, -0.68],
  },
  {
    id: 'software',
    index: '03',
    label: 'Custom Software',
    tagline: 'Dedicated web tools & mobile applications',
    href: '/services/software-development',
    emissiveColor: 0x60a5fa,
    rimHex: '#60A5FA',
    assembledPos: [-1.62, -0.94, -0.32],
    explodedPos: [-2.32, -1.38, -0.68],
  },
  {
    id: 'advisory',
    index: '04',
    label: 'Cloud & Advisory',
    tagline: 'Clear technical strategy & ongoing support',
    href: '/services/technology-consulting',
    emissiveColor: 0x06b6d4,
    rimHex: '#22D3EE',
    assembledPos: [1.68, -0.9, 0.46],
    explodedPos: [2.36, -1.34, 0.82],
  },
];

// Reusable math temporaries allocated outside the render loop (zero per-frame GC)
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _pointer = new THREE.Vector2();
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createCalibrationFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    // Subtle radial ambient pool under core
    const glow = ctx.createRadialGradient(cx, cy, 18, cx, cy, 460);
    glow.addColorStop(0, 'rgba(59, 130, 246, 0.24)');
    glow.addColorStop(0.45, 'rgba(34, 211, 238, 0.08)');
    glow.addColorStop(1, 'rgba(11, 17, 32, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    // Concentric precision rings
    const radii = [120, 210, 310, 410];
    radii.forEach((r, i) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(34, 211, 238, 0.24)' : 'rgba(59, 130, 246, 0.18)';
      ctx.lineWidth = i === 1 ? 1.5 : 1;
      if (i === 2) ctx.setLineDash([6, 10]);
      else ctx.setLineDash([]);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Radial degree tick marks on outer ring
    for (let deg = 0; deg < 360; deg += 6) {
      const rad = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const r0 = major ? 394 : 402;
      const r1 = 410;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
      ctx.lineTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
      ctx.strokeStyle = major ? 'rgba(34, 211, 238, 0.45)' : 'rgba(148, 163, 184, 0.18)';
      ctx.lineWidth = major ? 1.8 : 1;
      ctx.stroke();
    }

    // Subtle orthogonal crosshairs
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 430, cy);
    ctx.lineTo(cx + 430, cy);
    ctx.moveTo(cx, cy - 430);
    ctx.lineTo(cx, cy + 430);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  return tex;
}

/**
 * Builds the central precision machined titanium, obsidian glass, and crystal data core.
 * Multi-part composite THREE.Group across 3 silhouette scales.
 */
function buildPrecisionCore(isSoftwareGl: boolean): {
  group: THREE.Group;
  outerRing: THREE.Group;
  middleRing: THREE.Group;
  innerCrystal: THREE.Group;
  shellMesh: THREE.Mesh;
} {
  const group = new THREE.Group();

  // 1. Machined dark titanium primary gimbal ring with precision collar pins
  const outerRing = new THREE.Group();
  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.9,
    roughness: 0.22,
    clearcoat: 0.45,
    anisotropy: 0.65,
  });
  const outerTorus = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.026, 20, 128), titaniumMat);
  outerRing.add(outerTorus);

  // Subtle chamfered cyan inlay segments on outer ring
  const inlayMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.65,
    metalness: 0.6,
    roughness: 0.22,
  });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.085, 0.085), titaniumMat);
    collar.position.set(Math.cos(a) * 1.36, Math.sin(a) * 1.36, 0);
    collar.rotation.z = a + Math.PI / 2;
    outerRing.add(collar);

    const pip = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.095), inlayMat);
    pip.position.set(Math.cos(a) * 1.36, Math.sin(a) * 1.36, 0);
    pip.rotation.z = a + Math.PI / 2;
    outerRing.add(pip);
  }
  outerRing.rotation.x = Math.PI * 0.16;
  group.add(outerRing);

  // 2. Secondary brushed-steel precision gyroscope ring with electric blue pins
  const middleRing = new THREE.Group();
  const brushedSteelMat = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    metalness: 0.92,
    roughness: 0.2,
    anisotropy: 0.75,
  });
  const middleTorus = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.014, 16, 108),
    brushedSteelMat
  );
  middleRing.add(middleTorus);

  const blueNodeMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x2563eb,
    emissiveIntensity: 0.85,
    metalness: 0.7,
    roughness: 0.2,
  });
  const pinA = new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 0), blueNodeMat);
  pinA.position.set(1.06, 0, 0);
  const pinB = new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 0), blueNodeMat);
  pinB.position.set(-1.06, 0, 0);
  middleRing.add(pinA, pinB);
  middleRing.rotation.y = Math.PI * 0.28;
  middleRing.rotation.x = -Math.PI * 0.22;
  group.add(middleRing);

  // 3. Faceted navy optical-glass geodesic shell + crisp cyan wireframe edges
  const icoGeo = new THREE.IcosahedronGeometry(0.76, 1);
  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0x172554,
    metalness: 0.18,
    roughness: 0.14,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 0.88,
    thickness: 0.9,
    ior: 1.62,
    attenuationColor: new THREE.Color(0x3b82f6),
    attenuationDistance: 1.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    depthWrite: false,
  });
  const shellMesh = new THREE.Mesh(icoGeo, shellMat);
  shellMesh.renderOrder = 2;
  group.add(shellMesh);

  const wireGeo = new THREE.EdgesGeometry(icoGeo);
  const wireMat = new THREE.LineBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.48,
  });
  const wireframe = new THREE.LineSegments(wireGeo, wireMat);
  wireframe.scale.setScalar(1.008);
  group.add(wireframe);

  // 4. Inner counter-rotating electric-blue crystal core + cyan spindle
  const innerCrystal = new THREE.Group();
  const crystalGeo = new THREE.OctahedronGeometry(0.42, 0);
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0x2563eb,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.72,
    metalness: 0.25,
    roughness: 0.14,
    clearcoat: 1.0,
    flatShading: true,
  });
  const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
  crystalMesh.castShadow = !isSoftwareGl;
  innerCrystal.add(crystalMesh);

  const crystalEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(crystalGeo),
    new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.85 })
  );
  crystalEdges.scale.setScalar(1.015);
  innerCrystal.add(crystalEdges);

  // Machined metallic frame cross-brackets around the core
  const bracketMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.4,
    metalness: 0.85,
    roughness: 0.2,
  });
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.18, 12), bracketMat);
  innerCrystal.add(spindle);
  const ringCore = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.012, 10, 48), bracketMat);
  ringCore.rotation.x = Math.PI / 2;
  innerCrystal.add(ringCore);

  group.add(innerCrystal);

  return { group, outerRing, middleRing, innerCrystal, shellMesh };
}

/**
 * Builds each of the 4 sleek architectural dark-anodized & glass satellite pods.
 */
function buildSatellitePod(
  config: SystemNodeConfig,
  isSoftwareGl: boolean
): {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  rimMat: THREE.LineBasicMaterial;
  coreMat: THREE.MeshStandardMaterial;
  glyphGroup: THREE.Group;
} {
  const group = new THREE.Group();

  // Machined hexagonal prism housing (deep midnight navy anodized aluminum)
  const housingGeo = new THREE.CylinderGeometry(0.46, 0.5, 0.22, 6);
  const housingMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1120,
    metalness: 0.82,
    roughness: 0.28,
    clearcoat: 0.55,
    clearcoatRoughness: 0.2,
  });
  const housing = new THREE.Mesh(housingGeo, housingMat);
  housing.rotation.x = Math.PI / 2;
  housing.castShadow = !isSoftwareGl;
  group.add(housing);

  // Subtle navy optical front lens disc
  const plateGeo = new THREE.CylinderGeometry(0.39, 0.39, 0.05, 6);
  const plateMat = new THREE.MeshPhysicalMaterial({
    color: 0x172554,
    metalness: 0.45,
    roughness: 0.16,
    clearcoat: 0.9,
  });
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.rotation.x = Math.PI / 2;
  plate.position.z = 0.11;
  group.add(plate);

  // Crisp glowing chamfer edge outline
  const rimEdges = new THREE.EdgesGeometry(housingGeo);
  const rimMat = new THREE.LineBasicMaterial({
    color: config.emissiveColor,
    transparent: true,
    opacity: 0.58,
  });
  const rimLine = new THREE.LineSegments(rimEdges, rimMat);
  rimLine.rotation.x = Math.PI / 2;
  rimLine.scale.setScalar(1.015);
  group.add(rimLine);

  // Center emissive micro-core material shared with glyph highlights
  const coreMat = new THREE.MeshStandardMaterial({
    color: config.emissiveColor,
    emissive: config.emissiveColor,
    emissiveIntensity: 0.72,
    metalness: 0.5,
    roughness: 0.2,
  });
  const metalGlyphMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.88,
    roughness: 0.22,
  });

  // Architectural 3D mini-symbol inside each pod
  const glyphGroup = new THREE.Group();
  glyphGroup.position.z = 0.2;

  if (config.id === 'web') {
    const gRingA = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 10, 32), metalGlyphMat);
    const gRingB = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.014, 10, 32), metalGlyphMat);
    gRingB.rotation.y = Math.PI / 2;
    const gCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 0), coreMat);
    glyphGroup.add(gRingA, gRingB, gCore);
  } else if (config.id === 'data') {
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.036, 0.14), metalGlyphMat);
    s1.position.y = -0.09;
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.036, 0.14), coreMat);
    s2.position.y = 0;
    const s3 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.036, 0.14), metalGlyphMat);
    s3.position.y = 0.09;
    glyphGroup.add(s1, s2, s3);
  } else if (config.id === 'software') {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.17), coreMat);
    const cage = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.26, 0.26, 0.26)),
      new THREE.LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.65 })
    );
    glyphGroup.add(cube, cage);
  } else {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 12, 6), metalGlyphMat);
    const center = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 6), coreMat);
    center.rotation.x = Math.PI / 2;
    glyphGroup.add(ring, center);
  }
  group.add(glyphGroup);

  // Invisible Layer-1 raycast proxy for crisp, zero-lag picking
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.68, 10, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.userData.nodeId = config.id;
  hitMesh.layers.set(1);
  group.add(hitMesh);

  return { group, hitMesh, rimMat, coreMat, glyphGroup };
}

/**
 * Interactive Dark-Studio Three.js Precision Systems Core for NEXAARTH.
 */
export function Hero3DScene() {
  const { navigate } = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [webglFailed, setWebglFailed] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [selectedId, setSelectedId] = useState<SystemNodeConfig['id']>('web');
  const [hoveredId, setHoveredId] = useState<SystemNodeConfig['id'] | null>(null);

  const explodedRef = useRef(exploded);
  const selectedIdRef = useRef(selectedId);
  const hoveredIdRef = useRef(hoveredId);
  const resetSignalRef = useRef(0);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    const mount = mountRef.current;
    const container = containerRef.current;
    if (!mount || !container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareWebGL();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1120, 0.06);

    // Procedural Studio Environment Map for crisp metallic & optical glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
    camera.position.set(0, 0.42, 7.6);
    renderer.setSize(width, height, false);

    // Dramatic Warm/Cool Architectural 3-Point Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x0f172a, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.1);
    keyLight.position.set(4.8, 6.4, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x22d3ee, 1.6);
    cyanRimLight.position.set(-5.4, 2.2, -3.6);
    scene.add(cyanRimLight);

    const blueRimLight = new THREE.DirectionalLight(0x3b82f6, 1.3);
    blueRimLight.position.set(4.2, -2.8, 3.0);
    scene.add(blueRimLight);

    // Root interactive sculpture assembly
    const rig = new THREE.Group();
    scene.add(rig);

    // Precision engineering calibration floor plane directly beneath core
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const floorTex = createCalibrationFloorTexture(maxAniso);
    const floorPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 6.8),
      new THREE.MeshBasicMaterial({
        map: floorTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.92,
      })
    );
    floorPlane.rotation.x = -Math.PI / 2;
    floorPlane.position.y = -2.05;
    scene.add(floorPlane);

    // Central Multi-Layer Precision Data Core
    const core = buildPrecisionCore(isSoftwareGl);
    rig.add(core.group);

    // 4 Interactive Satellite Pods + Curved Fiber-Optic Conduits
    const hitTargets: THREE.Object3D[] = [];
    const podEntries = SYSTEM_NODES.map((cfg, idx) => {
      const built = buildSatellitePod(cfg, isSoftwareGl);
      built.group.position.set(...cfg.assembledPos);
      rig.add(built.group);
      hitTargets.push(built.hitMesh);

      const mid = new THREE.Vector3(
        cfg.assembledPos[0] * 0.54,
        cfg.assembledPos[1] * 0.54 + (idx % 2 === 0 ? 0.22 : -0.22),
        cfg.assembledPos[2] * 0.54 + 0.16
      );
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        mid,
        new THREE.Vector3(...cfg.assembledPos)
      );
      const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.01, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: cfg.emissiveColor,
        emissive: cfg.emissiveColor,
        emissiveIntensity: 0.45,
        metalness: 0.6,
        roughness: 0.25,
        transparent: true,
        opacity: 0.52,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      rig.add(tube);

      const pulseMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: cfg.emissiveColor,
        emissiveIntensity: 1.4,
        roughness: 0.1,
      });
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), pulseMat);
      rig.add(pulse);

      return {
        cfg,
        ...built,
        tube,
        curve,
        pulse,
        phase: idx * 1.55,
        currentPos: new THREE.Vector3(...cfg.assembledPos),
        currentScale: 1,
      };
    });

    // Instanced orbital micro-nodes (42 nodes, 1 draw call) for authentic spatial depth
    const nodeCount = 42;
    const nodeGeo = new THREE.OctahedronGeometry(0.026, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.75,
      roughness: 0.22,
    });
    const microNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    microNodes.frustumCulled = false;
    const seeds = Array.from({ length: nodeCount }, (_, i) => {
      const shell = i % 2 === 0 ? 2.25 : 2.9;
      const angle = (i / nodeCount) * Math.PI * 2;
      const y = ((i % 7) - 3) * 0.48;
      const z = Math.sin(angle * 2) * 0.55;
      const col =
        i % 4 === 0
          ? new THREE.Color(0x22d3ee)
          : i % 5 === 0
            ? new THREE.Color(0x3b82f6)
            : new THREE.Color(0x94a3b8);
      microNodes.setColorAt(i, col);
      return {
        angle,
        radius: shell + (i % 3) * 0.18,
        y,
        z,
        speed: 0.08 + (i % 5) * 0.024,
        scale: 0.65 + (i % 3) * 0.35,
      };
    });
    if (microNodes.instanceColor) microNodes.instanceColor.needsUpdate = true;
    rig.add(microNodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster restricted strictly to Layer 1 hit proxies
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let dragActive = false;
    let draggedDistance = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let userYaw = 0;
    let userPitch = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let lastRaycastMs = 0;
    let lastResetSignal = resetSignalRef.current;

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const runHoverRaycast = () => {
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const hitId = (hits[0]?.object?.userData?.nodeId as SystemNodeConfig['id']) ?? null;
      if (hitId !== hoveredIdRef.current) {
        hoveredIdRef.current = hitId;
        setHoveredId(hitId);
        renderer.domElement.style.cursor = hitId ? 'pointer' : dragActive ? 'grabbing' : 'grab';
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragActive = true;
      draggedDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (dragActive) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        draggedDistance += Math.hypot(dx, dy);
        userYaw = THREE.MathUtils.clamp(userYaw + dx * 0.008, -1.05, 1.05);
        userPitch = THREE.MathUtils.clamp(userPitch + dy * 0.006, -0.55, 0.55);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        return;
      }

      const now = performance.now();
      if (now - lastRaycastMs > 40) {
        lastRaycastMs = now;
        updatePointerNdc(e.clientX, e.clientY);
        runHoverRaycast();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = dragActive && draggedDistance < 7;
      dragActive = false;
      renderer.domElement.style.cursor = hoveredIdRef.current ? 'pointer' : 'grab';
      if (wasClick) {
        updatePointerNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(_pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        const hitId = hits[0]?.object?.userData?.nodeId as SystemNodeConfig['id'] | undefined;
        if (hitId) setSelectedId(hitId);
      }
    };

    const onPointerLeave = () => {
      dragActive = false;
      targetPointerX = 0;
      targetPointerY = 0;
      if (hoveredIdRef.current !== null) {
        hoveredIdRef.current = null;
        setHoveredId(null);
      }
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    let isVisible = true;
    let isPaused = false;
    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const onContextLost = (event: Event) => {
      event.preventDefault();
      isPaused = true;
    };
    const onContextRestored = () => {
      isPaused = false;
      scheduleNext();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(Math.floor(entry.contentRect.width), 280);
        const h = Math.max(Math.floor(entry.contentRect.height), 280);
        camera.aspect = w / h;
        camera.position.z = w < 440 ? 9.0 : 7.6;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !disposed && !isPaused) {
          lastTime = performance.now();
          scheduleNext();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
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
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    function scheduleNext() {
      if (disposed || !isVisible || isPaused) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    }

    function tick() {
      if (disposed || !isVisible || isPaused) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) elapsed += dt;

      if (resetSignalRef.current !== lastResetSignal) {
        lastResetSignal = resetSignalRef.current;
        userYaw = 0;
        userPitch = 0;
      }

      if (!dragActive) {
        userYaw = THREE.MathUtils.damp(userYaw, 0, 1.35, dt);
        userPitch = THREE.MathUtils.damp(userPitch, 0, 1.35, dt);
      }

      const desiredY =
        userYaw + targetPointerX * 0.28 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.12);
      const desiredX = userPitch + targetPointerY * 0.14;
      rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, desiredY, 4.8, dt);
      rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, desiredX, 4.8, dt);

      // Precision multi-axis gyroscopic motion
      core.group.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.95) * 0.05;
      core.outerRing.rotation.z = elapsed * 0.2;
      core.outerRing.rotation.y = Math.sin(elapsed * 0.38) * 0.22;
      core.middleRing.rotation.y = -elapsed * 0.32;
      core.middleRing.rotation.x = -Math.PI * 0.22 + Math.cos(elapsed * 0.35) * 0.18;
      core.innerCrystal.rotation.y = elapsed * 0.42;
      core.innerCrystal.rotation.x = Math.sin(elapsed * 0.28) * 0.2;
      core.shellMesh.rotation.y = -elapsed * 0.12;

      const isExploded = explodedRef.current;
      const activeId = hoveredIdRef.current ?? selectedIdRef.current;

      for (const pod of podEntries) {
        const target = isExploded ? pod.cfg.explodedPos : pod.cfg.assembledPos;
        const isHighlighted = pod.cfg.id === activeId;
        const bob = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.15 + pod.phase) * 0.05;

        _vecA.set(target[0], target[1] + bob, target[2] + (isHighlighted ? 0.36 : 0));
        pod.currentPos.x = THREE.MathUtils.damp(pod.currentPos.x, _vecA.x, 6, dt);
        pod.currentPos.y = THREE.MathUtils.damp(pod.currentPos.y, _vecA.y, 6, dt);
        pod.currentPos.z = THREE.MathUtils.damp(pod.currentPos.z, _vecA.z, 6, dt);
        pod.group.position.copy(pod.currentPos);

        const targetScale = isHighlighted ? 1.12 : 0.96;
        pod.currentScale = THREE.MathUtils.damp(pod.currentScale, targetScale, 6.5, dt);
        pod.group.scale.setScalar(pod.currentScale);

        pod.group.rotation.y = THREE.MathUtils.damp(
          pod.group.rotation.y,
          -pod.currentPos.x * 0.14,
          5.5,
          dt
        );
        pod.group.rotation.x = THREE.MathUtils.damp(
          pod.group.rotation.x,
          pod.currentPos.y * 0.1,
          5.5,
          dt
        );

        pod.glyphGroup.rotation.y = prefersReducedMotion
          ? 0
          : elapsed * (isHighlighted ? 0.95 : 0.28) + pod.phase;
        pod.rimMat.opacity = THREE.MathUtils.damp(
          pod.rimMat.opacity,
          isHighlighted ? 0.96 : 0.36,
          6,
          dt
        );
        pod.coreMat.emissiveIntensity = THREE.MathUtils.damp(
          pod.coreMat.emissiveIntensity,
          isHighlighted ? 1.35 : 0.48,
          6,
          dt
        );

        const tubeMat = pod.tube.material as THREE.MeshStandardMaterial;
        tubeMat.opacity = THREE.MathUtils.damp(
          tubeMat.opacity,
          isExploded ? 0.12 : isHighlighted ? 0.92 : 0.32,
          6,
          dt
        );

        const t = ((elapsed * 0.36 + pod.phase * 0.22) % 1 + 1) % 1;
        pod.curve.getPoint(t, _vecB);
        pod.pulse.position.copy(_vecB);
        pod.pulse.visible = !isExploded;
      }

      // Orbital depth particles
      for (let i = 0; i < nodeCount; i++) {
        const s = seeds[i];
        const a = s.angle + elapsed * s.speed * 0.35;
        _dummy.position.set(
          Math.cos(a) * s.radius,
          s.y + Math.sin(elapsed * 0.7 + i) * 0.1,
          s.z + Math.sin(a) * 0.65
        );
        _dummy.rotation.set(elapsed * 0.3 + i, elapsed * 0.4 + i, 0);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        microNodes.setMatrixAt(i, _dummy.matrix);
      }
      microNodes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      scheduleNext();
    }

    renderer.render(scene, camera);
    scheduleNext();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments) {
          const item = obj as THREE.Mesh;
          item.geometry?.dispose();
          const mats = Array.isArray(item.material) ? item.material : [item.material];
          for (const mat of mats) {
            if (!mat) continue;
            const std = mat as THREE.MeshStandardMaterial;
            std.map?.dispose();
            mat.dispose();
          }
        }
      });
      floorTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  const activeNode =
    SYSTEM_NODES.find((n) => n.id === (hoveredId ?? selectedId)) ?? SYSTEM_NODES[0];

  if (webglFailed) {
    return (
      <div className="rounded-2xl bg-[#0B1120] border border-[#3B82F6]/25 p-6 sm:p-8 space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
          Core Systems
        </p>
        <div className="grid grid-cols-2 gap-3">
          {SYSTEM_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => navigate(node.href)}
              className="text-left p-4 rounded-xl bg-[#111B33] border border-white/10 hover:border-[#3B82F6] transition-colors"
            >
              <p className="font-mono text-[11px] text-[#22D3EE]">{node.index}</p>
              <p className="font-display font-semibold text-white text-sm mt-1">{node.label}</p>
              <p className="text-xs text-[#94A3B8] mt-1">{node.tagline}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {/* Unobstructed Navy-Studio WebGL Viewport */}
      <div
        ref={containerRef}
        className="relative w-full h-[380px] sm:h-[440px] lg:h-[490px] rounded-2xl overflow-hidden bg-[#090F1E] border border-[#3B82F6]/25 shadow-[0_30px_80px_-28px_rgba(0,0,0,0.75)]"
      >
        {/* Subtle studio radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(59,130,246,0.22) 0%, rgba(23,37,84,0.25) 48%, rgba(11,17,32,0.75) 100%)',
          }}
        />

        {/* Isolated WebGL canvas mount */}
        <div
          ref={mountRef}
          aria-label="Interactive 3D NEXAARTH architecture core. Drag to rotate or select any satellite node to explore."
          role="img"
          className="absolute inset-0 w-full h-full"
        />

        {/* Minimal corner toolbar (solid dark navy — zero backdrop-blur over WebGL) */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-[0.08em] text-[#CBD5E1] bg-[#0B1120]/95 border border-white/12 px-3 py-1 rounded-md">
            Interactive 3D · Drag to orbit
          </span>
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              aria-pressed={exploded}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B1120]/95 hover:bg-[#172554] border border-white/15 text-[11px] font-medium text-white transition-colors whitespace-nowrap"
            >
              {exploded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>Assemble</span>
                </>
              ) : (
                <>
                  <Layers className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>Explode View</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setExploded(false);
                resetSignalRef.current += 1;
              }}
              aria-label="Reset 3D camera"
              title="Reset view"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#0B1120]/95 hover:bg-[#172554] border border-white/15 text-[#CBD5E1] hover:text-[#22D3EE] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Unified Compact Dock Below Canvas (Zero Occlusion) */}
      <div className="mt-3 rounded-xl bg-[#0B1120] border border-[#3B82F6]/25 p-3">
        <div
          role="tablist"
          aria-label="Select 3D architecture node"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1 pb-2.5 border-b border-white/10"
        >
          {SYSTEM_NODES.map((node) => {
            const active = activeNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(node.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate ${
                  active
                    ? 'bg-[#172554] text-[#22D3EE] border border-[#3B82F6]/60'
                    : 'text-[#CBD5E1] hover:bg-white/6 hover:text-white border border-transparent'
                }`}
              >
                <span className="font-mono text-[10px] mr-1.5 opacity-75">{node.index}</span>
                {node.label}
              </button>
            );
          })}
        </div>

        <div className="pt-2.5 flex flex-wrap items-center justify-between gap-3 px-0.5">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white">{activeNode.label}</p>
            <p className="text-xs text-[#94A3B8] truncate">{activeNode.tagline}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate(activeNode.href)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore module</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
