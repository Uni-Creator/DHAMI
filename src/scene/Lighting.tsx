const Lighting = () => {
  return (
    <>
      {/* Ambient fill */}
      <ambientLight intensity={0.15} color="#f5deb3" />

      {/* Main warm key light - simulating candle glow */}
      <pointLight
        position={[2, 3, 4]}
        intensity={15}
        color="#f0a030"
        distance={20}
        decay={2}
        castShadow
      />

      {/* Secondary warm fill */}
      <pointLight
        position={[-4, 2, 2]}
        intensity={8}
        color="#e8963a"
        distance={15}
        decay={2}
      />

      {/* Candle accent - low and warm */}
      <pointLight
        position={[0, -1, 3]}
        intensity={5}
        color="#ff8c00"
        distance={10}
        decay={2}
      />

      {/* Cool rim light for contrast */}
      <pointLight
        position={[0, 4, -6]}
        intensity={4}
        color="#4466aa"
        distance={15}
        decay={2}
      />

      {/* Spot light for drama */}
      <spotLight
        position={[0, 8, 0]}
        angle={0.4}
        penumbra={0.8}
        intensity={6}
        color="#f5deb3"
        distance={20}
        decay={2}
        castShadow
      />
    </>
  );
};

export default Lighting;
