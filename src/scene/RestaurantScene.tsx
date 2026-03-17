import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useState, useEffect } from "react";
import Lighting from "./Lighting";
import FloatingObjects from "./FloatingObjects";
import Particles from "./Particles";
import CameraRig from "./CameraRig";
import DiningTable from "./DiningTable";
import ReflectiveFloor from "./ReflectiveFloor";
import PostProcessing from "./PostProcessing";

const RestaurantScene = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <Canvas
      className="!fixed inset-0 !h-screen"
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      shadows={isMobile ? false : "soft"}
      dpr={isMobile ? [1, 1] : [1, Math.min(window.devicePixelRatio, 2)]}
      camera={{ fov: 45, near: 0.1, far: 100, position: [0, 0, 12] }}
    >
      <fogExp2 attach="fog" args={["#1a1008", 0.06]} />
      <Environment preset="night" />
      <CameraRig />
      <Lighting />
      <DiningTable />
      {!isMobile && <FloatingObjects />}
      <Particles />
      <ReflectiveFloor />
      {!isMobile && <PostProcessing />}
    </Canvas>
  );
};

export default RestaurantScene;
