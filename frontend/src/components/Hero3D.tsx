'use client';
// Scène 3D immersive avec Three.js — flacon de parfum animé + particules dorées
import React, { useEffect, useRef, useCallback } from 'react';

export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1
    };
  }, []);

  useEffect(() => {
    if (!mountRef.current) return;

    let THREE: typeof import('three');
    let renderer: import('three').WebGLRenderer;
    let scene: import('three').Scene;
    let camera: import('three').PerspectiveCamera;
    let bottle: import('three').Group;
    let particles: import('three').Points;
    let cleanup = false;

    async function init() {
      THREE = await import('three');

      const width = mountRef.current!.clientWidth;
      const height = mountRef.current!.clientHeight;

      // Scène
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0a0a0a);
      scene.fog = new THREE.FogExp2(0x0a0a0a, 0.05);

      // Caméra
      camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
      camera.position.set(0, 0, 6);

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      mountRef.current!.appendChild(renderer.domElement);

      // === Éclairage ===
      const ambientLight = new THREE.AmbientLight(0xfdf6f0, 0.3);
      scene.add(ambientLight);

      const goldLight = new THREE.PointLight(0xd4a853, 3, 15);
      goldLight.position.set(3, 4, 3);
      scene.add(goldLight);

      const roseLight = new THREE.PointLight(0xe8b4cb, 2, 12);
      roseLight.position.set(-3, -2, 2);
      scene.add(roseLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 0.8);
      rimLight.position.set(-2, 5, -3);
      scene.add(rimLight);

      // === Flacon de parfum ===
      bottle = new THREE.Group();

      // Matériaux
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x1a1a2e,
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.85,
        thickness: 0.5,
        transparent: true,
        opacity: 0.9,
        envMapIntensity: 1.5
      });

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xd4a853,
        metalness: 0.95,
        roughness: 0.1
      });

      const capMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.8,
        roughness: 0.2
      });

      const liquidMat = new THREE.MeshPhysicalMaterial({
        color: 0xe8b4cb,
        metalness: 0,
        roughness: 0.1,
        transmission: 0.7,
        transparent: true,
        opacity: 0.6
      });

      // Corps principal du flacon (forme élégante)
      const bodyPoints = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const y = -1.5 + t * 3;
        let r: number;
        if (t < 0.1) {
          r = 0.3 + t * 5;
        } else if (t < 0.85) {
          const mid = Math.sin(t * Math.PI * 0.9) * 0.15;
          r = 0.8 - mid * 0.3;
        } else {
          r = 0.8 - (t - 0.85) * 4;
        }
        bodyPoints.push(new THREE.Vector2(Math.max(0.05, r), y));
      }
      const bodyGeo = new THREE.LatheGeometry(bodyPoints, 32);
      const bodyMesh = new THREE.Mesh(bodyGeo, glassMat);
      bottle.add(bodyMesh);

      // Liquide intérieur
      const liquidPoints = bodyPoints.map(p => new THREE.Vector2(p.x * 0.88, p.y));
      const liquidGeo = new THREE.LatheGeometry(liquidPoints.slice(1, 18), 32);
      const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
      liquidMesh.position.y = -0.1;
      bottle.add(liquidMesh);

      // Goulot
      const neckGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.5, 24);
      const neck = new THREE.Mesh(neckGeo, glassMat);
      neck.position.y = 1.75;
      bottle.add(neck);

      // Bague dorée
      const ringGeo = new THREE.TorusGeometry(0.22, 0.03, 12, 32);
      const ring = new THREE.Mesh(ringGeo, goldMat);
      ring.position.y = 1.6;
      ring.rotation.x = Math.PI / 2;
      bottle.add(ring);

      // Bouchon
      const capPoints = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.28, 0),
        new THREE.Vector2(0.3, 0.05),
        new THREE.Vector2(0.3, 0.5),
        new THREE.Vector2(0.28, 0.55),
        new THREE.Vector2(0.26, 0.6),
        new THREE.Vector2(0.15, 0.65),
        new THREE.Vector2(0.05, 0.68),
        new THREE.Vector2(0, 0.68)
      ];
      const capGeo = new THREE.LatheGeometry(capPoints, 32);
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 1.95;
      bottle.add(cap);

      // Bande or sur bouchon
      const bandGeo = new THREE.TorusGeometry(0.28, 0.015, 8, 32);
      const band = new THREE.Mesh(bandGeo, goldMat);
      band.position.y = 2.2;
      band.rotation.x = Math.PI / 2;
      bottle.add(band);

      // Base (socle)
      const baseGeo = new THREE.CylinderGeometry(0.85, 0.9, 0.08, 32);
      const base = new THREE.Mesh(baseGeo, goldMat);
      base.position.y = -1.55;
      bottle.add(base);

      // Étiquette (plan avec reflet)
      const labelGeo = new THREE.PlaneGeometry(1.1, 1.4);
      const labelMat = new THREE.MeshStandardMaterial({
        color: 0xfdf6f0,
        metalness: 0,
        roughness: 0.8,
        transparent: true,
        opacity: 0.08
      });
      const label = new THREE.Mesh(labelGeo, labelMat);
      label.position.set(0, -0.1, 0.85);
      bottle.add(label);

      bottle.position.y = -0.2;
      scene.add(bottle);

      // === Particules dorées ===
      const particleCount = 200;
      const particlePositions = new Float32Array(particleCount * 3);
      const particleSizes = new Float32Array(particleCount);

      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 18;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
        particleSizes[i] = Math.random() * 3 + 1;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      particleGeo.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

      const particleMat = new THREE.PointsMaterial({
        color: 0xd4a853,
        size: 0.04,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Gestion du resize
      function onResize() {
        if (!mountRef.current || cleanup) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
      window.addEventListener('resize', onResize);

      // Boucle d'animation
      let t = 0;
      function animate() {
        if (cleanup) return;
        animFrameRef.current = requestAnimationFrame(animate);
        t += 0.008;

        // Rotation lente du flacon
        if (bottle) {
          bottle.rotation.y += 0.005;
          // Parallaxe souris
          bottle.rotation.x += (mouseRef.current.y * 0.15 - bottle.rotation.x) * 0.05;
          bottle.rotation.y += (mouseRef.current.x * 0.1 - (bottle.rotation.y - t * 0.3)) * 0.02;
          // Lévitation douce
          bottle.position.y = -0.2 + Math.sin(t) * 0.08;
        }

        // Animation particules
        if (particles) {
          particles.rotation.y += 0.0008;
          particles.rotation.x += 0.0003;
          const pos = (particles.geometry.attributes.position as import('three').BufferAttribute).array as Float32Array;
          for (let i = 0; i < particleCount; i++) {
            pos[i * 3 + 1] += 0.005;
            if (pos[i * 3 + 1] > 7) pos[i * 3 + 1] = -7;
          }
          particles.geometry.attributes.position.needsUpdate = true;
        }

        // Lumières animées
        goldLight.intensity = 2.5 + Math.sin(t * 1.5) * 0.5;
        roseLight.intensity = 1.5 + Math.cos(t * 0.8) * 0.5;

        renderer.render(scene, camera);
      }

      animate();
      window.addEventListener('mousemove', handleMouseMove);

      // Cleanup
      return () => {
        cleanup = true;
        cancelAnimationFrame(animFrameRef.current);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', handleMouseMove);
        renderer.dispose();
        if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
          mountRef.current.removeChild(renderer.domElement);
        }
      };
    }

    const cleanupFn = init();

    return () => {
      cleanup = true;
      cleanupFn.then(fn => fn && fn());
    };
  }, [handleMouseMove]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full"
      style={{ cursor: 'none' }}
    />
  );
}
