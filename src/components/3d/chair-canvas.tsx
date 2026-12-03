'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Html, useProgress } from '@react-three/drei';
import { ChairModel } from './chair-model';

function CanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center text-white bg-neutral-900/90 px-6 py-4 rounded-xl border border-neutral-800 shadow-2xl backdrop-blur-md">
        <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin mb-3" />
        <p className="text-xs font-mono tracking-widest uppercase text-gray-400">
          Cargando modelo 3D... {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
}

export default function ChairCanvas() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-10">
      <Canvas
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <PerspectiveCamera makeDefault fov={50} position={[0, 0, 500]} rotation={[0, 0, 0]} />

        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
        />

        <Environment preset="city" />

        <Suspense fallback={<CanvasLoader />}>
          <ChairModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
