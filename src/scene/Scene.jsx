import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import ScreenCluster from './ScreenCluster.jsx';
import CameraRig from './CameraRig.jsx';
import { PROJECTS } from '../data/content.js';

export default function Scene({ scrollProgress }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8], fov: 35, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        {/* Soft editorial lighting — warm key, cool fill */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#fff4e6" />
        <directionalLight position={[-5, -2, 3]} intensity={0.3} color="#bcd4ff" />

        <CameraRig scrollProgress={scrollProgress} />
        <ScreenCluster projects={PROJECTS} scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  );
}
