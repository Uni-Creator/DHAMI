import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

const PostProcessing = () => {
  return (
    <EffectComposer>
      <Bloom
        intensity={0.8}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.3} darkness={0.85} />
    </EffectComposer>
  );
};

export default PostProcessing;
