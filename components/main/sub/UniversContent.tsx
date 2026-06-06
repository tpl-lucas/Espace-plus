"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, Html } from "@react-three/drei";
import { useRouter } from "next/navigation";
import * as THREE from "three";

/* ───────────────────────────────────────────
   DONNÉES DES PLANÈTES (scène 3D)
   ─────────────────────────────────────────── */
interface PlanetData {
  name: string;
  slug: string;
  texture: string;
  size: number;
  distance: number;
  orbitSpeed: number;
  rotationSpeed: number;
  tilt: number;
  ring?: { inner: number; outer: number; texture: string };
  color: string;
}

const PLANETS: PlanetData[] = [
  {
    name: "Mercure",
    slug: "mercure",
    texture: "/planetes/mercury.jpg",
    size: 0.38,
    distance: 8,
    orbitSpeed: 0.04,
    rotationSpeed: 0.005,
    tilt: 0.03,
    color: "#b5b5b5",
  },
  {
    name: "Vénus",
    slug: "venus",
    texture: "/planetes/venus.jpg",
    size: 0.95,
    distance: 12,
    orbitSpeed: 0.015,
    rotationSpeed: 0.003,
    tilt: 2.64,
    color: "#e8cda0",
  },
  {
    name: "Terre",
    slug: "terre",
    texture: "/planetes/earth.jpg",
    size: 1,
    distance: 17,
    orbitSpeed: 0.01,
    rotationSpeed: 0.02,
    tilt: 0.41,
    color: "#4a90d9",
  },
  {
    name: "Mars",
    slug: "mars",
    texture: "/planetes/mars.jpg",
    size: 0.53,
    distance: 22,
    orbitSpeed: 0.008,
    rotationSpeed: 0.018,
    tilt: 0.44,
    color: "#c1440e",
  },
  {
    name: "Jupiter",
    slug: "jupiter",
    texture: "/planetes/jupiter.jpg",
    size: 2.5,
    distance: 30,
    orbitSpeed: 0.004,
    rotationSpeed: 0.04,
    tilt: 0.05,
    color: "#c88b3a",
  },
  {
    name: "Saturne",
    slug: "saturne",
    texture: "/planetes/saturn.jpg",
    size: 2.1,
    distance: 40,
    orbitSpeed: 0.003,
    rotationSpeed: 0.038,
    tilt: 0.47,
    ring: { inner: 2.5, outer: 4.2, texture: "/planetes/saturn ring.png" },
    color: "#e8d5a3",
  },
  {
    name: "Uranus",
    slug: "uranus",
    texture: "/planetes/uranus.jpg",
    size: 1.6,
    distance: 50,
    orbitSpeed: 0.002,
    rotationSpeed: 0.03,
    tilt: 1.71,
    ring: { inner: 2.0, outer: 2.8, texture: "/planetes/uranus ring.png" },
    color: "#73c2d4",
  },
  {
    name: "Neptune",
    slug: "neptune",
    texture: "/planetes/pluto.jpg",
    size: 1.5,
    distance: 58,
    orbitSpeed: 0.001,
    rotationSpeed: 0.032,
    tilt: 0.49,
    color: "#3f54ba",
  },
];

/* ───────────────────────────────────────────
   SOLEIL
   ─────────────────────────────────────────── */
const Sun = ({ onNavigate }: { onNavigate: (slug: string) => void }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useLoader(THREE.TextureLoader, "/planetes/sun.jpg");

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.005;
    }
    if (glowRef.current) {
      const scale = 3.2 + Math.sin(clock.getElapsedTime() * 2) * 0.15;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.08} />
      </mesh>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onNavigate("soleil");
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[3, 64, 64]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      {hovered && (
        <Html distanceFactor={15} center style={{ pointerEvents: "none" }}>
          <div
            style={{
              color: "#fff",
              fontFamily: "'Space Mono', monospace",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              textShadow: "0 0 20px #ff9500, 0 0 40px #ff950066",
              whiteSpace: "nowrap",
              transform: "translateY(-50px)",
              userSelect: "none",
            }}
          >
            Soleil
          </div>
        </Html>
      )}
      <pointLight color="#fff5e0" intensity={2.5} distance={200} decay={0.8} />
      <pointLight color="#ff8800" intensity={1} distance={80} decay={1.5} />
    </group>
  );
};

/* ───────────────────────────────────────────
   ORBITE
   ─────────────────────────────────────────── */
const OrbitLine = ({ distance }: { distance: number }) => {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(Math.cos(angle) * distance, 0, Math.sin(angle) * distance)
      );
    }
    return pts;
  }, [distance]);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  return (
    <line>
      <primitive object={geometry} attach="geometry" />
      <lineBasicMaterial color="#ffffff" transparent opacity={0.06} />
    </line>
  );
};

