import * as THREE from "three";

const ReflectiveFloor = () => {
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, 0]} receiveShadow={!isMobile}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial
        color="#1a1410"
        metalness={0.3}
        roughness={0.1}
        envMapIntensity={isMobile ? 0.2 : 0.5}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

export default ReflectiveFloor;
