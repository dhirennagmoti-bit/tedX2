import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface PerspectiveControlState {
  mode: 'prism' | 'lattice' | 'echo';
  scrollSplit: number; // 0 -> 1 controlled by ScrollTrigger
  rotationX: number;
  rotationY: number;
}

interface PerspectiveCanvasProps {
  controlRef: React.MutableRefObject<PerspectiveControlState>;
  reducedMotion: boolean;
  onAngleChange?: (angleDeg: number) => void;
}

export function PerspectiveCanvas({
  controlRef,
  reducedMotion,
  onAngleChange,
}: PerspectiveCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.6 : 6.4);

    // Dynamic spectral lighting
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.45);
    scene.add(ambient);

    const redLight = new THREE.PointLight(0xe62b1e, 32, 24);
    redLight.position.set(-4.2, 2.4, 3.6);
    scene.add(redLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 36, 24);
    violetLight.position.set(4.0, -1.8, 3.4);
    scene.add(violetLight);

    const blueLight = new THREE.PointLight(0x38bdf8, 22, 22);
    blueLight.position.set(0.4, 3.8, -3.5);
    scene.add(blueLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.35);
    rimLight.position.set(0, 5, 4);
    scene.add(rimLight);

    // Master sculpture group
    const master = new THREE.Group();
    scene.add(master);

    // Core crystalline icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.2,
      transmission: 0.65,
      thickness: 1.4,
      ior: 1.65,
      iridescence: 1.0,
      iridescenceIOR: 1.8,
      transparent: true,
      opacity: 0.9,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    master.add(coreMesh);

    // Crisp outer wireframe edge lattice
    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo);
    const coreEdgesMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
    });
    const coreEdges = new THREE.LineSegments(coreEdgesGeo, coreEdgesMat);
    coreEdges.scale.setScalar(1.015);
    master.add(coreEdges);

    // Nested counter-rotating octahedron frame (changes silhouette dramatically by angle)
    const octGeo = new THREE.OctahedronGeometry(1.62, 0);
    const octEdgesGeo = new THREE.EdgesGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.72,
    });
    const octFrame = new THREE.LineSegments(octEdgesGeo, octMat);
    master.add(octFrame);

    // Mirrored perspective rings
    const ringGeo = new THREE.TorusGeometry(2.05, 0.018, 12, isMobile ? 64 : 112);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xe62b1e,
      transparent: true,
      opacity: 0.65,
    });
    const ringA = new THREE.Mesh(ringGeo, ringMatA);
    ringA.rotation.x = Math.PI * 0.38;
    master.add(ringA);

    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.52,
    });
    const ringB = new THREE.Mesh(ringGeo, ringMatB);
    ringB.rotation.y = Math.PI * 0.44;
    ringB.scale.setScalar(1.12);
    master.add(ringB);

    // Ghosted multiple-perspective echo shells (fan out on interaction & scroll)
    const echoColors = [0xe62b1e, 0x8b5cf6, 0x38bdf8, 0xf472b6];
    const echoGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const echoEdgesGeo = new THREE.EdgesGeometry(echoGeo);
    const echoes: THREE.LineSegments[] = echoColors.map((hex) => {
      const mat = new THREE.LineBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.42,
      });
      const mesh = new THREE.LineSegments(echoEdgesGeo, mat);
      scene.add(mesh);
      return mesh;
    });

    // Subtle spatial floating dust particles
    const starCount = isMobile ? 120 : 280;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: isMobile ? 0.045 : 0.038,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Pointer / Touch Drag Handling
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.25;
    let targetRotY = 0.45;
    let currentRotX = 0.25;
    let currentRotY = 0.45;
    let velX = 0;
    let velY = 0;
    let lastReportTime = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.011;
        velX = dy * 0.011;
        targetRotY += velY;
        targetRotX += velX;
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (!isMobile) {
        // Subtle parallax gaze tracking on desktop hover
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY += (nx * 1.4 - targetRotY) * 0.018;
        targetRotX += (ny * 1.1 - targetRotX) * 0.018;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = 'pan-y';
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const ctrl = controlRef.current;

      if (!isDragging) {
        if (!reducedMotion) {
          targetRotY += 0.0028 + velY * 0.2;
          targetRotX += velX * 0.2;
        }
        velX *= 0.92;
        velY *= 0.92;
      }

      currentRotX += (targetRotX - currentRotX) * 0.085;
      currentRotY += (targetRotY - currentRotY) * 0.085;
      ctrl.rotationX = currentRotX;
      ctrl.rotationY = currentRotY;

      master.rotation.x = currentRotX;
      master.rotation.y = currentRotY;

      // Mode morphing transforms
      const split = Math.max(0, Math.min(1, ctrl.scrollSplit));
      const modeSpread = ctrl.mode === 'echo' ? 1.55 : ctrl.mode === 'lattice' ? 0.85 : 0.38;
      const spread = modeSpread + split * 2.15;

      coreMesh.rotation.z = reducedMotion ? 0 : t * 0.14;
      octFrame.rotation.x = -currentRotX * 1.15 + (reducedMotion ? 0 : t * 0.25);
      octFrame.rotation.y = -currentRotY * 0.9;
      octFrame.scale.setScalar(ctrl.mode === 'lattice' ? 1.24 + split * 0.2 : 1 + split * 0.32);

      ringA.rotation.z = reducedMotion ? 0 : t * 0.28;
      ringB.rotation.x = reducedMotion ? 0 : t * -0.22;
      ringA.scale.setScalar(1 + split * 0.38);
      ringB.scale.setScalar(1.12 + split * 0.55);

      // Update spectral lights around sculpture
      if (!reducedMotion) {
        redLight.position.x = Math.cos(t * 0.5 + currentRotY) * 4.5;
        redLight.position.y = Math.sin(t * 0.4) * 2.6;
        violetLight.position.x = Math.sin(t * 0.45 - currentRotY) * 4.6;
        violetLight.position.y = Math.cos(t * 0.35) * 2.8;
      }

      // Fan out the perspective echo shells
      echoes.forEach((echo, i) => {
        const angle = (i / echoes.length) * Math.PI * 2 + (reducedMotion ? 0 : t * 0.25);
        echo.position.x = Math.cos(angle) * spread * 0.65;
        echo.position.y = Math.sin(angle * 0.9) * spread * 0.35;
        echo.position.z = Math.sin(angle) * -spread * 0.55;
        echo.rotation.x = currentRotX + i * 0.42;
        echo.rotation.y = currentRotY - i * 0.38;
        const scale = 0.85 + split * 0.18 + (ctrl.mode === 'echo' ? 0.15 : 0);
        echo.scale.setScalar(scale);
        (echo.material as THREE.LineBasicMaterial).opacity =
          ctrl.mode === 'echo' ? 0.62 : 0.26 + split * 0.44;
      });

      stars.rotation.y = reducedMotion ? 0 : t * 0.03 + currentRotY * 0.1;

      renderer.render(scene, camera);

      if (onAngleChange && t - lastReportTime > 0.18) {
        lastReportTime = t;
        const deg = Math.round(((currentRotY * 180) / Math.PI) % 360);
        onAngleChange((deg + 360) % 360);
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (container.contains(dom)) container.removeChild(dom);
      coreGeo.dispose();
      coreMat.dispose();
      coreEdgesGeo.dispose();
      coreEdgesMat.dispose();
      octGeo.dispose();
      octEdgesGeo.dispose();
      octMat.dispose();
      ringGeo.dispose();
      ringMatA.dispose();
      ringMatB.dispose();
      echoGeo.dispose();
      echoEdgesGeo.dispose();
      echoes.forEach((e) => (e.material as THREE.Material).dispose());
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, [controlRef, reducedMotion, onAngleChange]);

  return <div ref={containerRef} className="w-full h-full" />;
}
