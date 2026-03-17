import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CameraRig = () => {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const initialPos = useRef(new THREE.Vector3(0, 0, 8));
  const startTime = useRef(Date.now());

  useEffect(() => {
    camera.position.set(0, 0, 12);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [camera]);

  useFrame(() => {
    const elapsed = (Date.now() - startTime.current) / 1000;

    // Dolly in on load
    const dollyProgress = Math.min(elapsed / 3, 1);
    const eased = 1 - Math.pow(1 - dollyProgress, 3); // ease out cubic
    const baseZ = 12 - 4 * eased; // 12 -> 8

    // Mouse parallax
    const targetX = initialPos.current.x + mouseRef.current.x * 0.5;
    const targetY = initialPos.current.y - mouseRef.current.y * 0.3;

    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (targetY - camera.position.y) * 0.02;
    camera.position.z += (baseZ - camera.position.z) * 0.02;

    camera.lookAt(0, 0, 0);
  });

  return null;
};

export default CameraRig;
