import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const FloatingObjects = () => {
  const group1 = useRef<THREE.Mesh>(null);
  const group2 = useRef<THREE.Mesh>(null);
  const group3 = useRef<THREE.Mesh>(null);
  const plateRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group1.current) {
      group1.current.rotation.x = t * 0.2;
      group1.current.rotation.y = t * 0.3;
    }
    if (group2.current) {
      group2.current.rotation.y = t * 0.15;
      group2.current.rotation.z = t * 0.1;
    }
    if (group3.current) {
      group3.current.rotation.x = t * 0.1;
      group3.current.rotation.z = t * 0.2;
    }
    if (plateRef.current) {
      plateRef.current.rotation.y = t * 0.3;
    }
  });

  const goldMaterial = (
    <meshStandardMaterial
      color="#c9982e"
      metalness={0.8}
      roughness={0.2}
      emissive="#8b6914"
      emissiveIntensity={0.1}
    />
  );

  const glassMaterial = (
    <meshPhysicalMaterial
      color="#ffffff"
      metalness={0.1}
      roughness={0.05}
      transmission={0.9}
      thickness={0.5}
      transparent
      opacity={0.3}
    />
  );

  return (
    <>
      {/* Floating torus - top right */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2} floatingRange={[-0.5, 0.5]}>
        <mesh ref={group1} position={[4, 2, -3]}>
          <torusGeometry args={[0.8, 0.3, 16, 32]} />
          {goldMaterial}
        </mesh>
      </Float>

      {/* Floating sphere cluster - left */}
      <Float speed={2} rotationIntensity={0.3} floatIntensity={1.5} floatingRange={[-0.3, 0.3]}>
        <group position={[-5, 0, -2]}>
          <mesh ref={group2} position={[0, 0, 0]}>
            <sphereGeometry args={[0.5, 32, 32]} />
            {glassMaterial}
          </mesh>
          <mesh position={[0.8, 0.3, 0.2]}>
            <sphereGeometry args={[0.25, 32, 32]} />
            {goldMaterial}
          </mesh>
          <mesh position={[-0.4, 0.6, -0.3]}>
            <sphereGeometry args={[0.15, 32, 32]} />
            {goldMaterial}
          </mesh>
        </group>
      </Float>

      {/* Floating octahedron - bottom */}
      <Float speed={1} rotationIntensity={0.8} floatIntensity={1} floatingRange={[-0.4, 0.4]}>
        <mesh ref={group3} position={[3, -2, -4]}>
          <octahedronGeometry args={[0.6]} />
          {goldMaterial}
        </mesh>
      </Float>

      {/* Decorative ring */}
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={1.2} floatingRange={[-0.2, 0.2]}>
        <mesh position={[-3, 3, -5]}>
          <torusGeometry args={[1.2, 0.05, 16, 64]} />
          {goldMaterial}
        </mesh>
      </Float>

      {/* Abstract plate shape for about section reference */}
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8} floatingRange={[-0.3, 0.3]}>
        <group ref={plateRef} position={[0, -1, -3]}>
          <mesh>
            <cylinderGeometry args={[1, 1, 0.08, 64]} />
            <meshStandardMaterial
              color="#f5f0e8"
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial
              color="#8b2500"
              metalness={0.2}
              roughness={0.6}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
};

export default FloatingObjects;
