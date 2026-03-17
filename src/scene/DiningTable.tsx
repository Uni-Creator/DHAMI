import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const CandleFlame = ({ position }: { position: [number, number, number] }) => {
  const lightRef = useRef<THREE.PointLight>(null);
  const flameRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (lightRef.current) {
      lightRef.current.intensity = 3 + Math.sin(t * 8 + position[0]) * 1.2 + Math.sin(t * 12.5) * 0.5;
    }
    if (flameRef.current) {
      flameRef.current.scale.y = 1 + Math.sin(t * 10 + position[0] * 2) * 0.2;
      flameRef.current.scale.x = 1 + Math.sin(t * 7 + position[2]) * 0.1;
      flameRef.current.rotation.z = Math.sin(t * 6) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Candle body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.035, 0.25, 6]} />
        <meshBasicMaterial color="#f5ecd7" />
      </mesh>
      {/* Flame */}
      <mesh ref={flameRef} position={[0, 0.16, 0]}>
        <sphereGeometry args={[0.025, 4, 4]} />
        <meshBasicMaterial color="#ffaa33" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <sphereGeometry args={[0.015, 4, 4]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
      </mesh>
      {/* Flickering light */}
      <pointLight
        ref={lightRef}
        position={[0, 0.2, 0]}
        color="#ff9933"
        intensity={3}
        distance={4}
        decay={2}
      />
    </group>
  );
};

const WineGlass = ({ position, isMobile }: { position: [number, number, number], isMobile: boolean }) => (
  <group position={position}>
    {/* Base */}
    <mesh position={[0, 0.01, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 0.01, 12]} />
      <meshStandardMaterial color="#cccccc" metalness={0.9} roughness={0.1} />
    </mesh>
    {/* Stem */}
    <mesh position={[0, 0.08, 0]}>
      <cylinderGeometry args={[0.008, 0.008, 0.14, 6]} />
      {!isMobile ? (
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.95}
          thickness={0.1}
          roughness={0.05}
          metalness={0.1}
          transparent
          opacity={0.3}
        />
      ) : (
        <meshStandardMaterial color="#ffffff" transparent opacity={0.3} roughness={0.1} metalness={0.8} />
      )}
    </mesh>
    {/* Bowl */}
    <mesh position={[0, 0.2, 0]}>
      <cylinderGeometry args={[0.06, 0.02, 0.12, 12, 1, true]} />
      {!isMobile ? (
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.9}
          thickness={0.3}
          roughness={0.05}
          metalness={0.1}
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
        />
      ) : (
        <meshStandardMaterial color="#ffffff" transparent opacity={0.25} roughness={0.1} metalness={0.8} side={THREE.DoubleSide} />
      )}
    </mesh>
    {/* Wine liquid */}
    <mesh position={[0, 0.18, 0]}>
      <cylinderGeometry args={[0.05, 0.03, 0.06, 12]} />
      <meshStandardMaterial color="#6b0020" transparent opacity={0.7} roughness={0.3} />
    </mesh>
  </group>
);

const Plate = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    <mesh>
      <cylinderGeometry args={[0.15, 0.15, 0.015, 24]} />
      <meshStandardMaterial color="#f0ebe0" metalness={0.2} roughness={0.4} />
    </mesh>
    {/* Plate rim */}
    <mesh position={[0, 0.005, 0]}>
      <torusGeometry args={[0.14, 0.008, 8, 24]} />
      <meshStandardMaterial color="#d4c5a9" metalness={0.5} roughness={0.3} />
    </mesh>
  </group>
);

const DiningTable = () => {
  const groupRef = useRef<THREE.Group>(null);
  const isMobile = useMemo(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <Float speed={0.5} rotationIntensity={0} floatIntensity={0.3} floatingRange={[-0.1, 0.1]}>
      <group ref={groupRef} position={[0, -1.5, -2]}>
        {/* Table top */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.06, isMobile ? 32 : 64]} />
          <meshStandardMaterial color="#2a1810" metalness={0.3} roughness={0.6} />
        </mesh>
        {/* Table leg */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 0.85, isMobile ? 8 : 16]} />
          <meshStandardMaterial color="#1a100a" metalness={0.4} roughness={0.5} />
        </mesh>
        {/* Table base */}
        <mesh position={[0, -0.88, 0]}>
          <cylinderGeometry args={[0.4, 0.45, 0.04, isMobile ? 16 : 32]} />
          <meshStandardMaterial color="#1a100a" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* Plates */}
        <Plate position={[0.4, 0.04, 0.3]} />
        <Plate position={[-0.4, 0.04, 0.3]} />
        <Plate position={[0.4, 0.04, -0.3]} />
        <Plate position={[-0.4, 0.04, -0.3]} />

        {/* Wine glasses */}
        <WineGlass position={[0.6, 0.04, 0.15]} isMobile={isMobile} />
        <WineGlass position={[-0.6, 0.04, 0.15]} isMobile={isMobile} />
        <WineGlass position={[0.6, 0.04, -0.15]} isMobile={isMobile} />
        <WineGlass position={[-0.6, 0.04, -0.15]} isMobile={isMobile} />

        {/* Candles */}
        <CandleFlame position={[0, 0.04, 0]} />
        <CandleFlame position={[0.15, 0.04, 0.1]} />
        <CandleFlame position={[-0.15, 0.04, -0.1]} />

        {/* Gold napkin ring accents - disable on mobile for perf */}
        {!isMobile && [0.25, -0.25].map((x) =>
          [0.5, -0.5].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.04, z]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.025, 0.006, 8, 16]} />
              <meshStandardMaterial color="#c9982e" metalness={0.9} roughness={0.15} emissive="#8b6914" emissiveIntensity={0.1} />
            </mesh>
          ))
        )}
      </group>
    </Float>
  );
};

export default DiningTable;