/* ───────────────────────────────────────────
   PLANÈTE
   ─────────────────────────────────────────── */
interface PlanetProps {
  data: PlanetData;
  onNavigate: (slug: string) => void;
}

const Planet = ({ data, onNavigate }: PlanetProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useLoader(THREE.TextureLoader, data.texture);

  let ringTexture: THREE.Texture | null = null;
  try {
    if (data.ring) {
      ringTexture = useLoader(THREE.TextureLoader, data.ring.texture);
    }
  } catch {
    ringTexture = null;
  }

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(t * data.orbitSpeed) * data.distance;
      groupRef.current.position.z = Math.sin(t * data.orbitSpeed) * data.distance;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += data.rotationSpeed;
    }
  });

  return (
    <>
      <OrbitLine distance={data.distance} />
      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          rotation={[data.tilt, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(data.slug);
          }}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[data.size, 64, 64]} />
          <meshStandardMaterial
            map={texture}
            emissive={hovered ? data.color : "#000000"}
            emissiveIntensity={hovered ? 0.4 : 0}
          />
        </mesh>

        {data.ring && (
          <mesh rotation={[-Math.PI / 2.2, 0, 0]}>
            <ringGeometry args={[data.ring.inner, data.ring.outer, 64]} />
            <meshStandardMaterial
              map={ringTexture}
              side={THREE.DoubleSide}
              transparent
              opacity={0.85}
              color="#d4c8a0"
            />
          </mesh>
        )}

        {hovered && (
          <Html distanceFactor={15} center style={{ pointerEvents: "none" }}>
            <div
              style={{
                color: "#fff",
                fontFamily: "'Space Mono', monospace",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                textShadow: `0 0 20px ${data.color}, 0 0 40px ${data.color}66`,
                whiteSpace: "nowrap",
                transform: "translateY(-40px)",
                userSelect: "none",
              }}
            >
              {data.name}
            </div>
          </Html>
        )}
      </group>
    </>
  );
};

/* ───────────────────────────────────────────
   ASTÉROÏDES
   ─────────────────────────────────────────── */
const AsteroidBelt = () => {
  const ref = useRef<THREE.Points>(null);
  const count = 1500;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 25 + Math.random() * 3.5;
      const y = (Math.random() - 0.5) * 0.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.0005;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#887766" size={0.06} sizeAttenuation transparent opacity={0.6} />
    </points>
  );
};

/* ───────────────────────────────────────────
   LUNE
   ─────────────────────────────────────────── */
const Moon = () => {
  const ref = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, "/planetes/moon.jpg");

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const earthX = Math.cos(t * 0.01) * 17;
    const earthZ = Math.sin(t * 0.01) * 17;
    if (ref.current) {
      ref.current.position.x = earthX + Math.cos(t * 0.05) * 2;
      ref.current.position.z = earthZ + Math.sin(t * 0.05) * 2;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={ref}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.27, 32, 32]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  );
};

/* ───────────────────────────────────────────
   SCÈNE PRINCIPALE
   ─────────────────────────────────────────── */
const Scene = ({ onNavigate }: { onNavigate: (slug: string) => void }) => {
  return (
    <>
      <ambientLight intensity={0.08} />
      <Sun onNavigate={onNavigate} />
      <Moon />
      <AsteroidBelt />
      <Stars radius={200} depth={80} count={8000} factor={5} saturation={0.1} fade speed={0.5} />

      {PLANETS.map((planet) => (
        <Planet
          key={planet.name}
          data={planet}
          onNavigate={onNavigate}
        />
      ))}

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={5}
        maxDistance={120}
        autoRotate
        autoRotateSpeed={0.15}
        makeDefault
      />
    </>
  );
};

/* ───────────────────────────────────────────
   COMPOSANT PRINCIPAL
   ─────────────────────────────────────────── */
const UniversContent = () => {
  const router = useRouter();

  const handleNavigate = (slug: string) => {
    router.push(`/single-planet/${slug}`);
  };

  return (
    <div style={{ width: "100%", height: "100vh", background: "#000005", position: "relative", overflow: "hidden" }}>
      <Canvas
        camera={{ position: [0, 35, 60], fov: 50, near: 0.1, far: 500 }}
        style={{ width: "100%", height: "100%", cursor: "grab" }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#000005"]} />
        <fog attach="fog" args={["#000005", 80, 180]} />
        <Scene onNavigate={handleNavigate} />
      </Canvas>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
        canvas:active { cursor: grabbing; }
      `}</style>
    </div>
  );
};

export default UniversContent;