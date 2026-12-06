import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Play, Pause } from 'lucide-react';
import { ThreeModelId } from '../data/portfolioData';

type FinishMode = 'pbr' | 'clay' | 'wireframe';

interface ThreeObjectViewerProps {
  modelId: ThreeModelId;
  title?: string;
  className?: string;
}

const MODEL_LABELS: Record<ThreeModelId, string> = {
  origami_crane: 'Biomechanical Origami Crane · 11-Part IK Rig',
  horology_tourbillon: 'Calibre 09 Escapement · Precision Assembly',
  kinetic_monolith: 'Aethel Architectural Monolith · Emblem Rig',
};

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 6, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const ThreeObjectViewer: React.FC<ThreeObjectViewerProps> = ({
  modelId,
  title,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [finish, setFinish] = useState<FinishMode>('pbr');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  const finishRef = useRef<FinishMode>(finish);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const resetCameraFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(240, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090514');
    scene.fog = new THREE.FogExp2('#090514', 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(4.1, 2.5, 4.6);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.4;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, 0.55, 0);
    controls.update();

    // 3-point warm/cool violet studio lighting rig
    const hemiLight = new THREE.HemisphereLight('#ddd6fe', '#190d2e', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#f5ecff', 2.35);
    keyLight.position.set(4.5, 6.5, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#c084fc', 2.6);
    rimLight.position.set(-4.5, 3.0, -4.0);
    scene.add(rimLight);

    // Ground contact shadow + subtle architectural studio plinth ring
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.01;
    scene.add(shadowPlane);

    const plinthRing = new THREE.Mesh(
      new THREE.RingGeometry(1.78, 1.82, 64),
      new THREE.MeshBasicMaterial({
        color: '#5b21b6',
        side: THREE.DoubleSide,
      }),
    );
    plinthRing.rotation.x = -Math.PI / 2;
    plinthRing.position.y = 0.02;
    scene.add(plinthRing);

    // Material Library
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: '#190e2e',
      metalness: 0.38,
      roughness: 0.4,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: '#a855f7',
      metalness: 0.92,
      roughness: 0.16,
      anisotropy: 0.75,
    });
    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: '#3b2667',
      metalness: 0.85,
      roughness: 0.28,
    });
    const rubyMat = new THREE.MeshPhysicalMaterial({
      color: '#e879f9',
      metalness: 0.12,
      roughness: 0.12,
      clearcoat: 1.0,
      emissive: '#701a75',
      emissiveIntensity: 0.65,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#f3e8ff',
      metalness: 0,
      roughness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.28 : 0.22,
      depthWrite: false,
      clearcoat: 1.0,
    });
    const clayMat = new THREE.MeshStandardMaterial({
      color: '#e9d5ff',
      metalness: 0.04,
      roughness: 0.78,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#c084fc',
      wireframe: true,
    });

    const pbrAssignments = new Map<THREE.Mesh, THREE.Material>();
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const registerMesh = (mesh: THREE.Mesh, mat: THREE.Material) => {
      mesh.material = mat;
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      pbrAssignments.set(mesh, mat);
      return mesh;
    };

    // Animated kinematic references
    let leftWingPivot: THREE.Group | null = null;
    let rightWingPivot: THREE.Group | null = null;
    let balanceWheelGroup: THREE.Group | null = null;
    let outerRingGroup: THREE.Group | null = null;
    let coreMesh: THREE.Mesh | null = null;

    if (modelId === 'origami_crane') {
      // Composite 11-part Biomechanical Origami Crane
      const bodyShape = new THREE.Shape();
      bodyShape.moveTo(-0.85, 0);
      bodyShape.lineTo(0.0, 0.42);
      bodyShape.lineTo(0.92, 0.08);
      bodyShape.lineTo(0.15, -0.35);
      bodyShape.closePath();

      const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
        depth: 0.44,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 2,
      });
      bodyGeo.center();
      const fuselage = registerMesh(new THREE.Mesh(bodyGeo, obsidianMat), obsidianMat);
      fuselage.position.set(0, 0.95, 0);
      fuselage.rotation.y = Math.PI * 0.5;
      heroGroup.add(fuselage);

      // Brass Dorsal Spine & Core Gear
      const spine = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.1, 8), brassMat),
        brassMat,
      );
      spine.rotation.x = Math.PI * 0.46;
      spine.position.set(0, 1.08, 0.02);
      heroGroup.add(spine);

      const coreGear = registerMesh(
        new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 12, 24), brassMat),
        brassMat,
      );
      coreGear.rotation.y = Math.PI * 0.5;
      coreGear.position.set(0, 0.92, 0.08);
      heroGroup.add(coreGear);

      // Wing geometry helper
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, 0);
      wingShape.lineTo(1.55, 0.65);
      wingShape.lineTo(1.25, -0.32);
      wingShape.lineTo(0.12, -0.45);
      wingShape.closePath();
      const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2,
      });

      // Left Wing Assembly
      leftWingPivot = new THREE.Group();
      leftWingPivot.position.set(-0.22, 1.05, 0.05);
      const leftHinge = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 16), brassMat),
        brassMat,
      );
      leftHinge.rotation.x = Math.PI / 2;
      leftWingPivot.add(leftHinge);

      const leftWingBlade = registerMesh(new THREE.Mesh(wingGeo, obsidianMat), obsidianMat);
      leftWingBlade.rotation.y = Math.PI;
      leftWingBlade.rotation.z = -0.18;
      leftWingPivot.add(leftWingBlade);

      const leftStrut = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 8), brassMat),
        brassMat,
      );
      leftStrut.rotation.z = Math.PI * 0.36;
      leftStrut.position.set(-0.68, 0.3, 0.03);
      leftWingPivot.add(leftStrut);
      heroGroup.add(leftWingPivot);

      // Right Wing Assembly
      rightWingPivot = new THREE.Group();
      rightWingPivot.position.set(0.22, 1.05, 0.05);
      const rightHinge = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 16), brassMat),
        brassMat,
      );
      rightHinge.rotation.x = Math.PI / 2;
      rightWingPivot.add(rightHinge);

      const rightWingBlade = registerMesh(new THREE.Mesh(wingGeo, obsidianMat), obsidianMat);
      rightWingBlade.rotation.z = 0.18;
      rightWingPivot.add(rightWingBlade);

      const rightStrut = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 8), brassMat),
        brassMat,
      );
      rightStrut.rotation.z = -Math.PI * 0.36;
      rightStrut.position.set(0.68, 0.3, 0.03);
      rightWingPivot.add(rightStrut);
      heroGroup.add(rightWingPivot);

      // Elongated Neck, Head & Beak
      const neck = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.14, 0.95, 6), gunmetalMat),
        gunmetalMat,
      );
      neck.position.set(0, 1.48, 0.56);
      neck.rotation.x = 0.42;
      heroGroup.add(neck);

      const head = registerMesh(
        new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), obsidianMat),
        obsidianMat,
      );
      head.position.set(0, 1.9, 0.78);
      head.scale.set(0.85, 0.9, 1.45);
      heroGroup.add(head);

      const beak = registerMesh(
        new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.44, 4), brassMat),
        brassMat,
      );
      beak.position.set(0, 1.85, 1.06);
      beak.rotation.x = Math.PI * 0.55;
      heroGroup.add(beak);

      // Tail Fin
      const tail = registerMesh(
        new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, 4), gunmetalMat),
        gunmetalMat,
      );
      tail.position.set(0, 1.24, -0.82);
      tail.rotation.x = -Math.PI * 0.38;
      heroGroup.add(tail);
    } else if (modelId === 'horology_tourbillon') {
      // Composite 10-part Horology Escapement Assembly
      const baseCase = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.52, 0.36, 48), obsidianMat),
        obsidianMat,
      );
      baseCase.position.y = 0.2;
      heroGroup.add(baseCase);

      const brassBezel = registerMesh(
        new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.085, 20, 64), brassMat),
        brassMat,
      );
      brassBezel.rotation.x = Math.PI / 2;
      brassBezel.position.y = 0.4;
      heroGroup.add(brassBezel);

      const dialPlate = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.06, 48), gunmetalMat),
        gunmetalMat,
      );
      dialPlate.position.y = 0.38;
      heroGroup.add(dialPlate);

      // Rotating Tourbillon Cage & Spoked Gear
      balanceWheelGroup = new THREE.Group();
      balanceWheelGroup.position.set(0, 0.56, 0);

      const wheelRim = registerMesh(
        new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.055, 16, 48), brassMat),
        brassMat,
      );
      wheelRim.rotation.x = Math.PI / 2;
      balanceWheelGroup.add(wheelRim);

      for (let i = 0; i < 3; i++) {
        const spoke = registerMesh(
          new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.035, 0.055), brassMat),
          brassMat,
        );
        spoke.rotation.y = (i * Math.PI) / 3;
        balanceWheelGroup.add(spoke);
      }

      const rubyPivot = registerMesh(
        new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 1), rubyMat),
        rubyMat,
      );
      rubyPivot.position.y = 0.05;
      balanceWheelGroup.add(rubyPivot);
      heroGroup.add(balanceWheelGroup);

      // Overhead Tourbillon Bridge Arch
      const bridge = registerMesh(
        new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 0.22), gunmetalMat),
        gunmetalMat,
      );
      bridge.position.y = 0.78;
      heroGroup.add(bridge);

      // Crown & Stem
      const crown = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 16), brassMat),
        brassMat,
      );
      crown.rotation.z = Math.PI / 2;
      crown.position.set(1.58, 0.3, 0);
      heroGroup.add(crown);

      // Protective Crystal Ring Dome
      const crystal = registerMesh(
        new THREE.Mesh(
          new THREE.SphereGeometry(1.34, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.28),
          glassMat,
        ),
        glassMat,
      );
      crystal.position.y = -0.32;
      crystal.renderOrder = 10;
      heroGroup.add(crystal);
      heroGroup.rotation.x = 0.35;
    } else {
      // Composite 8-part Architectural Brand Monolith
      const plinth = registerMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.32, 0.24, 6), obsidianMat),
        obsidianMat,
      );
      plinth.position.y = 0.12;
      heroGroup.add(plinth);

      const collar = registerMesh(
        new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 12, 6), brassMat),
        brassMat,
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.26;
      heroGroup.add(collar);

      outerRingGroup = new THREE.Group();
      outerRingGroup.position.y = 1.25;

      const ringA = registerMesh(
        new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.055, 16, 48), obsidianMat),
        obsidianMat,
      );
      outerRingGroup.add(ringA);

      const ringB = registerMesh(
        new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.032, 16, 48), brassMat),
        brassMat,
      );
      ringB.rotation.y = Math.PI / 3;
      outerRingGroup.add(ringB);

      coreMesh = registerMesh(
        new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), brassMat),
        brassMat,
      );
      outerRingGroup.add(coreMesh);

      const outerFrame = registerMesh(
        new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.45, 0.06), gunmetalMat),
        gunmetalMat,
      );
      outerFrame.rotation.z = Math.PI / 4;
      outerFrame.position.z = -0.25;
      outerRingGroup.add(outerFrame);

      heroGroup.add(outerRingGroup);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth camera reset target
    let resettingCam = false;
    resetCameraFnRef.current = () => {
      resettingCam = true;
    };

    const onControlStart = () => {
      resettingCam = false;
    };
    controls.addEventListener('start', onControlStart);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let lastAppliedFinish: FinishMode = 'pbr';
    const applyFinishMode = (mode: FinishMode) => {
      if (mode === lastAppliedFinish) return;
      lastAppliedFinish = mode;
      pbrAssignments.forEach((origMat, mesh) => {
        if (mode === 'pbr') mesh.material = origMat;
        else if (mode === 'clay') mesh.material = clayMat;
        else mesh.material = wireMat;
      });
    };

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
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

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(0.05, clock.getDelta());
      const elapsed = clock.getElapsedTime();

      applyFinishMode(finishRef.current);

      if (autoRotateRef.current) {
        heroGroup.rotation.y += delta * 0.35;
      }

      if (leftWingPivot && rightWingPivot) {
        const flap = Math.sin(elapsed * 2.1) * 0.22;
        leftWingPivot.rotation.z = -flap;
        rightWingPivot.rotation.z = flap;
        heroGroup.position.y = Math.sin(elapsed * 2.1 - 0.6) * 0.08;
      }

      if (balanceWheelGroup) {
        balanceWheelGroup.rotation.y = Math.sin(elapsed * 3.5) * 0.65 + elapsed * 0.45;
      }

      if (outerRingGroup && coreMesh) {
        outerRingGroup.position.y = 1.25 + Math.sin(elapsed * 1.4) * 0.07;
        coreMesh.rotation.x += delta * 0.6;
        coreMesh.rotation.y += delta * 0.8;
      }

      if (resettingCam) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, 0, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, 0.55, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, 0, 6, delta);
        if (camera.position.distanceTo(defaultCamPos) < 0.02) {
          resettingCam = false;
        }
      }

      controls.update();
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
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      pbrAssignments.forEach((_, mesh) => {
        mesh.geometry.dispose();
      });
      obsidianMat.dispose();
      brassMat.dispose();
      gunmetalMat.dispose();
      rubyMat.dispose();
      glassMat.dispose();
      clayMat.dispose();
      wireMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, [modelId]);

  return (
    <div className={`relative w-full h-full bg-[#090514] select-none overflow-hidden ${className}`}>
      {/* Dedicated WebGL Mount Ref (unobstructed center viewport) */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal Top-Left Model Spec */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#10091F]/90 border border-[#2E1E4F] rounded-md">
        <span className="text-xs font-mono text-[#C4B5FD]">
          {title || MODEL_LABELS[modelId]} · Drag to orbit · Scroll to zoom
        </span>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center max-w-[94%]">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-[#C4B5FD] hover:text-[#FAF5FF] bg-[#10091F]/95 border border-[#2E1E4F] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              Show Controls
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              Hide Controls
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-2 bg-[#10091F]/95 border border-[#2E1E4F] rounded-lg shadow-2xl">
            <div className="flex items-center gap-1 p-0.5 bg-[#19102E] rounded-md border border-[#2E1E4F]">
              {(
                [
                  { id: 'pbr', label: 'Obsidian & Amethyst' },
                  { id: 'clay', label: 'Matte Clay' },
                  { id: 'wireframe', label: 'Wireframe' },
                ] as { id: FinishMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFinish(m.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    finish === m.id
                      ? 'bg-[#9333EA] text-white'
                      : 'text-[#C4B5FD] hover:text-[#FAF5FF]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-[#2E1E4F] hidden sm:block" />

            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#FAF5FF] bg-[#19102E] hover:bg-[#241742] border border-[#2E1E4F] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5 text-[#C084FC]" /> : <Play className="w-3.5 h-3.5 text-[#C084FC]" />}
              {autoRotate ? 'Pause Orbit' : 'Auto Orbit'}
            </button>

            <button
              type="button"
              onClick={() => resetCameraFnRef.current?.()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#C4B5FD] hover:text-[#FAF5FF] bg-[#19102E] hover:bg-[#241742] border border-[#2E1E4F] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset View
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
